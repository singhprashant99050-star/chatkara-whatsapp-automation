const fs = require("fs");
const path = require("path");
const pino = require("pino");
const QRCode = require("qrcode");
const qrcodeTerminal = require("qrcode-terminal");
const defaultConfig = require("./config");
const defaultStore = require("./store");
const defaultAiResponder = require("./aiResponder");
const cloudStore = require("./cloudStore");
const {
  indexContactRecord,
  loadContactsMapFromDisk,
  persistContactsMap,
  resolveLidPhone,
  runWithTypingPresence,
  clearTypingPresence
} = require("./typingHelper");

const MAIN_CONTACTS_FILE = "contacts-main.json";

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

function normalizeJid(raw, normalizeFn = defaultStore.normalizePhone) {
  const val = String(raw || "").trim();
  if (!val) return "";
  if (val.endsWith("@c.us")) return val.replace(/@c\.us$/, "@s.whatsapp.net");
  if (val.includes("@")) return val;
  const digits = normalizeFn(val);
  return digits ? `${digits}@s.whatsapp.net` : "";
}

function extractMessageText(message) {
  if (!message || typeof message !== "object") return "";
  return String(
    message.conversation ||
      message.extendedTextMessage?.text ||
      message.imageMessage?.caption ||
      message.videoMessage?.caption ||
      message.documentMessage?.caption ||
      message.documentWithCaptionMessage?.message?.documentMessage?.caption ||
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
  constructor(options = {}) {
    this.authId = options.authId || "main";
    this.authDir = options.authDir || MAIN_AUTH_DIR;
    this.dataDir = options.dataDir || defaultConfig.DATA_DIR;
    this.cloudNamespace = options.cloudNamespace || "";
    this.contactsFile = options.contactsFile || MAIN_CONTACTS_FILE;
    this.getSettings = options.getSettings || defaultConfig.getSettings;
    this.store = options.store || defaultStore;
    this.aiResponder = options.aiResponder || defaultAiResponder;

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
    this.phoneLocks = new Map();
    this.inFlightPhones = new Set();
    this.savedContacts = new Map();
    this.recentMediaReplies = new Map();
    this.contactsPersistTimer = null;
  }

  rememberMessageId(msgId) {
    if (!msgId) return;
    this.repliedMessageIds.add(msgId);
    if (this.repliedMessageIds.size > 500) {
      const first = this.repliedMessageIds.values().next().value;
      this.repliedMessageIds.delete(first);
    }
  }

  async withPhoneLock(phone, fn) {
    const key = String(phone || "unknown");
    const prev = this.phoneLocks.get(key) || Promise.resolve();
    let release;
    const next = new Promise((resolve) => {
      release = resolve;
    });
    this.phoneLocks.set(key, next);
    this.inFlightPhones.add(key);
    try {
      await prev;
      return await fn();
    } finally {
      release();
      if (this.phoneLocks.get(key) === next) {
        this.phoneLocks.delete(key);
        this.inFlightPhones.delete(key);
      }
    }
  }

  loadSavedContacts() {
    loadContactsMapFromDisk(this.contactsFile, this.savedContacts, this.dataDir);
  }

  schedulePersistContacts() {
    if (this.contactsPersistTimer) return;
    this.contactsPersistTimer = setTimeout(() => {
      this.contactsPersistTimer = null;
      try {
        persistContactsMap(this.contactsFile, this.savedContacts, this.dataDir, this.cloudNamespace);
      } catch {
        // ignore write errors
      }
    }, 800);
    if (typeof this.contactsPersistTimer.unref === "function") {
      this.contactsPersistTimer.unref();
    }
  }

  recordContacts(list = []) {
    let changed = false;
    for (const c of list || []) {
      if (indexContactRecord(this.savedContacts, c)) {
        changed = true;
      }
    }
    if (changed) {
      this.schedulePersistContacts();
    }
  }

  resolveContactName(msg, phone, remoteJid, lidPhone = "") {
    const rawJidDigits = String(remoteJid || "").replace(/@.*/, "");
    const altDigits = String(msg?.key?.remoteJidAlt || "").replace(/@.*/, "");
    const lidDigits = String(lidPhone || "").replace(/@.*/, "");
    const normPhone = this.store.normalizePhone(phone);
    const candidates = [
      remoteJid,
      msg?.key?.remoteJidAlt,
      lidPhone,
      rawJidDigits,
      altDigits,
      lidDigits,
      phone,
      normPhone,
      normPhone.length >= 10 ? normPhone.slice(-10) : ""
    ].filter(Boolean);
    for (const key of candidates) {
      const hit = this.savedContacts.get(String(key));
      if (hit) return { name: hit, isSaved: true };
    }
    const existing = this.store.findCustomer(phone);
    if (existing?.name && existing.name !== "Guest" && existing.name !== "Friend") {
      return { name: existing.name, isSaved: Boolean(existing.isSavedName) };
    }
    return { name: msg?.pushName || "Friend", isSaved: false };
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
      this.store.addLog("error", "WhatsApp initialization failed", { error: msg });
    });
  }

  async _initSocket() {
    this.loadSavedContacts();
    const baileys = await loadBaileys();
    const {
      default: makeWASocket,
      DisconnectReason,
      fetchLatestBaileysVersion,
      Browsers
    } = baileys;

    const { state, saveCreds } = await cloudStore.useCloudOrFileAuthState(
      this.authDir,
      this.authId,
      baileys
    );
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

    sock.ev.on("messaging-history.set", ({ contacts }) => {
      if (Array.isArray(contacts) && contacts.length) {
        this.recordContacts(contacts);
      }
    });
    sock.ev.on("contacts.upsert", (contacts) => this.recordContacts(contacts));
    sock.ev.on("contacts.update", (updates) => this.recordContacts(updates));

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
        this.store.addLog("whatsapp", "New QR code generated — waiting for scan");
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
        this.store.addLog("whatsapp", `WhatsApp connected (${this.connectedPhone})`);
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
          this.store.addLog("whatsapp", "WhatsApp disconnected: LOGOUT");
          removeDirSafe(this.authDir);
          await cloudStore.clearCloudAuth(this.authId);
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
          this.store.addLog("error", "WhatsApp connection closed", { error: errMsg });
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
          this.store.addLog("error", "Failed to handle incoming WhatsApp message", { error: err.message });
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
        removeDirSafe(this.authDir);
        if (this.authId === "main") {
          removeDirSafe(path.join(AUTH_DATA_PATH, "session"));
        }
        await cloudStore.clearCloudAuth(this.authId);
        this.store.addLog("whatsapp", "Cleared saved WhatsApp session");
      }

      await wait(400);
      this.start({ headless });
    } finally {
      this.restarting = false;
    }
  }

  async stop({ clearSession = false } = {}) {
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
        await Promise.race([oldSock.logout(), wait(2000)]).catch(() => {});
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
    if (clearSession) {
      removeDirSafe(this.authDir);
      await cloudStore.clearCloudAuth(this.authId);
    }
  }

  async requestPairingCode(rawPhone) {
    const phone = this.store.normalizePhone(rawPhone);
    if (!phone || phone.length < 10) {
      throw new Error("Please enter a valid 10-digit WhatsApp number.");
    }
    if (!this.client) {
      throw new Error("WhatsApp is connecting — please try again in 3 seconds.");
    }
    if (this.status === "ready" || this.client.authState?.creds?.registered) {
      throw new Error("WhatsApp is already connected.");
    }
    const code = await this.client.requestPairingCode(phone);
    const formatted = code && code.length === 8 ? `${code.slice(0, 4)}-${code.slice(4)}` : code;
    this.pairingCode = formatted;
    this.store.addLog("whatsapp", `Pairing code generated: ${formatted}`);
    return formatted;
  }

  async handleIncomingMessage(msg) {
    const remoteJid = msg?.key?.remoteJid;
    if (
      !msg?.message ||
      !remoteJid ||
      remoteJid === "status@broadcast" ||
      remoteJid.endsWith("@g.us") ||
      remoteJid.endsWith("@broadcast") ||
      remoteJid.endsWith("@newsletter")
    ) {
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
      const ownerTargetPhone = this.store.normalizePhone(rawOwnerTarget);
      if (ownerTargetPhone) {
        this.store.updateCustomerFields(ownerTargetPhone, { lastOwnerReplyAt: new Date().toISOString() });
      }
      return;
    }

    const msgId = msg.key?.id;
    if (msgId && this.repliedMessageIds.has(msgId)) return;
    if (msgId) this.rememberMessageId(msgId);

    const lidPhone = remoteJid.endsWith("@lid")
      ? await resolveLidPhone(this.client, remoteJid)
      : "";
    const rawNumber = String(msg.key?.remoteJidAlt || lidPhone || remoteJid).replace(/@.*/, "");
    const phone = this.store.normalizePhone(rawNumber) || rawNumber;
    const settings = this.getSettings();
    if (
      defaultConfig.isPhoneBlocked(phone, settings) ||
      defaultConfig.isPhoneBlocked(rawNumber, settings) ||
      defaultConfig.isPhoneBlocked(lidPhone, settings)
    ) {
      this.recentUnreplied.delete(phone);
      return;
    }
    const resolved = this.resolveContactName(msg, phone, remoteJid, lidPhone);
    const displayName = resolved.name;
    const bizName = settings.restaurantName || "Business";

    if (!body) {
      if (!settings.autoReplyEnabled) return;
      if (hasAnyMedia(msg.message)) {
        const prevMediaAt = this.recentMediaReplies.get(phone) || 0;
        if (Date.now() - prevMediaAt < 30000) return;
        this.recentMediaReplies.set(phone, Date.now());
        if (this.recentMediaReplies.size > 500) {
          const oldest = this.recentMediaReplies.keys().next().value;
          this.recentMediaReplies.delete(oldest);
        }
        const mediaReply =
          settings.botMode === "personal"
            ? "Got it! Please drop a text message so I can reply properly 😊"
            : `Thanks for reaching out to *${bizName}*! 😊 Please send a text message so I can help right away.`;
        await this.sendDirect(remoteJid, mediaReply);
        this.store.addLog("chat", `Replied to media-only message from ${displayName} (${phone})`);
      }
      return;
    }

    if (/^(stop|unsubscribe|band karo|opt\s*out)$/i.test(body)) {
      this.store.upsertCustomer({ phone, chatId: remoteJid, name: displayName, source: "whatsapp", optedOut: true });
      await this.sendDirect(
        remoteJid,
        "Got it! You've been unsubscribed from automated offers and reminders. Reply 'START' anytime if you'd like to rejoin. 🙏"
      );
      this.store.addLog("optout", `Customer ${phone} opted out`);
      return;
    }

    if (/^(start|subscribe)$/i.test(body)) {
      this.store.upsertCustomer({ phone, chatId: remoteJid, name: displayName, source: "whatsapp", optedOut: false });
      await this.sendDirect(
        remoteJid,
        `Welcome back to *${bizName}*! 😊 You'll now receive our latest offers and updates.`
      );
      return;
    }

    await this.withPhoneLock(phone, async () => {
      let customer = this.store.upsertCustomer({
        phone,
        chatId: remoteJid,
        name: displayName,
        source: "whatsapp"
      });
      if (resolved.isSaved && customer.name !== displayName) {
        customer = this.store.updateCustomerFields(phone, { name: displayName }) || customer;
      }
      this.store.appendConversation(phone, "user", body);

      const latestSettings = this.getSettings();
      if (!latestSettings.autoReplyEnabled) {
        this.recentUnreplied.set(phone, {
          chatId: remoteJid,
          msgId,
          phone,
          name: customer.name,
          unreadCount: 1,
          lastMessage: body,
          at: new Date().toISOString()
        });
        return;
      }

      if (customer.lastOwnerReplyAt) {
        const elapsedMins =
          (Date.now() - new Date(customer.lastOwnerReplyAt).getTime()) / (60 * 1000);
        if (elapsedMins < latestSettings.ownerTakeoverCooldownMinutes) {
          this.store.addLog("chat", `Skipped auto-reply for ${customer.name} (${phone}): owner replied recently`);
          return;
        }
      }

      const typingJids = [remoteJid, msg.key?.remoteJidAlt].filter(Boolean);
      try {
        const { engine } = await runWithTypingPresence(
          this.client,
          msg.key,
          typingJids,
          () =>
            this.deliverAutoReply({
              chatId: remoteJid,
              customer,
              phone,
              userMessage: body
            }),
          { minTypingMs: 450 }
        );
        clearTypingPresence(this.client, typingJids);

        this.recentUnreplied.delete(phone);
        this.store.addLog("chat", `Auto-replied to ${customer.name} (${phone}) via ${engine}`);
      } catch (err) {
        clearTypingPresence(this.client, typingJids);
        this.recentUnreplied.set(phone, {
          chatId: remoteJid,
          msgId,
          phone,
          name: customer.name,
          unreadCount: 1,
          lastMessage: body,
          at: new Date().toISOString()
        });
        throw err;
      }
    });
  }

  async deliverAutoReply({ chatId, customer, phone, userMessage }) {
    const WELCOME_VERSION = 5;
    const latestCustomer = this.store.findCustomer(phone) || customer;

    if (
      latestCustomer?.awaitingReviewRating &&
      typeof this.aiResponder.parseReviewRating === "function"
    ) {
      const rating = this.aiResponder.parseReviewRating(userMessage);
      if (rating !== null) {
        const settings = this.getSettings();
        this.store.updateCustomerFields(phone, {
          rating,
          feedbackAt: new Date().toISOString(),
          awaitingReviewRating: false,
          awaitingLanguageSelection: false
        });
        latestCustomer.awaitingReviewRating = false;
        const displayName =
          latestCustomer?.name && latestCustomer.name !== "Guest" ? latestCustomer.name : "Friend";
        let ratingReply = "";
        if (rating >= 4) {
          const reviewUrl = String(settings.googleReviewUrl || "").trim();
          ratingReply =
            `Thank you so much for the *${rating}★* rating, ${displayName}! 🙏❤️\n\n` +
            `We'd love it if you could share this quick review on Google too:\n${reviewUrl}`;
        } else {
          ratingReply =
            `Thank you for your honest *${rating}★* feedback, ${displayName}. 🙏 ` +
            `We've alerted our manager right away so we can make your next experience much better!`;
          this.notifyOwner(
            "Low Rating Alert",
            `⚠️ *${displayName}* (+${phone}) gave a *${rating}/5★* rating after visiting *${settings.restaurantName}*. Please follow up!`
          );
        }
        await this.sendDirect(chatId, ratingReply);
        this.store.appendConversation(phone, "assistant", ratingReply);
        return { reply: ratingReply, engine: `smart-review-${rating}star` };
      }
      this.store.updateCustomerFields(phone, { awaitingReviewRating: false });
      latestCustomer.awaitingReviewRating = false;
    }

    const needsWelcome =
      !latestCustomer?.welcomeSentAt ||
      Number(latestCustomer?.welcomeVersion || 0) < WELCOME_VERSION;
    if (needsWelcome) {
      const sentAt = new Date().toISOString();
      this.store.updateCustomerFields(phone, {
        welcomeSentAt: sentAt,
        welcomeVersion: WELCOME_VERSION,
        awaitingLanguageSelection: true,
        offerVersionSent: null
      });
      if (latestCustomer) {
        latestCustomer.welcomeSentAt = sentAt;
        latestCustomer.welcomeVersion = WELCOME_VERSION;
        latestCustomer.awaitingLanguageSelection = true;
        latestCustomer.offerVersionSent = null;
      }
      const welcomeText = this.aiResponder.buildIncomingWelcomeMessage(latestCustomer?.name, userMessage);
      await this.sendDirect(chatId, welcomeText);
      this.store.appendConversation(phone, "assistant", welcomeText);

      await wait(300);
      const langPrompt = this.aiResponder.buildLanguagePromptMessage();
      await this.sendDirect(chatId, langPrompt);
      this.store.appendConversation(phone, "assistant", langPrompt);

      return { reply: welcomeText, engine: "welcome+language-prompt" };
    }

    if (
      this.aiResponder.isGreetingOnly(userMessage) &&
      latestCustomer?.welcomeSentAt &&
      Date.now() - new Date(latestCustomer.welcomeSentAt).getTime() < 20000
    ) {
      return { reply: "", engine: "duplicate-greeting-skip" };
    }

    const chosenLang = this.aiResponder.parseLanguageChoice(
      userMessage,
      Boolean(latestCustomer?.awaitingLanguageSelection)
    );
    if (chosenLang) {
      this.store.updateCustomerFields(phone, {
        preferredLanguage: chosenLang,
        awaitingLanguageSelection: false
      });
      if (latestCustomer) {
        latestCustomer.preferredLanguage = chosenLang;
        latestCustomer.awaitingLanguageSelection = false;
      }
      const ackMsg = this.aiResponder.buildLanguageAckMessage(chosenLang, this.getSettings().restaurantName);
      await this.sendDirect(chatId, ackMsg);
      this.store.appendConversation(phone, "assistant", ackMsg);
      return { reply: ackMsg, engine: `language-${chosenLang}` };
    }

    if (latestCustomer?.awaitingLanguageSelection) {
      this.store.updateCustomerFields(phone, { awaitingLanguageSelection: false });
      latestCustomer.awaitingLanguageSelection = false;
    }

    const { reply, engine, sendMenuPdf, pdfPath, offerImages, bookingConfirmed, selectedOffer } =
      await this.aiResponder.generateHumanReply({
        phone,
        customerName: latestCustomer?.name,
        userMessage,
        preferredLanguage: latestCustomer?.preferredLanguage || ""
      });

    if (bookingConfirmed) {
      const guestName =
        latestCustomer?.name && latestCustomer.name !== "Guest" ? latestCustomer.name : "Customer";
      this.notifyOwner(
        "New Table Booking",
        `🍽️ *New Table Booking Alert*\nCustomer: *${guestName}* (+${phone})\nDetails: ${userMessage}`
      );
    } else if (selectedOffer) {
      const guestName =
        latestCustomer?.name && latestCustomer.name !== "Guest" ? latestCustomer.name : "Customer";
      this.notifyOwner(
        "Offer Selection",
        `🎁 *Offer/Combo Pick Alert*\nCustomer: *${guestName}* (+${phone})\nSelected: *${selectedOffer}*`
      );
    }

    const menuFileName = `${String(this.getSettings().restaurantName || "Menu").replace(/[^a-z0-9]+/gi, "_")}_Menu.pdf`;
    if (sendMenuPdf && pdfPath) {
      await this.sendDocument(chatId, pdfPath, {
        caption: reply,
        fileName: menuFileName
      });
    } else if (Array.isArray(offerImages) && offerImages.length > 0) {
      await this.sendOfferWithPhotos(chatId, reply, offerImages);
    } else {
      await this.sendDirect(chatId, reply);
    }
    this.store.appendConversation(phone, "assistant", reply);
    return { reply, engine: needsWelcome ? `welcome+${engine}` : engine };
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
    const settings = this.getSettings();
    if (!settings.autoReplyEnabled || this.status !== "ready") return [];

    const unread = await this.getRecentUnreadChats(maxAgeMinutes);
    const replied = [];
    for (const item of unread) {
      if (!item.lastMessage) continue;
      if (defaultConfig.isPhoneBlocked(item.phone, settings)) continue;
      if (this.inFlightPhones.has(item.phone)) continue;
      const atMs = item.at ? new Date(item.at).getTime() : 0;
      if (atMs && Date.now() - atMs < 15000) continue;

      await this.withPhoneLock(item.phone, async () => {
        if (!this.recentUnreplied.has(item.phone)) return;
        const customer = this.store.findCustomer(item.phone);
        if (customer?.optedOut) return;

        const { reply, engine } = await this.deliverAutoReply({
          chatId: item.chatId,
          customer,
          phone: item.phone,
          userMessage: item.lastMessage
        });
        this.rememberMessageId(item.msgId);
        this.recentUnreplied.delete(item.phone);
        this.store.addLog("chat", `Auto-replied (catchup) to ${item.name} (${item.phone}) via ${engine}`);
        replied.push({ phone: item.phone, chatId: item.chatId, userMessage: item.lastMessage, reply });
      });
    }
    return replied;
  }

  async replyLastUserMessage(rawPhone) {
    if (!this.client || this.status !== "ready") {
      throw new Error("WhatsApp is not connected yet");
    }
    const phone = this.store.normalizePhone(rawPhone);
    if (defaultConfig.isPhoneBlocked(phone, this.getSettings())) {
      throw new Error("This number is in your permanent Do-Not-Chat blocklist.");
    }
    const customer = this.store.findCustomer(phone);
    if (!customer) throw new Error("Customer not found");

    const history = this.store.getConversation(phone, 10);
    const lastMsg = [...history].reverse().find((m) => m.role === "user");
    if (!lastMsg) throw new Error("No customer message found to reply to");

    const targetChatId = normalizeJid(customer.chatId || phone, this.store.normalizePhone);
    this.store.updateCustomerFields(phone, { lastOwnerReplyAt: null, chatId: targetChatId });

    const { reply, engine, sendMenuPdf, pdfPath, offerImages } = await this.aiResponder.generateHumanReply({
      phone,
      customerName: customer.name,
      userMessage: lastMsg.text,
      preferredLanguage: customer.preferredLanguage || ""
    });
    const menuFileName = `${String(this.getSettings().restaurantName || "Menu").replace(/[^a-z0-9]+/gi, "_")}_Menu.pdf`;
    if (sendMenuPdf && pdfPath) {
      await this.sendDocument(targetChatId, pdfPath, {
        caption: reply,
        fileName: menuFileName
      });
    } else if (Array.isArray(offerImages) && offerImages.length > 0) {
      await this.sendOfferWithPhotos(targetChatId, reply, offerImages);
    } else {
      await this.sendDirect(targetChatId, reply);
    }
    this.recentUnreplied.delete(phone);
    this.store.appendConversation(phone, "assistant", reply);
    this.store.addLog("chat", `Replied to pending message from ${customer.name} (${phone}) via ${engine}`);
    return { phone, chatId: targetChatId, reply, engine };
  }

  async ensureHealthyConnection() {
    return Boolean(this.client && this.status === "ready");
  }

  notifyOwner(title, message) {
    const settings = this.getSettings();
    const rawOwner = String(settings.ownerAlertPhone || "").trim();
    if (!rawOwner || !message) return false;
    const ownerPhone = this.store.normalizePhone(rawOwner);
    if (!ownerPhone || defaultConfig.isPhoneBlocked(ownerPhone, settings)) return false;
    if (this.status !== "ready") return false;
    this.enqueueMessage({
      phone: ownerPhone,
      text: message,
      reason: `Owner Alert (${title || "Update"})`
    });
    return true;
  }

  async sendDirect(chatId, text) {
    if (!this.client || this.status !== "ready") {
      throw new Error("WhatsApp is not connected yet");
    }
    const targetJid = normalizeJid(chatId, this.store.normalizePhone);
    const sendKey = `${targetJid}::${text}`;
    this.pendingBotSends.add(sendKey);
    try {
      return await this.client.sendMessage(targetJid, { text });
    } finally {
      setTimeout(() => this.pendingBotSends.delete(sendKey), 2500);
    }
  }

  async sendDocument(chatId, filePath, { caption = "", fileName = "Menu.pdf", mimetype = "application/pdf" } = {}) {
    if (!this.client || this.status !== "ready") {
      throw new Error("WhatsApp is not connected yet");
    }
    const targetJid = normalizeJid(chatId, this.store.normalizePhone);
    const sendKey = `${targetJid}::${caption || fileName}`;
    this.pendingBotSends.add(sendKey);
    try {
      const buffer = fs.readFileSync(filePath);
      return await this.client.sendMessage(targetJid, {
        document: buffer,
        mimetype,
        fileName,
        caption
      });
    } finally {
      setTimeout(() => this.pendingBotSends.delete(sendKey), 4000);
    }
  }

  async sendOfferWithPhotos(chatId, captionText, images = []) {
    if (!this.client || this.status !== "ready") {
      throw new Error("WhatsApp is not connected yet");
    }
    const buffers = [];
    for (const item of (Array.isArray(images) ? images : []).slice(0, 4)) {
      const raw = typeof item === "string" ? item : String(item?.dataUrl || "");
      const m = raw.match(/^data:image\/[a-zA-Z0-9+.-]+;base64,(.+)$/i);
      if (m && m[1]) {
        buffers.push(Buffer.from(m[1], "base64"));
      }
    }
    if (buffers.length === 0) {
      return this.sendDirect(chatId, captionText);
    }

    const targetJid = normalizeJid(chatId, this.store.normalizePhone);
    const sendKey = `${targetJid}::${captionText}`;
    this.pendingBotSends.add(sendKey);
    try {
      await this.client.sendMessage(targetJid, {
        image: buffers[0],
        caption: captionText
      });
      for (let i = 1; i < buffers.length; i += 1) {
        await wait(350);
        await this.client.sendMessage(targetJid, { image: buffers[i] });
      }
    } finally {
      setTimeout(() => this.pendingBotSends.delete(sendKey), 4000);
    }
  }

  enqueueMessage({ phone, chatId: explicitChatId, text, images = [], reason = "automation", onSent, onError }) {
    if (defaultConfig.isPhoneBlocked(phone, this.getSettings())) {
      return false;
    }
    const customer = this.store.findCustomer(phone);
    const targetJid = normalizeJid(explicitChatId || customer?.chatId || phone, this.store.normalizePhone);
    if (!targetJid || !text) return false;
    this.queue.push({
      phone: this.store.normalizePhone(phone),
      chatId: targetJid,
      text,
      images: Array.isArray(images) ? images.slice(0, 4) : [],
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
          const customer = this.store.findCustomer(job.phone);
          if (defaultConfig.isPhoneBlocked(job.phone, this.getSettings())) {
            if (typeof job.onError === "function") await job.onError(new Error("Blocked number"));
            continue;
          }
          if (customer?.optedOut) {
            if (typeof job.onError === "function") await job.onError(new Error("Opted out"));
            continue;
          }

          if (Array.isArray(job.images) && job.images.length > 0) {
            await this.sendOfferWithPhotos(job.chatId, job.text, job.images);
          } else {
            await this.sendDirect(job.chatId, job.text);
          }
          if (typeof job.onSent === "function") {
            await job.onSent();
          }
          this.store.addLog("sent", `${job.reason} sent to ${job.phone}`);
        } catch (err) {
          if (typeof job.onError === "function") {
            await job.onError(err);
          }
          console.error(`[Queue send failed: ${job.phone}]`, err.message);
          this.store.addLog("error", `Failed sending ${job.reason} to ${job.phone}`, {
            error: err.message
          });
        }

        if (this.queue.length > 0) {
          const { minSendDelayMs, maxSendDelayMs } = this.getSettings();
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

const defaultWhatsappService = new WhatsAppService();
module.exports = defaultWhatsappService;
module.exports.WhatsAppService = WhatsAppService;
