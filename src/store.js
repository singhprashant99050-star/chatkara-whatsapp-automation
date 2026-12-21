const fs = require("fs");
const path = require("path");
const { DATA_DIR, getSettings: defaultGetSettings } = require("./config");
const cloudStore = require("./cloudStore");

function sanitizeOfferImages(rawImages) {
  if (!Array.isArray(rawImages)) return [];
  const out = [];
  for (const item of rawImages.slice(0, 4)) {
    const dataUrl = typeof item === "string" ? item : String(item?.dataUrl || "");
    if (!/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(dataUrl)) {
      continue;
    }
    if (dataUrl.length > 2 * 1024 * 1024) continue;
    out.push({
      dataUrl,
      fileName: typeof item === "object" ? String(item.fileName || `offer_${out.length + 1}.jpg`).slice(0, 120) : `offer_${out.length + 1}.jpg`
    });
  }
  return out;
}

function getMonthKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

function createStore({ dataDir = DATA_DIR, cloudNamespace = "", getSettings = defaultGetSettings } = {}) {
  const CUSTOMERS_FILE = path.join(dataDir, "customers.json");
  const OFFERS_FILE = path.join(dataDir, "offers.json");
  const CONVERSATIONS_FILE = path.join(dataDir, "conversations.json");
  const LOGS_FILE = path.join(dataDir, "logs.json");

  function readJson(filePath, fallback) {
    if (!fs.existsSync(filePath)) return fallback;
    try {
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    } catch {
      return fallback;
    }
  }

  function writeJson(filePath, data) {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const tmpPath = `${filePath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf8");
    fs.renameSync(tmpPath, filePath);
    cloudStore.saveDataJson(path.basename(filePath), data, cloudNamespace);
  }

  function normalizePhone(rawPhone) {
    const digits = String(rawPhone || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits.length === 10) {
      const { defaultCountryCode } = getSettings();
      return `${defaultCountryCode}${digits}`;
    }
    if (digits.startsWith("0") && digits.length === 11) {
      const { defaultCountryCode } = getSettings();
      return `${defaultCountryCode}${digits.slice(1)}`;
    }
    return digits;
  }

  function toChatId(phone) {
    const normalized = normalizePhone(phone);
    return normalized ? `${normalized}@c.us` : "";
  }

  function listCustomers() {
    return readJson(CUSTOMERS_FILE, []);
  }

  function saveCustomers(customers) {
    writeJson(CUSTOMERS_FILE, customers);
  }

  function findCustomer(phone) {
    const normalized = normalizePhone(phone);
    return listCustomers().find((c) => c.phone === normalized) || null;
  }

  function upsertCustomer({ phone, name, source = "whatsapp", optedOut, chatId }) {
    const normalized = normalizePhone(phone);
    if (!normalized) throw new Error("Valid phone number is required");

    const customers = listCustomers();
    const nowIso = new Date().toISOString();
    let customer = customers.find((c) => c.phone === normalized);

    if (!customer) {
      customer = {
        phone: normalized,
        chatId: chatId || null,
        name: (name || "Guest").trim(),
        source,
        createdAt: nowIso,
        lastMessageAt: source === "whatsapp" ? nowIso : null,
        lastVisitAt: null,
        visitCount: 0,
        reviewDueAt: null,
        reviewSentAt: null,
        lastOfferIdSent: null,
        lastMonthReminderSent: null,
        lastOwnerReplyAt: null,
        optedOut: Boolean(optedOut)
      };
      customers.unshift(customer);
    } else {
      if (chatId) customer.chatId = chatId;
      if (name && name.trim() && (customer.name === "Guest" || source !== "whatsapp")) {
        customer.name = name.trim();
      }
      if (source === "whatsapp") {
        customer.lastMessageAt = nowIso;
      }
      if (typeof optedOut === "boolean") {
        customer.optedOut = optedOut;
      }
    }

    saveCustomers(customers);
    return customer;
  }

  function recordVisit({ phone, name, source = "checkin", delayMinutes }) {
    const settings = getSettings();
    const normalized = normalizePhone(phone);
    if (!normalized) throw new Error("Valid phone number is required");

    upsertCustomer({ phone: normalized, name, source });
    const customers = listCustomers();
    const customer = customers.find((c) => c.phone === normalized);

    const now = new Date();
    const waitMins =
      typeof delayMinutes === "number" && delayMinutes >= 0
        ? delayMinutes
        : settings.reviewDelayMinutes;

    customer.lastVisitAt = now.toISOString();
    customer.visitCount = (customer.visitCount || 0) + 1;
    customer.reviewDueAt = new Date(now.getTime() + waitMins * 60 * 1000).toISOString();
    customer.reviewSentAt = null;

    saveCustomers(customers);
    return customer;
  }

  function updateCustomerFields(phone, patch) {
    const normalized = normalizePhone(phone);
    const customers = listCustomers();
    const idx = customers.findIndex((c) => c.phone === normalized);
    if (idx === -1) return null;
    customers[idx] = { ...customers[idx], ...patch };
    saveCustomers(customers);
    return customers[idx];
  }

  function getDueReviewCustomers(now = new Date()) {
    const nowMs = now.getTime();
    return listCustomers().filter(
      (c) =>
        !c.optedOut &&
        c.reviewDueAt &&
        !c.reviewSentAt &&
        new Date(c.reviewDueAt).getTime() <= nowMs
    );
  }

  function getInactiveCustomersForMonth(date = new Date()) {
    const monthKey = getMonthKey(date);
    return listCustomers().filter((c) => {
      if (c.optedOut) return false;
      if (c.lastMonthReminderSent === monthKey) return false;
      if (!c.lastVisitAt) return true;
      return getMonthKey(new Date(c.lastVisitAt)) !== monthKey;
    });
  }

  function listOffers() {
    return readJson(OFFERS_FILE, []);
  }

  function createOffer({ title, message, validUntil, images = [] }) {
    const offers = listOffers();
    const offer = {
      id: `offer_${Date.now()}`,
      title: String(title || "Special Offer").trim(),
      message: String(message || "").trim(),
      validUntil: validUntil || "",
      images: sanitizeOfferImages(images),
      active: true,
      createdAt: new Date().toISOString(),
      sentCount: 0
    };
    offers.unshift(offer);
    writeJson(OFFERS_FILE, offers);
    return offer;
  }

  function updateOffer(id, patch) {
    const offers = listOffers();
    const idx = offers.findIndex((o) => o.id === id);
    if (idx === -1) return null;
    const nextPatch = { ...(patch || {}) };
    if (Array.isArray(nextPatch.images)) {
      nextPatch.images = sanitizeOfferImages(nextPatch.images);
    }
    offers[idx] = { ...offers[idx], ...nextPatch };
    writeJson(OFFERS_FILE, offers);
    return offers[idx];
  }

  function deleteOffer(id) {
    const offers = listOffers();
    const next = offers.filter((o) => o.id !== id);
    if (next.length === offers.length) return false;
    writeJson(OFFERS_FILE, next);
    return true;
  }

  function getActiveOffer() {
    return listOffers().find((o) => o.active) || null;
  }

  function getConversation(phone, limit = 12) {
    const normalized = normalizePhone(phone);
    const all = readJson(CONVERSATIONS_FILE, {});
    const history = all[normalized] || [];
    return history.slice(-limit);
  }

  function appendConversation(phone, role, text) {
    const normalized = normalizePhone(phone);
    if (!normalized) return;
    const all = readJson(CONVERSATIONS_FILE, {});
    const history = all[normalized] || [];
    history.push({ role, text: String(text || "").slice(0, 1200), at: new Date().toISOString() });
    all[normalized] = history.slice(-20);
    writeJson(CONVERSATIONS_FILE, all);
  }

  function addLog(type, summary, details = {}) {
    const logs = readJson(LOGS_FILE, []);
    logs.unshift({
      id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type,
      summary,
      details,
      at: new Date().toISOString()
    });
    writeJson(LOGS_FILE, logs.slice(0, 150));
  }

  function listLogs(limit = 50) {
    return readJson(LOGS_FILE, []).slice(0, limit);
  }

  return {
    normalizePhone,
    toChatId,
    getMonthKey,
    listCustomers,
    findCustomer,
    upsertCustomer,
    recordVisit,
    updateCustomerFields,
    getDueReviewCustomers,
    getInactiveCustomersForMonth,
    listOffers,
    createOffer,
    updateOffer,
    deleteOffer,
    getActiveOffer,
    getConversation,
    appendConversation,
    addLog,
    listLogs
  };
}

const defaultStore = createStore({ dataDir: DATA_DIR, cloudNamespace: "", getSettings: defaultGetSettings });

module.exports = {
  ...defaultStore,
  createStore,
  sanitizeOfferImages
};
