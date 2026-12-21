const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const mainConfig = require("./config");
const cloudStore = require("./cloudStore");
const { createStore } = require("./store");
const { createMenuLoader } = require("./menuLoader");
const { createAiResponder } = require("./aiResponder");
const { WhatsAppService } = require("./whatsappClient");
const { createScheduler } = require("./scheduler");

const BUSINESSES_FILE = path.join(mainConfig.DATA_DIR, "businesses.json");
const BUSINESSES_DATA_ROOT = path.join(mainConfig.DATA_DIR, "businesses");
const AUTH_DATA_ROOT = path.join(__dirname, "..", ".wwebjs_auth");

const runtimes = new Map();
let globalSkipWhatsApp = false;

function readBusinessesList() {
  if (!fs.existsSync(BUSINESSES_FILE)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(BUSINESSES_FILE, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBusinessesList(list) {
  if (!fs.existsSync(mainConfig.DATA_DIR)) {
    fs.mkdirSync(mainConfig.DATA_DIR, { recursive: true });
  }
  const tmp = `${BUSINESSES_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2), "utf8");
  fs.renameSync(tmp, BUSINESSES_FILE);
  cloudStore.saveDataJson("businesses.json", list, "");
  return list;
}

function makeBusinessId(name, existingIds = new Set()) {
  const base =
    String(name || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 28) || "biz";
  if (!existingIds.has(base)) return base;
  let idx = 2;
  while (existingIds.has(`${base}-${idx}`)) idx += 1;
  return `${base}-${idx}`;
}

function generatePasscode() {
  return crypto.randomBytes(3).toString("hex").toUpperCase();
}

function getBusinessRecord(id) {
  const target = String(id || "").trim();
  if (!target) return null;
  return readBusinessesList().find((b) => b.id === target) || null;
}

function buildTenantRuntime(biz) {
  const id = biz.id;
  const dataDir = path.join(BUSINESSES_DATA_ROOT, id);
  const cloudNamespace = `biz:${id}`;
  const authId = `biz-${id}`;
  const authDir = path.join(AUTH_DATA_ROOT, `baileys-${authId}`);
  const contactsFile = "contacts.json";
  const mainSettings = mainConfig.getSettings();

  const config = mainConfig.createConfig({
    dataDir,
    cloudNamespace,
    defaultOverrides: {
      isBusinessTenant: true,
      restaurantName: biz.name,
      businessType: biz.businessType || "business",
      restaurantHours: biz.hours || "10:00 AM - 9:00 PM (Mon-Sun)",
      restaurantLocation: biz.location || "",
      restaurantPhone: biz.phone || "",
      googleReviewUrl: biz.googleReviewUrl || "",
      aiProvider: mainSettings.aiProvider || "gemini",
      geminiApiKey: mainSettings.geminiApiKey || "",
      geminiModel: mainSettings.geminiModel || "gemini-2.5-flash-lite",
      groqApiKey: mainSettings.groqApiKey || "",
      groqModel: mainSettings.groqModel || "llama-3.3-70b-versatile",
      reviewMessageTemplate:
        "Welcome to *{restaurant}*, {name}! 😊✨\n\nHumare saath judne ke liye dil se shukriya — umeed hai aapko humari service bahut pasand aayi hogi! 🙏\n\n⭐ Agar aapko humara experience accha laga, toh apna pyara sa Google Review zaroor share karein:\n{reviewUrl}\n\nTeam *{restaurant}* ❤️",
      monthEndMessageTemplate:
        "Hi {name}! 😊 Is mahine *{restaurant}* mein aapka intezaar raha!\n\n{offerLine}Jald visit karein ya yahin reply karke booking/order confirm karein! ✨"
    }
  });

  const store = createStore({
    dataDir,
    cloudNamespace,
    getSettings: config.getSettings
  });

  const menuLoader = createMenuLoader({
    dataDir,
    cloudNamespace,
    useStaticMenu: false
  });

  const aiResponder = createAiResponder({
    getSettings: config.getSettings,
    store,
    menuLoader
  });

  const whatsapp = new WhatsAppService({
    authId,
    authDir,
    dataDir,
    cloudNamespace,
    contactsFile,
    getSettings: config.getSettings,
    store,
    aiResponder
  });

  const scheduler = createScheduler({
    getSettings: config.getSettings,
    store,
    whatsapp
  });

  return {
    id,
    dataDir,
    cloudNamespace,
    authId,
    authDir,
    config,
    getSettings: config.getSettings,
    updateSettings: config.updateSettings,
    store,
    menuLoader,
    aiResponder,
    whatsapp,
    scheduler,
    restoredPromise: null,
    started: false
  };
}

async function ensureTenantRuntime(id, { startServices = false } = {}) {
  const biz = getBusinessRecord(id);
  if (!biz) return null;

  let rt = runtimes.get(id);
  if (!rt) {
    rt = buildTenantRuntime(biz);
    runtimes.set(id, rt);
  }
  if (!rt.restoredPromise) {
    rt.restoredPromise = cloudStore.restoreAppData(rt.dataDir, rt.cloudNamespace).catch((err) => {
      console.error(`[Tenant restore error: ${id}]`, err?.message || err);
    });
  }
  await rt.restoredPromise;

  if (startServices && !rt.started) {
    rt.started = true;
    rt.scheduler.startSchedulers();
    if (!globalSkipWhatsApp) {
      rt.whatsapp.start();
    }
  }
  return rt;
}

async function initAllTenants({ skipWhatsApp = false } = {}) {
  globalSkipWhatsApp = Boolean(skipWhatsApp);
  const list = readBusinessesList();
  for (const biz of list) {
    if (biz && biz.id && biz.active !== false) {
      try {
        await ensureTenantRuntime(biz.id, { startServices: true });
      } catch (err) {
        console.error(`[Tenant init failed: ${biz.id}]`, err?.message || err);
      }
    }
  }
  return list;
}

async function createBusiness(payload = {}) {
  const name = String(payload.name || "").trim();
  if (!name) {
    throw new Error("Business name is required.");
  }

  const list = readBusinessesList();
  const existingIds = new Set(list.map((b) => b.id));
  const id = makeBusinessId(payload.slug || name, existingIds);
  const rawPass = String(payload.ownerPasscode || "").trim();
  const ownerPasscode = rawPass.length >= 4 ? rawPass : generatePasscode();

  const record = {
    id,
    name,
    businessType: String(payload.businessType || "Restaurant / Cafe").trim(),
    location: String(payload.location || "").trim(),
    phone: String(payload.phone || "").trim(),
    hours: String(payload.hours || "10:00 AM - 10:00 PM (Mon-Sun)").trim(),
    googleReviewUrl: String(payload.googleReviewUrl || "").trim(),
    ownerPasscode,
    active: true,
    createdAt: new Date().toISOString()
  };

  list.push(record);
  writeBusinessesList(list);

  const rt = await ensureTenantRuntime(id, { startServices: false });
  rt.updateSettings({
    isBusinessTenant: true,
    restaurantName: record.name,
    businessType: record.businessType,
    restaurantLocation: record.location,
    restaurantPhone: record.phone,
    restaurantHours: record.hours,
    googleReviewUrl: record.googleReviewUrl,
    customWelcomeMessage: String(payload.customWelcomeMessage || "").trim()
  });

  if (payload.catalogText && String(payload.catalogText).trim()) {
    rt.menuLoader.saveCatalogText(payload.catalogText);
  }

  if (!rt.started) {
    rt.started = true;
    rt.scheduler.startSchedulers();
    if (!globalSkipWhatsApp && payload.autoStartWhatsApp !== false) {
      rt.whatsapp.start();
    }
  }

  return getBusinessSummary(record, rt);
}

async function deleteBusiness(id) {
  const list = readBusinessesList();
  const idx = list.findIndex((b) => b.id === id);
  if (idx === -1) return false;

  const rt = runtimes.get(id);
  if (rt) {
    try {
      if (typeof rt.scheduler?.stopSchedulers === "function") {
        rt.scheduler.stopSchedulers();
      }
      await rt.whatsapp.stop({ clearSession: true });
    } catch (err) {
      console.error(`[Tenant stop failed: ${id}]`, err?.message || err);
    }
    runtimes.delete(id);
  }

  const tenantDataDir = path.join(BUSINESSES_DATA_ROOT, id);
  if (fs.existsSync(tenantDataDir)) {
    fs.rmSync(tenantDataDir, { recursive: true, force: true, maxRetries: 4, retryDelay: 150 });
  }
  await cloudStore.deleteCloudNamespaceData(`biz:${id}`).catch(() => {});
  await cloudStore.clearCloudAuth(`biz-${id}`).catch(() => {});

  list.splice(idx, 1);
  writeBusinessesList(list);
  return true;
}

function verifyBusinessPasscode(id, candidate) {
  const record = getBusinessRecord(id);
  if (!record || record.active === false) return false;
  const expected = Buffer.from(String(record.ownerPasscode || ""), "utf8");
  const actual = Buffer.from(String(candidate || "").trim(), "utf8");
  if (!expected.length || expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

function getBusinessSummary(record, runtimeOverride = null) {
  const rt = runtimeOverride || runtimes.get(record.id);
  const waStatus = rt ? rt.whatsapp.getStatus() : { status: "stopped", connectedPhone: null };
  const customersCount = rt ? rt.store.listCustomers().length : 0;
  const offersCount = rt ? rt.store.listOffers().length : 0;
  const menuCount = rt ? rt.menuLoader.getMenuSummary().totalDishes : 0;

  return {
    ...record,
    whatsappStatus: waStatus.status,
    connectedPhone: waStatus.connectedPhone || null,
    customersCount,
    offersCount,
    menuCount
  };
}

function listBusinessesWithSummary() {
  return readBusinessesList().map((rec) => getBusinessSummary(rec));
}

function syncBusinessMetadataFromSettings(id, settings) {
  const list = readBusinessesList();
  const idx = list.findIndex((b) => b.id === id);
  if (idx === -1) return;
  list[idx] = {
    ...list[idx],
    name: settings.restaurantName || list[idx].name,
    businessType: settings.businessType || list[idx].businessType,
    location: settings.restaurantLocation !== undefined ? settings.restaurantLocation : list[idx].location,
    phone: settings.restaurantPhone !== undefined ? settings.restaurantPhone : list[idx].phone,
    hours: settings.restaurantHours || list[idx].hours,
    googleReviewUrl: settings.googleReviewUrl !== undefined ? settings.googleReviewUrl : list[idx].googleReviewUrl
  };
  writeBusinessesList(list);
}

module.exports = {
  readBusinessesList,
  getBusinessRecord,
  ensureTenantRuntime,
  initAllTenants,
  createBusiness,
  deleteBusiness,
  verifyBusinessPasscode,
  getBusinessSummary,
  listBusinessesWithSummary,
  syncBusinessMetadataFromSettings
};
