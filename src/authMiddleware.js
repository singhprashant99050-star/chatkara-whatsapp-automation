const crypto = require("crypto");
const path = require("path");
const { getSettings } = require("./config");

const COOKIE_NAME = "wa_desk_auth";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function getExpectedPassword() {
  const settings = getSettings();
  return String(process.env.DASHBOARD_PASSWORD || settings.dashboardPassword || "Prashant@123");
}

function getSigningKey(password) {
  const seed = process.env.SESSION_SECRET || `wa-desk-session:${password}`;
  return crypto.createHash("sha256").update(seed).digest();
}

function parseCookies(req) {
  const header = String(req.headers.cookie || "");
  const out = {};
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      try {
        out[key] = decodeURIComponent(val);
      } catch {
        out[key] = val;
      }
    }
  }
  return out;
}

function createSessionToken(password) {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = String(exp);
  const sig = crypto.createHmac("sha256", getSigningKey(password)).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function verifySessionToken(token, password) {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const exp = Number(payload);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;
  const expectedSig = crypto.createHmac("sha256", getSigningKey(password)).update(payload).digest("hex");
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function isAuthenticated(req) {
  const cookies = parseCookies(req);
  return verifySessionToken(cookies[COOKIE_NAME], getExpectedPassword());
}

function verifyPassword(candidate) {
  const expected = getExpectedPassword();
  const a = Buffer.from(String(candidate || ""), "utf8");
  const b = Buffer.from(expected, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function setAuthCookie(req, res, token) {
  const isHttps = req.secure || req.headers["x-forwarded-proto"] === "https";
  const parts = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`
  ];
  if (isHttps) parts.push("Secure");
  res.setHeader("Set-Cookie", parts.join("; "));
}

function clearAuthCookie(res) {
  res.setHeader("Set-Cookie", `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
}

function setupAuthRoutes(app, publicDir, { allowPublicCheckin = false } = {}) {
  app.get("/login", (req, res) => {
    if (isAuthenticated(req)) {
      return res.redirect("/");
    }
    res.sendFile(path.join(publicDir, "login.html"));
  });

  app.get("/api/auth/status", (req, res) => {
    res.json({ authenticated: isAuthenticated(req) });
  });

  app.post("/api/auth/login", (req, res) => {
    const password = req.body?.password;
    if (!verifyPassword(password)) {
      return res.status(401).json({ ok: false, error: "Incorrect password — please try again." });
    }
    const token = createSessionToken(getExpectedPassword());
    setAuthCookie(req, res, token);
    return res.json({ ok: true });
  });

  app.post("/api/auth/logout", (_req, res) => {
    clearAuthCookie(res);
    res.json({ ok: true });
  });

  // Protect dashboard pages, static files, and API routes
  app.use((req, res, next) => {
    const p = req.path;
    if (
      p === "/health" ||
      p === "/login" ||
      p === "/login.html" ||
      p.startsWith("/api/auth/")
    ) {
      return next();
    }
    if (allowPublicCheckin && (p === "/checkin" || p === "/checkin.html" || (p === "/api/visits" && req.method === "POST"))) {
      return next();
    }
    if (isAuthenticated(req)) {
      return next();
    }
    if (p.startsWith("/api/")) {
      return res.status(401).json({ ok: false, error: "Authentication required" });
    }
    return res.redirect("/login");
  });
}

function refreshAuthCookie(req, res) {
  const token = createSessionToken(getExpectedPassword());
  setAuthCookie(req, res, token);
}

module.exports = {
  setupAuthRoutes,
  isAuthenticated,
  refreshAuthCookie
};
