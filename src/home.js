// Orbital / Planetary navigation hub for dk3zhang.com
// Note: intentionally excludes /minizi and any user-created short links.

const HUB_ITEMS = [
  {
    href: "/paint",
    label: "Paint",
    desc: "In-browser drawing canvas",
    accent: "#38bdf8",
    angle: 0,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
  },
  {
    href: "/url",
    label: "URL",
    desc: "Short links with expiry & password",
    accent: "#34d399",
    angle: 90,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  },
  {
    href: "/convert",
    label: "Convert",
    desc: "Batch client-side file converter",
    accent: "#fbbf24",
    angle: 180,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
  },
  {
    href: "/json",
    label: "JSON",
    desc: "Format, validate, minify & diff",
    accent: "#a78bfa",
    angle: 270,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></svg>`,
  },
];

const planetMarkup = HUB_ITEMS.map(
  (item) => `
          <div class="planet-arm" style="--angle: ${item.angle}deg; --planet-accent: ${item.accent};">
            <div class="planet-pos">
              <div class="planet-counter">
                <a class="planet" href="${item.href}" data-label="${item.label}" data-desc="${item.desc}">
                  <span class="planet-icon">${item.icon}</span>
                  <span class="planet-label">${item.label}</span>
                </a>
              </div>
            </div>
          </div>`
).join("\n");

export const HOME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="dark light">
  <meta name="robots" content="noindex, nofollow">
  <title>dk3zhang.com</title>
  <style>
    :root {
      --orbit-size: clamp(270px, min(72vw, 66vh), 460px);
      --core-size: clamp(118px, min(28vw, 24vh), 162px);
      --planet-size: clamp(78px, min(19vw, 15vh), 104px);
      --orbit-duration: 56s;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    html,
    body {
      margin: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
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
      transform: scale(1.02);
      z-index: 0;
    }

    .bg-scrim {
      position: fixed;
      inset: 0;
      background:
        radial-gradient(circle at 50% 50%, rgba(10, 22, 19, 0.24) 0%, rgba(10, 22, 19, 0.46) 62%, rgba(8, 16, 14, 0.62) 100%);
      z-index: 1;
      pointer-events: none;
    }

    .stage {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100dvh;
      display: grid;
      place-items: center;
      padding: 1.5rem;
    }

    .orbital-system {
      position: relative;
      width: calc(var(--orbit-size) + var(--planet-size));
      height: calc(var(--orbit-size) + var(--planet-size));
      display: grid;
      place-items: center;
    }

    .ring {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
    }

    .ring-outer {
      width: calc(var(--orbit-size) + var(--planet-size) * 0.92);
      height: calc(var(--orbit-size) + var(--planet-size) * 0.92);
      border: 1px dashed rgba(255, 255, 255, 0.18);
    }

    .ring-main {
      width: var(--orbit-size);
      height: var(--orbit-size);
      border: 1px solid rgba(255, 255, 255, 0.34);
      box-shadow:
        0 0 36px rgba(255, 255, 255, 0.08) inset,
        0 0 40px rgba(0, 0, 0, 0.14);
    }

    .ring-inner {
      width: calc(var(--orbit-size) * 0.56);
      height: calc(var(--orbit-size) * 0.56);
      border: 1px solid rgba(255, 255, 255, 0.16);
    }

    .core {
      position: relative;
      z-index: 4;
      width: var(--core-size);
      height: var(--core-size);
      border-radius: 50%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 0.75rem;
      background: rgba(15, 29, 25, 0.52);
      border: 1px solid rgba(255, 255, 255, 0.42);
      backdrop-filter: blur(16px) saturate(140%);
      -webkit-backdrop-filter: blur(16px) saturate(140%);
      box-shadow:
        0 14px 40px rgba(0, 0, 0, 0.32),
        0 0 0 8px rgba(255, 255, 255, 0.06);
      user-select: none;
      transition: transform 240ms ease, border-color 240ms ease;
    }

    .core-title {
      font-size: clamp(0.95rem, 2.2vw, 1.15rem);
      font-weight: 700;
      letter-spacing: -0.015em;
      color: #ffffff;
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.28);
      line-height: 1.2;
    }

    .core-subtitle {
      margin-top: 0.28rem;
      font-size: clamp(0.68rem, 1.6vw, 0.76rem);
      line-height: 1.28;
      color: rgba(241, 245, 249, 0.86);
      max-width: 13ch;
    }

    .orbit-track {
      position: absolute;
      inset: 0;
      z-index: 5;
      animation: orbit-spin var(--orbit-duration) linear infinite;
      pointer-events: none;
    }

    .orbital-system:hover .orbit-track,
    .orbital-system:focus-within .orbit-track {
      animation-play-state: paused;
    }

    .planet-arm {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      transform: rotate(var(--angle));
      pointer-events: none;
    }

    .planet-pos {
      position: absolute;
      top: 0;
      left: 0;
      transform: translate(calc(var(--orbit-size) / 2), 0) translate(-50%, -50%) rotate(calc(var(--angle) * -1));
      pointer-events: auto;
    }

    .planet-counter {
      animation: orbit-counter var(--orbit-duration) linear infinite;
    }

    .orbital-system:hover .planet-counter,
    .orbital-system:focus-within .planet-counter {
      animation-play-state: paused;
    }

    .planet {
      width: var(--planet-size);
      height: var(--planet-size);
      border-radius: 50%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.25rem;
      text-decoration: none;
      color: #f8fafc;
      background: rgba(14, 27, 24, 0.56);
      border: 1.5px solid rgba(255, 255, 255, 0.42);
      backdrop-filter: blur(14px) saturate(145%);
      -webkit-backdrop-filter: blur(14px) saturate(145%);
      box-shadow:
        0 10px 28px rgba(0, 0, 0, 0.34),
        0 0 0 0 rgba(255, 255, 255, 0);
      transition:
        transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
        background-color 220ms ease,
        border-color 220ms ease,
        box-shadow 220ms ease;
    }

    .planet:hover,
    .planet:focus-visible {
      transform: scale(1.13);
      background: rgba(14, 27, 24, 0.78);
      border-color: var(--planet-accent);
      box-shadow:
        0 16px 36px rgba(0, 0, 0, 0.42),
        0 0 0 6px color-mix(in srgb, var(--planet-accent) 26%, transparent),
        0 0 24px color-mix(in srgb, var(--planet-accent) 42%, transparent);
    }

    .planet:focus-visible {
      outline: 3px solid #ffffff;
      outline-offset: 4px;
    }

    .planet-icon {
      display: inline-flex;
      width: clamp(20px, 4.6vw, 26px);
      height: clamp(20px, 4.6vw, 26px);
      color: var(--planet-accent);
    }

    .planet-icon svg {
      width: 100%;
      height: 100%;
    }

    .planet-label {
      font-size: clamp(0.72rem, 1.8vw, 0.86rem);
      font-weight: 600;
      letter-spacing: 0.01em;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    }

    @keyframes orbit-spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes orbit-counter {
      from { transform: rotate(0deg); }
      to { transform: rotate(-360deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .orbit-track,
      .planet-counter {
        animation: none;
      }
      .planet,
      .core {
        transition: none;
      }
    }
  </style>
</head>
<body>
  <div class="bg-layer" aria-hidden="true"></div>
  <div class="bg-scrim" aria-hidden="true"></div>

  <main class="stage">
    <nav class="orbital-system" aria-label="Site navigation">
      <div class="ring ring-outer" aria-hidden="true"></div>
      <div class="ring ring-main" aria-hidden="true"></div>
      <div class="ring ring-inner" aria-hidden="true"></div>

      <div class="core" id="core" aria-live="polite">
        <span class="core-title" id="core-title">dk3zhang</span>
        <span class="core-subtitle" id="core-subtitle">Choose a tool</span>
      </div>

      <div class="orbit-track">
${planetMarkup}
      </div>
    </nav>
  </main>

  <script>
    const coreTitle = document.getElementById("core-title");
    const coreSubtitle = document.getElementById("core-subtitle");
    const defaultTitle = "dk3zhang";
    const defaultSubtitle = "Choose a tool";

    function showMeta(label, desc) {
      coreTitle.textContent = label;
      coreSubtitle.textContent = desc;
    }

    function resetMeta() {
      coreTitle.textContent = defaultTitle;
      coreSubtitle.textContent = defaultSubtitle;
    }

    document.querySelectorAll(".planet").forEach((planet) => {
      const label = planet.dataset.label || defaultTitle;
      const desc = planet.dataset.desc || defaultSubtitle;
      planet.addEventListener("mouseenter", () => showMeta(label, desc));
      planet.addEventListener("focus", () => showMeta(label, desc));
      planet.addEventListener("mouseleave", resetMeta);
      planet.addEventListener("blur", resetMeta);
    });
  </script>
</body>
</html>`;
