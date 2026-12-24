const SLUG_ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789";
const AUTO_SLUG_LENGTH = 6;
const MAX_SLUG_LENGTH = 64;
const MAX_URL_LENGTH = 2048;
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const MIN_EXPIRY_MS = 2 * 60 * 1000;
const KEY_PREFIX = "link:";

export const RESERVED_SLUGS = new Set([
  "url",
  "paint",
  "convert",
  "json",
  "qrcode",
  "text",
  "timezone",
  "metadata",
  "color",
  "unit",
  "wheel",
  "timeuntil",
  "assets",
  "sitemap.xml",
  "llms.txt",
  "minizi",
  "robots.txt",
  "favicon.ico",
]);

const CUSTOM_SLUG_PATTERN = /^[a-z0-9][a-z0-9_-]*$/;

export function isValidSlugFormat(slug) {
  return (
    typeof slug === "string" &&
    slug.length >= 1 &&
    slug.length <= MAX_SLUG_LENGTH &&
    CUSTOM_SLUG_PATTERN.test(slug)
  );
}

export function generateSlug(length = AUTO_SLUG_LENGTH) {
  // 252 is the largest multiple of 36 <= 255, avoiding modulo bias.
  const chars = [];
  const buf = new Uint8Array(length * 2);
  while (chars.length < length) {
    crypto.getRandomValues(buf);
    for (let i = 0; i < buf.length && chars.length < length; i++) {
      if (buf[i] < 252) {
        chars.push(SLUG_ALPHABET[buf[i] % 36]);
      }
    }
  }
  return chars.join("");
}

export function normalizeTargetUrl(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_URL_LENGTH) return null;

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return null;
  }
  if (!parsed.hostname || !parsed.hostname.includes(".")) {
    return null;
  }
  return parsed.href;
}

export function computeExpiry(mode, dateStr) {
  const now = Date.now();
  if (mode === "never") {
    return { ok: true, expiresAt: null };
  }
  if (mode === "date") {
    if (typeof dateStr !== "string" || !dateStr.trim()) {
      return { ok: false, error: "Please pick an expiry date." };
    }
    const trimmed = dateStr.trim();
    const iso = /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
      ? `${trimmed}T23:59:59Z`
      : trimmed;
    const ms = Date.parse(iso);
    if (!Number.isFinite(ms)) {
      return { ok: false, error: "Please enter a valid expiry date." };
    }
    if (ms < now + MIN_EXPIRY_MS) {
      return { ok: false, error: "Expiry date must be in the future." };
    }
    return { ok: true, expiresAt: ms };
  }
  // Default: 1 month (30 days)
  return { ok: true, expiresAt: now + THIRTY_DAYS_MS };
}

function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  if (typeof hex !== "string" || hex.length % 2 !== 0) return new Uint8Array();
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

async function digestPassword(password, saltBytes) {
  const pwdBytes = new TextEncoder().encode(password);
  const combined = new Uint8Array(saltBytes.length + pwdBytes.length);
  combined.set(saltBytes, 0);
  combined.set(pwdBytes, saltBytes.length);
  const digest = await crypto.subtle.digest("SHA-256", combined);
  return new Uint8Array(digest);
}

export async function hashPassword(password) {
  const saltBytes = new Uint8Array(16);
  crypto.getRandomValues(saltBytes);
  const hashBytes = await digestPassword(password, saltBytes);
  return {
    passwordSalt: bytesToHex(saltBytes),
    passwordHash: bytesToHex(hashBytes),
  };
}

export async function verifyPassword(password, saltHex, hashHex) {
  if (typeof password !== "string" || !saltHex || !hashHex) return false;
  const saltBytes = hexToBytes(saltHex);
  const expected = hexToBytes(hashHex);
  const actual = await digestPassword(password, saltBytes);
  if (actual.length !== expected.length) return false;

  if (typeof crypto.subtle.timingSafeEqual === "function") {
    return crypto.subtle.timingSafeEqual(actual, expected);
  }
  let diff = 0;
  for (let i = 0; i < actual.length; i++) {
    diff |= actual[i] ^ expected[i];
  }
  return diff === 0;
}

export function isRecordExpired(record, now = Date.now()) {
  return (
    record != null &&
    typeof record.expiresAt === "number" &&
    now >= record.expiresAt
  );
}

async function readLinkRecord(kv, slug) {
  const raw = await kv.get(`${KEY_PREFIX}${slug}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function createShortLink(kv, input) {
  const targetUrl = normalizeTargetUrl(input.url);
  if (!targetUrl) {
    return {
      ok: false,
      status: 400,
      error: "Please enter a valid http:// or https:// URL.",
    };
  }

  const expiryResult = computeExpiry(input.expiryMode || "1m", input.expiryDate);
  if (!expiryResult.ok) {
    return { ok: false, status: 400, error: expiryResult.error };
  }

  const rawCustom =
    typeof input.customSlug === "string" ? input.customSlug.trim().toLowerCase() : "";
  let slug = "";

  if (rawCustom) {
    if (!isValidSlugFormat(rawCustom)) {
      return {
        ok: false,
        status: 400,
        error:
          "Custom link must be 1 to 64 characters using lowercase letters, numbers, hyphens, or underscores.",
      };
    }
    if (RESERVED_SLUGS.has(rawCustom)) {
      return {
        ok: false,
        status: 409,
        error: "That path is reserved. Please pick a different custom link.",
      };
    }
    const existing = await readLinkRecord(kv, rawCustom);
    if (existing && !isRecordExpired(existing)) {
      return {
        ok: false,
        status: 409,
        error: `/${rawCustom} is already in use. Please choose a different custom link.`,
      };
    }
    slug = rawCustom;
  } else {
    for (let attempt = 0; attempt < 10; attempt++) {
      const candidate = generateSlug(AUTO_SLUG_LENGTH);
      if (RESERVED_SLUGS.has(candidate)) continue;
      const existing = await readLinkRecord(kv, candidate);
      if (!existing || isRecordExpired(existing)) {
        slug = candidate;
        break;
      }
    }
    if (!slug) {
      return {
        ok: false,
        status: 503,
        error: "Could not generate an available short code. Please try again.",
      };
    }
  }

  const password =
    typeof input.password === "string" && input.password.length > 0
      ? input.password
      : null;

  let passwordFields = { passwordSalt: null, passwordHash: null };
  if (password) {
    if (password.length > 200) {
      return {
        ok: false,
        status: 400,
        error: "Password must be 200 characters or fewer.",
      };
    }
    passwordFields = await hashPassword(password);
  }

  const record = {
    url: targetUrl,
    createdAt: Date.now(),
    expiresAt: expiryResult.expiresAt,
    ...passwordFields,
  };

  const putOptions =
    expiryResult.expiresAt !== null
      ? { expiration: Math.floor(expiryResult.expiresAt / 1000) }
      : undefined;

  await kv.put(`${KEY_PREFIX}${slug}`, JSON.stringify(record), putOptions);

  return {
    ok: true,
    status: 201,
    slug,
    expiresAt: expiryResult.expiresAt,
    hasPassword: Boolean(password),
  };
}

export async function lookupShortLink(kv, rawSlug) {
  const slug = typeof rawSlug === "string" ? rawSlug.trim().toLowerCase() : "";
  if (!isValidSlugFormat(slug) || RESERVED_SLUGS.has(slug)) {
    return { status: "not_found" };
  }
  const record = await readLinkRecord(kv, slug);
  if (!record || !record.url) {
    return { status: "not_found" };
  }
  if (isRecordExpired(record)) {
    return { status: "expired" };
  }
  return {
    status: "ok",
    slug,
    url: record.url,
    requiresPassword: Boolean(record.passwordHash && record.passwordSalt),
    passwordSalt: record.passwordSalt,
    passwordHash: record.passwordHash,
  };
}
