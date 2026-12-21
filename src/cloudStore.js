const fs = require("fs");
const path = require("path");

const SYNCED_DATA_FILES = new Set([
  "bots.json",
  "businesses.json",
  "settings.json",
  "customers.json",
  "offers.json",
  "conversations.json",
  "bot-conversations.json",
  "contacts-main.json",
  "contacts.json",
  "menu-custom.json",
  "menu-pdf.json"
]);

function getRestConfig() {
  const url = String(process.env.UPSTASH_REDIS_REST_URL || "")
    .trim()
    .replace(/\/+$/, "");
  const token = String(process.env.UPSTASH_REDIS_REST_TOKEN || "").trim();
  const rawPrefix = String(process.env.APP_STORAGE_PREFIX || "chatkara").trim().replace(/:+$/, "");
  return {
    url,
    token,
    prefix: rawPrefix || "chatkara"
  };
}

function isCloudEnabled() {
  const { url, token } = getRestConfig();
  return Boolean(url && token);
}

async function redisCommand(commandArgs) {
  const { url, token } = getRestConfig();
  if (!url || !token) return null;

  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(commandArgs)
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`Upstash HTTP ${res.status}: ${txt.slice(0, 160)}`);
  }
  const payload = await res.json();
  if (payload?.error) {
    throw new Error(payload.error);
  }
  return payload?.result ?? null;
}

async function redisPipeline(commands) {
  if (!commands.length) return [];
  const { url, token } = getRestConfig();
  if (!url || !token) return [];

  const res = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(commands)
  });

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`Upstash pipeline HTTP ${res.status}: ${txt.slice(0, 160)}`);
  }
  return await res.json();
}

function parseHgetallResult(raw) {
  const entries = [];
  if (Array.isArray(raw)) {
    for (let i = 0; i < raw.length - 1; i += 2) {
      entries.push([String(raw[i]), raw[i + 1]]);
    }
  } else if (raw && typeof raw === "object") {
    for (const [k, v] of Object.entries(raw)) {
      entries.push([k, v]);
    }
  }
  return entries;
}

const dataQueueByFile = new Map();

function buildDataHashKey(prefix, namespace = "") {
  const cleanNs = String(namespace || "").trim().replace(/^:+|:+$/g, "");
  return cleanNs ? `${prefix}:data:${cleanNs}` : `${prefix}:data`;
}

function saveDataJson(fileName, data, namespace = "") {
  if (!isCloudEnabled() || !SYNCED_DATA_FILES.has(fileName)) return Promise.resolve(false);
  const { prefix } = getRestConfig();
  const hashKey = buildDataHashKey(prefix, namespace);
  const queueKey = `${hashKey}:${fileName}`;
  const prev = dataQueueByFile.get(queueKey) || Promise.resolve();
  const next = prev
    .catch(() => {})
    .then(() =>
      redisCommand(["HSET", hashKey, fileName, JSON.stringify(data)])
    )
    .catch((err) => {
      console.error(`[CloudStore saveDataJson ${queueKey}]`, err.message);
    });
  dataQueueByFile.set(queueKey, next);
  return next;
}

async function restoreAppData(dataDir, namespace = "") {
  if (!isCloudEnabled()) return false;
  const { prefix } = getRestConfig();
  const hashKey = buildDataHashKey(prefix, namespace);
  try {
    const raw = await redisCommand(["HGETALL", hashKey]);
    const entries = parseHgetallResult(raw);
    if (!entries.length) return false;

    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    for (const [fileName, jsonStr] of entries) {
      if (!SYNCED_DATA_FILES.has(fileName) || typeof jsonStr !== "string") continue;
      const target = path.join(dataDir, fileName);
      const tmp = `${target}.tmp`;
      fs.writeFileSync(tmp, jsonStr, "utf8");
      fs.renameSync(tmp, target);
    }
    console.log(`[CloudStore] Restored ${entries.length} data file(s) from Upstash (${hashKey})`);
    return true;
  } catch (err) {
    console.error(`[CloudStore restoreAppData ${hashKey}]`, err.message);
    return false;
  }
}

async function deleteCloudNamespaceData(namespace = "") {
  if (!isCloudEnabled() || !namespace) return false;
  const { prefix } = getRestConfig();
  const hashKey = buildDataHashKey(prefix, namespace);
  try {
    await redisCommand(["DEL", hashKey]);
    return true;
  } catch (err) {
    console.error(`[CloudStore deleteCloudNamespaceData ${hashKey}]`, err.message);
    return false;
  }
}

async function hasAuthSession(namespace) {
  if (!isCloudEnabled()) return false;
  const { prefix } = getRestConfig();
  try {
    const exists = await redisCommand(["HEXISTS", `${prefix}:auth:${namespace}`, "creds"]);
    return Number(exists) === 1;
  } catch (err) {
    console.error(`[CloudStore hasAuthSession ${namespace}]`, err.message);
    return false;
  }
}

async function clearCloudAuth(namespace) {
  if (!isCloudEnabled()) return false;
  const { prefix } = getRestConfig();
  try {
    await redisCommand(["DEL", `${prefix}:auth:${namespace}`]);
    return true;
  } catch (err) {
    console.error(`[CloudStore clearCloudAuth ${namespace}]`, err.message);
    return false;
  }
}

async function useCloudOrFileAuthState(localDir, namespace, baileys) {
  if (!isCloudEnabled()) {
    fs.mkdirSync(localDir, { recursive: true });
    return await baileys.useMultiFileAuthState(localDir);
  }

  const { prefix } = getRestConfig();
  const { BufferJSON, initAuthCreds, proto } = baileys;
  const hashKey = `${prefix}:auth:${namespace}`;

  const cache = new Map();
  const raw = await redisCommand(["HGETALL", hashKey]);
  for (const [field, val] of parseHgetallResult(raw)) {
    try {
      cache.set(field, JSON.parse(val, BufferJSON.reviver));
    } catch {
      // ignore corrupted entry
    }
  }

  const creds = cache.get("creds") || initAuthCreds();
  let writeChain = Promise.resolve();

  const enqueueCommands = (commands) => {
    if (!commands.length) return Promise.resolve();
    writeChain = writeChain
      .catch(() => {})
      .then(() => redisPipeline(commands))
      .catch((err) => {
        console.error(`[CloudStore auth write ${namespace}]`, err.message);
      });
    return writeChain;
  };

  return {
    state: {
      creds,
      keys: {
        get: async (type, ids) => {
          const data = {};
          for (const id of ids) {
            let value = cache.get(`${type}-${id}`) ?? null;
            if (type === "app-state-sync-key" && value && proto?.Message?.AppStateSyncKeyData) {
              value = proto.Message.AppStateSyncKeyData.fromObject(value);
            }
            data[id] = value;
          }
          return data;
        },
        set: async (data) => {
          const commands = [];
          for (const category of Object.keys(data || {})) {
            for (const id of Object.keys(data[category] || {})) {
              const value = data[category][id];
              const field = `${category}-${id}`;
              if (value) {
                cache.set(field, value);
                commands.push(["HSET", hashKey, field, JSON.stringify(value, BufferJSON.replacer)]);
              } else {
                cache.delete(field);
                commands.push(["HDEL", hashKey, field]);
              }
            }
          }
          await enqueueCommands(commands);
        }
      }
    },
    saveCreds: async () => {
      cache.set("creds", creds);
      await enqueueCommands([["HSET", hashKey, "creds", JSON.stringify(creds, BufferJSON.replacer)]]);
    }
  };
}

module.exports = {
  isCloudEnabled,
  saveDataJson,
  restoreAppData,
  deleteCloudNamespaceData,
  hasAuthSession,
  clearCloudAuth,
  useCloudOrFileAuthState
};
