const cron = require("node-cron");
const { getSettings: defaultGetSettings } = require("./config");
const defaultStore = require("./store");
const defaultWhatsapp = require("./whatsappClient");

function createScheduler({ getSettings = defaultGetSettings, store = defaultStore, whatsapp = defaultWhatsapp } = {}) {
  const {
    listCustomers,
    getDueReviewCustomers,
    getInactiveCustomersForMonth,
    getMonthKey,
    listOffers,
    getActiveOffer,
    updateOffer,
    updateCustomerFields,
    addLog
  } = store;

  function renderReviewMessage(customer) {
    const settings = getSettings();
    const displayName =
      customer.name && customer.name !== "Guest" ? customer.name : "Friend";
    const reviewUrl = String(settings.googleReviewUrl || "").trim();
    return settings.reviewMessageTemplate
      .replaceAll("{name}", displayName)
      .replaceAll("{restaurant}", settings.restaurantName)
      .replaceAll("{reviewUrl}", reviewUrl);
  }

  function renderOfferMessage(customer, offer) {
    const settings = getSettings();
    const validLine = offer.validUntil ? `\n⏳ Valid until: ${offer.validUntil}` : "";
    return (
      `Hi ${customer.name || "there"}! 🎉\n` +
      `Here is a special offer from *${settings.restaurantName}*:\n\n` +
      `🔥 *${offer.title}*\n${offer.message}${validLine}\n\n` +
      `Visit us today or reply right here to book or place an order! 😊`
    );
  }

  function renderMonthEndMessage(customer) {
    const settings = getSettings();
    const activeOffer = getActiveOffer();
    const offerLine = activeOffer
      ? `🎁 आपके लिए खास ऑफर: *${activeOffer.title}* — ${activeOffer.message}\n\n`
      : "";

    return settings.monthEndMessageTemplate
      .replaceAll("{name}", customer.name || "दोस्त")
      .replaceAll("{restaurant}", settings.restaurantName)
      .replaceAll("{offerLine}", offerLine);
  }

  const pendingReviewPhones = new Set();

  function processDueReviews() {
    if (whatsapp.getStatus().status !== "ready") return 0;

    const due = getDueReviewCustomers(new Date());
    let queued = 0;

    for (const customer of due) {
      if (pendingReviewPhones.has(customer.phone)) continue;
      pendingReviewPhones.add(customer.phone);

      const text = renderReviewMessage(customer);
      whatsapp.enqueueMessage({
        phone: customer.phone,
        text,
        reason: "Google Review Notification",
        onSent: () => {
          pendingReviewPhones.delete(customer.phone);
          updateCustomerFields(customer.phone, { reviewSentAt: new Date().toISOString() });
        },
        onError: () => {
          pendingReviewPhones.delete(customer.phone);
        }
      });
      queued += 1;
    }

    if (queued > 0) {
      addLog("review", `Queued ${queued} Google Review notification(s)`);
    }
    return queued;
  }

  function broadcastOfferToAll(offerId) {
    const offer = listOffers().find((o) => o.id === offerId);
    if (!offer) throw new Error("Offer not found");
    if (whatsapp.getStatus().status !== "ready") {
      throw new Error("Please scan WhatsApp QR code first before broadcasting.");
    }

    const customers = listCustomers().filter(
      (c) => !c.optedOut && c.lastOfferIdSent !== offer.id
    );

    const offerImages = Array.isArray(offer.images) ? offer.images.slice(0, 4) : [];
    let queued = 0;
    for (const customer of customers) {
      const text = renderOfferMessage(customer, offer);
      whatsapp.enqueueMessage({
        phone: customer.phone,
        text,
        images: offerImages,
        reason: `Offer (${offer.title})`,
        onSent: () => {
          updateCustomerFields(customer.phone, { lastOfferIdSent: offer.id });
          const latest = listOffers().find((o) => o.id === offer.id);
          updateOffer(offer.id, { sentCount: (latest?.sentCount || 0) + 1 });
        }
      });
      queued += 1;
    }

    addLog("offer", `Queued offer "${offer.title}" for ${queued} customer(s)`);
    return { queued, totalCustomers: customers.length };
  }

  function runMonthEndReminders({ dryRun = false } = {}) {
    const now = new Date();
    const monthKey = getMonthKey(now);
    const targets = getInactiveCustomersForMonth(now);

    if (dryRun) {
      return {
        monthKey,
        count: targets.length,
        customers: targets.map((c) => ({
          phone: c.phone,
          name: c.name,
          lastVisitAt: c.lastVisitAt
        }))
      };
    }

    if (whatsapp.getStatus().status !== "ready") {
      throw new Error("Please scan WhatsApp QR code first before sending reminders.");
    }

    let queued = 0;
    for (const customer of targets) {
      updateCustomerFields(customer.phone, { lastMonthReminderSent: monthKey });
      const text = renderMonthEndMessage(customer);
      whatsapp.enqueueMessage({
        phone: customer.phone,
        text,
        reason: `Month-End Reminder (${monthKey})`
      });
      queued += 1;
    }

    addLog("reminder", `Queued month-end comeback reminder for ${queued} inactive customer(s)`);
    return { monthKey, queued };
  }

  function isLastDayOfMonth(date = new Date()) {
    const tomorrow = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
    return tomorrow.getDate() === 1;
  }

  const scheduledTasks = [];
  let unreadCatchupTimer = null;

  function startSchedulers() {
    stopSchedulers();

    scheduledTasks.push(
      cron.schedule("* * * * *", () => {
        try {
          processDueReviews();
        } catch (err) {
          console.error("[Review scheduler error]", err.message);
        }
      })
    );

    scheduledTasks.push(
      cron.schedule("0 11 28-31 * *", () => {
        try {
          if (!isLastDayOfMonth(new Date())) return;
          if (whatsapp.getStatus().status !== "ready") {
            addLog("reminder", "Month-end reminder skipped: WhatsApp is not connected");
            return;
          }
          runMonthEndReminders({ dryRun: false });
        } catch (err) {
          console.error("[Month-end scheduler error]", err.message);
        }
      })
    );

    unreadCatchupTimer = setInterval(async () => {
      try {
        if (whatsapp.getStatus().status !== "ready") return;
        const healthy = await whatsapp.ensureHealthyConnection();
        if (!healthy) return;
        await whatsapp.replyUnreadChats(30, true);
      } catch (err) {
        const msg = String(err?.message || err);
        if (msg.includes("detached Frame") || msg.includes("Target closed")) {
          whatsapp.recoverFromDetachedSession(msg);
        } else {
          console.error("[Unread catchup error]", msg);
        }
      }
    }, 60000);
  }

  function stopSchedulers() {
    while (scheduledTasks.length > 0) {
      const task = scheduledTasks.pop();
      task.stop();
    }
    if (unreadCatchupTimer) {
      clearInterval(unreadCatchupTimer);
      unreadCatchupTimer = null;
    }
  }

  function scheduleExactReviewCheck(delayMinutes) {
    const mins = Number.isFinite(Number(delayMinutes)) ? Math.max(0, Number(delayMinutes)) : 5;
    const delayMs = mins * 60 * 1000 + 300;
    const timer = setTimeout(() => {
      try {
        processDueReviews();
      } catch (err) {
        console.error("[Exact review check error]", err.message);
      }
    }, delayMs);
    if (typeof timer.unref === "function") timer.unref();
  }

  return {
    renderReviewMessage,
    renderOfferMessage,
    renderMonthEndMessage,
    processDueReviews,
    scheduleExactReviewCheck,
    broadcastOfferToAll,
    runMonthEndReminders,
    startSchedulers,
    stopSchedulers
  };
}

const defaultScheduler = createScheduler();

module.exports = {
  ...defaultScheduler,
  createScheduler
};
