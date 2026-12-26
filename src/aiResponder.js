const defaultConfig = require("./config");
const defaultStore = require("./store");
const defaultMenuLoader = require("./menuLoader");

function createAiResponder({
  getSettings = defaultConfig.getSettings,
  store = defaultStore,
  menuLoader = defaultMenuLoader
} = {}) {
  const { getActiveOffer, getConversation, findCustomer } = store;
  const {
    loadMenu,
    searchMenu,
    getMenuSummary,
    getMenuPdfPath,
    findFilteredMenuRequest,
    isFullMenuRequest
  } = menuLoader;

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
  if (out.length > 175) {
    out = `${out.slice(0, 172).trim()}...`;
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

const NON_DISH_QUERY_WORDS = new Set([
  "the", "and", "for", "with", "from", "this", "that", "these", "those",
  "what", "where", "when", "why", "who", "how", "which", "are", "was", "were",
  "will", "would", "can", "could", "should", "have", "has", "had", "you", "your",
  "yours", "our", "ours", "located", "location", "address", "place", "timing",
  "timings", "hours", "open", "close", "today", "tonight", "tomorrow", "now",
  "here", "there", "please", "pls", "plz", "restaurant", "chatkara", "hotel",
  "food", "dish", "dishes", "item", "items", "menu", "want", "need", "like",
  "give", "send", "show", "tell", "know", "about", "some", "any", "yes", "nope",
  "nahi", "nhi", "haan", "han", "hanji", "ok", "okay", "thanks", "thank", "bye",
  "sir", "madam", "maam", "bro", "bhai", "bhaiya", "dost", "hai", "hain", "kya",
  "kaun", "kon", "kahan", "kaha", "kab", "kaise", "kyu", "kyun", "mein", "par",
  "liye", "wala", "wali", "wale", "yahan", "yaha", "wahan", "abhi", "mil",
  "raha", "rahi", "rahe", "milta", "milti", "milega", "milegi", "chahiye",
  "batao", "batayein", "bhejo", "dikhao", "khana", "khane", "peena", "pine",
  "karo", "karna", "karein", "dena", "lena", "hoga", "hum", "aap", "tum",
  "main", "mujhe", "humein", "price", "prices", "rate", "rates", "cost",
  "kitna", "kitne", "available", "serve", "sell", "order", "book", "table",
  "pack", "parcel", "delivery", "takeaway", "plate", "half", "full", "piece",
  "pieces", "pcs", "offer", "offers", "discount", "deal", "combo", "review",
  "phone", "number", "call", "contact", "banao", "banate", "rakhte", "veg",
  "non", "nonveg", "best", "special", "famous", "recommend", "suggest",
  "family", "party", "birthday", "anniversary", "kuch", "aur", "ek", "do"
]);

function looksLikeItemRequest(userMessage) {
  return /(chahiye|milega|milegi|milta|milti|hai\s*kya|h\s*kya|available|do\s+you\s+(have|serve|sell)|want|need|order|bhejo|bhej\s*do|pack|parcel|plate|price|rate|cost|kitna|kitne|चाहिए|मिलेगा|मिलेगी|है\s*क्या|मिलता)/i.test(
    String(userMessage || "")
  );
}

function getUnmatchedMenuTokens(userMessage) {
  const catalog = typeof loadMenu === "function" ? loadMenu() : { items: [] };
  const items = Array.isArray(catalog?.items) ? catalog.items : [];
  if (!items.length) return [];

  const q = String(userMessage || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .trim();
  const tokens = q
    .split(/\s+/)
    .filter((t) => /^[a-z0-9]{3,}$/i.test(t) && !NON_DISH_QUERY_WORDS.has(t));
  if (!tokens.length) return [];

  const fullHaystack = items
    .map((it) => `${it.name || ""} ${it.desc || ""} ${it.category || ""}`)
    .join(" ")
    .toLowerCase();

  return tokens.filter((tok) => {
    const stem = tok.endsWith("s") && tok.length >= 4 ? tok.slice(0, -1) : tok;
    const re = new RegExp(`(?:^|[^a-z0-9])(?:${tok}|${stem})(?:s|es)?(?:$|[^a-z0-9])`, "i");
    return !re.test(fullHaystack);
  });
}

function buildDirectFactReply(userMessage, settings, lang) {
  const text = String(userMessage || "").toLowerCase().trim();
  if (!text) return null;
  if (/(book|table|reserv|order|delivery|parcel|menu|offer|combo|टेबल|बुक|ऑफर|मेन्यू|मेनू)/i.test(text)) {
    return null;
  }

  const asksLocation = /(located|location|address|where\b|kahan|kaha|pata|kidhar|map|rasta|direction|jagah|कहाँ|पता|लोकेशन)/i.test(
    text
  );
  const asksTiming = /(time|timing|timings|open|close|hours|kab\s*khul|kab\s*band|kitne\s*baje\s*(khul|band)|समय|खुला)/i.test(
    text
  );
  const asksPhone = /(phone|mobile|helpline|contact|call\s*(number|kar|karein|karen)|phone\s*number|contact\s*number|फोन|फ़ोन|संपर्क\s*नंबर)/i.test(
    text
  );

  if (asksLocation && !asksTiming && !asksPhone) {
    if (lang === "hindi") {
      return `📍 *${settings.restaurantName}* का पता: ${settings.restaurantLocation}`;
    }
    if (lang === "english") {
      return `📍 *${settings.restaurantName}*'s address: ${settings.restaurantLocation}`;
    }
    return `📍 *${settings.restaurantName}* ka address: ${settings.restaurantLocation}`;
  }

  if (asksTiming && !asksLocation && !asksPhone) {
    if (lang === "hindi") {
      return `🕒 *${settings.restaurantName}* का समय: ${settings.restaurantHours}`;
    }
    if (lang === "english") {
      return `🕒 *${settings.restaurantName}*'s timings: ${settings.restaurantHours}`;
    }
    return `🕒 *${settings.restaurantName}* ka timing: ${settings.restaurantHours}`;
  }

  if (asksPhone && !asksLocation && !asksTiming) {
    if (lang === "hindi") {
      return `📞 *${settings.restaurantName}* का फ़ोन नंबर: *${settings.restaurantPhone}*`;
    }
    if (lang === "english") {
      return `📞 *${settings.restaurantName}*'s contact number: *${settings.restaurantPhone}*`;
    }
    return `📞 *${settings.restaurantName}* ka contact number: *${settings.restaurantPhone}*`;
  }

  return null;
}

function buildSystemPrompt(customerName, userMessage, history = [], preferredLanguage = "") {
  const settings = getSettings();
  const summary = getMenuSummary();
  const matches = searchMenu(userMessage, 8);
  const unmatchedTokens = getUnmatchedMenuTokens(userMessage);
  const activeOffer = getActiveOffer();
  const targetLang = resolveReplyLanguage(userMessage, preferredLanguage);
  const isRealName = Boolean(
    customerName && !/^(guest|friend)$/i.test(String(customerName).trim())
  );
  const nameUsed = wasNameUsedRecently(customerName, history);
  const nameLine =
    !isRealName || nameUsed
      ? `6. Do NOT mention the customer's name again in this reply.`
      : `6. Address the customer naturally as "${customerName}" once if helpful, and avoid repeating their name.`;

  const bizType = settings.businessType || "restaurant";
  let matchedText = "";
  if (matches.length > 0 && unmatchedTokens.length === 0) {
    matchedText = matches
      .map((d) => `- ${d.name}${d.type ? ` (${d.type === "veg" ? "Veg" : "Non-Veg"})` : ""}${d.price ? ` — ${d.price}` : ""}`)
      .join("\n");
  } else if (unmatchedTokens.length > 0 && looksLikeItemRequest(userMessage)) {
    matchedText = `REQUESTED ITEM NOT IN MENU (${unmatchedTokens.join(", ")}). Clearly say this item is NOT available on ${settings.restaurantName}'s menu.`;
  } else if (matches.length > 0) {
    matchedText = matches
      .map((d) => `- ${d.name}${d.type ? ` (${d.type === "veg" ? "Veg" : "Non-Veg"})` : ""}${d.price ? ` — ${d.price}` : ""}`)
      .join("\n");
  } else {
    matchedText =
      `NO matching item found in the menu/catalog. If the customer asked for any dish, drink, or item not listed here, clearly say it is NOT available on our menu.`;
  }

  const offerText = activeOffer
    ? `Active Offer: "${activeOffer.title}" — ${activeOffer.message}`
    : "No special offer currently active.";

  const languageRule =
    targetLang === "hindi"
      ? `1. STRICTLY reply in clear, warm Devanagari Hindi (हिंदी). Do not switch languages.`
      : targetLang === "english"
      ? `1. STRICTLY reply in clean, polite English. Do not switch languages.`
      : `1. STRICTLY reply in warm, natural Hinglish (Hindi written in Roman/English script + simple English words). NEVER write Devanagari script or switch to stiff pure English.`;

  const extraInstructions = settings.customNotes ? `\nBusiness Notes: ${settings.customNotes}` : "";

  return [
    `You are the official AI Assistant for "${settings.restaurantName}" (${bizType}).`,
    `Customer: ${customerName || "Guest"} | Hours: ${settings.restaurantHours} | Location: ${settings.restaurantLocation} | Phone: ${settings.restaurantPhone || ""}${settings.googleReviewUrl ? ` | Review: ${settings.googleReviewUrl}` : ""}${extraInstructions}`,
    `Catalog/Menu (${summary.totalDishes} items):\n${matchedText}\n${offerText}`,
    `Strict Rules:`,
    languageRule,
    `2. Answer ONLY what the customer specifically asked — never add extra unrequested details. If they ask for address, give ONLY the address; if they ask for timing, give ONLY the timing; if they ask for phone, give ONLY the phone number. If they ask who you are, introduce yourself briefly as ${settings.restaurantName}'s AI Assistant.`,
    `3. If the customer asks for a food item or dish that is NOT in the menu/catalog above, clearly and politely tell them it is NOT available on our menu (e.g. "Yeh hamare menu mein nahi hai" / "यह हमारे मेन्यू में नहीं है" / "Sorry, this item is not available on our menu"). NEVER push random items or offers unless asked.`,
    `4. Keep every reply short and crisp: 1-2 brief sentences (under 28 words total). NEVER repeat upsell lines or tell them "reply Menu to see menu".`,
    `5. Quote only items & prices from the list above. NEVER say owner/manager will reply—handle every question directly yourself.`,
    nameLine
  ].join("\n\n");
}

async function callGeminiModel({ apiKey, model, systemPrompt, history, userMessage }) {
  const activeModel = model || "gemini-3.8-flash";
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
  if (activeModel === "gemini-2.5-flash") {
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
  const candidates = [];
  for (const m of ["gemini-3.8-flash", model, "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-3.5-flash-lite"]) {
    if (m && !candidates.includes(m)) candidates.push(m);
  }
  const errors = [];
  for (const candidate of candidates) {
    try {
      return await callGeminiModel({
        apiKey,
        model: candidate,
        systemPrompt,
        history,
        userMessage
      });
    } catch (err) {
      errors.push(`${candidate}:${err.status || "err"}`);
      if (![400, 404, 429, 500, 503].includes(err.status)) {
        throw err;
      }
    }
  }
  throw new Error(`Gemini failed [${errors.join(", ")}]`);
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
  return /\b(hindi|namaste|kahan|kitne|kitna|batao|batayein|chahiye|karna|karo|hai|hain|haan|nahi|mujhe|aap|tum|khana|khula|wala|kaunsa|baje|bhaiya|ji|accha|theek|bhejo|dikhao|milega|lena|kaun|kon|pata)\b/i.test(
    raw
  );
}

function isPureEnglishMessage(userMessage) {
  const raw = String(userMessage || "").trim();
  if (!raw || /[\u0900-\u097F]/.test(raw)) return false;
  if (isHindiMessage(raw) || isGreetingOnly(raw)) return false;
  const words = raw.split(/\s+/).filter(Boolean);
  if (words.length < 4) return false;
  const englishGrammarHits = raw.match(
    /\b(i|we|you|are|is|am|can|could|would|please|want|need|what|which|where|when|how|who|for|the|have|with|your|today|tonight|tomorrow|open|reserve|order|like|book|located|location|address|timing|menu|food|serve)\b/gi
  );
  return Boolean(englishGrammarHits && englishGrammarHits.length >= 2);
}

function resolveReplyLanguage(userMessage, preferredLanguage = "") {
  const pref = String(preferredLanguage || "").toLowerCase().trim();
  if (pref === "hindi" || pref === "english" || pref === "hinglish") {
    return pref;
  }
  if (/[\u0900-\u097F]/.test(String(userMessage || ""))) return "hindi";
  if (isPureEnglishMessage(userMessage)) return "english";
  return "hinglish";
}

function parseLanguageChoice(userMessage, awaitingLanguageSelection = false) {
  const q = String(userMessage || "").toLowerCase().trim();
  if (!q || q.split(/\s+/).length > 5) return null;
  if (/^(?:option\s*)?1$|\bhinglish\b/i.test(q)) {
    return q === "1" || q === "option 1" ? (awaitingLanguageSelection ? "hinglish" : null) : "hinglish";
  }
  if (/^(?:option\s*)?2$|\bhindi\b|हिंदी|हिन्दी/i.test(q)) {
    return q === "2" || q === "option 2" ? (awaitingLanguageSelection ? "hindi" : null) : "hindi";
  }
  if (/^(?:option\s*)?3$|\benglish\b/i.test(q)) {
    return q === "3" || q === "option 3" ? (awaitingLanguageSelection ? "english" : null) : "english";
  }
  return null;
}

function buildLanguagePromptMessage() {
  return [
    `Which language are you comfortable in? 😊`,
    `1️⃣ *Hinglish*`,
    `2️⃣ *Hindi*`,
    `3️⃣ *English*`
  ].join("\n");
}

function buildLanguageAckMessage(lang, restaurantName = "CHATKARA") {
  if (lang === "hindi") {
    return `बहुत बढ़िया! अब हम हिंदी में बात करेंगे। 😊 बताइए आज *${restaurantName}* के मेन्यू, ऑफर्स, पता या टेबल बुकिंग में आपकी कैसे मदद करूँ?`;
  }
  if (lang === "english") {
    return `Wonderful! I'll assist you in English from now on. 😊 How can I help you today with *${restaurantName}*'s menu, offers, location, or table booking?`;
  }
  return `Perfect! Ab hum aaram se Hinglish mein baat karenge. 😊 Batayein aaj *${restaurantName}* ke menu, offers, address ya table booking mein kaise madad karoon?`;
}

function detectOfferSelection(userMessage, activeOffer, history = []) {
  if (!activeOffer || !activeOffer.message) return null;
  const text = String(userMessage || "").toLowerCase().trim();
  const offerLines = String(activeOffer.message)
    .split(/\n+/)
    .map((l) => l.replace(/^[>\s•-]+/, "").trim())
    .filter(Boolean);
  if (offerLines.length === 0) return null;

  const recentText = history
    .slice(-4)
    .map((m) => String(m.text || "").toLowerCase())
    .join("\n");
  const offerMentionedRecently =
    recentText.includes("offer") ||
    recentText.includes("combo") ||
    recentText.includes(String(activeOffer.title || "").toLowerCase());

  if (/\bnon[-\s]?veg\b/i.test(text)) {
    const match = offerLines.find((l) => /non[-\s]?veg/i.test(l));
    if (match) return match;
  }
  if (/\bveg\b/i.test(text) && !/\bnon[-\s]?veg\b/i.test(text)) {
    const match = offerLines.find((l) => /\bveg\b/i.test(l) && !/non[-\s]?veg/i.test(l));
    if (match) return match;
  }

  for (const line of offerLines) {
    const priceMatch = line.match(/rs\.?\s*(\d{2,5})/i);
    if (priceMatch && new RegExp(`\\b${priceMatch[1]}\\b`).test(text)) {
      return line;
    }
  }

  if (offerMentionedRecently) {
    if (/^(1|first|pehla|pehle|1st|one)\b|\b(first|pehla)\s*(wala|combo|offer)?\b/i.test(text)) {
      return offerLines[0] || null;
    }
    if (/^(2|second|dusra|doosra|2nd|two)\b|\b(second|dusra|doosra)\s*(wala|combo|offer)?\b/i.test(text)) {
      return offerLines[1] || offerLines[0] || null;
    }
    if (/\bcombo\b/i.test(text) && offerLines.length === 1) {
      return offerLines[0];
    }
  }

  return null;
}

function buildLocalMenuReply(customerName, userMessage, history = [], preferredLanguage = "") {
  const settings = getSettings();
  const text = String(userMessage || "").toLowerCase().trim();
  const activeOffer = getActiveOffer();
  const lang = resolveReplyLanguage(userMessage, preferredLanguage);
  const lastAssistantText = [...history].reverse().find((m) => m.role === "assistant")?.text || "";

  const isTopicSwitch = /(who\s+is|who\s+are|kaun|kon|located|location|address|where|kahan|kaha|pata|time|timing|open|close|hours|offer|discount|deal|combo|menu|price|review|no|nahi|nope|cancel)/i.test(
    text
  );
  const inTableBookingFlow =
    !isTopicSwitch &&
    /(kitne\s*logon|kitne\s*baje|कितने\s*लोग|कितने\s*बजे|how\s*many\s*guests|what\s*time\s*would\s*you\s*like\s*your\s*table)/i.test(
      lastAssistantText
    );

  if (inTableBookingFlow) {
    const hasGuestCount = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|ek|do|teen|chaar|paanch)\s*(people|persons|guests|log|jan|jana)\b/i.test(text);
    const hasTime = /\b(\d{1,2}(:\d{2})?\s*(am|pm)|baje|evening|night|lunch|dinner)\b/i.test(text);
    if (hasGuestCount && hasTime) {
      if (lang === "hindi") {
        return `बिल्कुल पक्का! आपकी टेबल (${userMessage}) *${settings.restaurantName}* में नोट कर ली है। 😊 बताइए कुछ और मदद करूँ?`;
      }
      if (lang === "english") {
        return `Confirmed! Your table (${userMessage}) at *${settings.restaurantName}* is noted. 😊 Let me know if you need anything else.`;
      }
      return `Done! Aapki table (${userMessage}) *${settings.restaurantName}* mein note kar li hai. 😊 Batayein kuch aur madad karoon?`;
    }
    if (lang === "hindi") {
      return `नोट कर लिया — बस ${!hasTime ? "कितने बजे" : "कितने लोग आएंगे"} यह बता दें ताकि टेबल पक्की कर दूँ!`;
    }
    if (lang === "english") {
      return `Noted! Could you please share ${!hasTime ? "what time" : "how many guests"} so I can reserve your table?`;
    }
    return `Note kar liya — bas ${!hasTime ? "kitne baje" : "kitne log aayenge"} yeh bata dijiye taaki table pakki kar dein!`;
  }

  const chosenOffer = detectOfferSelection(userMessage, activeOffer, history);
  if (chosenOffer) {
    if (lang === "hindi") {
      return `बढ़िया चुनाव! आपका *${chosenOffer}* नोट कर लिया है। 😊 बताइए डाइन-इन पर आएंगे या डिलीवरी/पार्सल चाहिए?`;
    }
    if (lang === "english") {
      return `Great choice! I've noted *${chosenOffer}* for you. 😊 Would you prefer dine-in or delivery?`;
    }
    return `Badiya choice! Aapka *${chosenOffer}* note kar liya hai. 😊 Batayein aaj dine-in par aayenge ya delivery/parcel chahiye?`;
  }

  if (/(\bwho\s*(is|are)\s*(this|you)\b|\b(tum|aap|you)\s*(kaun|kon)\b|^kaun$|^kon$|कौन\s*हो|आप\s*कौन|तुम\s*कौन)/i.test(text)) {
    if (lang === "hindi") {
      return `मैं *${settings.restaurantName}* रेस्टोरेंट का AI असिस्टेंट हूँ! 😊 बताइए आज मेन्यू, ऑफर्स, पता या टेबल बुकिंग में कैसे मदद करूँ?`;
    }
    if (lang === "english") {
      return `I am the AI Assistant for *${settings.restaurantName}* restaurant! 😊 How can I help you today with our menu, offers, location, or table booking?`;
    }
    return `Main *${settings.restaurantName}* restaurant ka AI Assistant hoon! 😊 Batayein aaj menu, offers, location ya table booking mein kaise madad karoon?`;
  }

  if (/^(no|nope|nahi|nhi|na|nothing|ok|okay|k|thanks|thank\s*you|thnx|ty|bye|alright)[\s!.,🙏😊]*$/i.test(text)) {
    if (lang === "hindi") {
      return `कोई बात नहीं जी! जब भी जरूरत हो हमें मैसेज कर लीजिएगा। आपका दिन शुभ हो! 😊`;
    }
    if (lang === "english") {
      return `No problem at all! Feel free to message anytime whenever you need us. 😊`;
    }
    return `Koi baat nahi ji! Jab bhi mann ho humein message kar lijiyega. 😊`;
  }

  if (/\b(kaise\s*ho|kaisa\s*hai|kaisi\s*ho|kya\s*haal|sab\s*badhiya|sab\s*theek|how\s*are\s*you|how\s*r\s*u|what'?s\s*up|wassup)\b|कैसे\s*ह[ोै]|क्या\s*हाल/i.test(text)) {
    if (lang === "hindi") {
      return `मैं बिल्कुल ठीक हूँ जी! 😊 आप बताइए, आज मैं आपकी क्या मदद कर सकता हूँ?`;
    }
    if (lang === "english") {
      return `I'm doing great, thank you for asking! 😊 How can I help you today?`;
    }
    return `Main ekdum badhiya hoon ji, aap batayein kaise hain? 😊 Aaj kya sewa karoon aapki?`;
  }

  if (/^(haan|han|hanji|haan\s*ji|ji|yes|yep|yeah|hmm+|accha|acha|achha|theek|thik|theek\s*hai|thik\s*hai|sahi\s*hai|nice|good|great|cool|awesome|superb)[\s!.,🙏😊👍]*$/i.test(text)) {
    if (lang === "hindi") {
      return `जी बिल्कुल! 😊 बताइए आगे क्या जानना चाहते हैं?`;
    }
    if (lang === "english") {
      return `Sounds good! 😊 Let me know whenever you need anything.`;
    }
    return `Haan ji bilkul! 😊 Batayein aage aur kuch poochna ho toh?`;
  }

  if (/\b(tasty|yummy|delicious|loved\s*it|amazing|awesome\s*food|bahut\s*accha|badiya\s*tha|mast\s*tha|swaad|maza\s*aaya)\b|स्वादिष्ट|बहुत\s*अच्छा/i.test(text)) {
    if (lang === "hindi") {
      return `आपकी तारीफ़ सुनकर बहुत खुशी हुई! 🙏 हमेशा इसी स्वाद के साथ आपकी सेवा में हाज़िर हैं। 😊`;
    }
    if (lang === "english") {
      return `Thank you so much for the kind words! 🙏 We're always delighted to serve you! 😊`;
    }
    return `Dil se shukriya! 🙏 Yeh sunkar bahut khushi hui, agli baar bhi zaroor aaiyega! 😊`;
  }

  if (/\b(deliver|delivery|parcel|takeaway|pack|home\s*delivery|zomato|swiggy)\b|डिलीवरी|पार्सल/i.test(text)) {
    const phoneInfo = settings.restaurantPhone ? ` Iske liye ${settings.restaurantPhone} par call kar sakte hain.` : "";
    if (lang === "hindi") {
      return `जी, हमारे यहाँ डाइन-इन और पार्सल/टेकअवे दोनों उपलब्ध हैं!${phoneInfo ? ` अधिक जानकारी के लिए ${settings.restaurantPhone} पर कॉल करें।` : ""}`;
    }
    if (lang === "english") {
      return `Yes, we offer both dine-in and takeaway/parcel!${settings.restaurantPhone ? ` Please call ${settings.restaurantPhone} for quick order coordination.` : ""}`;
    }
    return `Ji bilkul! Dine-in ke saath takeaway/parcel bhi available hai.${phoneInfo}`;
  }

  if (/\b(family|party|birthday|anniversary|celebrat|group|parking|kids|couple)\b|बर्थडे|पार्टी|फैमिली/i.test(text)) {
    if (lang === "hindi") {
      return `जी हाँ! *${settings.restaurantName}* परिवार और दोस्तों के साथ सेलिब्रेशन के लिए बेहतरीन जगह है। 😊 कितने लोगों का प्लान है?`;
    }
    if (lang === "english") {
      return `Absolutely! *${settings.restaurantName}* is great for family dining & group celebrations. 😊 How many guests are you planning for?`;
    }
    return `Bilkul ji! *${settings.restaurantName}* family dining aur celebrations ke liye perfect jagah hai. 😊 Batayein kitne logon ka plan hai?`;
  }

  if (isGreetingOnly(userMessage)) {
    if (lang === "hindi") {
      return `हाँ जी! बताइए आज *${settings.restaurantName}* से क्या ऑर्डर करना या टेबल बुक करना पसंद करेंगे? 😊`;
    }
    if (lang === "english") {
      return `Hello! How can I assist you with *${settings.restaurantName}* today — menu, offers, location, or table booking? 😊`;
    }
    return `Haan ji! Batayein aaj *${settings.restaurantName}* se kya order karna ya table book karna pasand karenge? 😊`;
  }

  const directFact = buildDirectFactReply(userMessage, settings, lang);
  if (directFact) {
    return directFact;
  }

  if (/(book|table|reserv|seat|टेबल|बुक)/i.test(text)) {
    if (lang === "hindi") {
      return `ज़रूर! कितने लोगों के लिए और कितने बजे की टेबल बुक करनी है?`;
    }
    if (lang === "english") {
      return `Sure! How many guests will be joining and what time would you like your table?`;
    }
    return `Zaroor! Kitne logon ke liye aur kitne baje ki table book karni hai?`;
  }

  if (/(offer|discount|deal|combo|ऑफर|छूट)/i.test(text)) {
    if (activeOffer) {
      if (lang === "hindi") {
        return `🎁 अभी *${activeOffer.title}* चल रहा है — ${activeOffer.message}। बताइए इनमें से कौन-सा बुक करें? 😊`;
      }
      if (lang === "english") {
        return `🎁 Our *${activeOffer.title}* is active right now — ${activeOffer.message}. Which option would you like to pick? 😊`;
      }
      return `🎁 Abhi *${activeOffer.title}* chal raha hai — ${activeOffer.message}. Batayein kaunsa aapke liye note karein? 😊`;
    }
    if (lang === "hindi") return `अभी कोई अलग कॉम्बो ऑफर सक्रिय नहीं है, पर आप हमारी कोई भी डिश ऑर्डर कर सकते हैं। 😊`;
    if (lang === "english") return `No special combo offer is running right now, though I'd be happy to help you order or reserve a table. 😊`;
    return `Abhi koi alag offer active nahi hai, par aap apni pasand ki koi bhi dish order ya table book kar sakte hain. 😊`;
  }

  if (/(review|feedback|rating|रिव्यू)/i.test(text)) {
    if (lang === "hindi") return `दिल से धन्यवाद! कृपया यहाँ अपना Google Review दें: ${settings.googleReviewUrl}`;
    if (lang === "english") return `Thank you for dining with us! You can share your Google Review here: ${settings.googleReviewUrl}`;
    return `Dil se shukriya! Aap apna Google Review yahan share kar sakte hain: ${settings.googleReviewUrl}`;
  }

  if (/(recommend|suggest|best|special|popular|famous|kya achha|kya accha|kya lun|kya lu)/i.test(text)) {
    const picks = searchMenu(userMessage, 2);
    if (picks.length > 0) {
      const lines = picks.map((d) => `*${d.name}* (${d.price})`).join(lang === "english" ? " and " : " aur ");
      if (lang === "hindi") return `आज गेस्ट्स को ${lines} काफ़ी पसंद आ रहा है! बताइए कौन-सा ट्राई करेंगे?`;
      if (lang === "english") return `Guests have been loving ${lines} recently. Would you like to try either of these?`;
      return `Aaj guests ko ${lines} kaafi pasand aa raha hai! Batayein kaunsa try karna chahenge?`;
    }
  }

  const matches = searchMenu(userMessage, 1);
  const unmatchedTokens = getUnmatchedMenuTokens(userMessage);
  if ((matches.length === 0 || unmatchedTokens.length > 0) && looksLikeItemRequest(userMessage)) {
    if (lang === "hindi") {
      return `माफ़ कीजिए, यह हमारे *${settings.restaurantName}* मेन्यू में नहीं है।`;
    }
    if (lang === "english") {
      return `Sorry, that item is not available on *${settings.restaurantName}*'s menu.`;
    }
    return `Sorry ji, yeh hamare *${settings.restaurantName}* menu mein nahi hai.`;
  }
  if (matches.length > 0 && text.split(/\s+/).length <= 5) {
    const d = matches[0];
    if (lang === "hindi") return `जी, *${d.name}* (${d.price}) उपलब्ध है! बताइए ऑर्डर में जोड़ें या कुछ और जानकारी चाहिए?`;
    if (lang === "english") return `Yes, *${d.name}* (${d.price}) is available! Should I add it to your order or help with anything else?`;
    return `Ji, *${d.name}* (${d.price}) available hai! Batayein order mein add karein ya koi aur jaankari chahiye?`;
  }

  const lastMenuPitch = /menu chahiye|offers dekhne|menu, today/i.test(lastAssistantText);
  if (lang === "hindi") {
    return lastMenuPitch
      ? `जी समझ गया! आप आराम से बताइए क्या पूछना या करवाना चाहते हैं? 😊`
      : `जी बताइए! *${settings.restaurantName}* में आपकी किस तरह मदद करूँ? 😊`;
  }
  if (lang === "english") {
    return lastMenuPitch
      ? `Got it! Feel free to ask me anything specific you'd like to know. 😊`
      : `Sure, how can I help you at *${settings.restaurantName}* today? 😊`;
  }
  return lastMenuPitch
    ? `Ji samajh gaya! Aap bejhijhak batayein kya poochna chahte hain? 😊`
    : `Ji batayein! *${settings.restaurantName}* se judi koi bhi baat pooch sakte hain. 😊`;
}

function formatFilteredMenuReply(filtered, lang, restaurantName) {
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

  const header = `*${restaurantName} — ${title} Menu* (${shown.length}${items.length > maxItems ? `+` : ""} items):`;

  const footer =
    items.length > maxItems
      ? lang === "english"
        ? `\n\n_Reply with a category (e.g. Paneer, Biryani, Starters) or send 'Menu' for the full PDF._`
        : lang === "hindi"
        ? `\n\n_बाकी आइटम्स के लिए कैटेगरी लिखें (जैसे Paneer, Biryani) या पूरे PDF के लिए 'Menu' भेजें।_`
        : `\n\n_Baaki items ke liye category likhein (jaise Paneer, Biryani, Starters) ya poore PDF ke liye 'Menu' bhejein._`
      : lang === "english"
      ? `\n\nLet me know which dish you'd like to order or if you want a table booked!`
      : lang === "hindi"
      ? `\n\nऑर्डर करने या टेबल बुक करने के लिए अपनी पसंद की डिश बताएं!`
      : `\n\nOrder karne ya table book karne ke liye apni pasand ki dish batayein!`;

  return `${header}\n\n${sections.join("\n\n")}${footer}`;
}

function parseReviewRating(userMessage) {
  const q = String(userMessage || "").trim();
  if (!q || q.length > 35) return null;
  const m = q.match(/^(?:rating\s*[:\-]?\s*)?([1-5])(?:\s*(?:\/5|out\s*of\s*5|stars?|star|⭐|🌟))?[\s!.]*$/i);
  if (m) return Number(m[1]);
  return null;
}

function detectTableBookingConfirmed(userMessage, history = []) {
  const text = String(userMessage || "").toLowerCase().trim();
  if (!text) return false;
  const lastAssistantText = [...history].reverse().find((m) => m.role === "assistant")?.text || "";
  const isTopicSwitch = /(who\s+is|who\s+are|kaun|kon|located|location|address|where|kahan|kaha|pata|time|timing|open|close|hours|offer|discount|deal|combo|menu|price|review|no|nahi|nope|cancel)/i.test(
    text
  );
  const inTableBookingFlow =
    !isTopicSwitch &&
    /(kitne\s*logon|kitne\s*baje|कितने\s*लोग|कितने\s*बजे|how\s*many\s*guests|what\s*time\s*would\s*you\s*like\s*your\s*table)/i.test(
      lastAssistantText
    );
  if (!inTableBookingFlow) return false;
  const hasGuestCount = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|ek|do|teen|chaar|paanch)\s*(people|persons|guests|log|jan|jana)\b/i.test(text);
  const hasTime = /\b(\d{1,2}(:\d{2})?\s*(am|pm)|baje|evening|night|lunch|dinner)\b/i.test(text);
  return hasGuestCount && hasTime;
}

async function generateHumanReply({ phone, customerName, userMessage, preferredLanguage = "" }) {
  const settings = getSettings();
  const savedCustomer = phone ? findCustomer(phone) : null;
  const activeLangPref = preferredLanguage || savedCustomer?.preferredLanguage || "";
  const lang = resolveReplyLanguage(userMessage, activeLangPref);
  const pdfPath = getMenuPdfPath();

  if (phone && typeof store.recordCustomerInterest === "function") {
    const quickHits = searchMenu(userMessage, 3);
    const wantsNonVeg = /\b(non[\s-]?veg|chicken|mutton|fish|egg)\b|नॉन[\s-]?वेज|चिकन|मटन/i.test(userMessage);
    const wantsVeg = !wantsNonVeg && /\b(veg|vegetarian|paneer|soya|dal)\b|वेज|पनीर/i.test(userMessage);
    const dietHint = wantsNonVeg ? "nonveg" : wantsVeg ? "veg" : "";
    if (quickHits.length > 0 || dietHint) {
      store.recordCustomerInterest(phone, {
        dishNames: quickHits.map((d) => d.name),
        dietHint
      });
    }
  }

  if (pdfPath && isFullMenuRequest(userMessage)) {
    const caption =
      lang === "english"
        ? `Here is the complete *${settings.restaurantName}* menu (PDF)! Let me know what you'd like to order or if you need a table booked. 😊`
        : lang === "hindi"
        ? `यह रहा *${settings.restaurantName}* का पूरा मेन्यू (PDF)! अपनी पसंद की डिश बताएं, मैं तुरंत ऑर्डर या टेबल बुकिंग में मदद कर दूँगा। 😊`
        : `Yeh raha *${settings.restaurantName}* ka poora menu (PDF)! Apni pasand ki dish batayein, main turant order ya table booking mein madad kar doonga. 😊`;
    return {
      reply: caption,
      engine: "menu-pdf",
      sendMenuPdf: true,
      pdfPath
    };
  }

  const activeOffer = getActiveOffer();
  const history = phone ? getConversation(phone, 6) : [];
  const bookingConfirmed = detectTableBookingConfirmed(userMessage, history);
  const chosenOffer = detectOfferSelection(userMessage, activeOffer, history);
  if (chosenOffer && !/\b(menu|list|all|sabhi|dikhao|bhejo|pdf)\b/i.test(userMessage)) {
    return {
      reply:
        lang === "english"
          ? `Great choice! I've noted *${chosenOffer}* for you. 😊 Would you prefer dine-in or delivery?`
          : lang === "hindi"
          ? `बढ़िया चुनाव! आपका *${chosenOffer}* नोट कर लिया है। 😊 बताइए डाइन-इन पर आएंगे या डिलीवरी/पार्सल चाहिए?`
          : `Badiya choice! Aapka *${chosenOffer}* note kar liya hai. 😊 Batayein aaj dine-in par aayenge ya delivery/parcel chahiye?`,
      engine: "offer-selection",
      selectedOffer: chosenOffer,
      sendMenuPdf: false
    };
  }

  const unmatchedTokens = getUnmatchedMenuTokens(userMessage);
  const filtered =
    unmatchedTokens.length > 0 && looksLikeItemRequest(userMessage)
      ? null
      : findFilteredMenuRequest(userMessage);
  if (filtered) {
    return {
      reply: formatFilteredMenuReply(filtered, lang, settings.restaurantName),
      engine: "menu-filter",
      sendMenuPdf: false
    };
  }

  if (activeOffer && /\b(offer|offers|discount|deal|deals|specials?)\b|ऑफर|छूट/i.test(userMessage)) {
    const validLine = activeOffer.validUntil ? `\n⏳ *Valid:* ${activeOffer.validUntil}` : "";
    const ctaLine =
      lang === "english"
        ? `Which combo would you like me to note for you? 😊`
        : lang === "hindi"
        ? `बताइए इनमें से कौन-सा कॉम्बो आपके लिए नोट करूँ? 😊`
        : `Batayein inmein se kaunsa combo aapke liye note karein? 😊`;
    const offerReply = `🎁 *${activeOffer.title}*\n\n${activeOffer.message}${validLine}\n\n${ctaLine}`;
    return {
      reply: offerReply,
      engine: "active-offer",
      sendMenuPdf: false,
      offerImages: Array.isArray(activeOffer.images) ? activeOffer.images.slice(0, 4) : []
    };
  }

  const directFact = buildDirectFactReply(userMessage, settings, lang);
  if (directFact) {
    return {
      reply: directFact,
      engine: "direct-fact",
      sendMenuPdf: false
    };
  }

  const systemPrompt = buildSystemPrompt(customerName, userMessage, history, activeLangPref);
  let lastAiError = "";

  try {
    if (settings.aiProvider === "gemini" && settings.geminiApiKey) {
      const reply = await callGeminiFree({
        apiKey: settings.geminiApiKey,
        model: settings.geminiModel,
        systemPrompt,
        history,
        userMessage
      });
      return { reply, engine: "gemini", sendMenuPdf: false, bookingConfirmed };
    }
    if (settings.aiProvider === "groq" && settings.groqApiKey) {
      const reply = await callGroqFree({
        apiKey: settings.groqApiKey,
        model: settings.groqModel,
        systemPrompt,
        history,
        userMessage
      });
      return { reply, engine: "groq", sendMenuPdf: false, bookingConfirmed };
    }
  } catch (err) {
    lastAiError = err?.message || String(err);
    console.error("[AI fallback triggered]", lastAiError);
    if (typeof store.addLog === "function") {
      store.addLog("ai", `AI fallback: ${lastAiError.slice(0, 140)}`);
    }
    if (settings.aiProvider === "gemini" && settings.groqApiKey) {
      try {
        const reply = await callGroqFree({
          apiKey: settings.groqApiKey,
          model: settings.groqModel,
          systemPrompt,
          history,
          userMessage
        });
        return { reply, engine: "groq-failover", sendMenuPdf: false, bookingConfirmed };
      } catch (groqErr) {
        lastAiError += ` | Groq: ${groqErr?.message || groqErr}`;
      }
    }
  }

  return {
    reply: buildLocalMenuReply(customerName, userMessage, history, activeLangPref),
    engine: "local-menu-fallback",
    sendMenuPdf: false,
    bookingConfirmed,
    ...(lastAiError ? { aiError: lastAiError } : {})
  };
}

function isGreetingOnly(userMessage) {
  return /^(h+i+|h+e+l+o+|h+e+y+|h+l+o+|h+y+|namaste|namaskar|hola|pranam|ram\s*ram|good\s*(morning|afternoon|evening|night)|नमस्ते|नमस्कार|हाय|हेलो)(\s+(ji|sir|maam|madam|bhaiya|bro|there|chatkara))?[\s!.,🙏😊👋]*$/i.test(
    String(userMessage || "").trim()
  );
}

function buildIncomingWelcomeMessage(customerName) {
  const settings = getSettings();
  const cleanName = String(customerName || "").trim();
  const hasRealName = Boolean(cleanName && !/^(guest|friend)$/i.test(cleanName));
  const guest = hasRealName ? `, ${cleanName}` : "";

  if (settings.customWelcomeMessage && String(settings.customWelcomeMessage).trim()) {
    return String(settings.customWelcomeMessage)
      .replace(/\{\{\s*name\s*\}\}/gi, cleanName || "Friend")
      .replace(/\{\{\s*business\s*\}\}/gi, settings.restaurantName || "Business")
      .replace(/\{\{\s*location\s*\}\}/gi, settings.restaurantLocation || "")
      .replace(/\{\{\s*phone\s*\}\}/gi, settings.restaurantPhone || "");
  }

  if (!settings.isBusinessTenant && String(settings.restaurantName || "").toUpperCase() === "CHATKARA") {
    return [
      `Welcome to *${settings.restaurantName}* restaurant${guest}! 🍽️✨`,
      ``,
      `Taaza garma-garam dishes, chatpate asli masalon ka lajawab swaad aur sukoon bhari family vibe — *${settings.restaurantName}* mein har bite dil jeet leti hai! 😋❤️`,
      ``,
      `📍 *Address:* https://maps.app.goo.gl/gXihnw9M83gCi8Ze7`,
      `📞 *For more info:* 09308753934`,
      ``,
      `Bataiye aaj aapke liye kya special order karein ya family/friends ke saath table book karein? 🙏`
    ].join("\n");
  }

  const bizLabel = settings.businessType ? ` ${settings.businessType}` : "";
  const lines = [
    `Welcome to *${settings.restaurantName}*${bizLabel}${guest}! ✨`,
    ``,
    `Aapka swagat hai *${settings.restaurantName}* mein! Hum aapko behtareen service aur quality experience dene ke liye hamesha tayyar hain. 😊`
  ];
  if (settings.restaurantLocation) {
    lines.push(``, `📍 *Address:* ${settings.restaurantLocation}`);
  }
  if (settings.restaurantPhone) {
    lines.push(`📞 *Contact:* ${settings.restaurantPhone}`);
  }
  if (settings.restaurantHours) {
    lines.push(`🕒 *Timings:* ${settings.restaurantHours}`);
  }
  lines.push(``, `Batayein aaj hum aapki kya madad kar sakte hain? 🙏`);
  return lines.join("\n");
}

  return {
    generateHumanReply,
    buildIncomingWelcomeMessage,
    buildLanguagePromptMessage,
    buildLanguageAckMessage,
    parseLanguageChoice,
    parseReviewRating,
    isGreetingOnly
  };
}

const defaultAiResponder = createAiResponder();

module.exports = {
  ...defaultAiResponder,
  createAiResponder
};
