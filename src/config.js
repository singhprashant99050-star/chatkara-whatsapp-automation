const fs = require("fs");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const cloudStore = require("./cloudStore");

const DATA_DIR = path.join(__dirname, "..", "data");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");

const MAX_BLOCKED_NUMBERS = 20;
const DEFAULT_BLOCKED_NUMBERS = ["919431305529", "917979068193"];

function normalizeBlockedPhone(raw, defaultCountryCode = "91") {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `${defaultCountryCode}${digits}`;
  if (digits.startsWith("0") && digits.length === 11) return `${defaultCountryCode}${digits.slice(1)}`;
  return digits;
}

function normalizeBlockedNumbers(raw, defaultCountryCode = "91", { max = MAX_BLOCKED_NUMBERS, strict = false } = {}) {
  const list = Array.isArray(raw)
    ? raw
    : String(raw || "")
        .split(/[\n,;]+/)
        .map((s) => s.trim())
        .filter(Boolean);
  const out = [];
  const seen = new Set();
  for (const item of list) {
    const norm = normalizeBlockedPhone(item, defaultCountryCode);
    if (!norm || norm.length < 7 || seen.has(norm)) continue;
    seen.add(norm);
    out.push(norm);
    if (!strict && out.length >= max) break;
  }
  if (strict && out.length > max) {
    throw new Error(`Maximum ${max} blocked numbers allowed (you entered ${out.length}).`);
  }
  return out;
}

function isPhoneBlocked(rawPhone, settings = {}) {
  const blockedList = normalizeBlockedNumbers(
    Array.isArray(settings?.blockedNumbers) ? settings.blockedNumbers : DEFAULT_BLOCKED_NUMBERS,
    settings?.defaultCountryCode || "91"
  );
  if (!blockedList.length) return false;
  const digits = normalizeBlockedPhone(rawPhone, settings?.defaultCountryCode || "91");
  if (!digits) return false;
  const tail10 = digits.length >= 10 ? digits.slice(-10) : digits;
  return blockedList.some((b) => {
    const bTail10 = b.length >= 10 ? b.slice(-10) : b;
    return b === digits || (tail10.length === 10 && bTail10 === tail10);
  });
}

const DEFAULT_SETTINGS = {
  restaurantName: process.env.RESTAURANT_NAME || "CHATKARA",
  restaurantHours: process.env.RESTAURANT_HOURS || "11:00 AM - 11:00 PM (Mon-Sun)",
  restaurantLocation:
    process.env.RESTAURANT_LOCATION ||
    "Ground Floor, Plot No. 232, Rauniyar City Centre, Kishori Yadav Chowk, Ratu Road, Ranchi - 834001 | Google Maps: https://maps.app.goo.gl/gXihnw9M83gCi8Ze7",
  restaurantPhone: process.env.RESTAURANT_PHONE || "09308753934",
  googleReviewUrl:
    process.env.GOOGLE_REVIEW_URL || "https://g.page/r/YOUR_GOOGLE_REVIEW_LINK/review",
  aiProvider: (process.env.AI_PROVIDER || "gemini").toLowerCase(),
  geminiApiKey: process.env.GEMINI_API_KEY || "",
  geminiModel: process.env.GEMINI_MODEL || "gemini-3.8-flash",
  groqApiKey: process.env.GROQ_API_KEY || "",
  groqModel: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
  reviewDelayMinutes: Number(process.env.REVIEW_DELAY_MINUTES || 5),
  defaultCountryCode: process.env.DEFAULT_COUNTRY_CODE || "91",
  minSendDelayMs: Number(process.env.MIN_SEND_DELAY_MS || 7000),
  maxSendDelayMs: Number(process.env.MAX_SEND_DELAY_MS || 14000),
  autoReplyEnabled: true,
  dashboardPassword: process.env.DASHBOARD_PASSWORD || "Prashant@123",
  welcomeOnVisit: true,
  ownerTakeoverCooldownMinutes: 30,
  monthEndReminderHour: 11,
  ownerAlertPhone: process.env.OWNER_ALERT_PHONE || "",
  celebrationAdvanceDays: Number(process.env.CELEBRATION_ADVANCE_DAYS || 3),
  loyaltyMilestoneEvery: Number(process.env.LOYALTY_MILESTONE_EVERY || 5),
  smartReviewGateEnabled: true,
  inquiryFollowupEnabled: true,
  missedCallWebhookKey: process.env.MISSED_CALL_WEBHOOK_KEY || "",
  birthdayAdvanceMessageTemplate:
    "🎂 *Advance Happy Birthday, {name}!* 🎉\n\nYour special day is {daysText}! Celebrate at *{restaurant}* and enjoy *15% OFF* on your birthday treat or family dinner! 🍽️✨\n\nReply right here to reserve your table!",
  anniversaryAdvanceMessageTemplate:
    "💐 *Advance Happy Anniversary, {name}!* ❤️\n\nYour special day is {daysText}! Make it unforgettable at *{restaurant}* with *15% OFF* on your celebration dinner! 🍽️✨\n\nReply right here to book your table!",
  loyaltyRewardMessageTemplate:
    "🏆 *VIP Loyalty Reward!* Thank you for your *{visits}th visit* at *{restaurant}*, {name}! 🥳\n\nEnjoy a *FREE Dessert or 15% OFF* on your next order/visit — just show this message at the counter! 🍰✨",
  blockedNumbers: normalizeBlockedNumbers(
    process.env.BLOCKED_NUMBERS
      ? `${DEFAULT_BLOCKED_NUMBERS.join(",")},${process.env.BLOCKED_NUMBERS}`
      : DEFAULT_BLOCKED_NUMBERS
  ),
  reviewMessageTemplate:
    "Welcome to *{restaurant}* restaurant, {name}! 😊🍽️\n\nHumare saath judne ke liye dil se shukriya — umeed hai aapko humara swaad aur service bahut pasand aayi hogi! ✨\n\n⭐ Agar aapko humara khana accha laga, toh apna pyara sa Google Review zaroor share karein:\n{reviewUrl}\n\nTeam *{restaurant}* ❤️",
  monthEndMessageTemplate:
    "Hi {name}! 😊 Is mahine *{restaurant}* mein aapki kami khal rahi hai!\n\n{offerLine}Jald aaiye ya yahin message karke apni pasand ka table ya order book karein! 🍛✨"
};

const LEGACY_REVIEW_TEMPLATES = [
  "Hi {name}! 🙏 Thank you for dining with *{restaurant}*! We hope you loved the food. 😊\n\nIf you have 30 seconds, we'd really appreciate a quick Google Review:\n{reviewUrl}\n\nHope to see you again soon! 🍽️",
  "Warm welcome to *{restaurant}*, {name}! 🍽️✨\n\nThank you for checking in with us at Ratu Road, Ranchi — we're thrilled to serve you today! 😊\nReply *\"Menu\"* anytime right here to get our full menu PDF, or ask for chef specials & offers.\n\n⭐ If you enjoyed your experience, please spare 20 seconds to share your Google Review:\n{reviewUrl}\n\nWarm regards,\nTeam *{restaurant}*",
  "Welcome to *{restaurant}*, {name}! 😊🍽️\n\nRatu Road, Ranchi mein aane ke liye dil se shukriya — umeed hai aapko humara swaad aur service bahut pasand aayi hogi! ✨\n\n⭐ Agar aapko humara khana accha laga, toh 20 second nikaal kar apna Google Review zaroor share karein:\n{reviewUrl}\n\nWarm regards,\nTeam *{restaurant}* ❤️"
];

function createConfig({ dataDir = DATA_DIR, cloudNamespace = "", defaultOverrides = {} } = {}) {
  const settingsFile = path.join(dataDir, "settings.json");
  const baseDefaults = { ...DEFAULT_SETTINGS, ...(defaultOverrides || {}) };

  function ensureDir() {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
  }

  function getSettings() {
    ensureDir();
    if (!fs.existsSync(settingsFile)) {
      fs.writeFileSync(settingsFile, JSON.stringify(baseDefaults, null, 2), "utf8");
      return { ...baseDefaults };
    }
    try {
      const saved = JSON.parse(fs.readFileSync(settingsFile, "utf8"));
      const merged = { ...baseDefaults, ...saved };
      if (!Array.isArray(saved.blockedNumbers)) {
        merged.blockedNumbers = [...baseDefaults.blockedNumbers];
      } else {
        merged.blockedNumbers = normalizeBlockedNumbers(
          saved.blockedNumbers,
          merged.defaultCountryCode || "91"
        );
      }
      if (!cloudNamespace && LEGACY_REVIEW_TEMPLATES.includes(saved.reviewMessageTemplate)) {
        merged.reviewMessageTemplate = baseDefaults.reviewMessageTemplate;
      }
      if (merged.geminiModel === "gemini-3.8-flash" || merged.geminiModel === "gemini-3.5-flash-lite") {
        merged.geminiModel = "gemini-2.5-flash-lite";
      }
      return merged;
    } catch {
      return { ...baseDefaults };
    }
  }

  function updateSettings(patch) {
    const current = getSettings();
    const next = { ...current, ...(patch || {}) };
    ensureDir();
    fs.writeFileSync(settingsFile, JSON.stringify(next, null, 2), "utf8");
    cloudStore.saveDataJson("settings.json", next, cloudNamespace);
    return next;
  }

  return { DATA_DIR: dataDir, getSettings, updateSettings };
}

const mainConfig = createConfig({ dataDir: DATA_DIR, cloudNamespace: "" });
const { getSettings, updateSettings } = mainConfig;

function detectBrowserExecutable() {
  const envPath = process.env.CHROME_PATH || process.env.PUPPETEER_EXECUTABLE_PATH;
  if (envPath && fs.existsSync(envPath)) {
    return envPath;
  }
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/google-chrome"
  ];
  return candidates.find((p) => fs.existsSync(p)) || undefined;
}

module.exports = {
  DATA_DIR,
  PORT: Number(process.env.PORT || 3000),
  MAX_BLOCKED_NUMBERS,
  getSettings,
  updateSettings,
  detectBrowserExecutable,
  createConfig,
  normalizeBlockedNumbers,
  isPhoneBlocked
};
