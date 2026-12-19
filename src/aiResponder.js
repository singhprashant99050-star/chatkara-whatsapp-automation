const { getSettings } = require("./config");
const { getActiveOffer, getConversation } = require("./store");
const {
  searchMenu,
  getMenuSummary,
  getMenuPdfPath,
  findFilteredMenuRequest,
  isFullMenuRequest
} = require("./menuLoader");

function cleanShortReply(raw) {
  const text = String(raw || "").replace(/\r/g, "").trim();
  if (!text) return "";

  const parts = text
    .split(/\n+|(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const unique = [];
  const seen = new Set();
  for (const part of parts) {
    const norm = part.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    if (!norm || seen.has(norm)) continue;
    seen.add(norm);
    unique.push(part);
    if (unique.length >= 2) break;
  }

  let out = unique.join(" ").trim();
  if (out.length > 260) {
    out = `${out.slice(0, 257).trim()}...`;
  }
  return out || text;
}

function wasNameUsedRecently(customerName, history = []) {
  const clean = String(customerName || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
  if (!clean || clean === "guest" || clean === "friend") return true;
  const recentAssistant = history.filter((m) => m.role === "assistant").slice(-10);
  const firstWord = clean.split(" ")[0];
  return recentAssistant.some((m) => {
    const norm = String(m.text || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
    return norm.includes(clean) || (firstWord.length >= 3 && norm.includes(firstWord));
  });
}

function buildSystemPrompt(customerName, userMessage, history = []) {
  const settings = getSettings();
  const summary = getMenuSummary();
  const matches = searchMenu(userMessage, 8);
  const activeOffer = getActiveOffer();
  const isRealName = Boolean(
    customerName && !/^(guest|friend)$/i.test(String(customerName).trim())
  );
  const nameUsed = wasNameUsedRecently(customerName, history);
  const nameLine =
    !isRealName || nameUsed
      ? `6. Do NOT mention the customer's name again in this reply.`
      : `6. Address the customer naturally as "${customerName}" once if helpful, and avoid repeating their name.`;

  const matchedText =
    matches.length > 0
      ? matches
          .map((d) => `- ${d.name} (${d.type === "veg" ? "Veg" : "Non-Veg"}) — ${d.price}`)
          .join("\n")
      : "No exact dish matched; highlight popular Veg/Non-Veg dishes and invite them to dine or order.";

  const offerText = activeOffer
    ? `Active Offer: "${activeOffer.title}" — ${activeOffer.message}`
    : "No special offer currently active.";

  return [
    `You are the official WhatsApp hospitality host for "${settings.restaurantName}" restaurant.`,
    `Customer: ${customerName || "Guest"} | Hours: ${settings.restaurantHours} | Location: ${settings.restaurantLocation} | Phone: ${settings.restaurantPhone || "+91 93087 53934"} | Review: ${settings.googleReviewUrl}`,
    `Menu (${summary.totalDishes} dishes):\n${matchedText}\n${offerText}`,
    `Strict Rules:`,
    `1. Talk ONLY about ${settings.restaurantName}'s food, dishes, taste, prices, offers, ordering, or table booking. If off-topic, steer politely back to ${settings.restaurantName}.`,
    `2. Gently convince the customer to try a dish, visit today, place an order, or book a table.`,
    `3. Keep replies VERY SHORT and direct: maximum 1-2 crisp sentences (under 35 words total). NEVER repeat the same sentence or dish twice.`,
    `4. Quote only dishes & prices from the list above. NEVER say owner/manager will reply—handle every question directly yourself.`,
    `5. Default to friendly English; reply in Hindi/Hinglish only if the customer writes in Hindi/Hinglish.`,
    nameLine
  ].join("\n\n");
}

async function callGeminiModel({ apiKey, model, systemPrompt, history, userMessage }) {
  const activeModel =
    !model || model === "gemini-3.8-flash" || model === "gemini-3.5-flash-lite"
      ? "gemini-2.5-flash-lite"
      : model;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    activeModel
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const rawTurns = [
    ...history.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      text: String(msg.text || "").trim()
    })),
    { role: "user", text: String(userMessage || "").trim() }
  ].filter((t) => t.text.length > 0);

  const contents = [];
  for (const turn of rawTurns) {
    if (contents.length === 0 && turn.role !== "user") continue;
    const prev = contents[contents.length - 1];
    if (prev && prev.role === turn.role) {
      prev.parts[0].text += `\n${turn.text}`;
    } else {
      contents.push({ role: turn.role, parts: [{ text: turn.text }] });
    }
  }

  const generationConfig = {
    temperature: 0.45,
    maxOutputTokens: 110
  };
  if (activeModel.includes("2.5") || activeModel.includes("3.")) {
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(7000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    const err = new Error(`Gemini API error (${res.status}): ${errText.slice(0, 200)}`);
    err.status = res.status;
    throw err;
  }

  const data = await res.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!reply) throw new Error("Gemini returned empty response");
  return cleanShortReply(reply);
}

async function callGeminiFree({ apiKey, model, systemPrompt, history, userMessage }) {
  try {
    return await callGeminiModel({ apiKey, model, systemPrompt, history, userMessage });
  } catch (err) {
    if ((err.status === 503 || err.status === 429 || err.status === 404) && model !== "gemini-2.5-flash-lite") {
      return await callGeminiModel({
        apiKey,
        model: "gemini-2.5-flash-lite",
        systemPrompt,
        history,
        userMessage
      });
    }
    throw err;
  }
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
      temperature: 0.5,
      max_tokens: 140
    })
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Groq API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error("Groq returned empty response");
  return cleanShortReply(reply);
}

function isHindiMessage(userMessage) {
  const raw = String(userMessage || "");
  if (/[\u0900-\u097F]/.test(raw)) return true;
  return /\b(hindi|namaste|kahan|kitne|kitna|batao|chahiye|karna|karo|hai|haan|nahi|mujhe|aap|khana|khula)\b/i.test(
    raw
  );
}

function buildLocalMenuReply(customerName, userMessage, history = []) {
  const settings = getSettings();
  const text = String(userMessage || "").toLowerCase();
  const activeOffer = getActiveOffer();
  const useHindi = isHindiMessage(userMessage);
  const nameClean = customerName && customerName !== "Guest" ? customerName : "";
  const lastAssistant = [...history].reverse().find((m) => m.role === "assistant")?.text || "";
  const inTableBookingFlow = /book a table|टेबल बुक/i.test(lastAssistant);

  if (inTableBookingFlow) {
    const hasGuestCount = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s*(people|persons|guests|log|लोग|जन)/i.test(text);
    const hasTime = /\b(\d{1,2}(:\d{2})?\s*(am|pm)|baje|बजे|evening|night|lunch|dinner)\b/i.test(text);
    if (hasGuestCount && hasTime) {
      return useHindi
        ? `आपकी टेबल (${userMessage}) *${settings.restaurantName}* में नोट कर ली है! कोई खास डिश पहले से तैयार रखें?`
        : `Your table (${userMessage}) at *${settings.restaurantName}* is noted! Shall we keep any signature dish ready for you?`;
    }
    return useHindi
      ? `नोट कर लिया—बस ${!hasTime ? "कितने बजे" : "कितने लोग"} आएंगे यह बता दें ताकि टेबल पक्की कर दूँ!`
      : `Noted! Just share ${!hasTime ? "the time" : "how many guests"} so I can confirm your table.`;
  }

  if (/^(hi|hello|hey|namaste|नमस्ते|hlo)\b/i.test(text.trim())) {
    if (useHindi) {
      return activeOffer
        ? `*${settings.restaurantName}* में स्वागत है! आज *${activeOffer.title}* चल रहा है—क्या आज के लिए टेबल बुक करें?`
        : `*${settings.restaurantName}* में स्वागत है! आज बिरयानी या पनीर टिक्का ट्राई करेंगे, या टेबल बुक करूँ?`;
    }
    return activeOffer
      ? `Welcome to *${settings.restaurantName}*${nameClean ? `, ${nameClean}` : ""}! Don't miss *${activeOffer.title}*—shall I book a table or share specials?`
      : `Welcome to *${settings.restaurantName}*${nameClean ? `, ${nameClean}` : ""}! Our biryani and tandoori starters are fresh off the grill—want to book a table?`;
  }

  if (/(book|table|reserv|seat|टेबल|बुक)/i.test(text)) {
    return useHindi
      ? `जरूर! कितने लोगों के लिए और कितने बजे की टेबल बुक करूँ?`
      : `We'd love to host you at *${settings.restaurantName}*! For how many guests and what time should I reserve?`;
  }

  if (/(time|timing|open|close|location|address|phone|number|call|कहाँ|समय|खुला|नंबर)/i.test(text)) {
    return useHindi
      ? `*${settings.restaurantName}* रोज़ ${settings.restaurantHours} तक खुला है (${settings.restaurantLocation})। आज के लिए टेबल बुक करूँ?`
      : `*${settings.restaurantName}* is open daily ${settings.restaurantHours} at ${settings.restaurantLocation}. Want me to reserve a table?`;
  }

  if (/(offer|discount|deal|ऑफर|छूट)/i.test(text)) {
    if (useHindi) {
      return activeOffer
        ? `अभी *${activeOffer.title}* चल रहा है—${activeOffer.message}। अभी टेबल बुक करें?`
        : `आज हमारे शेफ़-स्पेशल प्लैटर और बिरयानी कॉम्बो बेस्ट वैल्यू में हैं—क्या ऑर्डर देखना चाहेंगे?`;
    }
    return activeOffer
      ? `Enjoy *${activeOffer.title}* — ${activeOffer.message}! Ready to book a table or order?`
      : `Our freshly prepared chef specials and biryani combos are guest favorites today—want top picks or a table booking?`;
  }

  if (/(review|feedback|rating|रिव्यू)/i.test(text)) {
    return useHindi
      ? `आपके प्यार के लिए धन्यवाद! कृपया यहाँ रिव्यू दें: ${settings.googleReviewUrl}`
      : `Thank you for dining with us! Share a quick review here: ${settings.googleReviewUrl}`;
  }

  const matches = searchMenu(userMessage, 3);
  if (matches.length > 0) {
    const lines = matches.map((d) => `*${d.name}* (${d.price})`).join(", ");
    return useHindi
      ? `हमारे बेस्ट विकल्प: ${lines}। आज ही टेबल बुक करें या ऑर्डर बताएं!`
      : `Must-try picks right now: ${lines}. Shall I help you order or reserve a table today?`;
  }

  return useHindi
    ? `*${settings.restaurantName}* में आज क्या पसंद करेंगे—बिरयानी, पनीर स्पेशल या टेबल बुकिंग?`
    : `At *${settings.restaurantName}*, our fresh biryani and tandoori starters are a must-try! Want menu picks or a table booking?`;
}

function formatFilteredMenuReply(filtered, useHindi, restaurantName) {
  const { title, items, categoryNameMap } = filtered;
  const maxItems = 60;
  const shown = items.slice(0, maxItems);
  const grouped = new Map();

  for (const item of shown) {
    const catLabel = categoryNameMap.get(item.category) || "Specials";
    if (!grouped.has(catLabel)) grouped.set(catLabel, []);
    grouped.get(catLabel).push(`• ${item.name} — *${item.price}*`);
  }

  const sections = [];
  for (const [catLabel, lines] of grouped.entries()) {
    sections.push(`*${catLabel}*\n${lines.join("\n")}`);
  }

  const header = useHindi
    ? `*${restaurantName} — ${title} मेन्यू* (${shown.length}${items.length > maxItems ? `+` : ""} आइटम्स):`
    : `*${restaurantName} — ${title} Menu* (${shown.length}${items.length > maxItems ? `+` : ""} items):`;

  const footer =
    items.length > maxItems
      ? useHindi
        ? `\n\n_बाकी आइटम्स के लिए खास कैटेगरी लिखें (जैसे Paneer, Biryani, Starters) या पूरा PDF पाने के लिए 'Menu' लिखें।_`
        : `\n\n_Reply with a specific category (e.g. Paneer, Biryani, Starters) or send 'Menu' for the full PDF._`
      : useHindi
      ? `\n\nऑर्डर करने या टेबल बुक करने के लिए डिश का नाम बताएं!`
      : `\n\nReply with any dish name to order or book a table!`;

  return `${header}\n\n${sections.join("\n\n")}${footer}`;
}

async function generateHumanReply({ phone, customerName, userMessage }) {
  const settings = getSettings();
  const useHindi = isHindiMessage(userMessage);
  const pdfPath = getMenuPdfPath();

  if (pdfPath && isFullMenuRequest(userMessage)) {
    const caption = useHindi
      ? `यह रहा *${settings.restaurantName}* का पूरा मेन्यू (PDF)! किसी भी डिश को ऑर्डर करने या टेबल बुक करने के लिए बताएं। 😊`
      : `Here is the complete *${settings.restaurantName}* menu (PDF)! Let me know what you'd like to order or if you want a table booked. 😊`;
    return {
      reply: caption,
      engine: "menu-pdf",
      sendMenuPdf: true,
      pdfPath
    };
  }

  const filtered = findFilteredMenuRequest(userMessage);
  if (filtered) {
    return {
      reply: formatFilteredMenuReply(filtered, useHindi, settings.restaurantName),
      engine: "menu-filter",
      sendMenuPdf: false
    };
  }

  const history = phone ? getConversation(phone, 6) : [];
  const systemPrompt = buildSystemPrompt(customerName, userMessage, history);

  try {
    if (settings.aiProvider === "gemini" && settings.geminiApiKey) {
      const reply = await callGeminiFree({
        apiKey: settings.geminiApiKey,
        model: settings.geminiModel,
        systemPrompt,
        history,
        userMessage
      });
      return { reply, engine: "gemini", sendMenuPdf: false };
    }
    if (settings.aiProvider === "groq" && settings.groqApiKey) {
      const reply = await callGroqFree({
        apiKey: settings.groqApiKey,
        model: settings.groqModel,
        systemPrompt,
        history,
        userMessage
      });
      return { reply, engine: "groq", sendMenuPdf: false };
    }
  } catch (err) {
    console.error("[AI fallback triggered]", err.message);
  }

  return {
    reply: buildLocalMenuReply(customerName, userMessage, history),
    engine: "local-menu-fallback",
    sendMenuPdf: false
  };
}

function isGreetingOnly(userMessage) {
  return /^(hi|hello|hey|namaste|namaskar|hlo|hola|good\s*(morning|afternoon|evening)|नमस्ते|नमस्कार|हाय|हेलो)[\s!.,🙏😊]*$/i.test(
    String(userMessage || "").trim()
  );
}

function buildIncomingWelcomeMessage(customerName, userMessage) {
  const settings = getSettings();
  const useHindi = isHindiMessage(userMessage);
  const nameClean = customerName && customerName !== "Guest" ? customerName : "";
  const guestEn = nameClean ? `, ${nameClean}` : "";
  const guestHi = nameClean ? ` ${nameClean} जी` : "";
  const activeOffer = getActiveOffer();

  if (useHindi) {
    const offerNote = activeOffer
      ? `\n🎁 आज का स्पेशल ऑफर: *${activeOffer.title}* — ${activeOffer.message}`
      : "";
    return `*${settings.restaurantName}* में आपका हार्दिक स्वागत है${guestHi}! 🍽️✨\nरातु रोड, राँची से जुड़ने के लिए धन्यवाद! पूरा PDF मेन्यू पाने के लिए *"Menu"* लिखें या किसी भी डिश व टेबल बुकिंग के बारे में पूछें। 😊${offerNote}`;
  }

  const offerNote = activeOffer
    ? `\n🎁 Today's Special: *${activeOffer.title}* — ${activeOffer.message}`
    : "";
  return `Warm welcome to *${settings.restaurantName}*${guestEn}! 🍽️✨\nThank you for messaging us at Ratu Road, Ranchi! Reply *"Menu"* anytime for our full menu PDF, or ask about dishes, offers, or table booking. 😊${offerNote}`;
}

module.exports = {
  generateHumanReply,
  buildIncomingWelcomeMessage,
  isGreetingOnly
};
