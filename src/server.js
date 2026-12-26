const path = require("path");
const express = require("express");
const QRCode = require("qrcode");
const { PORT, DATA_DIR, getSettings, updateSettings, normalizeBlockedNumbers } = require("./config");
const cloudStore = require("./cloudStore");
const mainStore = require("./store");
const mainMenuLoader = require("./menuLoader");
const mainAiResponder = require("./aiResponder");
const whatsapp = require("./whatsappClient");
const { setupAuthRoutes, refreshAuthCookie, getSession } = require("./authMiddleware");
const mainScheduler = require("./scheduler");
const tenantManager = require("./tenantManager");

const app = express();
app.use(express.json({ limit: "25mb" }));
const publicDir = path.join(__dirname, "..", "public");

setupAuthRoutes(app, publicDir, {
  allowPublicCheckin: true,
  verifyBusinessPasscode: tenantManager.verifyBusinessPasscode,
  isBusinessActive: (id) => {
    const rec = tenantManager.getBusinessRecord(id);
    return Boolean(rec && rec.active !== false);
  }
});

app.use(
  express.static(publicDir, {
    etag: false,
    lastModified: false,
    setHeaders: (res) => {
      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    }
  })
);

app.get("/checkin", (_req, res) => {
  res.sendFile(path.join(publicDir, "checkin.html"));
});

app.get("/businesses", (_req, res) => {
  res.sendFile(path.join(publicDir, "businesses.html"));
});

app.get("/b/:id", async (req, res) => {
  const id = String(req.params.id || "").trim();
  const biz = tenantManager.getBusinessRecord(id);
  if (!biz) {
    return res.status(404).send("Business workspace not found.");
  }
  await tenantManager.ensureTenantRuntime(id, { startServices: true });
  return res.sendFile(path.join(publicDir, "index.html"));
});

app.get("/b/:id/checkin", (req, res) => {
  const id = String(req.params.id || "").trim();
  const biz = tenantManager.getBusinessRecord(id);
  if (!biz) {
    return res.status(404).send("Business check-in page not found.");
  }
  return res.sendFile(path.join(publicDir, "checkin.html"));
});

app.get("/api/businesses/:id/public-info", (req, res) => {
  const biz = tenantManager.getBusinessRecord(req.params.id);
  if (!biz) {
    return res.status(404).json({ ok: false, error: "Business not found" });
  }
  return res.json({
    ok: true,
    business: {
      id: biz.id,
      name: biz.name,
      businessType: biz.businessType || "Business",
      location: biz.location || "",
      hours: biz.hours || ""
    }
  });
});

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
    whatsapp: whatsapp.getStatus().status,
    businessesCount: tenantManager.readBusinessesList().length,
    uptimeSec: Math.round(process.uptime())
  });
});

function createTenantApiRouter(getContextFn) {
  const router = express.Router({ mergeParams: true });

  router.get("/status", (req, res) => {
    const ctx = getContextFn(req);
    const settings = ctx.getSettings();
    const customers = ctx.store.listCustomers();
    const offers = ctx.store.listOffers();
    const menu = ctx.menuLoader.getMenuSummary();
    const wa = ctx.whatsapp.getStatus();

    res.json({
      isBusinessTenant: Boolean(ctx.isTenant),
      businessId: ctx.id || null,
      businessName: settings.restaurantName,
      businessType: settings.businessType || "Restaurant",
      whatsapp: wa,
      stats: {
        totalCustomers: customers.length,
        activeCustomers: customers.filter((c) => !c.optedOut).length,
        pendingReviews: customers.filter((c) => c.reviewDueAt && !c.reviewSentAt).length,
        reviewsSent: customers.filter((c) => Boolean(c.reviewSentAt)).length,
        totalOffers: offers.length,
        totalDishes: menu.totalDishes
      },
      analytics: typeof ctx.store.getAnalyticsSummary === "function" ? ctx.store.getAnalyticsSummary() : null,
      aiConfigured: Boolean(
        (settings.aiProvider === "gemini" && settings.geminiApiKey) ||
          (settings.aiProvider === "groq" && settings.groqApiKey)
      ),
      aiProvider: settings.aiProvider,
      autoReplyEnabled: settings.autoReplyEnabled !== false,
      cloudPersistenceEnabled: cloudStore.isCloudEnabled()
    });
  });

  router.get("/customers", (req, res) => {
    const ctx = getContextFn(req);
    res.json({ customers: ctx.store.listCustomers() });
  });

  router.post("/visits", (req, res) => {
    try {
      const ctx = getContextFn(req);
      const { phone, name, source, delayMinutes, sendReviewNow, birthday, anniversary, dietPreference } = req.body || {};
      const settings = ctx.getSettings();
      const waitMins = sendReviewNow
        ? 0
        : typeof delayMinutes === "number"
        ? delayMinutes
        : Number(settings.reviewDelayMinutes || 5);
      const customer = ctx.store.recordVisit({
        phone,
        name,
        source: source || "checkin",
        delayMinutes: waitMins,
        birthday,
        anniversary,
        dietPreference
      });
      ctx.store.addLog(
        "visit",
        `Visit logged for ${customer.name} (${customer.phone}) via ${customer.source} — immediate welcome queued & review scheduled in ${waitMins} min(s)`
      );

      const waStatus = ctx.whatsapp.getStatus().status;
      const needsCheckinWelcome = !customer?.welcomeSentAt || Number(customer?.welcomeVersion || 0) < 5;
      if (
        !sendReviewNow &&
        needsCheckinWelcome &&
        settings.welcomeOnVisit !== false &&
        waStatus !== "stopped" &&
        waStatus !== "disconnected"
      ) {
        const welcomeText = ctx.aiResponder.buildIncomingWelcomeMessage(customer.name);
        ctx.whatsapp.enqueueMessage({
          phone: customer.phone,
          chatId: customer.chatId || undefined,
          text: welcomeText,
          reason: "Check-in Welcome Message",
          onSent: () => {
            ctx.store.updateCustomerFields(customer.phone, {
              welcomeSentAt: new Date().toISOString(),
              welcomeVersion: 5,
              offerVersionSent: null
            });
          }
        });
      }

      if (typeof ctx.scheduler.processLoyaltyReward === "function") {
        ctx.scheduler.processLoyaltyReward(customer);
      }

      if (sendReviewNow) {
        ctx.scheduler.processDueReviews();
      } else {
        ctx.scheduler.scheduleExactReviewCheck(waitMins);
      }

      res.json({ ok: true, customer });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.post("/customers/import", (req, res) => {
    try {
      const ctx = getContextFn(req);
      const rows = Array.isArray(req.body?.customers) ? req.body.customers : [];
      let imported = 0;
      for (const row of rows) {
        if (!row?.phone) continue;
        ctx.store.upsertCustomer({ phone: row.phone, name: row.name || "Guest", source: "import" });
        imported += 1;
      }
      ctx.store.addLog("import", `Imported ${imported} customer(s)`);
      res.json({ ok: true, imported });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.get("/offers", (req, res) => {
    const ctx = getContextFn(req);
    res.json({ offers: ctx.store.listOffers() });
  });

  router.post("/offers", (req, res) => {
    try {
      const ctx = getContextFn(req);
      const { title, message, validUntil, images, sendNow, segment } = req.body || {};
      if (!title || !message) {
        return res.status(400).json({ ok: false, error: "Title and message are required." });
      }
      const offer = ctx.store.createOffer({ title, message, validUntil, images });
      ctx.store.addLog("offer", `Created offer "${offer.title}" (${offer.images?.length || 0} photo(s))`);

      let broadcast = null;
      if (sendNow) {
        broadcast = ctx.scheduler.broadcastOfferToAll(offer.id, segment || "all");
      }

      res.json({ ok: true, offer, broadcast });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.post("/offers/:offerId/broadcast", (req, res) => {
    try {
      const ctx = getContextFn(req);
      const segment = req.body?.segment || "all";
      const result = ctx.scheduler.broadcastOfferToAll(req.params.offerId, segment);
      res.json({ ok: true, ...result });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.patch("/offers/:offerId", (req, res) => {
    const ctx = getContextFn(req);
    const updated = ctx.store.updateOffer(req.params.offerId, req.body || {});
    if (!updated) return res.status(404).json({ ok: false, error: "Offer not found" });
    res.json({ ok: true, offer: updated });
  });

  router.delete("/offers/:offerId", (req, res) => {
    const ctx = getContextFn(req);
    const removed = ctx.store.deleteOffer(req.params.offerId);
    if (!removed) return res.status(404).json({ ok: false, error: "Offer not found" });
    ctx.store.addLog("offer", `Deleted offer ${req.params.offerId}`);
    res.json({ ok: true });
  });

  router.get("/reminders/month-end/preview", (req, res) => {
    const ctx = getContextFn(req);
    res.json({ ok: true, ...ctx.scheduler.runMonthEndReminders({ dryRun: true }) });
  });

  router.post("/reminders/month-end/send", (req, res) => {
    try {
      const ctx = getContextFn(req);
      const result = ctx.scheduler.runMonthEndReminders({ dryRun: false });
      res.json({ ok: true, ...result });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.post("/reviews/process", (req, res) => {
    const ctx = getContextFn(req);
    const queued = ctx.scheduler.processDueReviews();
    res.json({ ok: true, queued });
  });

  router.get("/analytics", (req, res) => {
    const ctx = getContextFn(req);
    res.json({ ok: true, ...ctx.store.getAnalyticsSummary() });
  });

  router.get("/celebrations/preview", (req, res) => {
    const ctx = getContextFn(req);
    res.json({ ok: true, ...ctx.scheduler.processUpcomingCelebrations({ dryRun: true }) });
  });

  router.post("/celebrations/send", (req, res) => {
    try {
      const ctx = getContextFn(req);
      const result = ctx.scheduler.processUpcomingCelebrations({ dryRun: false });
      res.json({ ok: true, ...result });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.get("/followups/preview", (req, res) => {
    const ctx = getContextFn(req);
    res.json({ ok: true, ...ctx.scheduler.processInquiryFollowups({ dryRun: true }) });
  });

  router.post("/followups/send", (req, res) => {
    try {
      const ctx = getContextFn(req);
      const result = ctx.scheduler.processInquiryFollowups({ dryRun: false });
      res.json({ ok: true, ...result });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.post("/webhooks/missed-call", (req, res) => {
    try {
      const ctx = getContextFn(req);
      const settings = ctx.getSettings();
      const expectedKey = String(settings.missedCallWebhookKey || "").trim();
      const providedKey = String(req.headers["x-webhook-key"] || req.query?.key || req.body?.key || "").trim();
      const session = getSession(req);
      if (!session.authenticated) {
        if (!expectedKey || providedKey !== expectedKey) {
          return res.status(401).json({ ok: false, error: "Invalid or missing webhook key" });
        }
      }
      const { phone, callerName } = req.body || {};
      const customer = ctx.store.upsertCustomer({
        phone,
        name: callerName || "Guest",
        source: "missed-call"
      });
      if (customer.optedOut) {
        return res.json({ ok: true, skipped: "opted-out", customer });
      }
      const displayName = customer.name && customer.name !== "Guest" ? customer.name : "Friend";
      const text =
        `Hi ${displayName}! 🙏 Sorry we missed your call at *${settings.restaurantName}*.\n\n` +
        `Reply *Menu* for our menu, or tell us if you'd like to order or book a table! 📍 ${settings.restaurantLocation}`;
      const queued = ctx.whatsapp.enqueueMessage({
        phone: customer.phone,
        chatId: customer.chatId || undefined,
        text,
        reason: "Missed-Call Auto-Reply"
      });
      ctx.whatsapp.notifyOwner(
        "Missed Call",
        `📞 *Missed Call Alert*: ${displayName} (+${customer.phone}) called and received an auto-reply.`
      );
      ctx.store.addLog("missed-call", `Missed-call auto-reply queued for ${displayName} (${customer.phone})`);
      return res.json({ ok: true, queued, customer });
    } catch (err) {
      return res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.post("/chat/test", async (req, res) => {
    try {
      const ctx = getContextFn(req);
      const { message, name } = req.body || {};
      if (!message) {
        return res.status(400).json({ ok: false, error: "Message is required." });
      }
      const result = await ctx.aiResponder.generateHumanReply({
        phone: null,
        customerName: name || "Rahul",
        userMessage: message
      });
      res.json({ ok: true, ...result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err.message });
    }
  });

  router.get("/chats/unread", async (req, res) => {
    try {
      const ctx = getContextFn(req);
      const onlyUnread = req.query.onlyUnread === "true";
      const unread = await ctx.whatsapp.getRecentUnreadChats(180, onlyUnread);
      res.json({ ok: true, unread });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.post("/chats/unread/reply", async (req, res) => {
    try {
      const ctx = getContextFn(req);
      const onlyUnread = req.body?.onlyUnread !== false;
      const replied = await ctx.whatsapp.replyUnreadChats(180, onlyUnread);
      res.json({ ok: true, count: replied.length, replied });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.post("/chats/:phone/reply", async (req, res) => {
    try {
      const ctx = getContextFn(req);
      const result = await ctx.whatsapp.replyLastUserMessage(req.params.phone);
      res.json({ ok: true, ...result });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.get("/catalog", (req, res) => {
    const ctx = getContextFn(req);
    const info = ctx.menuLoader.getCatalogInfo();
    res.json({ ok: true, ...info });
  });

  router.post("/catalog", (req, res) => {
    try {
      const ctx = getContextFn(req);
      const result = ctx.menuLoader.saveCatalogText(req.body?.text || "");
      ctx.store.addLog("settings", `Updated catalog (${result.totalDishes} item(s))`);
      res.json({ ok: true, ...result });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.post("/catalog/pdf", (req, res) => {
    try {
      const ctx = getContextFn(req);
      const raw = String(req.body?.base64 || "");
      const cleaned = raw.replace(/^data:application\/pdf;base64,/i, "");
      if (!cleaned) {
        return res.status(400).json({ ok: false, error: "PDF base64 data is required." });
      }
      const buffer = Buffer.from(cleaned, "base64");
      const saved = ctx.menuLoader.saveMenuPdfBuffer(buffer);
      ctx.store.addLog("settings", `Uploaded catalog PDF (${Math.round(saved.size / 1024)} KB)`);
      res.json({ ok: true, size: saved.size });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.get("/settings", (req, res) => {
    const ctx = getContextFn(req);
    const settings = ctx.getSettings();
    res.json({
      settings: {
        ...settings,
        geminiApiKey: settings.geminiApiKey ? "***configured***" : "",
        groqApiKey: settings.groqApiKey ? "***configured***" : "",
        dashboardPassword: "***configured***"
      }
    });
  });

  router.post("/settings", (req, res) => {
    const ctx = getContextFn(req);
    const body = { ...(req.body || {}) };
    if (body.geminiApiKey === "***configured***") delete body.geminiApiKey;
    if (body.groqApiKey === "***configured***") delete body.groqApiKey;
    if (body.blockedNumbers !== undefined) {
      const cc = body.defaultCountryCode || ctx.getSettings().defaultCountryCode || "91";
      try {
        body.blockedNumbers = normalizeBlockedNumbers(body.blockedNumbers, cc, { strict: true });
      } catch (err) {
        return res.status(400).json({ ok: false, error: err.message });
      }
    }
    if (ctx.isTenant) {
      delete body.dashboardPassword;
      delete body.isBusinessTenant;
    } else {
      const newPass = typeof body.dashboardPassword === "string" ? body.dashboardPassword.trim() : "";
      if (!newPass || newPass === "***configured***") {
        delete body.dashboardPassword;
      } else {
        body.dashboardPassword = newPass;
      }
    }

    const updated = ctx.updateSettings(body);
    if (!ctx.isTenant && body.dashboardPassword && getSession(req).role === "admin") {
      refreshAuthCookie(req, res);
    }
    if (ctx.isTenant && ctx.id) {
      tenantManager.syncBusinessMetadataFromSettings(ctx.id, updated);
    }
    ctx.store.addLog("settings", "Automation settings updated");
    res.json({
      ok: true,
      settings: {
        ...updated,
        geminiApiKey: updated.geminiApiKey ? "***configured***" : "",
        groqApiKey: updated.groqApiKey ? "***configured***" : "",
        dashboardPassword: "***configured***"
      }
    });
  });

  router.get("/checkin-qr", async (req, res) => {
    const ctx = getContextFn(req);
    const host = req.headers.host || `localhost:${PORT}`;
    const proto = String(req.headers["x-forwarded-proto"] || req.protocol || "http").split(",")[0].trim();
    const checkinPath = ctx.isTenant ? `/b/${encodeURIComponent(ctx.id)}/checkin` : "/checkin";
    const checkinUrl = `${proto}://${host}${checkinPath}`;
    const qrDataUrl = await QRCode.toDataURL(checkinUrl);
    res.json({ ok: true, checkinUrl, qrDataUrl });
  });

  router.post("/whatsapp/pairing-code", async (req, res) => {
    try {
      const ctx = getContextFn(req);
      const code = await ctx.whatsapp.requestPairingCode(req.body?.phone);
      res.json({ ok: true, code });
    } catch (err) {
      res.status(400).json({ ok: false, error: err.message });
    }
  });

  router.post("/whatsapp/restart", async (req, res) => {
    try {
      const ctx = getContextFn(req);
      const { headless = true, clearSession = false } = req.body || {};
      await ctx.whatsapp.restart({ headless: Boolean(headless), clearSession: Boolean(clearSession) });
      res.json({ ok: true, whatsapp: ctx.whatsapp.getStatus() });
    } catch (err) {
      res.status(500).json({ ok: false, error: err.message });
    }
  });

  router.get("/logs", (req, res) => {
    const ctx = getContextFn(req);
    res.json({ logs: ctx.store.listLogs(40) });
  });

  return router;
}

// Admin-only Multi-Business CRUD
app.get("/api/businesses", (_req, res) => {
  res.json({ ok: true, businesses: tenantManager.listBusinessesWithSummary() });
});

app.post("/api/businesses", async (req, res) => {
  try {
    const business = await tenantManager.createBusiness(req.body || {});
    res.json({ ok: true, business });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.delete("/api/businesses/:id", async (req, res) => {
  try {
    const removed = await tenantManager.deleteBusiness(req.params.id);
    if (!removed) return res.status(404).json({ ok: false, error: "Business not found" });
    return res.json({ ok: true });
  } catch (err) {
    return res.status(400).json({ ok: false, error: err.message });
  }
});

// Mount Business Tenant isolated APIs BEFORE main /api router
app.use(
  "/api/businesses/:id",
  async (req, res, next) => {
    try {
      const rt = await tenantManager.ensureTenantRuntime(req.params.id, { startServices: true });
      if (!rt) {
        return res.status(404).json({ ok: false, error: "Business workspace not found" });
      }
      req.tenantRuntime = rt;
      return next();
    } catch (err) {
      return res.status(500).json({ ok: false, error: err.message });
    }
  },
  createTenantApiRouter((req) => ({
    isTenant: true,
    id: req.tenantRuntime.id,
    getSettings: req.tenantRuntime.getSettings,
    updateSettings: req.tenantRuntime.updateSettings,
    store: req.tenantRuntime.store,
    menuLoader: req.tenantRuntime.menuLoader,
    aiResponder: req.tenantRuntime.aiResponder,
    whatsapp: req.tenantRuntime.whatsapp,
    scheduler: req.tenantRuntime.scheduler
  }))
);

// Mount CHATKARA main APIs at /api (100% preserved behavior)
app.use(
  "/api",
  createTenantApiRouter(() => ({
    isTenant: false,
    id: null,
    getSettings,
    updateSettings,
    store: mainStore,
    menuLoader: mainMenuLoader,
    aiResponder: mainAiResponder,
    whatsapp,
    scheduler: mainScheduler
  }))
);

function getIstMinutes() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(new Date());
  const hh = Number(parts.find((p) => p.type === "hour")?.value || 0);
  const mm = Number(parts.find((p) => p.type === "minute")?.value || 0);
  return hh * 60 + mm;
}

function startKeepAliveLoop() {
  if (!process.env.RENDER && !process.env.RENDER_EXTERNAL_URL) return;
  const selfUrl = process.env.RENDER_EXTERNAL_URL || "https://chatkara-whatsapp-automation.onrender.com";
  const peerUrl = "https://whatsapp-personal-multibot.onrender.com";
  const tick = () => {
    const mins = getIstMinutes();
    if (mins >= 11 * 60 + 30 && mins <= 23 * 60) {
      fetch(`${selfUrl.replace(/\/+$/, "")}/health`, { signal: AbortSignal.timeout(15000) }).catch(() => {});
    }
    if (mins >= 7 * 60 && mins <= 19 * 60 + 30) {
      fetch(`${peerUrl}/health`, { signal: AbortSignal.timeout(15000) }).catch(() => {});
    }
  };
  const timer = setInterval(tick, 4 * 60 * 1000);
  if (typeof timer.unref === "function") timer.unref();
}

async function startServer({ skipWhatsApp = false, port = PORT } = {}) {
  await cloudStore.restoreAppData(DATA_DIR);
  mainScheduler.startSchedulers();
  startKeepAliveLoop();
  if (!skipWhatsApp) {
    whatsapp.start();
  }
  await tenantManager.initAllTenants({ skipWhatsApp });

  return app.listen(port, () => {
    console.log(`\n🍽️  CHATKARA WhatsApp Automation running at http://localhost:${port}`);
    console.log(`🏢 Multi-Business Manager: http://localhost:${port}/businesses\n`);
  });
}

if (require.main === module) {
  process.on("unhandledRejection", (err) => {
    console.error("[Unhandled Rejection]", err?.message || err);
  });
  startServer({ skipWhatsApp: process.env.SKIP_WHATSAPP === "true" });
}

module.exports = { app, startServer };
