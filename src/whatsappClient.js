const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { Client, LocalAuth } = require("whatsapp-web.js");
const QRCode = require("qrcode");
const qrcodeTerminal = require("qrcode-terminal");
const { getSettings, detectBrowserExecutable } = require("./config");
const {
  normalizePhone,
  toChatId,
  findCustomer,
  upsertCustomer,
  updateCustomerFields,
  appendConversation,
  addLog
} = require("./store");
const { generateHumanReply } = require("./aiResponder");

const AUTH_DATA_PATH = path.join(__dirname, "..", ".wwebjs_auth");

class SafeLocalAuth extends LocalAuth {
  async logout() {
    try {
      await super.logout();
    } catch (err) {
      const msg = String(err?.message || err);
      if (msg.includes("EBUSY") || msg.includes("EPERM")) {
        console.warn("[WhatsApp] Ignored locked session file during logout:", msg);
        return;
      }
      throw err;
    }
  }
}

class WhatsAppService {
  constructor() {
    this.client = null;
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
    this.lastRestartAt = 0;
    this.pendingBotSends = new Set();
    this.repliedMessageIds = new Set();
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
    if (this.client) return;

    this.headless = Boolean(headless);
    const executablePath = detectBrowserExecutable();
    this.status = "initializing";
    this.lastError = null;
    this.qrDataUrl = null;
    this.qrText = null;
    this.pairingCode = null;

    const client = new Client({
      authStrategy: new SafeLocalAuth({
        dataPath: AUTH_DATA_PATH
      }),
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      puppeteer: {
        headless: this.headless,
        executablePath,
        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--disable-dev-shm-usage",
          "--disable-gpu"
        ]
      }
    });

    this.client = client;

    client.on("qr", async (qr) => {
      if (this.client !== client) return;
      this.status = "qr";
      this.qrText = qr;
      this.qrUpdatedAt = new Date().toISOString();
      try {
        this.qrDataUrl = await QRCode.toDataURL(qr, {
          width: 320,
          margin: 4,
          errorCorrectionLevel: "M",
          color: { dark: "#000000", light: "#ffffff" }
        });
      } catch {
        this.qrDataUrl = null;
      }
      console.log("\n[WhatsApp] Scan this QR code in WhatsApp -> Linked Devices:");
      qrcodeTerminal.generate(qr, { small: true });
      addLog("whatsapp", "New QR code generated — waiting for scan");
    });

    client.on("code", (code) => {
      if (this.client !== client) return;
      const formatted = code && code.length === 8 ? `${code.slice(0, 4)}-${code.slice(4)}` : code;
      this.pairingCode = formatted;
      addLog("whatsapp", `Pairing code generated: ${formatted}`);
    });

    client.on("authenticated", () => {
      if (this.client !== client) return;
      this.status = "authenticated";
      this.lastError = null;
      this.qrText = null;
      this.qrDataUrl = null;
      this.pairingCode = null;
      addLog("whatsapp", "WhatsApp authenticated — loading chats...");
    });

    client.on("ready", () => {
      if (this.client !== client) return;
      this.status = "ready";
      this.lastError = null;
      this.qrText = null;
      this.qrDataUrl = null;
      this.pairingCode = null;
      this.connectedPhone = client.info?.wid?.user || "Connected";
      console.log(`[WhatsApp] Ready! Connected as ${this.connectedPhone}`);
      addLog("whatsapp", `WhatsApp connected (${this.connectedPhone})`);
      this.processQueue();
    });

    client.on("auth_failure", (msg) => {
      if (this.client !== client) return;
      this.status = "error";
      this.lastError = `Auth failure: ${msg}`;
      addLog("error", "WhatsApp authentication failed", { msg });
    });

    client.on("disconnected", (reason) => {
      if (this.client !== client) return;
      this.status = "disconnected";
      this.connectedPhone = null;
      this.lastError = String(reason || "Disconnected");
      addLog("whatsapp", `WhatsApp disconnected: ${reason}`);
    });

    client.on("change_state", (state) => {
      if (this.client !== client) return;
      if (state === "CONFLICT" && typeof client.takeOver === "function") {
        client.takeOver().catch(() => {});
      }
    });

    client.on("message_create", (msg) => {
      if (this.client !== client || !msg.fromMe) return;
      const sendKey = `${msg.to}::${msg.body}`;
      if (this.pendingBotSends.has(sendKey)) {
        this.pendingBotSends.delete(sendKey);
        return;
      }
      if (!msg.to || msg.to.endsWith("@g.us")) return;
      const phone = normalizePhone(msg.to.replace(/@.*/, ""));
      if (phone) {
        updateCustomerFields(phone, { lastOwnerReplyAt: new Date().toISOString() });
      }
    });

    client.on("message", async (msg) => {
      if (this.client !== client) return;
      try {
        await this.handleIncomingMessage(msg);
      } catch (err) {
        console.error("[WhatsApp incoming error]", err);
        addLog("error", "Failed to handle incoming WhatsApp message", { error: err.message });
      }
    });

    client.initialize().catch((err) => {
      if (this.client !== client) return;
      this.status = "error";
      this.lastError = err.message;
      this.client = null;
      console.error("[WhatsApp init error]", err.message);
      addLog("error", "WhatsApp initialization failed", { error: err.message });
    });
  }

  async restart({ headless = true, clearSession = false } = {}) {
    if (this.restarting) return;
    this.restarting = true;

    try {
      const oldClient = this.client;
      this.client = null;
      if (oldClient) {
        const browserPid = oldClient.pupBrowser?.process?.()?.pid;
        try {
          await Promise.race([oldClient.destroy(), wait(3000)]);
        } catch {
          // ignore destroy timeout/errors during reset
        }
        if (browserPid) {
          try {
            if (process.platform === "win32") {
              execFileSync("taskkill", ["/PID", String(browserPid), "/T", "/F"], {
                stdio: "ignore"
              });
            } else {
              process.kill(browserPid, "SIGKILL");
            }
          } catch {
            // ignore if process already exited
          }
        }
      }

      this.status = "stopped";
      this.qrText = null;
      this.qrDataUrl = null;
      this.pairingCode = null;
      this.connectedPhone = null;
      this.lastError = null;

      await wait(800);

      if (clearSession && fs.existsSync(AUTH_DATA_PATH)) {
        try {
          fs.rmSync(AUTH_DATA_PATH, {
            recursive: true,
            force: true,
            maxRetries: 5,
            retryDelay: 250
          });
          addLog("whatsapp", "Cleared saved WhatsApp session");
        } catch (err) {
          addLog("error", "Could not delete old session folder cleanly", { error: err.message });
        }
      }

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
    if (!this.client || !this.client.pupPage) {
      throw new Error("WhatsApp ब्राउज़र अभी लोड हो रहा है—10 सेकंड बाद फिर प्रयास करें।");
    }
    if (this.status === "ready") {
      throw new Error("WhatsApp पहले से कनेक्ट है।");
    }
    const code = await this.client.requestPairingCode(phone, true);
    const formatted = code && code.length === 8 ? `${code.slice(0, 4)}-${code.slice(4)}` : code;
    this.pairingCode = formatted;
    return formatted;
  }

  async handleIncomingMessage(msg) {
    if (!msg.from || msg.from === "status@broadcast" || msg.from.endsWith("@g.us")) return;
    if (msg.fromMe) return;

    const body = String(msg.body || "").trim();
    const contact = await msg.getContact().catch(() => null);
    const rawNumber = contact?.number || msg.from.replace(/@.*/, "");
    const phone = normalizePhone(rawNumber);
    const displayName = contact?.pushname || contact?.name || "Guest";

    if (!body) {
      if (msg.hasMedia) {
        await this.sendDirect(
          msg.from,
          "Thanks for reaching out to *CHATKARA*! 😊 Please send a text message (such as a dish name, offer inquiry, or table booking) so I can help right away."
        );
        addLog("chat", `Replied to media-only message from ${displayName} (${phone})`);
      }
      return;
    }

    if (/^(stop|unsubscribe|band karo|opt\s*out)$/i.test(body)) {
      upsertCustomer({ phone, name: displayName, source: "whatsapp", optedOut: true });
      await this.sendDirect(
        msg.from,
        "Got it! You've been unsubscribed from automated offers and reminders. Reply 'START' anytime if you'd like to rejoin. 🙏"
      );
      addLog("optout", `Customer ${phone} opted out`);
      return;
    }

    if (/^(start|subscribe)$/i.test(body)) {
      upsertCustomer({ phone, name: displayName, source: "whatsapp", optedOut: false });
      await this.sendDirect(
        msg.from,
        "Welcome back to *CHATKARA*! 😊 You'll now receive our latest offers and updates."
      );
      return;
    }

    const customer = upsertCustomer({
      phone,
      chatId: msg.from,
      name: displayName,
      source: "whatsapp"
    });
    appendConversation(phone, "user", body);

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

    const chat = await msg.getChat().catch(() => null);
    if (chat) {
      await chat.sendStateTyping().catch(() => {});
    }

    const { reply, engine } = await generateHumanReply({
      phone,
      customerName: customer.name,
      userMessage: body
    });

    await wait(900 + Math.floor(Math.random() * 1200));
    await this.sendDirect(msg.from, reply);
    if (msg.id?._serialized) {
      this.repliedMessageIds.add(msg.id._serialized);
    }
    appendConversation(phone, "assistant", reply);
    addLog("chat", `Auto-replied to ${customer.name} (${phone}) via ${engine}`);
  }

  async getRecentUnreadChats(maxAgeMinutes = 120, onlyUnread = false) {
    if (!this.client || this.status !== "ready" || !this.client.pupPage) {
      throw new Error("WhatsApp is not connected yet");
    }
    const cutoffMs = Date.now() - maxAgeMinutes * 60 * 1000;
    const chats = await this.client.getChats();
    const results = [];

    for (const chat of chats) {
      if (!chat?.id?._serialized || chat.isGroup || chat.id._serialized === "status@broadcast") {
        continue;
      }
      const lastMsg = chat.lastMessage;
      const msgTimeMs = lastMsg?.timestamp ? lastMsg.timestamp * 1000 : 0;
      if (!lastMsg || lastMsg.fromMe) continue;
      if (onlyUnread && (chat.unreadCount || 0) <= 0) continue;
      if (msgTimeMs && msgTimeMs < cutoffMs) continue;
      const msgId = lastMsg.id?._serialized;
      if (msgId && this.repliedMessageIds.has(msgId)) continue;

      results.push({
        chatId: chat.id._serialized,
        msgId,
        phone: normalizePhone(chat.id.user),
        name: chat.name || "Guest",
        unreadCount: chat.unreadCount || 0,
        lastMessage: String(lastMsg.body || "").trim(),
        at: msgTimeMs ? new Date(msgTimeMs).toISOString() : null
      });
    }
    return results;
  }

  async replyUnreadChats(maxAgeMinutes = 120, onlyUnread = false) {
    const settings = getSettings();
    if (!settings.autoReplyEnabled) return [];

    const unread = await this.getRecentUnreadChats(maxAgeMinutes, onlyUnread);
    const replied = [];
    for (const item of unread) {
      if (!item.lastMessage) continue;
      const customer = upsertCustomer({
        phone: item.phone,
        chatId: item.chatId,
        name: item.name,
        source: "whatsapp"
      });
      if (customer.optedOut) continue;
      if (customer.lastOwnerReplyAt) {
        const elapsedMins =
          (Date.now() - new Date(customer.lastOwnerReplyAt).getTime()) / (60 * 1000);
        if (elapsedMins < settings.ownerTakeoverCooldownMinutes) continue;
      }

      if (item.msgId) {
        this.repliedMessageIds.add(item.msgId);
      }
      appendConversation(item.phone, "user", item.lastMessage);
      const { reply, engine } = await generateHumanReply({
        phone: item.phone,
        customerName: customer.name,
        userMessage: item.lastMessage
      });
      await this.sendDirect(item.chatId, reply);
      appendConversation(item.phone, "assistant", reply);
      addLog("chat", `Auto-replied (unread catchup) to ${customer.name} (${item.phone}) via ${engine}`);
      replied.push({ phone: item.phone, chatId: item.chatId, userMessage: item.lastMessage, reply });
    }
    return replied;
  }

  async replyLastUserMessage(rawPhone) {
    if (!this.client || this.status !== "ready" || !this.client.pupPage) {
      throw new Error("WhatsApp is not connected yet");
    }
    const phone = normalizePhone(rawPhone);
    const customer = findCustomer(phone);
    if (!customer) throw new Error("Customer not found");

    const { getConversation } = require("./store");
    const history = getConversation(phone, 10);
    const lastMsg = [...history].reverse().find((m) => m.role === "user");
    if (!lastMsg) throw new Error("No customer message found to reply to");

    let targetChatId = customer.chatId;
    if (!targetChatId) {
      const chats = await this.client.getChats().catch(() => []);
      const matched = chats.find((c) => c.id?.user === phone);
      targetChatId = matched?.id?._serialized || toChatId(phone);
    }

    updateCustomerFields(phone, { lastOwnerReplyAt: null, chatId: targetChatId });
    const { reply, engine } = await generateHumanReply({
      phone,
      customerName: customer.name,
      userMessage: lastMsg.text
    });
    await this.sendDirect(targetChatId, reply);
    appendConversation(phone, "assistant", reply);
    addLog("chat", `Replied to pending message from ${customer.name} (${phone}) via ${engine}`);
    return { phone, chatId: targetChatId, reply, engine };
  }

  async ensureHealthyConnection() {
    if (!this.client || this.status !== "ready") return false;
    if (!this.client.pupPage || this.client.pupPage.isClosed()) {
      await this.recoverFromDetachedSession("pupPage closed");
      return false;
    }
    try {
      await this.client.pupPage.evaluate(() => Boolean(window.WWebJS));
      return true;
    } catch (err) {
      const msg = String(err?.message || err);
      if (
        msg.includes("detached Frame") ||
        msg.includes("Session closed") ||
        msg.includes("Target closed") ||
        msg.includes("Execution context was destroyed")
      ) {
        await this.recoverFromDetachedSession(msg);
      }
      return false;
    }
  }

  async recoverFromDetachedSession(reason) {
    const now = Date.now();
    if (this.restarting || now - this.lastRestartAt < 30000) return;
    this.lastRestartAt = now;
    console.warn("[WhatsApp] Recovering session after browser frame disconnect:", reason);
    addLog("whatsapp", "Recovering WhatsApp session automatically after sleep/disconnect");
    await this.restart({ headless: this.headless, clearSession: false });
  }

  async sendDirect(chatId, text) {
    if (!this.client || this.status !== "ready" || !this.client.pupPage) {
      throw new Error("WhatsApp is not connected yet");
    }
    const sendKey = `${chatId}::${text}`;
    this.pendingBotSends.add(sendKey);
    try {
      return await this.client.sendMessage(chatId, text);
    } catch (err) {
      const msg = String(err?.message || err);
      if (msg.includes("detached Frame") || msg.includes("Target closed")) {
        this.recoverFromDetachedSession(msg);
      }
      throw err;
    } finally {
      setTimeout(() => this.pendingBotSends.delete(sendKey), 2500);
    }
  }

  enqueueMessage({ phone, chatId: explicitChatId, text, reason = "automation", onSent, onError }) {
    const customer = findCustomer(phone);
    const chatId = explicitChatId || customer?.chatId || toChatId(phone);
    if (!chatId || !text) return false;
    this.queue.push({
      phone: normalizePhone(phone),
      chatId,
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

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = new WhatsAppService();
