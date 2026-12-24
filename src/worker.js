import {
  BLANK_ROOT_HTML,
  MINIZI_PRIVACY_HTML,
  MINIZI_SUPPORT_HTML,
  MINIZI_TERMS_HTML,
  ROBOTS_TXT,
} from "./pages.js";

const BASE_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Cache-Control": "public, max-age=300",
};

function htmlResponse(body, method, status = 200) {
  return new Response(method === "HEAD" ? null : body, {
    status,
    headers: {
      ...BASE_HEADERS,
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}

function textResponse(body, method, status = 200) {
  return new Response(method === "HEAD" ? null : body, {
    status,
    headers: {
      ...BASE_HEADERS,
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}

const ROUTES = {
  "/": (method) => htmlResponse(BLANK_ROOT_HTML, method),
  "/robots.txt": (method) => textResponse(ROBOTS_TXT, method),
  "/minizi": (method) => htmlResponse(MINIZI_SUPPORT_HTML, method),
  "/minizi/": (method) => htmlResponse(MINIZI_SUPPORT_HTML, method),
  "/minizi/index.html": (method) => htmlResponse(MINIZI_SUPPORT_HTML, method),
  "/minizi/privacy": (method) => htmlResponse(MINIZI_PRIVACY_HTML, method),
  "/minizi/privacy/": (method) => htmlResponse(MINIZI_PRIVACY_HTML, method),
  "/minizi/privacy.html": (method) => htmlResponse(MINIZI_PRIVACY_HTML, method),
  "/minizi/terms": (method) => htmlResponse(MINIZI_TERMS_HTML, method),
  "/minizi/terms/": (method) => htmlResponse(MINIZI_TERMS_HTML, method),
  "/minizi/terms.html": (method) => htmlResponse(MINIZI_TERMS_HTML, method),
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const method = request.method.toUpperCase();

    if (method !== "GET" && method !== "HEAD") {
      console.log(
        JSON.stringify({
          message: "method not allowed",
          method,
          path: url.pathname,
        }),
      );
      return new Response(null, {
        status: 405,
        headers: {
          ...BASE_HEADERS,
          Allow: "GET, HEAD",
        },
      });
    }

    const handler = ROUTES[url.pathname];
    if (handler) {
      console.log(
        JSON.stringify({
          message: "serving page",
          method,
          path: url.pathname,
          status: 200,
        }),
      );
      return handler(method);
    }

    console.log(
      JSON.stringify({
        message: "not found",
        method,
        path: url.pathname,
        status: 404,
      }),
    );
    return textResponse("", method, 404);
  },
};
