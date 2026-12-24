// 3D tilted liquid-glass orbital hub for dk3zhang.com
// Note: intentionally excludes /minizi and any user-created short links.

const HUB_ITEMS = [
  {
    href: "/paint",
    label: "Paint",
    desc: "Drawing canvas",
    glow: "rgba(125, 211, 252, 0.55)",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="1.8"/></svg>`,
  },
  {
    href: "/url",
    label: "URL",
    desc: "Link shortener",
    glow: "rgba(110, 231, 183, 0.55)",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  },
  {
    href: "/convert",
    label: "Convert",
    desc: "File converter",
    glow: "rgba(253, 224, 71, 0.52)",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
  },
  {
    href: "/json",
    label: "JSON",
    desc: "Format & diff",
    glow: "rgba(196, 181, 253, 0.58)",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/></svg>`,
  },
];

const planetMarkup = HUB_ITEMS.map(
  (item, idx) => `
      <a
        class="planet"
        href="${item.href}"
        data-index="${idx}"
        data-label="${item.label}"
        data-desc="${item.desc}"
        style="--glow: ${item.glow};"
      >
        <span class="planet-icon">${item.icon}</span>
        <span class="planet-label">${item.label}</span>
      </a>`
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
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif;
      color: #ffffff;
      background-color: #16231e;
      -webkit-font-smoothing: antialiased;
    }

    .bg-layer {
      position: fixed;
      inset: -14px;
      background-image: url("/assets/lake-bg.jpg");
      background-size: cover;
      background-position: center center;
      transform: scale(1.03);
      transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
      z-index: 0;
    }

    .bg-scrim {
      position: fixed;
      inset: 0;
      background:
        radial-gradient(ellipse 68% 58% at 50% 48%, rgba(8, 20, 17, 0.08) 0%, rgba(8, 18, 15, 0.28) 65%, rgba(6, 14, 12, 0.48) 100%);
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
      overflow: hidden;
    }

    .orbital-system {
      position: relative;
      width: 100%;
      height: 100%;
      display: grid;
      place-items: center;
    }

    .core {
      position: absolute;
      z-index: 20;
      width: clamp(134px, 24vw, 174px);
      height: clamp(134px, 24vw, 174px);
      border-radius: 50%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 1rem;
      background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.07) 52%, rgba(255, 255, 255, 0.14) 100%);
      border: 1px solid rgba(255, 255, 255, 0.38);
      backdrop-filter: blur(22px) saturate(185%);
      -webkit-backdrop-filter: blur(22px) saturate(185%);
      box-shadow:
        inset 0 1.5px 2px rgba(255, 255, 255, 0.58),
        inset 0 -1px 2px rgba(255, 255, 255, 0.12),
        0 20px 55px rgba(0, 0, 0, 0.28),
        0 0 60px rgba(255, 255, 255, 0.09);
      user-select: none;
      pointer-events: none;
      transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .core::before {
      content: "";
      position: absolute;
      inset: 10px;
      border-radius: 50%;
      background: radial-gradient(circle at 32% 24%, rgba(255, 255, 255, 0.26), transparent 62%);
      pointer-events: none;
    }

    .core-title {
      position: relative;
      font-size: clamp(0.98rem, 2vw, 1.2rem);
      font-weight: 500;
      letter-spacing: 0.06em;
      color: rgba(255, 255, 255, 0.96);
      text-shadow: 0 1px 10px rgba(0, 0, 0, 0.28);
      transition: opacity 180ms ease;
    }

    .core-subtitle {
      position: relative;
      margin-top: 0.26rem;
      font-size: clamp(0.66rem, 1.25vw, 0.74rem);
      font-weight: 400;
      letter-spacing: 0.04em;
      color: rgba(255, 255, 255, 0.78);
      text-shadow: 0 1px 8px rgba(0, 0, 0, 0.32);
      transition: opacity 180ms ease;
    }

    .planet {
      position: absolute;
      top: 50%;
      left: 50%;
      width: clamp(78px, 12vw, 102px);
      height: clamp(78px, 12vw, 102px);
      border-radius: 50%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.28rem;
      text-decoration: none;
      color: rgba(255, 255, 255, 0.96);
      background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.08) 54%, rgba(255, 255, 255, 0.16) 100%);
      border: 1px solid rgba(255, 255, 255, 0.42);
      backdrop-filter: blur(18px) saturate(185%);
      -webkit-backdrop-filter: blur(18px) saturate(185%);
      box-shadow:
        inset 0 1.5px 1.5px rgba(255, 255, 255, 0.62),
        inset 0 -1px 2px rgba(255, 255, 255, 0.12),
        0 14px 36px rgba(0, 0, 0, 0.26);
      will-change: transform, opacity;
      transition:
        background 220ms ease,
        border-color 220ms ease,
        box-shadow 260ms ease;
      transform: translate(-50%, -50%);
    }

    .planet::before {
      content: "";
      position: absolute;
      inset: 5px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 22%, rgba(255, 255, 255, 0.34), transparent 58%);
      pointer-events: none;
    }

    .planet:hover,
    .planet:focus-visible,
    .planet.is-active {
      background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.36) 0%, rgba(255, 255, 255, 0.14) 55%, rgba(255, 255, 255, 0.24) 100%);
      border-color: rgba(255, 255, 255, 0.8);
      box-shadow:
        inset 0 1.5px 2px rgba(255, 255, 255, 0.82),
        inset 0 -1px 2px rgba(255, 255, 255, 0.18),
        0 18px 46px rgba(0, 0, 0, 0.32),
        0 0 32px var(--glow);
    }

    .planet:focus-visible {
      outline: 2px solid rgba(255, 255, 255, 0.92);
      outline-offset: 4px;
    }

    .planet-icon {
      position: relative;
      display: inline-flex;
      width: clamp(20px, 3.2vw, 25px);
      height: clamp(20px, 3.2vw, 25px);
      color: #ffffff;
      filter: drop-shadow(0 1px 4px rgba(0, 0, 0, 0.28));
    }

    .planet-icon svg {
      width: 100%;
      height: 100%;
    }

    .planet-label {
      position: relative;
      font-size: clamp(0.68rem, 1.3vw, 0.78rem);
      font-weight: 500;
      letter-spacing: 0.04em;
      color: rgba(255, 255, 255, 0.96);
      text-shadow: 0 1px 6px rgba(0, 0, 0, 0.34);
    }
  </style>
</head>
<body>
  <div class="bg-layer" id="bg-layer" aria-hidden="true"></div>
  <div class="bg-scrim" aria-hidden="true"></div>

  <main class="stage">
    <nav class="orbital-system" aria-label="Site navigation">
      <div class="core" id="core" aria-live="polite">
        <span class="core-title" id="core-title">dk3zhang</span>
        <span class="core-subtitle" id="core-subtitle">Select a tool</span>
      </div>
${planetMarkup}
    </nav>
  </main>

  <script>
    const planets = Array.from(document.querySelectorAll(".planet"));
    const coreEl = document.getElementById("core");
    const coreTitle = document.getElementById("core-title");
    const coreSubtitle = document.getElementById("core-subtitle");
    const bgLayer = document.getElementById("bg-layer");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const defaultTitle = "dk3zhang";
    const defaultSubtitle = "Select a tool";
    const count = planets.length;
    const baseTiltRad = -14 * Math.PI / 180;
    const baseSpeed = 0.22; // radians per second

    let phase = 0.48;
    let currentSpeed = prefersReduced ? 0 : baseSpeed;
    let targetSpeed = currentSpeed;
    let activePlanet = null;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let lastTime = performance.now();

    function getRadii() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rx = Math.min(Math.max(vw * 0.28, 128), 320);
      const ry = Math.min(Math.max(vh * 0.14, 62), 118);
      return { rx, ry };
    }

    function layoutPlanets() {
      const { rx, ry } = getRadii();
      const tilt = baseTiltRad + smoothPX * 0.045;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const dynRy = ry + smoothPY * 14;

      planets.forEach((planet, i) => {
        const theta = phase + (i * Math.PI * 2) / count;
        const ex = rx * Math.cos(theta);
        const ey = dynRy * Math.sin(theta);

        // Rotate ellipse in screen space for a graceful diagonal 3D tilt
        const x = ex * cosT - ey * sinT;
        const y = ex * sinT + ey * cosT;

        // Depth: -1 (back) to +1 (front)
        const depth = Math.sin(theta);
        const isActive = planet === activePlanet;

        const baseScale = 0.8 + (depth + 1) * 0.17; // 0.80 -> 1.14
        const scale = isActive ? Math.max(baseScale * 1.1, 1.14) : baseScale;
        const opacity = isActive ? 1 : 0.72 + (depth + 1) * 0.14; // 0.72 -> 1.00
        const zIndex = isActive ? 40 : depth >= 0 ? 30 + Math.round(depth * 5) : 10 + Math.round((depth + 1) * 5);

        planet.style.transform =
          "translate(calc(-50% + " + x.toFixed(2) + "px), calc(-50% + " + y.toFixed(2) + "px)) scale(" + scale.toFixed(3) + ")";
        planet.style.opacity = opacity.toFixed(3);
        planet.style.zIndex = String(zIndex);
      });

      coreEl.style.transform =
        "translate(" + (smoothPX * 6).toFixed(2) + "px, " + (smoothPY * 6).toFixed(2) + "px)" +
        (activePlanet ? " scale(1.03)" : " scale(1)");

      bgLayer.style.transform =
        "scale(1.04) translate(" + (smoothPX * -10).toFixed(2) + "px, " + (smoothPY * -8).toFixed(2) + "px)";
    }

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      currentSpeed += (targetSpeed - currentSpeed) * Math.min(1, dt * 5);
      phase += currentSpeed * dt;

      smoothPX += (pointerX - smoothPX) * Math.min(1, dt * 4);
      smoothPY += (pointerY - smoothPY) * Math.min(1, dt * 4);

      layoutPlanets();
      requestAnimationFrame(tick);
    }

    function activatePlanet(planet) {
      activePlanet = planet;
      planet.classList.add("is-active");
      targetSpeed = 0;
      coreTitle.textContent = planet.dataset.label || defaultTitle;
      coreSubtitle.textContent = planet.dataset.desc || defaultSubtitle;
    }

    function deactivatePlanet(planet) {
      planet.classList.remove("is-active");
      if (activePlanet === planet) {
        activePlanet = null;
        targetSpeed = prefersReduced ? 0 : baseSpeed;
        coreTitle.textContent = defaultTitle;
        coreSubtitle.textContent = defaultSubtitle;
      }
    }

    planets.forEach((planet) => {
      planet.addEventListener("mouseenter", () => activatePlanet(planet));
      planet.addEventListener("focus", () => activatePlanet(planet));
      planet.addEventListener("mouseleave", () => deactivatePlanet(planet));
      planet.addEventListener("blur", () => deactivatePlanet(planet));
    });

    if (!prefersReduced) {
      window.addEventListener("pointermove", (e) => {
        pointerX = (e.clientX / window.innerWidth) * 2 - 1;
        pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      }, { passive: true });
    }

    window.addEventListener("resize", layoutPlanets);
    layoutPlanets();
    requestAnimationFrame(tick);
  </script>
</body>
</html>`;
