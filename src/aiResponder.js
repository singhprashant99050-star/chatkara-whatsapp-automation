const { getSettings } = require("./config");
const { getActiveOffer, getConversation } = require("./store");
const { searchMenu, getMenuSummary } = require("./menuLoader");

function buildSystemPrompt(customerName, userMessage) {
  const settings = getSettings();
  const summary = getMenuSummary();
  const matches = searchMenu(userMessage, 12);
  const activeOffer = getActiveOffer();

  const matchedText =
    matches.length > 0
      ? matches
          .map((d) => `- ${d.name} (${d.type === "veg" ? "Veg" : "Non-Veg"}) — ${d.price}: ${d.desc}`)
          .join("\n")
      : "No exact dish keyword matched; share popular categories or ask what they are craving.";

  const offerText = activeOffer
    ? `Active Offer: "${activeOffer.title}" — ${activeOffer.message}${
        activeOffer.validUntil ? ` (Valid till ${activeOffer.validUntil})` : ""
      }`
    : "No special offer currently active.";

  return [
    `You are a warm, friendly human-like hospitality host on WhatsApp for "${settings.restaurantName}" restaurant.`,
    `Reply naturally like a real person on WhatsApp (concise 1-4 short lines, warm tone). Default to clear, friendly English for all messages. ONLY reply in Hindi if the customer specifically writes in Hindi or asks to speak in Hindi. Never say you are an AI or bot unless directly asked.`,
    `Customer Name: ${customerName || "Guest"}`,
    `Restaurant Hours: ${settings.restaurantHours}`,
    `Location: ${settings.restaurantLocation}`,
    `Contact Phone: ${settings.restaurantPhone || "+91 93087 53934"}`,
    `Google Review Link: ${settings.googleReviewUrl}`,
    `Total Menu Dishes: ${summary.totalDishes}. Categories: ${summary.categoryNames}`,
    offerText,
    `Relevant Menu Items for this message:\n${matchedText}`,
    `Rules:`,
    `1. Only quote dish names and prices from the menu items listed above. Never invent dishes or prices.`,
    `2. If they ask for a dish not listed above, politely ask which category or dish name they'd like, or offer Veg/Non-Veg recommendations.`,
    `3. If they want to book a table or place an order, collect: party size/items, time, and confirm politely.`,
    `4. If they express satisfaction or ask to leave feedback, share the Google Review link warmly.`
  ].join("\n\n");
}

async function callGeminiFree({ apiKey, model, systemPrompt, history, userMessage }) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [
    ...history.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.text }]
    })),
    { role: "user", parts: [{ text: userMessage }] }
  ];

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
        thinkingConfig: { thinkingBudget: 0 }
      }
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!reply) throw new Error("Gemini returned empty response");
  return reply;
}

async function callGroqFree({ apiKey, model, systemPrompt, history, userMessage }) {
  const url = "https://api.groq.com/openai/v1/chat/completions";
  const messages = [
    { role: "system", content: systemPrompt },
    ...history.map((msg) => ({
      role: msg.role === "assistant" ? "assistant" : "user",
      content: msg.text
    })),
    { role: "user", content: userMessage }
  ];

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.7,
      max_tokens: 320
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Groq API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error("Groq returned empty response");
  return reply;
}

function isHindiMessage(userMessage) {
  const raw = String(userMessage || "");
  if (/[\u0900-\u097F]/.test(raw)) return true;
  return /\b(hindi|namaste|kahan|kitne|kitna|batao|chahiye|karna|karo|hai|haan|nahi|mujhe|aap|khana|khula)\b/i.test(
    raw
  );
}

/**
 * Local fallback when no free Gemini/Groq API key is configured yet.
 */
function buildLocalMenuReply(customerName, userMessage, history = []) {
  const settings = getSettings();
  const text = String(userMessage || "").toLowerCase();
  const activeOffer = getActiveOffer();
  const useHindi = isHindiMessage(userMessage);
  const nameClean = customerName && customerName !== "Guest" ? customerName : "";
  const greetingHi = nameClean ? `${nameClean} जी` : "जी";
  const lastAssistant = [...history].reverse().find((m) => m.role === "assistant")?.text || "";
  const inTableBookingFlow = /book a table|टेबल बुक करने के लिए/i.test(lastAssistant);

  if (inTableBookingFlow) {
    const hasGuestCount = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s*(people|persons|guests|log|लोग|जन)/i.test(text);
    const hasTime = /\b(\d{1,2}(:\d{2})?\s*(am|pm)|baje|बजे|evening|night|lunch|dinner)\b/i.test(text);
    if (hasGuestCount && hasTime) {
      return useHindi
        ? `बढ़िया ${greetingHi}! 😊 *${settings.restaurantName}* के लिए आपकी टेबल रिक्वेस्ट (${userMessage}) नोट कर ली गई है। जल्द ही कन्फ़र्मेशन मिल जाएगा, या आप ${settings.restaurantPhone || "+91 93087 53934"} पर कॉल कर सकते हैं।`
        : `Got it${nameClean ? `, ${nameClean}` : ""}! 😊 Your table request at *${settings.restaurantName}* is noted (${userMessage}). Our team will confirm shortly, or feel free to call ${settings.restaurantPhone || "+91 93087 53934"}.`;
    }
    return useHindi
      ? `धन्यवाद ${greetingHi}! यह नोट कर लिया (${userMessage}) 👍 कृपया यह भी बता दें कि ${!hasTime ? "कितने बजे" : "कितने लोगों"} के लिए टेबल चाहिए?`
      : `Thanks! Noted (${userMessage}) 👍 Could you also share ${!hasTime ? "what time" : "how many guests"} you'd like the table for?`;
  }

  if (/^(hi|hello|hey|namaste|नमस्ते|hlo)\b/i.test(text.trim())) {
    if (useHindi) {
      const offerNote = activeOffer ? `\n\n🎁 आज का ऑफर: *${activeOffer.title}* — ${activeOffer.message}` : "";
      return `नमस्ते ${greetingHi}! 😊 *${settings.restaurantName}* में आपका स्वागत है। बताइए आज आप क्या खाना पसंद करेंगे—वेज, नॉन-वेज, बिरयानी या टेबल बुकिंग?${offerNote}`;
    }
    const offerNote = activeOffer ? `\n\n🎁 Today's Special: *${activeOffer.title}* — ${activeOffer.message}` : "";
    return `Welcome to *${settings.restaurantName}*${nameClean ? `, ${nameClean}` : ""}! 🍽️😊 We're delighted to have you here. How can I help you today—would you like to explore our menu, check today's specials, or book a table?${offerNote}`;
  }

  if (/(book|table|reserv|seat|टेबल|बुक)/i.test(text)) {
    return useHindi
      ? `बिल्कुल ${greetingHi}! 😊 *${settings.restaurantName}* में टेबल बुक करने के लिए कृपया बताएं:\n1. कितने लोग आएंगे?\n2. किस तारीख और कितने बजे आना चाहेंगे?\n\n(हम रोज़ाना ${settings.restaurantHours} खुले रहते हैं, या आप ${settings.restaurantPhone || "+91 93087 53934"} पर कॉल भी कर सकते हैं।)`
      : `Sure${nameClean ? ` ${nameClean}` : ""}! 😊 I'd be happy to help book a table at *${settings.restaurantName}*.\nPlease share:\n1. Date & time\n2. Number of guests\n\n(We're open ${settings.restaurantHours}, or you can call us at ${settings.restaurantPhone || "+91 93087 53934"}.)`;
  }

  if (/(time|timing|open|close|location|address|phone|number|call|कहाँ|समय|खुला|नंबर)/i.test(text)) {
    return useHindi
      ? `*${settings.restaurantName}* रोज़ाना ${settings.restaurantHours} तक खुला रहता है।\n📍 पता: ${settings.restaurantLocation}\n📞 फ़ोन: ${settings.restaurantPhone || "+91 93087 53934"}\n\nबताइए क्या मैं आपके लिए टेबल या ऑर्डर नोट करूँ? 😊`
      : `*${settings.restaurantName}* is open daily from ${settings.restaurantHours}.\n📍 Address: ${settings.restaurantLocation}\n📞 Phone: ${settings.restaurantPhone || "+91 93087 53934"}\n\nWould you like to book a table or check our menu? 😊`;
  }

  if (/(offer|discount|deal|ऑफर|छूट)/i.test(text)) {
    if (useHindi) {
      return activeOffer
        ? `🎉 जी हाँ! अभी हमारा ऑफर चल रहा है: *${activeOffer.title}*\n${activeOffer.message}`
        : `अभी कोई नया स्पेशल ऑफर लाइव नहीं है, लेकिन हमारी 339+ डिशें ताज़ा बनती हैं! बताइए क्या ट्राई करना चाहेंगे?`;
    }
    return activeOffer
      ? `🎉 Yes! We currently have a special offer: *${activeOffer.title}*\n${activeOffer.message}`
      : `No special promo is active right now, though all 339+ dishes on our menu are freshly prepared! What are you craving today? 😊`;
  }

  if (/(review|feedback|rating|रिव्यू)/i.test(text)) {
    return useHindi
      ? `आपका फीडबैक हमारे लिए बहुत मायने रखता है! 🙏 कृपया यहाँ Google Review दे दें:\n${settings.googleReviewUrl}`
      : `Your feedback means a lot to us! 🙏 Please share a quick Google Review here:\n${settings.googleReviewUrl}`;
  }

  const matches = searchMenu(userMessage, 5);
  if (matches.length > 0) {
    const lines = matches.map(
      (d) => `• *${d.name}* (${d.type === "veg" ? "🟢 Veg" : "🔴 Non-Veg"}) — ${d.price}`
    );
    return useHindi
      ? `यहाँ आपके लिए कुछ बढ़िया विकल्प हैं:\n${lines.join("\n")}\n\nबताइए इनमें से कौन-सा ऑर्डर करें या कुछ और देखना चाहेंगे? 😊`
      : `Here are some great picks from our menu:\n${lines.join("\n")}\n\nLet me know which one you'd like or if you want more options! 😊`;
  }

  return useHindi
    ? `नमस्ते ${greetingHi}! 😊 बताइए आप किस डिश, कीमत, ऑफर या टेबल बुकिंग के बारे में जानना चाहते हैं? मैं अभी मदद कर देता हूँ!`
    : `Welcome to *${settings.restaurantName}*${nameClean ? `, ${nameClean}` : ""}! 😊 Let me know which dish, price, offer, or table booking you'd like help with!`;
}

async function generateHumanReply({ phone, customerName, userMessage }) {
  const settings = getSettings();
  const history = phone ? getConversation(phone, 10) : [];
  const systemPrompt = buildSystemPrompt(customerName, userMessage);

  try {
    if (settings.aiProvider === "gemini" && settings.geminiApiKey) {
      const reply = await callGeminiFree({
        apiKey: settings.geminiApiKey,
        model: settings.geminiModel,
        systemPrompt,
        history,
        userMessage
      });
      return { reply, engine: "gemini" };
    }
    if (settings.aiProvider === "groq" && settings.groqApiKey) {
      const reply = await callGroqFree({
        apiKey: settings.groqApiKey,
        model: settings.groqModel,
        systemPrompt,
        history,
        userMessage
      });
      return { reply, engine: "groq" };
    }
  } catch (err) {
    console.error("[AI fallback triggered]", err.message);
  }

  return {
    reply: buildLocalMenuReply(customerName, userMessage, history),
    engine: "local-menu-fallback"
  };
}

module.exports = {
  generateHumanReply
};
