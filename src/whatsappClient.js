const fs = require("fs");
const path = require("path");
const pino = require("pino");
const QRCode = require("qrcode");
const qrcodeTerminal = require("qrcode-terminal");
const { getSettings } = require("./config");
const {
  normalizePhone,
  findCustomer,
  upsertCustomer,
  updateCustomerFields,
  appendConversation,
  addLog
} = require("./store");
const { generateHumanReply } = require("./aiResponder");

const AUTH_DATA_PATH = path.join(__dirname, "..", ".wwebjs_auth");
const MAIN_AUTH_DIR = path.join(AUTH_DATA_PATH, "baileys-main");

let baileysPromise = null;
function loadBaileys() {
  if (!baileysPromise) {
    baileysPromise = import("@whiskeysockets/baileys");
  }
  return baileysPromise;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeJid(raw) {
  const val = String(raw || "").trim();
  if (!val) return "";
  if (val.endsWith("@c.us")) return val.replace(/@c\.us$/, "@s.whatsapp.net");
  if (val.includes("@")) return val;
  const digits = normalizePhone(val);
  return digits ? `${digits}@s.whatsapp.net` : "";
}

function extractMessageText(message) {
  if (!message || typeof message !== "object") return "";
  return String(
    message.conversation ||
      message.extendedTextMessage?.text ||
      message.imageMessage?.caption ||
      message.videoMessage?.caption ||
      message.ephemeralMessage?.message?.conversation ||
      message.ephemeralMessage?.message?.extendedTextMessage?.text ||
      ""
  ).trim();
}

function hasAnyMedia(message) {
  if (!message || typeof message !== "object") return false;
  return Boolean(
    message.imageMessage ||
      message.videoMessage ||
      message.audioMessage ||
      message.documentMessage ||
      message.stickerMessage
  );
}

function removeDirSafe(dirPath) {
  if (!fs.existsSync(dirPath)) return;
  try {
    fs.rmSync(dirPath, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch (err) {
    const msg = String(err?.message || err);
    if (!msg.includes("EBUSY") && !msg.includes("EPERM")) throw err;
  }
}

class WhatsAppService {
  constructor() {
    this.client = null;
    this.connecting = false;
    this.stopping = false;
    this.reconnectTimer = null;
    this.retryCount = 0;
    this.status = "stopped"; // stopped | initializing | qr | authenticated | ready | disconnected | error
    this.qrText = null;
    this.qrDataUrl = null;
    this.qrUpdatedAt = null;
    this.pairingCode = null;
    this.headless = true;
    this.connectedPhone = null;
    this.lastError = null;
    this.queue = [];
    this.processingQueue = false;
    this.restarting = false;
    this.pendingBotSends = new Set();
    this.repliedMessageIds = new Set();
    this.recentUnreplied = new Map();
  }

  getStatus() {
    return {
      status: this.status,
      qrDataUrl: this.qrDataUrl,
      qrUpdatedAt: this.qrUpdatedAt,
      pairingCode: this.pairingCode,
      headless: this.headless,
      connectedPhone: this.connectedPhone,
      lastError: this.lastError,
      queueLength: this.queue.length
    };
  }

  start({ headless = true } = {}) {
    if (this.client || this.connecting) return;

    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    this.headless = Boolean(headless);
    this.connecting = true;
    this.stopping = false;
    this.status = "initializing";
    this.lastError = null;
    this.qrDataUrl = null;
    this.qrText = null;
    this.pairingCode = null;

    this._initSocket().catch((err) => {
      this.connecting = false;
      if (this.stopping) return;
      const msg = String(err?.message || err);
      this.status = "error";
      this.lastError = msg;
      this.client = null;
      console.error("[WhatsApp init error]", msg);
      addLog("error", "WhatsApp initialization failed", { error: msg });
    });
  }

  async _initSocket() {
    const {
      default: makeWASocket,
      useMultiFileAuthState,
      DisconnectReason,
      fetchLatestBaileysVersion,
      Browsers
    } = await loadBaileys();

    fs.mkdirSync(MAIN_AUTH_DIR, { recursive: true });
    const { state, saveCreds } = await useMultiFileAuthState(MAIN_AUTH_DIR);
    const { version } = await fetchLatestBaileysVersion().catch(() => ({
      version: [2, 3000, 1027934701]
    }));

    if (this.stopping) {
      this.connecting = false;
      return;
    }

    const sock = makeWASocket({
      version,
      auth: state,
      logger: pino({ level: "silent" }),
      printQRInTerminal: false,
      browser: Browsers.macOS("Chrome"),
      markOnlineOnConnect: false,
      syncFullHistory: false
    });

    if (this.stopping) {
      this.connecting = false;
      try {
        sock.end(undefined);
      } catch {
        // ignore
      }
      return;
    }

    this.client = sock;
    this.connecting = false;

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", async (update) => {
      if (this.client !== sock || this.stopping) return;

      if (update.qr) {
        this.status = "qr";
        this.qrText = update.qr;
        this.qrUpdatedAt = new Date().toISOString();
        this.lastError = null;
        this.retryCount = 0;
        try {
          this.qrDataUrl = await QRCode.toDataURL(update.qr, {
            width: 320,
            margin: 4,
            errorCorrectionLevel: "M",
            color: { dark: "#000000", light: "#ffffff" }
          });
        } catch {
          this.qrDataUrl = null;
        }
        console.log("\n[WhatsApp] Scan this QR code in WhatsApp -> Linked Devices:");
        qrcodeTerminal.generate(update.qr, { small: true });
        addLog("whatsapp", "New QR code generated — waiting for scan");
      }

      if (update.connection === "open") {
        this.status = "ready";
        this.lastError = null;
        this.qrText = null;
        this.qrDataUrl = null;
        this.pairingCode = null;
        this.retryCount = 0;
        this.connectedPhone = String(sock.user?.id || "").split(":")[0].split("@")[0] || "Connected";
        console.log(`[WhatsApp] Ready! Connected as ${this.connectedPhone}`);
        addLog("whatsapp", `WhatsApp connected (${this.connectedPhone})`);
        this.processQueue();
      }

      if (update.connection === "close") {
        const statusCode = update.lastDisconnect?.error?.output?.statusCode;
        const errMsg = update.lastDisconnect?.error?.message || "Disconnected";
        this.client = null;

        if (statusCode === DisconnectReason.loggedOut) {
          this.status = "disconnected";
          this.connectedPhone = null;
          this.qrDataUrl = null;
          this.qrText = null;
          this.pairingCode = null;
          this.lastError = "WhatsApp logged out — scan QR again";
          addLog("whatsapp", "WhatsApp disconnected: LOGOUT");
          removeDirSafe(MAIN_AUTH_DIR);
          return;
        }

        if ((this.retryCount || 0) < 10) {
          this.retryCount = (this.retryCount || 0) + 1;
          this.status = sock.authState?.creds?.registered ? "authenticated" : "initializing";
          this.reconnectTimer = setTimeout(() => {
            this.reconnectTimer = null;
            if (!this.stopping) {
              this.start({ headless: this.headless });
            }
          }, 1200);
        } else {
          this.status = "error";
          this.lastError = errMsg;
          addLog("error", "WhatsApp connection closed", { error: errMsg });
        }
      }
    });

    sock.ev.on("messages.upsert", async (upsert) => {
      if (this.client !== sock || this.stopping || upsert?.type !== "notify") return;

      for (const msg of upsert.messages || []) {
        try {
          await this.handleIncomingMessage(msg);
        } catch (err) {
          console.error("[WhatsApp incoming error]", err.message);
          addLog("error", "Failed to handle incoming WhatsApp message", { error: err.message });
        }
      }
    });
  }

  async restart({ headless = true, clearSession = false } = {}) {
    if (this.restarting) return;
    this.restarting = true;

    try {
      this.stopping = true;
      this.connecting = false;
      if (this.reconnectTimer) {
        clearTimeout(this.reconnectTimer);
        this.reconnectTimer = null;
      }

      const oldSock = this.client;
      this.client = null;
      if (oldSock) {
        if (clearSession) {
          await Promise.race([oldSock.logout(), wait(2500)]).catch(() => {});
        }
        try {
          oldSock.end(undefined);
        } catch {
          // ignore
        }
      }

      this.status = "stopped";
      this.qrText = null;
      this.qrDataUrl = null;
      this.pairingCode = null;
      this.connectedPhone = null;
      this.lastError = null;
      this.retryCount = 0;

      if (clearSession) {
        removeDirSafe(MAIN_AUTH_DIR);
        removeDirSafe(path.join(AUTH_DATA_PATH, "session"));
        addLog("whatsapp", "Cleared saved WhatsApp session");
      }

      await wait(400);
      this.start({ headless });
    } finally {
      this.restarting = false;
    }
  }

  async requestPairingCode(rawPhone) {
    const phone = normalizePhone(rawPhone);
    if (!phone || phone.length < 10) {
      throw new Error("कृपया सही 10 अंकों का WhatsApp नंबर डालें।");
    }
    if (!this.client) {
      throw new Error("WhatsApp कनेक्ट हो रहा है—3 सेकंड बाद फिर प्रयास करें।");
    }
    if (this.status === "ready" || this.client.authState?.creds?.registered) {
      throw new Error("WhatsApp पहले से कनेक्ट है।");
    }
    const code = await this.client.requestPairingCode(phone);
    const formatted = code && code.length === 8 ? `${code.slice(0, 4)}-${code.slice(4)}` : code;
    this.pairingCode = formatted;
    addLog("whatsapp", `Pairing code generated: ${formatted}`);
    return formatted;
  }

  async handleIncomingMessage(msg) {
    const remoteJid = msg?.key?.remoteJid;
    if (!msg?.message || !remoteJid || remoteJid === "status@broadcast" || remoteJid.endsWith("@g.us") || remoteJid.endsWith("@broadcast")) {
      return;
    }

    const body = extractMessageText(msg.message);

    if (msg.key?.fromMe) {
      const sendKey = `${remoteJid}::${body}`;
      if (this.pendingBotSends.has(sendKey)) {
        this.pendingBotSends.delete(sendKey);
        return;
      }
      const rawOwnerTarget = String(msg.key?.remoteJidAlt || remoteJid).replace(/@.*/, "");
      const ownerTargetPhone = normalizePhone(rawOwnerTarget);
      if (ownerTargetPhone) {
        updateCustomerFields(ownerTargetPhone, { lastOwnerReplyAt: new Date().toISOString() });
      }
      return;
    }

    const rawNumber = String(msg.key?.remoteJidAlt || remoteJid).replace(/@.*/, "");
    const phone = normalizePhone(rawNumber) || rawNumber;
    const displayName = msg.pushName || "Guest";
    const msgId = msg.key?.id;

    if (msgId && this.repliedMessageIds.has(msgId)) return;

    if (!body) {
      if (hasAnyMedia(msg.message)) {
        const mediaReply =
          getSettings().botMode === "personal"
            ? "Got it! Please drop a text message so I can reply properly 😊"
            : "Thanks for reaching out to *CHATKARA*! 😊 Please send a text message (such as a dish name, offer inquiry, or table booking) so I can help right away.";
        await this.sendDirect(remoteJid, mediaReply);
        if (msgId) this.repliedMessageIds.add(msgId);
        addLog("chat", `Replied to media-only message from ${displayName} (${phone})`);
      }
      return;
    }

    if (/^(stop|unsubscribe|band karo|opt\s*out)$/i.test(body)) {
      upsertCustomer({ phone, chatId: remoteJid, name: displayName, source: "whatsapp", optedOut: true });
      await this.sendDirect(
        remoteJid,
        "Got it! You've been unsubscribed from automated offers and reminders. Reply 'START' anytime if you'd like to rejoin. 🙏"
      );
      if (msgId) this.repliedMessageIds.add(msgId);
      addLog("optout", `Customer ${phone} opted out`);
      return;
    }

    if (/^(start|subscribe)$/i.test(body)) {
      upsertCustomer({ phone, chatId: remoteJid, name: displayName, source: "whatsapp", optedOut: false });
      await this.sendDirect(
        remoteJid,
        "Welcome back to *CHATKARA*! 😊 You'll now receive our latest offers and updates."
      );
      if (msgId) this.repliedMessageIds.add(msgId);
      return;
    }

    const customer = upsertCustomer({
      phone,
      chatId: remoteJid,
      name: displayName,
      source: "whatsapp"
    });
    appendConversation(phone, "user", body);

    this.recentUnreplied.set(phone, {
      chatId: remoteJid,
      msgId,
      phone,
      name: customer.name,
      unreadCount: 1,
      lastMessage: body,
      at: new Date().toISOString()
    });

    const settings = getSettings();
    if (!settings.autoReplyEnabled) return;

    if (customer.lastOwnerReplyAt) {
      const elapsedMins =
        (Date.now() - new Date(customer.lastOwnerReplyAt).getTime()) / (60 * 1000);
      if (elapsedMins < settings.ownerTakeoverCooldownMinutes) {
        addLog("chat", `Skipped auto-reply for ${customer.name} (${phone}): owner replied recently`);
        return;
      }
    }

    if (this.client) {
      await this.client.sendPresenceUpdate("composing", remoteJid).catch(() => {});
    }

    const { reply, engine } = await generateHumanReply({
      phone,
      customerName: customer.name,
      userMessage: body
    });

    await wait(600 + Math.floor(Math.random() * 700));
    await this.sendDirect(remoteJid, reply);
    if (this.client) {
      await this.client.sendPresenceUpdate("paused", remoteJid).catch(() => {});
    }

    if (msgId) {
      this.repliedMessageIds.add(msgId);
      if (this.repliedMessageIds.size > 500) {
        const first = this.repliedMessageIds.values().next().value;
        this.repliedMessageIds.delete(first);
      }
    }
    this.recentUnreplied.delete(phone);
    appendConversation(phone, "assistant", reply);
    addLog("chat", `Auto-replied to ${customer.name} (${phone}) via ${engine}`);
  }

  async getRecentUnreadChats(maxAgeMinutes = 120) {
    const cutoffMs = Date.now() - maxAgeMinutes * 60 * 1000;
    const items = [];
    for (const item of this.recentUnreplied.values()) {
      const atMs = item.at ? new Date(item.at).getTime() : 0;
      if (atMs >= cutoffMs) items.push(item);
    }
    return items;
  }

  async replyUnreadChats(maxAgeMinutes = 120) {
    const settings = getSettings();
    if (!settings.autoReplyEnabled || this.status !== "ready") return [];

    const unread = await this.getRecentUnreadChats(maxAgeMinutes);
    const replied = [];
    for (const item of unread) {
      if (!item.lastMessage) continue;
      const customer = findCustomer(item.phone);
      if (customer?.optedOut) continue;

      const { reply, engine } = await generateHumanReply({
        phone: item.phone,
        customerName: item.name,
        userMessage: item.lastMessage
      });
      await this.sendDirect(item.chatId, reply);
      if (item.msgId) this.repliedMessageIds.add(item.msgId);
      this.recentUnreplied.delete(item.phone);
      appendConversation(item.phone, "assistant", reply);
      addLog("chat", `Auto-replied (catchup) to ${item.name} (${item.phone}) via ${engine}`);
      replied.push({ phone: item.phone, chatId: item.chatId, userMessage: item.lastMessage, reply });
    }
    return replied;
  }

  async replyLastUserMessage(rawPhone) {
    if (!this.client || this.status !== "ready") {
      throw new Error("WhatsApp is not connected yet");
    }
    const phone = normalizePhone(rawPhone);
    const customer = findCustomer(phone);
    if (!customer) throw new Error("Customer not found");

    const { getConversation } = require("./store");
    const history = getConversation(phone, 10);
    const lastMsg = [...history].reverse().find((m) => m.role === "user");
    if (!lastMsg) throw new Error("No customer message found to reply to");

    const targetChatId = normalizeJid(customer.chatId || phone);
    updateCustomerFields(phone, { lastOwnerReplyAt: null, chatId: targetChatId });

    const { reply, engine } = await generateHumanReply({
      phone,
      customerName: customer.name,
      userMessage: lastMsg.text
    });
    await this.sendDirect(targetChatId, reply);
    this.recentUnreplied.delete(phone);
    appendConversation(phone, "assistant", reply);
    addLog("chat", `Replied to pending message from ${customer.name} (${phone}) via ${engine}`);
    return { phone, chatId: targetChatId, reply, engine };
  }

  async ensureHealthyConnection() {
    return Boolean(this.client && this.status === "ready");
  }

  async sendDirect(chatId, text) {
    if (!this.client || this.status !== "ready") {
      throw new Error("WhatsApp is not connected yet");
    }
    const targetJid = normalizeJid(chatId);
    const sendKey = `${targetJid}::${text}`;
    this.pendingBotSends.add(sendKey);
    try {
      return await this.client.sendMessage(targetJid, { text });
    } finally {
      setTimeout(() => this.pendingBotSends.delete(sendKey), 2500);
    }
  }

  enqueueMessage({ phone, chatId: explicitChatId, text, reason = "automation", onSent, onError }) {
    const customer = findCustomer(phone);
    const targetJid = normalizeJid(explicitChatId || customer?.chatId || phone);
    if (!targetJid || !text) return false;
    this.queue.push({
      phone: normalizePhone(phone),
      chatId: targetJid,
      text,
      reason,
      onSent,
      onError
    });
    this.processQueue();
    return true;
  }

  async processQueue() {
    if (this.processingQueue || this.status !== "ready" || this.queue.length === 0) {
      return;
    }
    this.processingQueue = true;

    try {
      while (this.queue.length > 0 && this.status === "ready") {
        const job = this.queue.shift();
        try {
          const customer = findCustomer(job.phone);
          if (customer?.optedOut) {
            if (typeof job.onError === "function") await job.onError(new Error("Opted out"));
            continue;
          }

          await this.sendDirect(job.chatId, job.text);
          if (typeof job.onSent === "function") {
            await job.onSent();
          }
          addLog("sent", `${job.reason} sent to ${job.phone}`);
        } catch (err) {
          if (typeof job.onError === "function") {
            await job.onError(err);
          }
          console.error(`[Queue send failed: ${job.phone}]`, err.message);
          addLog("error", `Failed sending ${job.reason} to ${job.phone}`, {
            error: err.message
          });
        }

        if (this.queue.length > 0) {
          const { minSendDelayMs, maxSendDelayMs } = getSettings();
          const span = Math.max(0, maxSendDelayMs - minSendDelayMs);
          const delay = minSendDelayMs + Math.floor(Math.random() * (span + 1));
          await wait(delay);
        }
      }
    } finally {
      this.processingQueue = false;
    }
  }
}

module.exports = new WhatsAppService();
