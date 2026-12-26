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

function createSessionToken(password, role = "admin") {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = role === "admin" ? String(exp) : `${exp}|${role}`;
  const sig = crypto.createHmac("sha256", getSigningKey(password)).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

function decodeSessionToken(token, password) {
  if (!token || typeof token !== "string") return null;
  const dotIdx = token.lastIndexOf(".");
  if (dotIdx === -1) return null;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);
  if (!payload || !sig) return null;

  const expectedSig = crypto.createHmac("sha256", getSigningKey(password)).update(payload).digest("hex");
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  const pipeIdx = payload.indexOf("|");
  const expStr = pipeIdx === -1 ? payload : payload.slice(0, pipeIdx);
  const role = pipeIdx === -1 ? "admin" : payload.slice(pipeIdx + 1);
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Date.now() > exp || !role) return null;

  if (role.startsWith("biz:")) {
    return { authenticated: true, role, businessId: role.slice(4) };
  }
  return { authenticated: true, role: "admin", businessId: null };
}

function getSession(req, { isBusinessActive } = {}) {
  const cookies = parseCookies(req);
  const session = decodeSessionToken(cookies[COOKIE_NAME], getExpectedPassword());
  if (!session) return { authenticated: false, role: null, businessId: null };
  if (session.businessId && typeof isBusinessActive === "function") {
    if (!isBusinessActive(session.businessId)) {
      return { authenticated: false, role: null, businessId: null };
    }
  }
  return session;
}

function isAuthenticated(req, opts) {
  return getSession(req, opts).authenticated;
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

function setupAuthRoutes(
  app,
  publicDir,
  { allowPublicCheckin = false, verifyBusinessPasscode = null, isBusinessActive = null } = {}
) {
  app.get("/login", (req, res) => {
    const session = getSession(req, { isBusinessActive });
    if (session.authenticated) {
      return res.redirect(session.businessId ? `/b/${encodeURIComponent(session.businessId)}` : "/");
    }
    res.sendFile(path.join(publicDir, "login.html"));
  });

  app.get("/b/:id/login", (req, res) => {
    const bizId = String(req.params.id || "").trim();
    const session = getSession(req, { isBusinessActive });
    if (session.authenticated && (session.role === "admin" || session.businessId === bizId)) {
      return res.redirect(`/b/${encodeURIComponent(bizId)}`);
    }
    res.sendFile(path.join(publicDir, "business-login.html"));
  });

  app.get("/api/auth/status", (req, res) => {
    const session = getSession(req, { isBusinessActive });
    res.json({
      authenticated: session.authenticated,
      role: session.role,
      businessId: session.businessId
    });
  });

  app.post("/api/auth/login", (req, res) => {
    const password = req.body?.password;
    if (!verifyPassword(password)) {
      return res.status(401).json({ ok: false, error: "Incorrect password — please try again." });
    }
    const token = createSessionToken(getExpectedPassword(), "admin");
    setAuthCookie(req, res, token);
    return res.json({ ok: true, role: "admin" });
  });

  app.post("/api/auth/business/:id/login", (req, res) => {
    const bizId = String(req.params.id || "").trim();
    const passcode = req.body?.passcode ?? req.body?.password;
    if (verifyPassword(passcode)) {
      const token = createSessionToken(getExpectedPassword(), "admin");
      setAuthCookie(req, res, token);
      return res.json({ ok: true, role: "admin", businessId: bizId });
    }
    if (typeof verifyBusinessPasscode === "function" && verifyBusinessPasscode(bizId, passcode)) {
      const token = createSessionToken(getExpectedPassword(), `biz:${bizId}`);
      setAuthCookie(req, res, token);
      return res.json({ ok: true, role: `biz:${bizId}`, businessId: bizId });
    }
    return res.status(401).json({ ok: false, error: "Incorrect business passcode — please try again." });
  });

  app.post("/api/auth/logout", (_req, res) => {
    clearAuthCookie(res);
    res.json({ ok: true });
  });

  // Protect dashboard pages, static files, and API routes with strict tenant isolation
  app.use((req, res, next) => {
    const p = req.path;
    if (
      p === "/health" ||
      p === "/login" ||
      p === "/login.html" ||
      p.startsWith("/api/auth/") ||
      /^\/b\/[^/]+\/login$/.test(p) ||
      /^\/api\/businesses\/[^/]+\/public-info$/.test(p)
    ) {
      return next();
    }
    if (
      (p === "/api/webhooks/missed-call" || /^\/api\/businesses\/[^/]+\/webhooks\/missed-call$/.test(p)) &&
      req.method === "POST"
    ) {
      return next();
    }
    if (
      allowPublicCheckin &&
      (p === "/checkin" ||
        p === "/checkin.html" ||
        (p === "/api/visits" && req.method === "POST") ||
        /^\/b\/[^/]+\/checkin$/.test(p) ||
        (/^\/api\/businesses\/[^/]+\/visits$/.test(p) && req.method === "POST"))
    ) {
      return next();
    }

    const session = getSession(req, { isBusinessActive });
    if (!session.authenticated) {
      const bizPageMatch = p.match(/^\/b\/([^/]+)(?:\/|$)/);
      if (bizPageMatch) {
        return res.redirect(`/b/${encodeURIComponent(bizPageMatch[1])}/login`);
      }
      if (p.startsWith("/api/")) {
        return res.status(401).json({ ok: false, error: "Authentication required" });
      }
      return res.redirect("/login");
    }

    if (session.role === "admin") {
      return next();
    }

    // Tenant business owner can access ONLY their own /b/<id> and /api/businesses/<id>/*
    const ownId = session.businessId;
    const bizApiMatch = p.match(/^\/api\/businesses\/([^/]+)(?:\/|$)/);
    if (bizApiMatch) {
      if (bizApiMatch[1] === ownId) return next();
      return res.status(403).json({ ok: false, error: "Access restricted to your own business" });
    }

    const bizPageMatch = p.match(/^\/b\/([^/]+)(?:\/|$)/);
    if (bizPageMatch) {
      if (bizPageMatch[1] === ownId) return next();
      return res.redirect(`/b/${encodeURIComponent(ownId)}`);
    }

    if (p.startsWith("/api/")) {
      return res.status(403).json({ ok: false, error: "Admin access required" });
    }
    return res.redirect(`/b/${encodeURIComponent(ownId)}`);
  });
}

function refreshAuthCookie(req, res) {
  const token = createSessionToken(getExpectedPassword(), "admin");
  setAuthCookie(req, res, token);
}

module.exports = {
  setupAuthRoutes,
  isAuthenticated,
  getSession,
  refreshAuthCookie
};
