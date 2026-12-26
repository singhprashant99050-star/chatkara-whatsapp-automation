const cron = require("node-cron");
const { getSettings: defaultGetSettings } = require("./config");
const defaultStore = require("./store");
const defaultWhatsapp = require("./whatsappClient");

function createScheduler({ getSettings = defaultGetSettings, store = defaultStore, whatsapp = defaultWhatsapp } = {}) {
  const {
    listCustomers,
    getDueReviewCustomers,
    getInactiveCustomersForMonth,
    getCustomersBySegment,
    getUpcomingCelebrations,
    getInquiryFollowupCandidates,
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

  function renderSmartReviewPrompt(customer) {
    const settings = getSettings();
    const displayName =
      customer.name && customer.name !== "Guest" ? customer.name : "Friend";
    return (
      `Hi ${displayName}! 😊 Thank you for visiting *${settings.restaurantName}*!\n\n` +
      `How was your experience today? Simply reply with a rating *1 to 5* ⭐ (5 = Loved it!).`
    );
  }

  function formatDaysText(daysUntil) {
    if (daysUntil === 0) return "today";
    if (daysUntil === 1) return "tomorrow";
    return `in ${daysUntil} days`;
  }

  function renderCelebrationMessage(customer, kind, daysUntil) {
    const settings = getSettings();
    const displayName =
      customer.name && customer.name !== "Guest" ? customer.name : "Friend";
    const tpl =
      kind === "anniversary"
        ? settings.anniversaryAdvanceMessageTemplate
        : settings.birthdayAdvanceMessageTemplate;
    return String(tpl || "")
      .replaceAll("{name}", displayName)
      .replaceAll("{restaurant}", settings.restaurantName)
      .replaceAll("{daysText}", formatDaysText(daysUntil));
  }

  function renderLoyaltyMessage(customer) {
    const settings = getSettings();
    const displayName =
      customer.name && customer.name !== "Guest" ? customer.name : "Friend";
    return String(settings.loyaltyRewardMessageTemplate || "")
      .replaceAll("{name}", displayName)
      .replaceAll("{restaurant}", settings.restaurantName)
      .replaceAll("{visits}", String(customer.visitCount || 5));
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

    const settings = getSettings();
    const useSmartGate = settings.smartReviewGateEnabled !== false;
    const due = getDueReviewCustomers(new Date());
    let queued = 0;

    for (const customer of due) {
      if (pendingReviewPhones.has(customer.phone)) continue;
      pendingReviewPhones.add(customer.phone);

      const text = useSmartGate ? renderSmartReviewPrompt(customer) : renderReviewMessage(customer);
      whatsapp.enqueueMessage({
        phone: customer.phone,
        text,
        reason: useSmartGate ? "Smart Review Rating Check" : "Google Review Notification",
        onSent: () => {
          pendingReviewPhones.delete(customer.phone);
          updateCustomerFields(customer.phone, {
            reviewSentAt: new Date().toISOString(),
            awaitingReviewRating: useSmartGate,
            awaitingLanguageSelection: false
          });
        },
        onError: () => {
          pendingReviewPhones.delete(customer.phone);
        }
      });
      queued += 1;
    }

    if (queued > 0) {
      addLog("review", `Queued ${queued} ${useSmartGate ? "Smart Review check-in" : "Google Review notification"}(s)`);
    }
    return queued;
  }

  function processLoyaltyReward(customer) {
    if (!customer || customer.optedOut) return false;
    const settings = getSettings();
    const every = Number(settings.loyaltyMilestoneEvery ?? 5);
    if (!every || every <= 0) return false;
    const visits = Number(customer.visitCount || 0);
    if (visits <= 0 || visits % every !== 0) return false;
    if (Number(customer.lastLoyaltyVisitMilestone || 0) >= visits) return false;
    if (whatsapp.getStatus().status !== "ready") return false;

    const text = renderLoyaltyMessage(customer);
    const queued = whatsapp.enqueueMessage({
      phone: customer.phone,
      chatId: customer.chatId || undefined,
      text,
      reason: `Loyalty Milestone (${visits} visits)`,
      onSent: () => {
        updateCustomerFields(customer.phone, { lastLoyaltyVisitMilestone: visits });
      }
    });
    if (queued) {
      addLog("loyalty", `Queued ${visits}-visit VIP Loyalty Reward for ${customer.name} (${customer.phone})`);
    }
    return queued;
  }

  function processUpcomingCelebrations({ dryRun = false } = {}) {
    const settings = getSettings();
    const advanceDays = Number(settings.celebrationAdvanceDays ?? 3);
    const targets =
      typeof getUpcomingCelebrations === "function"
        ? getUpcomingCelebrations(advanceDays, new Date())
        : [];

    if (dryRun) {
      return {
        advanceDays,
        count: targets.length,
        celebrations: targets.map((t) => ({
          phone: t.customer.phone,
          name: t.customer.name,
          kind: t.kind,
          daysUntil: t.daysUntil,
          mmdd: t.mmdd
        }))
      };
    }

    if (whatsapp.getStatus().status !== "ready") {
      throw new Error("Please scan WhatsApp QR code first before sending Birthday/Anniversary wishes.");
    }

    let queued = 0;
    for (const item of targets) {
      const { customer, kind, daysUntil, targetYear } = item;
      const text = renderCelebrationMessage(customer, kind, daysUntil);
      const patch =
        kind === "anniversary"
          ? { lastAnniversaryWishYear: targetYear }
          : { lastBirthdayWishYear: targetYear };
      updateCustomerFields(customer.phone, patch);
      whatsapp.enqueueMessage({
        phone: customer.phone,
        chatId: customer.chatId || undefined,
        text,
        reason: `Advance ${kind === "anniversary" ? "Anniversary" : "Birthday"} Wish`
      });
      queued += 1;
    }

    if (queued > 0) {
      addLog("celebration", `Queued ${queued} advance Birthday/Anniversary wish(es)`);
    }
    return { advanceDays, queued };
  }

  function processInquiryFollowups({ dryRun = false } = {}) {
    const settings = getSettings();
    if (settings.inquiryFollowupEnabled === false && !dryRun) {
      return { queued: 0, disabled: true };
    }
    const candidates =
      typeof getInquiryFollowupCandidates === "function"
        ? getInquiryFollowupCandidates(new Date())
        : [];

    if (dryRun) {
      return {
        count: candidates.length,
        leads: candidates.map((c) => ({
          phone: c.phone,
          name: c.name,
          lastMessageAt: c.lastMessageAt
        }))
      };
    }

    if (whatsapp.getStatus().status !== "ready") {
      throw new Error("Please scan WhatsApp QR code first before sending inquiry follow-ups.");
    }

    const activeOffer = getActiveOffer();
    const offerLine = activeOffer
      ? `\n\n🎁 Today's special: *${activeOffer.title}* — ${activeOffer.message}`
      : "";
    let queued = 0;
    for (const c of candidates) {
      const displayName = c.name && c.name !== "Guest" ? c.name : "Friend";
      const text =
        `Hi ${displayName}! 😊 Hope you're doing great! Whenever you're craving fresh, delicious food, we'd love to host you at *${settings.restaurantName}*!${offerLine}\n\nReply here anytime for our menu or table booking. 🍽️`;
      updateCustomerFields(c.phone, { followupSentAt: new Date().toISOString() });
      whatsapp.enqueueMessage({
        phone: c.phone,
        chatId: c.chatId || undefined,
        text,
        reason: "Inquiry Follow-Up"
      });
      queued += 1;
    }

    if (queued > 0) {
      addLog("followup", `Queued ${queued} smart inquiry follow-up(s)`);
    }
    return { queued };
  }

  function broadcastOfferToAll(offerId, segment = "all") {
    const offer = listOffers().find((o) => o.id === offerId);
    if (!offer) throw new Error("Offer not found");
    if (whatsapp.getStatus().status !== "ready") {
      throw new Error("Please scan WhatsApp QR code first before broadcasting.");
    }

    const pool =
      typeof getCustomersBySegment === "function"
        ? getCustomersBySegment(segment, new Date())
        : listCustomers().filter((c) => !c.optedOut);
    const customers = pool.filter((c) => c.lastOfferIdSent !== offer.id);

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

    addLog("offer", `Queued offer "${offer.title}" [${segment}] for ${queued} customer(s)`);
    return { queued, totalCustomers: customers.length, segment };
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
      cron.schedule("0 10 * * *", () => {
        try {
          if (whatsapp.getStatus().status !== "ready") return;
          processUpcomingCelebrations({ dryRun: false });
          processInquiryFollowups({ dryRun: false });
        } catch (err) {
          console.error("[Daily celebration/followup scheduler error]", err.message);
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
    renderSmartReviewPrompt,
    renderCelebrationMessage,
    renderLoyaltyMessage,
    renderOfferMessage,
    renderMonthEndMessage,
    processDueReviews,
    processLoyaltyReward,
    processUpcomingCelebrations,
    processInquiryFollowups,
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
