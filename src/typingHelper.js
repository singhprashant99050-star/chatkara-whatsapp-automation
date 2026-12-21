const fs = require("fs");
const path = require("path");
const { DATA_DIR } = require("./config");
const { normalizePhone } = require("./store");
const cloudStore = require("./cloudStore");

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeContactKeys(rawKey) {
  const str = String(rawKey || "").trim();
  if (!str) return [];
  const out = [str];
  const digits = str.replace(/@.*/, "").replace(/\D/g, "");
  if (digits) {
    out.push(digits);
    const norm = normalizePhone(digits);
    if (norm) out.push(norm);
    if (digits.length >= 10) out.push(digits.slice(-10));
  }
  return out;
}

function indexContactRecord(map, c) {
  const savedName = String(c?.name || "").trim();
  if (!savedName) return false;

  let changed = false;
  const rawKeys = [c.id, c.lid, c.phoneNumber, c.jid].filter(Boolean);
  for (const rk of rawKeys) {
    for (const k of normalizeContactKeys(rk)) {
      if (map.get(k) !== savedName) {
        map.set(k, savedName);
        changed = true;
      }
    }
  }
  return changed;
}

function loadContactsMapFromDisk(fileName, targetMap, dataDir = DATA_DIR) {
  const filePath = path.join(dataDir, fileName);
  if (!fs.existsSync(filePath)) return;
  try {
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8"));
    if (raw && typeof raw === "object") {
      for (const [k, v] of Object.entries(raw)) {
        if (k && typeof v === "string" && v.trim()) {
          targetMap.set(k, v.trim());
        }
      }
    }
  } catch {
    // ignore corrupt contacts cache
  }
}

function persistContactsMap(fileName, map, dataDir = DATA_DIR, cloudNamespace = "") {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const obj = Object.fromEntries(map.entries());
  const filePath = path.join(dataDir, fileName);
  const tmpPath = `${filePath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(obj), "utf8");
  fs.renameSync(tmpPath, filePath);
  cloudStore.saveDataJson(fileName, obj, cloudNamespace);
}

async function resolveLidPhone(sock, jid) {
  try {
    const str = String(jid || "");
    if (!str.endsWith("@lid")) return "";
    const pn = await sock?.signalRepository?.lidMapping?.getPNForLID?.(str);
    return pn ? String(pn) : "";
  } catch {
    return "";
  }
}

async function runWithTypingPresence(sock, msgKey, jids, workFn, { minTypingMs = 450 } = {}) {
  const targets = [...new Set((jids || []).filter(Boolean))];
  const startedAt = Date.now();

  const sendComposing = () => {
    if (!sock) return;
    for (const jid of targets) {
      sock.sendPresenceUpdate("composing", jid).catch(() => {});
    }
  };

  if (sock) {
    if (msgKey) sock.readMessages([msgKey]).catch(() => {});
    sock.sendPresenceUpdate("available").catch(() => {});
    for (const jid of targets) {
      sock.presenceSubscribe(jid).catch(() => {});
    }
    sendComposing();
  }

  const refreshTimer = setInterval(sendComposing, 2200);
  if (typeof refreshTimer.unref === "function") refreshTimer.unref();

  try {
    const result = await workFn();
    const elapsed = Date.now() - startedAt;
    if (elapsed < minTypingMs) {
      await wait(minTypingMs - elapsed);
    }
    return result;
  } finally {
    clearInterval(refreshTimer);
  }
}

function clearTypingPresence(sock, jids) {
  if (!sock) return;
  for (const jid of [...new Set((jids || []).filter(Boolean))]) {
    sock.sendPresenceUpdate("paused", jid).catch(() => {});
  }
}

module.exports = {
  normalizeContactKeys,
  indexContactRecord,
  loadContactsMapFromDisk,
  persistContactsMap,
  resolveLidPhone,
  runWithTypingPresence,
  clearTypingPresence
};
