// Minimal modern navigation hub for dk3zhang.com
// Note: intentionally excludes /minizi and any user-created short links.

const HUB_ITEMS = [
  {
    href: "/paint",
    label: "Paint",
    desc: "Simple drawing canvas",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="1.8"/></svg>`,
  },
  {
    href: "/url",
    label: "URL Shortener",
    desc: "Short links, expiry & QR codes",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  },
  {
    href: "/qrcode",
    label: "QR Code",
    desc: "Generate PNG & SVG QR codes",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3"/></svg>`,
  },
  {
    href: "/convert",
    label: "File Converter",
    desc: "Convert images, data & docs",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
  },
  {
    href: "/json",
    label: "JSON",
    desc: "Format, validate, minify & diff",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></svg>`,
  },
  {
    href: "/text",
    label: "Text Tools",
    desc: "Word count, read time & case",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>`,
  },
  {
    href: "/metadata",
    label: "Metadata",
    desc: "View & strip EXIF, XMP & GPS",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  },
  {
    href: "/color",
    label: "Color Palette",
    desc: "Extract hex codes & eyedropper",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
  },
  {
    href: "/timezone",
    label: "Time Zones",
    desc: "World clocks & zone converter",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>`,
  },
  {
    href: "/timeuntil",
    label: "Time Until",
    desc: "Shareable countdown links",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>`,
  },
  {
    href: "/unit",
    label: "Unit Converter",
    desc: "Length, weight, temp & more",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 6H3"/><path d="M21 12H3"/><path d="M21 18H3"/><path d="M8 6v4"/><path d="M16 12v4"/><path d="M12 18v-4"/></svg>`,
  },
  {
    href: "/wheel",
    label: "Random Picker",
    desc: "Spin wheel, coin flip & dice",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v9l6.36 6.36"/><path d="M12 12 5.64 18.36"/></svg>`,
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
        linear-gradient(180deg, rgba(10, 19, 16, 0.36) 0%, rgba(10, 19, 16, 0.3) 45%, rgba(8, 16, 14, 0.58) 100%);
      z-index: 1;
      pointer-events: none;
    }

    .container {
      position: relative;
      z-index: 2;
      min-height: 100dvh;
      max-width: 68rem;
      margin-inline: auto;
      padding: 2.5rem 1.25rem 3.5rem;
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
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      gap: 0.8rem;
    }

    .card {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      padding: 0.95rem 1.05rem;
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
      width: 2.35rem;
      height: 2.35rem;
      border-radius: 0.625rem;
      display: grid;
      place-items: center;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #ffffff;
    }

    .card-icon svg {
      width: 1.15rem;
      height: 1.15rem;
    }

    .card-body {
      display: flex;
      flex-direction: column;
      gap: 0.12rem;
      min-width: 0;
      flex: 1;
    }

    .card-title {
      font-size: 0.95rem;
      font-weight: 600;
      line-height: 1.25;
      color: #ffffff;
    }

    .card-desc {
      font-size: 0.8rem;
      line-height: 1.3;
      color: rgba(226, 232, 240, 0.84);
    }

    .card-arrow {
      flex-shrink: 0;
      font-size: 0.9rem;
      color: rgba(255, 255, 255, 0.65);
      transition: transform 180ms ease, color 180ms ease;
    }

    .card:hover .card-arrow {
      transform: translate(2px, -2px);
      color: #ffffff;
    }

    footer {
      text-align: center;
      margin-top: 0.5rem;
    }

    .contact-link {
      font-size: 0.78rem;
      color: rgba(241, 245, 249, 0.55);
      text-decoration: none;
      letter-spacing: 0.01em;
      transition: color 180ms ease;
    }

    .contact-link:hover,
    .contact-link:focus-visible {
      color: rgba(255, 255, 255, 0.92);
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
      <p class="subtitle">Simple browser tools.</p>
    </header>

    <nav class="grid" aria-label="Tools">
${cardsMarkup}
    </nav>

    <footer>
      <a class="contact-link" href="mailto:dk3zhang@uwaterloo.ca">dk3zhang@uwaterloo.ca</a>
    </footer>
  </main>
</body>
</html>`;
