const path = require("path");
const express = require("express");
const QRCode = require("qrcode");
const { PORT, DATA_DIR, getSettings, updateSettings } = require("./config");
const cloudStore = require("./cloudStore");
const {
  listCustomers,
  upsertCustomer,
  updateCustomerFields,
  recordVisit,
  listOffers,
  createOffer,
  updateOffer,
  deleteOffer,
  listLogs,
  addLog
} = require("./store");
const { getMenuSummary } = require("./menuLoader");
const { generateHumanReply, buildIncomingWelcomeMessage } = require("./aiResponder");
const whatsapp = require("./whatsappClient");
const { setupAuthRoutes, refreshAuthCookie } = require("./authMiddleware");
const {
  processDueReviews,
  scheduleExactReviewCheck,
  broadcastOfferToAll,
  runMonthEndReminders,
  startSchedulers
} = require("./scheduler");

const app = express();
app.use(express.json({ limit: "25mb" }));
const publicDir = path.join(__dirname, "..", "public");
setupAuthRoutes(app, publicDir, { allowPublicCheckin: true });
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
  res.sendFile(path.join(__dirname, "..", "public", "checkin.html"));
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, whatsapp: whatsapp.getStatus().status, uptimeSec: Math.round(process.uptime()) });
});

app.get("/api/status", (_req, res) => {
  const settings = getSettings();
  const customers = listCustomers();
  const offers = listOffers();
  const menu = getMenuSummary();
  const wa = whatsapp.getStatus();

  res.json({
    whatsapp: wa,
    stats: {
      totalCustomers: customers.length,
      activeCustomers: customers.filter((c) => !c.optedOut).length,
      pendingReviews: customers.filter((c) => c.reviewDueAt && !c.reviewSentAt).length,
      reviewsSent: customers.filter((c) => Boolean(c.reviewSentAt)).length,
      totalOffers: offers.length,
      totalDishes: menu.totalDishes
    },
    aiConfigured: Boolean(
      (settings.aiProvider === "gemini" && settings.geminiApiKey) ||
        (settings.aiProvider === "groq" && settings.groqApiKey)
    ),
    aiProvider: settings.aiProvider,
    autoReplyEnabled: settings.autoReplyEnabled !== false,
    cloudPersistenceEnabled: cloudStore.isCloudEnabled()
  });
});

app.get("/api/customers", (_req, res) => {
  res.json({ customers: listCustomers() });
});

/**
 * Log a customer restaurant visit (from Check-in QR page, staff dashboard, or POS/Google Sheet webhook).
 * Automatically captures customer & schedules Google Review notification.
 */
app.post("/api/visits", (req, res) => {
  try {
    const { phone, name, source, delayMinutes, sendReviewNow } = req.body || {};
    const settings = getSettings();
    const waitMins = sendReviewNow
      ? 0
      : typeof delayMinutes === "number"
      ? delayMinutes
      : Number(settings.reviewDelayMinutes || 5);
    const customer = recordVisit({
      phone,
      name,
      source: source || "checkin",
      delayMinutes: waitMins
    });
    addLog(
      "visit",
      `Visit logged for ${customer.name} (${customer.phone}) via ${customer.source} — immediate welcome queued & review scheduled in ${waitMins} min(s)`
    );

    const waStatus = whatsapp.getStatus().status;
    const needsCheckinWelcome = !customer?.welcomeSentAt || Number(customer?.welcomeVersion || 0) < 5;
    if (!sendReviewNow && needsCheckinWelcome && settings.welcomeOnVisit !== false && waStatus !== "stopped" && waStatus !== "disconnected") {
      const welcomeText = buildIncomingWelcomeMessage(customer.name);
      whatsapp.enqueueMessage({
        phone: customer.phone,
        chatId: customer.chatId || undefined,
        text: welcomeText,
        reason: "Check-in Welcome Message",
        onSent: () => {
          updateCustomerFields(customer.phone, {
            welcomeSentAt: new Date().toISOString(),
            welcomeVersion: 5,
            offerVersionSent: null
          });
        }
      });
    }

    if (sendReviewNow) {
      processDueReviews();
    } else {
      scheduleExactReviewCheck(waitMins);
    }

    res.json({ ok: true, customer });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

/**
 * Bulk import customers (e.g. from CSV/Google Sheet export).
 */
app.post("/api/customers/import", (req, res) => {
  try {
    const rows = Array.isArray(req.body?.customers) ? req.body.customers : [];
    let imported = 0;
    for (const row of rows) {
      if (!row?.phone) continue;
      upsertCustomer({ phone: row.phone, name: row.name || "Guest", source: "import" });
      imported += 1;
    }
    addLog("import", `Imported ${imported} customer(s)`);
    res.json({ ok: true, imported });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.get("/api/offers", (_req, res) => {
  res.json({ offers: listOffers() });
});

app.post("/api/offers", (req, res) => {
  try {
    const { title, message, validUntil, images, sendNow } = req.body || {};
    if (!title || !message) {
      return res.status(400).json({ ok: false, error: "Title and message are required." });
    }
    const offer = createOffer({ title, message, validUntil, images });
    addLog("offer", `Created offer "${offer.title}" (${offer.images?.length || 0} photo(s))`);

    let broadcast = null;
    if (sendNow) {
      broadcast = broadcastOfferToAll(offer.id);
    }

    res.json({ ok: true, offer, broadcast });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.post("/api/offers/:id/broadcast", (req, res) => {
  try {
    const result = broadcastOfferToAll(req.params.id);
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.patch("/api/offers/:id", (req, res) => {
  const updated = updateOffer(req.params.id, req.body || {});
  if (!updated) return res.status(404).json({ ok: false, error: "Offer not found" });
  res.json({ ok: true, offer: updated });
});

app.delete("/api/offers/:id", (req, res) => {
  const removed = deleteOffer(req.params.id);
  if (!removed) return res.status(404).json({ ok: false, error: "Offer not found" });
  addLog("offer", `Deleted offer ${req.params.id}`);
  res.json({ ok: true });
});

app.get("/api/reminders/month-end/preview", (_req, res) => {
  res.json({ ok: true, ...runMonthEndReminders({ dryRun: true }) });
});

app.post("/api/reminders/month-end/send", (_req, res) => {
  try {
    const result = runMonthEndReminders({ dryRun: false });
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.post("/api/reviews/process", (_req, res) => {
  const queued = processDueReviews();
  res.json({ ok: true, queued });
});

app.post("/api/chat/test", async (req, res) => {
  try {
    const { message, name } = req.body || {};
    if (!message) {
      return res.status(400).json({ ok: false, error: "Message is required." });
    }
    const result = await generateHumanReply({
      phone: null,
      customerName: name || "Rahul",
      userMessage: message
    });
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get("/api/chats/unread", async (req, res) => {
  try {
    const onlyUnread = req.query.onlyUnread === "true";
    const unread = await whatsapp.getRecentUnreadChats(180, onlyUnread);
    res.json({ ok: true, unread });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.post("/api/chats/unread/reply", async (req, res) => {
  try {
    const onlyUnread = req.body?.onlyUnread !== false;
    const replied = await whatsapp.replyUnreadChats(180, onlyUnread);
    res.json({ ok: true, count: replied.length, replied });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.post("/api/chats/:phone/reply", async (req, res) => {
  try {
    const result = await whatsapp.replyLastUserMessage(req.params.phone);
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.get("/api/settings", (_req, res) => {
  const settings = getSettings();
  res.json({
    settings: {
      ...settings,
      geminiApiKey: settings.geminiApiKey ? "***configured***" : "",
      groqApiKey: settings.groqApiKey ? "***configured***" : "",
      dashboardPassword: "***configured***"
    }
  });
});

app.post("/api/settings", (req, res) => {
  const body = { ...(req.body || {}) };
  if (body.geminiApiKey === "***configured***") delete body.geminiApiKey;
  if (body.groqApiKey === "***configured***") delete body.groqApiKey;
  const newPass = typeof body.dashboardPassword === "string" ? body.dashboardPassword.trim() : "";
  if (!newPass || newPass === "***configured***") {
    delete body.dashboardPassword;
  } else {
    body.dashboardPassword = newPass;
  }
  const updated = updateSettings(body);
  if (body.dashboardPassword) {
    refreshAuthCookie(req, res);
  }
  addLog("settings", "Automation settings updated");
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

app.get("/api/checkin-qr", async (req, res) => {
  const host = req.headers.host || `localhost:${PORT}`;
  const proto = String(req.headers["x-forwarded-proto"] || req.protocol || "http").split(",")[0].trim();
  const checkinUrl = `${proto}://${host}/checkin`;
  const qrDataUrl = await QRCode.toDataURL(checkinUrl);
  res.json({ ok: true, checkinUrl, qrDataUrl });
});

app.post("/api/whatsapp/pairing-code", async (req, res) => {
  try {
    const code = await whatsapp.requestPairingCode(req.body?.phone);
    res.json({ ok: true, code });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.post("/api/whatsapp/restart", async (req, res) => {
  try {
    const { headless = true, clearSession = false } = req.body || {};
    await whatsapp.restart({ headless: Boolean(headless), clearSession: Boolean(clearSession) });
    res.json({ ok: true, whatsapp: whatsapp.getStatus() });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.get("/api/logs", (_req, res) => {
  res.json({ logs: listLogs(40) });
});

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

async function startServer({ skipWhatsApp = false } = {}) {
  await cloudStore.restoreAppData(DATA_DIR);
  startSchedulers();
  startKeepAliveLoop();
  if (!skipWhatsApp) {
    whatsapp.start();
  }
  return app.listen(PORT, () => {
    console.log(`\n🍽️  CHATKARA WhatsApp Automation running at http://localhost:${PORT}`);
    console.log(`📲 Customer QR Check-in page: http://localhost:${PORT}/checkin\n`);
  });
}

if (require.main === module) {
  process.on("unhandledRejection", (err) => {
    console.error("[Unhandled Rejection]", err?.message || err);
  });
  startServer({ skipWhatsApp: process.env.SKIP_WHATSAPP === "true" });
}

module.exports = { app, startServer };
