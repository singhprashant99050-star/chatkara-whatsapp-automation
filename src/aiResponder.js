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
    `1. Default and start strictly in warm, natural Hinglish (Hindi written in Roman/English letters mixed with everyday English words, e.g. "Bilkul, aapka Veg Combo note kar liya hai! Batayein dine-in karein ya delivery?"). ONLY reply in clean English if the customer themselves writes a full proper English sentence; otherwise stay 100% in Hinglish. NEVER write Devanagari Hindi script.`,
    `2. Answer or confirm ONLY what the customer asked or selected. If they already chose an offer, combo, or dish, confirm that choice politely and ask one simple next step (dine-in/delivery/timing/quantity) — NEVER push extra dishes or add-ons unless they explicitly ask for recommendations.`,
    `3. NEVER repeat upsell lines or push 2-4 extra items ("aap ye bhi try kar sakte hain" / "must-try picks") on your own.`,
    `4. Keep every reply short and crisp: 1-2 brief sentences (under 22 words total). NEVER tell them "reply Menu to see menu".`,
    `5. Quote only dishes & prices from the list above. NEVER say owner/manager will reply—handle every question directly yourself.`,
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
  try {
    return await callGeminiModel({ apiKey, model, systemPrompt, history, userMessage });
  } catch (err) {
    if (err.status === 400 || err.status === 503 || err.status === 429 || err.status === 404) {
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
  return /\b(hindi|namaste|kahan|kitne|kitna|batao|batayein|chahiye|karna|karo|hai|hain|haan|nahi|mujhe|aap|tum|khana|khula|wala|kaunsa|baje|bhaiya|ji|accha|theek|bhejo|dikhao|milega|lena)\b/i.test(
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
    /\b(i|we|you|are|is|am|can|could|would|please|want|need|what|which|where|when|how|for|the|have|with|your|today|tonight|tomorrow|open|reserve|order|like|book)\b/gi
  );
  return Boolean(englishGrammarHits && englishGrammarHits.length >= 2);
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

function buildLocalMenuReply(customerName, userMessage, history = []) {
  const settings = getSettings();
  const text = String(userMessage || "").toLowerCase().trim();
  const activeOffer = getActiveOffer();
  const pureEnglish = isPureEnglishMessage(userMessage);
  const inTableBookingFlow = /book a table|table book|kitne log|kitne baje|reserve/i.test(
    [...history].reverse().find((m) => m.role === "assistant")?.text || ""
  );

  if (inTableBookingFlow) {
    const hasGuestCount = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|ek|do|teen|chaar|paanch)\s*(people|persons|guests|log|jan|jana)\b/i.test(text);
    const hasTime = /\b(\d{1,2}(:\d{2})?\s*(am|pm)|baje|evening|night|lunch|dinner)\b/i.test(text);
    if (hasGuestCount && hasTime) {
      return pureEnglish
        ? `Confirmed! Your table (${userMessage}) at *${settings.restaurantName}* is noted. 😊 Let me know if you need anything else.`
        : `Done! Aapki table (${userMessage}) *${settings.restaurantName}* mein note kar li hai. 😊 Batayein kuch aur madad karoon?`;
    }
    return pureEnglish
      ? `Noted! Could you please share ${!hasTime ? "what time" : "how many guests"} so I can reserve your table?`
      : `Note kar liya — bas ${!hasTime ? "kitne baje" : "kitne log aayenge"} yeh bata dijiye taaki table pakki kar dein!`;
  }

  const chosenOffer = detectOfferSelection(userMessage, activeOffer, history);
  if (chosenOffer) {
    return pureEnglish
      ? `Great choice! I've noted *${chosenOffer}* for you. 😊 Would you prefer dine-in or delivery?`
      : `Badiya choice! Aapka *${chosenOffer}* note kar liya hai. 😊 Batayein aaj dine-in par aayenge ya delivery/parcel chahiye?`;
  }

  if (isGreetingOnly(userMessage)) {
    return `Haan ji! Batayein aaj *${settings.restaurantName}* se kya order karna ya table book karna pasand karenge? 😊`;
  }

  if (/(book|table|reserv|seat|टेबल|बुक)/i.test(text)) {
    return pureEnglish
      ? `Sure! How many guests will be joining and what time would you like your table?`
      : `Zaroor! Kitne logon ke liye aur kitne baje ki table book karni hai?`;
  }

  if (/(time|timing|open|close|location|address|phone|number|call|कहाँ|समय|खुला|नंबर)/i.test(text)) {
    return pureEnglish
      ? `*${settings.restaurantName}* is open daily ${settings.restaurantHours} at ${settings.restaurantLocation}. How may I assist you today?`
      : `*${settings.restaurantName}* roz ${settings.restaurantHours} khula rehta hai (${settings.restaurantLocation}). Batayein kaise madad karoon?`;
  }

  if (/(offer|discount|deal|ऑफर|छूट)/i.test(text)) {
    return activeOffer
      ? pureEnglish
        ? `Our *${activeOffer.title}* is active right now — ${activeOffer.message}. Which option would you like to pick? 😊`
        : `Abhi *${activeOffer.title}* chal raha hai — ${activeOffer.message}. Batayein kaunsa aapke liye note karein? 😊`
      : pureEnglish
      ? `No special combo is running at the moment, though I'd be happy to help you order or reserve a table. 😊`
      : `Abhi koi alag offer active nahi hai, par aap apni pasand ki koi bhi dish order ya table book kar sakte hain. 😊`;
  }

  if (/(review|feedback|rating|रिव्यू)/i.test(text)) {
    return pureEnglish
      ? `Thank you for dining with us! You can share your Google Review here: ${settings.googleReviewUrl}`
      : `Dil se shukriya! Aap apna Google Review yahan share kar sakte hain: ${settings.googleReviewUrl}`;
  }

  if (/(recommend|suggest|best|special|popular|famous|kya achha|kya accha|kya lun|kya lu)/i.test(text)) {
    const picks = searchMenu(userMessage, 2);
    if (picks.length > 0) {
      const lines = picks.map((d) => `*${d.name}* (${d.price})`).join(pureEnglish ? " and " : " aur ");
      return pureEnglish
        ? `Guests have been loving ${lines} recently. Would you like to try either of these?`
        : `Aaj guests ko ${lines} kaafi pasand aa raha hai! Batayein kaunsa try karna chahenge?`;
    }
  }

  const matches = searchMenu(userMessage, 1);
  if (matches.length > 0 && text.split(/\s+/).length <= 5) {
    const d = matches[0];
    return pureEnglish
      ? `Yes, *${d.name}* (${d.price}) is available! Should I add it to your order or help with anything else?`
      : `Ji, *${d.name}* (${d.price}) available hai! Batayein order mein add karein ya koi aur jaankari chahiye?`;
  }

  return pureEnglish
    ? `Sure! Let me know what dish you'd like to order from *${settings.restaurantName}* or if you'd like to reserve a table. 😊`
    : `Ji bilkul! Batayein aapko *${settings.restaurantName}* se kya order karna hai, koi dish dekhni hai ya table book karni hai? 😊`;
}

function formatFilteredMenuReply(filtered, pureEnglish, restaurantName) {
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
      ? pureEnglish
        ? `\n\n_Reply with a category (e.g. Paneer, Biryani, Starters) or send 'Menu' for the full PDF._`
        : `\n\n_Baaki items ke liye category likhein (jaise Paneer, Biryani, Starters) ya poore PDF ke liye 'Menu' bhejein._`
      : pureEnglish
      ? `\n\nLet me know which dish you'd like to order or if you want a table booked!`
      : `\n\nOrder karne ya table book karne ke liye apni pasand ki dish batayein!`;

  return `${header}\n\n${sections.join("\n\n")}${footer}`;
}

async function generateHumanReply({ phone, customerName, userMessage }) {
  const settings = getSettings();
  const pureEnglish = isPureEnglishMessage(userMessage);
  const pdfPath = getMenuPdfPath();

  if (pdfPath && isFullMenuRequest(userMessage)) {
    const caption = pureEnglish
      ? `Here is the complete *${settings.restaurantName}* menu (PDF)! Let me know what you'd like to order or if you need a table booked. 😊`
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
  const chosenOffer = detectOfferSelection(userMessage, activeOffer, history);
  if (chosenOffer && !/\b(menu|list|all|sabhi|dikhao|bhejo|pdf)\b/i.test(userMessage)) {
    return {
      reply: pureEnglish
        ? `Great choice! I've noted *${chosenOffer}* for you. 😊 Would you prefer dine-in or delivery?`
        : `Badiya choice! Aapka *${chosenOffer}* note kar liya hai. 😊 Batayein aaj dine-in par aayenge ya delivery/parcel chahiye?`,
      engine: "offer-selection",
      sendMenuPdf: false
    };
  }

  const filtered = findFilteredMenuRequest(userMessage);
  if (filtered) {
    return {
      reply: formatFilteredMenuReply(filtered, pureEnglish, settings.restaurantName),
      engine: "menu-filter",
      sendMenuPdf: false
    };
  }

  if (activeOffer && /\b(offer|offers|discount|deal|deals|specials?)\b|ऑफर|छूट/i.test(userMessage)) {
    const validLine = activeOffer.validUntil ? `\n⏳ *Valid:* ${activeOffer.validUntil}` : "";
    const ctaLine = pureEnglish
      ? `Which combo would you like me to note for you? 😊`
      : `Batayein inmein se kaunsa combo aapke liye note karein? 😊`;
    const offerReply = `🎁 *${activeOffer.title}*\n\n${activeOffer.message}${validLine}\n\n${ctaLine}`;
    return {
      reply: offerReply,
      engine: "active-offer",
      sendMenuPdf: false
    };
  }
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
  return /^(h+i+|h+e+l+o+|h+e+y+|h+l+o+|h+y+|namaste|namaskar|hola|pranam|ram\s*ram|good\s*(morning|afternoon|evening|night)|नमस्ते|नमस्कार|हाय|हेलो)(\s+(ji|sir|maam|madam|bhaiya|bro|there|chatkara))?[\s!.,🙏😊👋]*$/i.test(
    String(userMessage || "").trim()
  );
}

function buildIncomingWelcomeMessage(customerName) {
  const settings = getSettings();
  const cleanName = String(customerName || "").trim();
  const hasRealName = Boolean(cleanName && !/^(guest|friend)$/i.test(cleanName));
  const guest = hasRealName ? `, ${cleanName}` : "";

  return [
    `Welcome to *${settings.restaurantName}* restaurant${guest}! 😊🍽️`,
    ``,
    `Taaza garma-garam khana, asli chatpate masalon ka lajawab swaad aur cozy family vibe — ek baar taste karenge toh baar-baar aane ka mann karega! ✨`,
    ``,
    `Batayein aaj kya order karein ya table book kar dein? 🙏`
  ].join("\n");
}

module.exports = {
  generateHumanReply,
  buildIncomingWelcomeMessage,
  isGreetingOnly
};
