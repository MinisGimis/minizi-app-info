// Minimal modern navigation hub for dk3zhang.com
// Note: intentionally excludes /minizi and any user-created short links.

const HUB_ITEMS = [
  {
    href: "/paint",
    label: "Paint",
    desc: "Simple in-browser drawing canvas",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="1.8"/></svg>`,
  },
  {
    href: "/url",
    label: "URL Shortener",
    desc: "Short links with expiry & password",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  },
  {
    href: "/convert",
    label: "File Converter",
    desc: "Convert images, data & docs locally",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
  },
  {
    href: "/json",
    label: "JSON",
    desc: "Format, validate, minify & diff",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></svg>`,
  },
];

const cardsMarkup = HUB_ITEMS.map(
  (item) => `
        <a class="card" href="${item.href}">
          <span class="card-icon">${item.icon}</span>
          <span class="card-body">
            <span class="card-title">${item.label}</span>
            <span class="card-desc">${item.desc}</span>
          </span>
          <span class="card-arrow" aria-hidden="true">&nearr;</span>
        </a>`
).join("\n");

export const HOME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="dark light">
  <title>dk3zhang.com</title>
  <style>
    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    html,
    body {
      margin: 0;
      min-height: 100dvh;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #f8fafc;
      background-color: #14221d;
      -webkit-font-smoothing: antialiased;
    }

    .bg-layer {
      position: fixed;
      inset: 0;
      background-image: url("/assets/lake-bg.jpg");
      background-size: cover;
      background-position: center center;
      z-index: 0;
    }

    .bg-scrim {
      position: fixed;
      inset: 0;
      background:
        linear-gradient(180deg, rgba(10, 19, 16, 0.34) 0%, rgba(10, 19, 16, 0.28) 45%, rgba(8, 16, 14, 0.56) 100%);
      z-index: 1;
      pointer-events: none;
    }

    .container {
      position: relative;
      z-index: 2;
      min-height: 100dvh;
      max-width: 44rem;
      margin-inline: auto;
      padding: 2.5rem 1.25rem 3rem;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 1.75rem;
    }

    header {
      text-align: center;
    }

    h1 {
      margin: 0;
      font-size: clamp(1.75rem, 4.5vw, 2.35rem);
      font-weight: 600;
      letter-spacing: -0.025em;
      line-height: 1.15;
      color: #ffffff;
      text-shadow: 0 2px 14px rgba(0, 0, 0, 0.32);
    }

    .subtitle {
      margin: 0.45rem 0 0;
      font-size: 0.96rem;
      color: rgba(241, 245, 249, 0.88);
      text-shadow: 0 1px 10px rgba(0, 0, 0, 0.35);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.875rem;
    }

    .card {
      display: flex;
      align-items: center;
      gap: 0.9rem;
      padding: 1.1rem 1.15rem;
      border-radius: 1rem;
      text-decoration: none;
      color: #f8fafc;
      background: rgba(15, 27, 23, 0.44);
      border: 1px solid rgba(255, 255, 255, 0.24);
      backdrop-filter: blur(18px) saturate(140%);
      -webkit-backdrop-filter: blur(18px) saturate(140%);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.28),
        0 10px 30px rgba(0, 0, 0, 0.22);
      transition:
        transform 180ms ease,
        background-color 180ms ease,
        border-color 180ms ease;
    }

    .card:hover {
      transform: translateY(-2px);
      background: rgba(15, 27, 23, 0.62);
      border-color: rgba(255, 255, 255, 0.46);
    }

    .card:focus-visible {
      outline: 2px solid #ffffff;
      outline-offset: 3px;
    }

    .card-icon {
      flex-shrink: 0;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 0.6875rem;
      display: grid;
      place-items: center;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #ffffff;
    }

    .card-icon svg {
      width: 1.2rem;
      height: 1.2rem;
    }

    .card-body {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      min-width: 0;
      flex: 1;
    }

    .card-title {
      font-size: 0.98rem;
      font-weight: 600;
      line-height: 1.25;
      color: #ffffff;
    }

    .card-desc {
      font-size: 0.8125rem;
      line-height: 1.3;
      color: rgba(226, 232, 240, 0.84);
    }

    .card-arrow {
      flex-shrink: 0;
      font-size: 0.95rem;
      color: rgba(255, 255, 255, 0.65);
      transition: transform 180ms ease, color 180ms ease;
    }

    .card:hover .card-arrow {
      transform: translate(2px, -2px);
      color: #ffffff;
    }

    @media (max-width: 560px) {
      .grid {
        grid-template-columns: 1fr;
      }
      .container {
        padding-top: 2rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .card,
      .card-arrow {
        transition: none;
      }
    }
  </style>
</head>
<body>
  <div class="bg-layer" aria-hidden="true"></div>
  <div class="bg-scrim" aria-hidden="true"></div>

  <main class="container">
    <header>
      <h1>dk3zhang.com</h1>
      <p class="subtitle">Simple browser tools — private, fast, no sign-up.</p>
    </header>

    <nav class="grid" aria-label="Tools">
${cardsMarkup}
    </nav>
  </main>
</body>
</html>`;
