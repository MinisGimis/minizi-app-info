import {
  MINIZI_PRIVACY_HTML,
  MINIZI_SUPPORT_HTML,
  MINIZI_TERMS_HTML,
  renderExpiredLinkPage,
  renderPasswordPromptPage,
  renderUrlShortenerPage,
} from "./pages.js";
import {
  LLMS_TXT,
  ROBOTS_TXT_SEO,
  SITEMAP_XML,
  injectSeoTags,
} from "./seo.js";
import { HOME_HTML } from "./home.js";
import { HOME_BG_BASE64 } from "./home_bg.js";
import { PAINT_HTML } from "./paint.js";
import { CONVERT_HTML } from "./convert.js";
import { JSON_HTML } from "./json.js";
import { QRCODE_HTML } from "./qrcode.js";
import { TEXT_HTML } from "./text.js";
import { TIMEZONE_HTML } from "./timezone.js";
import { METADATA_HTML } from "./metadata.js";
import { COLOR_HTML } from "./color.js";
import { UNIT_HTML } from "./unit.js";
import { WHEEL_HTML } from "./wheel.js";
import { TIMEUNTIL_HTML } from "./timeuntil.js";
import {
  createShortLink,
  lookupShortLink,
  verifyPassword,
} from "./shortener.js";

const BASE_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Cache-Control": "public, max-age=300",
};

const NOINDEX_HEADERS = {
  ...BASE_HEADERS,
  "X-Robots-Tag": "noindex, nofollow",
};

const NO_STORE_HEADERS = {
  ...NOINDEX_HEADERS,
  "Cache-Control": "no-store",
};

const PUBLIC_NO_STORE_HEADERS = {
  ...BASE_HEADERS,
  "Cache-Control": "no-store",
};

function htmlResponse(body, method, status = 200, headers = BASE_HEADERS) {
  return new Response(method === "HEAD" ? null : body, {
    status,
    headers: {
      ...headers,
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}

function textResponse(body, method, status = 200, headers = BASE_HEADERS) {
  return new Response(method === "HEAD" ? null : body, {
    status,
    headers: {
      ...headers,
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      ...NO_STORE_HEADERS,
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}

let cachedHomeBgBytes = null;

function getHomeBgBytes() {
  if (!cachedHomeBgBytes) {
    const binary = atob(HOME_BG_BASE64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    cachedHomeBgBytes = bytes;
  }
  return cachedHomeBgBytes;
}

function redirectHomeResponse() {
  return new Response(null, {
    status: 302,
    headers: {
      ...NO_STORE_HEADERS,
      Location: "/",
    },
  });
}

const ROUTES = {
  "/": (method) => htmlResponse(injectSeoTags(HOME_HTML, "/"), method),
  "/assets/lake-bg.jpg": (method) =>
    new Response(method === "HEAD" ? null : getHomeBgBytes(), {
      status: 200,
      headers: {
        ...BASE_HEADERS,
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=86400, immutable",
      },
    }),
  "/robots.txt": (method) => textResponse(ROBOTS_TXT_SEO, method),
  "/sitemap.xml": (method) =>
    new Response(method === "HEAD" ? null : SITEMAP_XML, {
      status: 200,
      headers: {
        ...BASE_HEADERS,
        "Content-Type": "application/xml; charset=utf-8",
      },
    }),
  "/llms.txt": (method) => textResponse(LLMS_TXT, method),
  "/minizi": (method) => htmlResponse(MINIZI_SUPPORT_HTML, method, 200, NOINDEX_HEADERS),
  "/minizi/": (method) => htmlResponse(MINIZI_SUPPORT_HTML, method, 200, NOINDEX_HEADERS),
  "/minizi/index.html": (method) => htmlResponse(MINIZI_SUPPORT_HTML, method, 200, NOINDEX_HEADERS),
  "/minizi/privacy": (method) => htmlResponse(MINIZI_PRIVACY_HTML, method, 200, NOINDEX_HEADERS),
  "/minizi/privacy/": (method) => htmlResponse(MINIZI_PRIVACY_HTML, method, 200, NOINDEX_HEADERS),
  "/minizi/privacy.html": (method) => htmlResponse(MINIZI_PRIVACY_HTML, method, 200, NOINDEX_HEADERS),
  "/minizi/terms": (method) => htmlResponse(MINIZI_TERMS_HTML, method, 200, NOINDEX_HEADERS),
  "/minizi/terms/": (method) => htmlResponse(MINIZI_TERMS_HTML, method, 200, NOINDEX_HEADERS),
  "/minizi/terms.html": (method) => htmlResponse(MINIZI_TERMS_HTML, method, 200, NOINDEX_HEADERS),
  "/paint": (method) => htmlResponse(injectSeoTags(PAINT_HTML, "/paint"), method),
  "/paint/": (method) => htmlResponse(injectSeoTags(PAINT_HTML, "/paint"), method),
  "/convert": (method) => htmlResponse(injectSeoTags(CONVERT_HTML, "/convert"), method),
  "/convert/": (method) => htmlResponse(injectSeoTags(CONVERT_HTML, "/convert"), method),
  "/json": (method) => htmlResponse(injectSeoTags(JSON_HTML, "/json"), method),
  "/json/": (method) => htmlResponse(injectSeoTags(JSON_HTML, "/json"), method),
  "/qrcode": (method) => htmlResponse(injectSeoTags(QRCODE_HTML, "/qrcode"), method),
  "/qrcode/": (method) => htmlResponse(injectSeoTags(QRCODE_HTML, "/qrcode"), method),
  "/text": (method) => htmlResponse(injectSeoTags(TEXT_HTML, "/text"), method),
  "/text/": (method) => htmlResponse(injectSeoTags(TEXT_HTML, "/text"), method),
  "/timezone": (method) => htmlResponse(injectSeoTags(TIMEZONE_HTML, "/timezone"), method),
  "/timezone/": (method) => htmlResponse(injectSeoTags(TIMEZONE_HTML, "/timezone"), method),
  "/metadata": (method) => htmlResponse(injectSeoTags(METADATA_HTML, "/metadata"), method),
  "/metadata/": (method) => htmlResponse(injectSeoTags(METADATA_HTML, "/metadata"), method),
  "/color": (method) => htmlResponse(injectSeoTags(COLOR_HTML, "/color"), method),
  "/color/": (method) => htmlResponse(injectSeoTags(COLOR_HTML, "/color"), method),
  "/unit": (method) => htmlResponse(injectSeoTags(UNIT_HTML, "/unit"), method),
  "/unit/": (method) => htmlResponse(injectSeoTags(UNIT_HTML, "/unit"), method),
  "/wheel": (method) => htmlResponse(injectSeoTags(WHEEL_HTML, "/wheel"), method),
  "/wheel/": (method) => htmlResponse(injectSeoTags(WHEEL_HTML, "/wheel"), method),
  "/timeuntil": (method) => htmlResponse(injectSeoTags(TIMEUNTIL_HTML, "/timeuntil"), method),
  "/timeuntil/": (method) => htmlResponse(injectSeoTags(TIMEUNTIL_HTML, "/timeuntil"), method),
};

async function readCreatePayload(request) {
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      const body = await request.json();
      return body && typeof body === "object" ? body : {};
    } catch {
      return {};
    }
  }
  if (
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data")
  ) {
    const form = await request.formData();
    return {
      url: String(form.get("url") || ""),
      customSlug: String(form.get("customSlug") || ""),
      expiryMode: String(form.get("expiryMode") || "1m"),
      expiryDate: String(form.get("expiryDate") || ""),
      password: String(form.get("password") || ""),
    };
  }
  return {};
}

async function handleCreateRequest(request, env, url) {
  const wantsJson = (request.headers.get("accept") || "").includes(
    "application/json",
  );
  if (!env?.LINKS) {
    console.error(JSON.stringify({ message: "missing LINKS kv binding" }));
    const error = "URL storage is not configured yet.";
    if (wantsJson) return jsonResponse({ error }, 503);
    return htmlResponse(
      renderUrlShortenerPage({ origin: url.origin, error }),
      "POST",
      503,
      NO_STORE_HEADERS,
    );
  }

  const input = await readCreatePayload(request);
  const result = await createShortLink(env.LINKS, input);

  if (!result.ok) {
    console.log(
      JSON.stringify({
        message: "short link rejected",
        status: result.status,
      }),
    );
    if (wantsJson) return jsonResponse({ error: result.error }, result.status);
    return htmlResponse(
      renderUrlShortenerPage({
        origin: url.origin,
        error: result.error,
        values: {
          url: input.url,
          customSlug: input.customSlug,
          expiryMode: input.expiryMode,
          expiryDate: input.expiryDate,
        },
      }),
      "POST",
      result.status,
      NO_STORE_HEADERS,
    );
  }

  const shortUrl = `${url.origin}/${result.slug}`;
  console.log(
    JSON.stringify({
      message: "short link created",
      slug: result.slug,
      hasPassword: result.hasPassword,
      hasExpiry: result.expiresAt !== null,
      status: 201,
    }),
  );

  if (wantsJson) {
    return jsonResponse(
      {
        slug: result.slug,
        shortUrl,
        expiresAt: result.expiresAt,
        hasPassword: result.hasPassword,
      },
      201,
    );
  }
  return htmlResponse(
    renderUrlShortenerPage({
      origin: url.origin,
      created: result,
    }),
    "POST",
    201,
    NO_STORE_HEADERS,
  );
}

async function handleShortRedirect(request, env, method, slug) {
  if (!env?.LINKS) {
    return redirectHomeResponse();
  }

  const lookup = await lookupShortLink(env.LINKS, slug);
  if (lookup.status === "not_found") {
    console.log(
      JSON.stringify({
        message: "unrecognized slug redirect",
        method,
        path: `/${slug}`,
        status: 302,
      }),
    );
    return redirectHomeResponse();
  }
  if (lookup.status === "expired") {
    console.log(
      JSON.stringify({
        message: "short link expired",
        method,
        slug,
        status: 410,
      }),
    );
    return htmlResponse(
      renderExpiredLinkPage(slug),
      method,
      410,
      NO_STORE_HEADERS,
    );
  }

  if (lookup.requiresPassword) {
    if (method === "GET" || method === "HEAD") {
      return htmlResponse(
        renderPasswordPromptPage(lookup.slug),
        method,
        200,
        NO_STORE_HEADERS,
      );
    }
    if (method === "POST") {
      let submitted = "";
      try {
        const form = await request.formData();
        submitted = String(form.get("password") || "");
      } catch {
        submitted = "";
      }
      const valid = await verifyPassword(
        submitted,
        lookup.passwordSalt,
        lookup.passwordHash,
      );
      if (!valid) {
        console.log(
          JSON.stringify({
            message: "short link wrong password",
            slug: lookup.slug,
            status: 401,
          }),
        );
        return htmlResponse(
          renderPasswordPromptPage(lookup.slug, {
            error: "Incorrect password. Please try again.",
          }),
          "POST",
          401,
          NO_STORE_HEADERS,
        );
      }
    }
  } else if (method === "POST") {
    return new Response(null, {
      status: 405,
      headers: {
        ...NO_STORE_HEADERS,
        Allow: "GET, HEAD",
      },
    });
  }

  console.log(
    JSON.stringify({
      message: "short link redirect",
      method,
      slug: lookup.slug,
      status: 302,
    }),
  );
  return new Response(null, {
    status: 302,
    headers: {
      ...NO_STORE_HEADERS,
      Location: lookup.url,
    },
  });
}

const SINGLE_SEGMENT_SLUG = /^\/([A-Za-z0-9_-]{1,64})$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const method = request.method.toUpperCase();

    if (url.pathname === "/url" || url.pathname === "/url/") {
      if (method === "GET" || method === "HEAD") {
        console.log(
          JSON.stringify({
            message: "serving page",
            method,
            path: url.pathname,
            status: 200,
          }),
        );
        return htmlResponse(
          injectSeoTags(renderUrlShortenerPage({ origin: url.origin }), "/url"),
          method,
          200,
          PUBLIC_NO_STORE_HEADERS,
        );
      }
      if (method === "POST") {
        return handleCreateRequest(request, env, url);
      }
      return new Response(null, {
        status: 405,
        headers: {
          ...NO_STORE_HEADERS,
          Allow: "GET, HEAD, POST",
        },
      });
    }

    const staticHandler = ROUTES[url.pathname];
    if (staticHandler) {
      if (method !== "GET" && method !== "HEAD") {
        return new Response(null, {
          status: 405,
          headers: {
            ...BASE_HEADERS,
            Allow: "GET, HEAD",
          },
        });
      }
      console.log(
        JSON.stringify({
          message: "serving page",
          method,
          path: url.pathname,
          status: 200,
        }),
      );
      return staticHandler(method);
    }

    const slugMatch = url.pathname.match(SINGLE_SEGMENT_SLUG);
    if (slugMatch && (method === "GET" || method === "HEAD" || method === "POST")) {
      return handleShortRedirect(request, env, method, slugMatch[1]);
    }

    if (method !== "GET" && method !== "HEAD") {
      return new Response(null, {
        status: 405,
        headers: {
          ...BASE_HEADERS,
          Allow: "GET, HEAD",
        },
      });
    }

    console.log(
      JSON.stringify({
        message: "unrecognized path redirect",
        method,
        path: url.pathname,
        status: 302,
      }),
    );
    return redirectHomeResponse();
  },
};
