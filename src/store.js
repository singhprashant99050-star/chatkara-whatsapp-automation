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

function normalizeCelebrationDate(raw) {
  const str = String(raw || "").trim();
  if (!str) return "";
  let m;
  if ((m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) {
    const mm = Number(m[2]);
    const dd = Number(m[3]);
    if (mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31) {
      return `${m[1]}-${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
    }
  }
  if ((m = str.match(/^(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{4}))?$/))) {
    const dd = Number(m[1]);
    const mm = Number(m[2]);
    if (mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31) {
      const mmdd = `${String(mm).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
      return m[3] ? `${m[3]}-${mmdd}` : mmdd;
    }
  }
  return "";
}

function getCelebrationMonthDay(raw) {
  const norm = normalizeCelebrationDate(raw);
  if (!norm) return null;
  const parts = norm.split("-");
  if (parts.length === 3) {
    return { month: Number(parts[1]), day: Number(parts[2]), mmdd: `${parts[1]}-${parts[2]}` };
  }
  if (parts.length === 2) {
    return { month: Number(parts[0]), day: Number(parts[1]), mmdd: `${parts[0]}-${parts[1]}` };
  }
  return null;
}

function getDaysUntilCelebration(rawDate, now = new Date()) {
  const md = getCelebrationMonthDay(rawDate);
  if (!md) return null;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let target = new Date(now.getFullYear(), md.month - 1, md.day);
  if (target < today) {
    target = new Date(now.getFullYear() + 1, md.month - 1, md.day);
  }
  const diffDays = Math.round((target.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
  return { daysUntil: diffDays, targetYear: target.getFullYear(), mmdd: md.mmdd };
}

function normalizeDietPreference(raw) {
  const val = String(raw || "").toLowerCase().trim();
  if (val === "veg" || val === "nonveg" || val === "both") return val;
  return "";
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

  function upsertCustomer({
    phone,
    name,
    source = "whatsapp",
    optedOut,
    chatId,
    birthday,
    anniversary,
    dietPreference
  }) {
    const normalized = normalizePhone(phone);
    if (!normalized) throw new Error("Valid phone number is required");

    const customers = listCustomers();
    const nowIso = new Date().toISOString();
    let customer = customers.find((c) => c.phone === normalized);
    const normBirthday = normalizeCelebrationDate(birthday);
    const normAnniversary = normalizeCelebrationDate(anniversary);
    const normDiet = normalizeDietPreference(dietPreference);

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
        birthday: normBirthday || "",
        anniversary: normAnniversary || "",
        dietPreference: normDiet || "",
        askedDishes: [],
        rating: null,
        feedbackAt: null,
        awaitingReviewRating: false,
        lastBirthdayWishYear: null,
        lastAnniversaryWishYear: null,
        lastLoyaltyVisitMilestone: 0,
        followupSentAt: null,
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
      if (normBirthday) customer.birthday = normBirthday;
      if (normAnniversary) customer.anniversary = normAnniversary;
      if (normDiet) customer.dietPreference = normDiet;
      if (typeof optedOut === "boolean") {
        customer.optedOut = optedOut;
      }
    }

    saveCustomers(customers);
    return customer;
  }

  function recordVisit({
    phone,
    name,
    source = "checkin",
    delayMinutes,
    birthday,
    anniversary,
    dietPreference
  }) {
    const settings = getSettings();
    const normalized = normalizePhone(phone);
    if (!normalized) throw new Error("Valid phone number is required");

    upsertCustomer({
      phone: normalized,
      name,
      source,
      birthday,
      anniversary,
      dietPreference
    });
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
    customer.awaitingReviewRating = false;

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

  function getCustomersBySegment(segment = "all", date = new Date()) {
    const seg = String(segment || "all").toLowerCase().trim();
    if (seg === "inactive") {
      const monthKey = getMonthKey(date);
      return listCustomers().filter((c) => {
        if (c.optedOut) return false;
        if (!c.lastVisitAt) return true;
        return getMonthKey(new Date(c.lastVisitAt)) !== monthKey;
      });
    }
    return listCustomers().filter((c) => {
      if (c.optedOut) return false;
      if (seg === "veg") return c.dietPreference === "veg";
      if (seg === "nonveg") return c.dietPreference === "nonveg";
      if (seg === "vip") return (c.visitCount || 0) >= 3;
      return true;
    });
  }

  function getUpcomingCelebrations(maxDaysAhead = 3, now = new Date()) {
    const limit = Math.max(0, Math.min(30, Number(maxDaysAhead ?? 3)));
    const matches = [];
    for (const c of listCustomers()) {
      if (c.optedOut) continue;
      if (c.birthday) {
        const info = getDaysUntilCelebration(c.birthday, now);
        if (info && info.daysUntil <= limit && Number(c.lastBirthdayWishYear || 0) !== info.targetYear) {
          matches.push({
            customer: c,
            kind: "birthday",
            daysUntil: info.daysUntil,
            targetYear: info.targetYear,
            mmdd: info.mmdd
          });
        }
      }
      if (c.anniversary) {
        const info = getDaysUntilCelebration(c.anniversary, now);
        if (info && info.daysUntil <= limit && Number(c.lastAnniversaryWishYear || 0) !== info.targetYear) {
          matches.push({
            customer: c,
            kind: "anniversary",
            daysUntil: info.daysUntil,
            targetYear: info.targetYear,
            mmdd: info.mmdd
          });
        }
      }
    }
    return matches;
  }

  function getInquiryFollowupCandidates(now = new Date()) {
    const nowMs = now.getTime();
    const minAgeMs = 24 * 60 * 60 * 1000;
    const maxAgeMs = 72 * 60 * 60 * 1000;
    return listCustomers().filter((c) => {
      if (c.optedOut) return false;
      if ((c.visitCount || 0) > 0) return false;
      if (c.followupSentAt) return false;
      if (!c.lastMessageAt) return false;
      const ageMs = nowMs - new Date(c.lastMessageAt).getTime();
      return ageMs >= minAgeMs && ageMs <= maxAgeMs;
    });
  }

  function recordCustomerInterest(phone, { dishNames = [], dietHint = "" } = {}) {
    const normalized = normalizePhone(phone);
    if (!normalized) return null;
    const customers = listCustomers();
    const idx = customers.findIndex((c) => c.phone === normalized);
    if (idx === -1) return null;

    const c = customers[idx];
    const cleanDishes = Array.isArray(dishNames)
      ? dishNames.map((d) => String(d || "").trim()).filter(Boolean).slice(0, 4)
      : [];
    const existing = Array.isArray(c.askedDishes) ? [...c.askedDishes] : [];
    for (const dish of cleanDishes) {
      if (!existing.includes(dish)) existing.unshift(dish);
    }
    c.askedDishes = existing.slice(0, 15);

    const hint = normalizeDietPreference(dietHint);
    if (hint) {
      if (!c.dietPreference) {
        c.dietPreference = hint;
      } else if (c.dietPreference !== hint && c.dietPreference !== "both" && hint !== "both") {
        c.dietPreference = "both";
      }
    }

    customers[idx] = c;
    saveCustomers(customers);
    return c;
  }

  function getAnalyticsSummary(now = new Date()) {
    const customers = listCustomers();
    const dishFreq = new Map();
    let vegCount = 0;
    let nonvegCount = 0;
    let vipCount = 0;
    let birthdayCount = 0;
    let anniversaryCount = 0;
    let ratingSum = 0;
    let ratedCount = 0;

    for (const c of customers) {
      if (!c.optedOut) {
        if (c.dietPreference === "veg") vegCount += 1;
        if (c.dietPreference === "nonveg") nonvegCount += 1;
        if ((c.visitCount || 0) >= 3) vipCount += 1;
      }
      if (c.birthday) birthdayCount += 1;
      if (c.anniversary) anniversaryCount += 1;
      if (typeof c.rating === "number" && c.rating >= 1 && c.rating <= 5) {
        ratingSum += c.rating;
        ratedCount += 1;
      }
      for (const dish of Array.isArray(c.askedDishes) ? c.askedDishes : []) {
        dishFreq.set(dish, (dishFreq.get(dish) || 0) + 1);
      }
    }

    const topDishes = Array.from(dishFreq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([name, count]) => ({ name, count }));

    const upcoming = getUpcomingCelebrations(7, now).map((item) => ({
      name: item.customer.name,
      phone: item.customer.phone,
      kind: item.kind,
      daysUntil: item.daysUntil,
      mmdd: item.mmdd
    }));

    return {
      segments: {
        total: customers.length,
        active: customers.filter((c) => !c.optedOut).length,
        veg: vegCount,
        nonveg: nonvegCount,
        vip: vipCount,
        withBirthday: birthdayCount,
        withAnniversary: anniversaryCount,
        ratedCount,
        avgRating: ratedCount > 0 ? Number((ratingSum / ratedCount).toFixed(1)) : null
      },
      topDishes,
      upcomingCelebrations: upcoming
    };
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
    getCustomersBySegment,
    getUpcomingCelebrations,
    getInquiryFollowupCandidates,
    recordCustomerInterest,
    getAnalyticsSummary,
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
