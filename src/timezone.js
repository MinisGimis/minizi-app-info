export const TIMEZONE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="index, follow">
  <title>Time Zone Converter | dk3zhang.com</title>
  <style>
:root {
  --bg: light-dark(#fafaf9, #111214);
  --surface: light-dark(#ffffff, #191b1f);
  --surface-alt: light-dark(#f4f4f5, #22252b);
  --text: light-dark(#18181b, #f4f4f5);
  --muted: light-dark(#52525b, #a1a1aa);
  --border: light-dark(#e4e4e7, #2c2f36);
  --accent: light-dark(#007864, #72d8bc);
  --accent-soft: light-dark(#e6f6f2, #142c27);
  color-scheme: light dark;
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; min-height: 100dvh; background: var(--bg); color: var(--text); font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.5; }
.shell { max-width: 66rem; margin-inline: auto; padding: 1.25rem 1rem 3rem; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 1.25rem; padding-bottom: 0.875rem; border-bottom: 1px solid var(--border); }
header h1 { margin: 0; font-size: clamp(1.25rem, 2.5vw, 1.55rem); letter-spacing: -0.02em; }
.hint { margin: 0.15rem 0 0; color: var(--muted); font-size: 0.875rem; }
.back-link { color: var(--muted); text-decoration: none; font-size: 0.875rem; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: 0.875rem; padding: 1.15rem; margin-bottom: 1.25rem; }
.card h2 { margin: 0 0 0.75rem; font-size: 1.05rem; }
.row { display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 0.75rem; align-items: end; }
.field { display: flex; flex-direction: column; gap: 0.3rem; }
label { font-size: 0.8125rem; font-weight: 600; color: var(--muted); }
input, select {
  font: inherit; font-size: max(1rem, 1em); min-height: 42px; padding: 0.45rem 0.65rem;
  border: 1px solid var(--border); border-radius: 0.5rem; background: var(--bg); color: var(--text); width: 100%;
}
.btn {
  min-height: 42px; padding: 0.45rem 0.85rem; border-radius: 0.5rem; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font: inherit; font-size: 0.875rem; font-weight: 500; cursor: pointer;
}
.btn-primary { background: var(--accent); border-color: var(--accent); color: light-dark(#fff, #0a1b17); font-weight: 600; }
.result-box {
  margin-top: 0.9rem; padding: 0.9rem 1rem; border-radius: 0.625rem;
  background: var(--accent-soft); border: 1px solid var(--accent); font-size: 1.05rem; font-weight: 600;
}
.tz-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr)); gap: 0.7rem; margin-top: 0.85rem; }
.tz-card { background: var(--bg); border: 1px solid var(--border); border-radius: 0.6875rem; padding: 0.75rem 0.9rem; }
.tz-city { font-size: 0.875rem; font-weight: 600; }
.tz-zone { font-size: 0.72rem; color: var(--muted); }
.tz-time { font-size: 1.25rem; font-weight: 700; margin-top: 0.25rem; font-variant-numeric: tabular-nums; }
.tz-date { font-size: 0.78rem; color: var(--muted); }
.local-banner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; }
:where(button, input, select, a):focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <div>
        <h1>Time Zone Converter</h1>
        <p class="hint">Detected zone: <strong id="detected-tz"></strong></p>
      </div>
      <a class="back-link" href="/">&larr; dk3zhang.com</a>
    </header>

    <main>
      <section class="card">
        <div class="local-banner">
          <div>
            <h2>Reference Time</h2>
            <p class="hint">Leave blank / click Live for real time, or enter a custom time to preview everywhere.</p>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;">
            <input id="ref-time" type="datetime-local" aria-label="Reference date and time" style="width:auto;">
            <button id="live-btn" type="button" class="btn btn-primary">Use Live Clock</button>
          </div>
        </div>
      </section>

      <section class="card">
        <h2>Convert Between Time Zones</h2>
        <div class="row">
          <div class="field">
            <label for="conv-dt">Date &amp; time</label>
            <input id="conv-dt" type="datetime-local">
          </div>
          <div class="field">
            <label for="conv-from">From time zone</label>
            <select id="conv-from"></select>
          </div>
          <div class="field">
            <label for="conv-to">To time zone</label>
            <select id="conv-to"></select>
          </div>
          <div class="field">
            <button id="swap-btn" type="button" class="btn">&harr; Swap</button>
          </div>
        </div>
        <div id="conv-result" class="result-box" aria-live="polite"></div>
      </section>

      <section class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
          <h2 style="margin:0;">World Clocks</h2>
          <input id="tz-filter" type="text" placeholder="Filter city, country, or zone..." aria-label="Filter time zones" style="max-width:18rem;">
        </div>
        <div id="tz-grid" class="tz-grid"></div>
      </section>
    </main>
  </div>

  <script>
    const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    document.getElementById("detected-tz").textContent = localTz;

    const WORLD_ZONES = [
      ["UTC", "Coordinated Universal Time", "UTC"],
      ["New York", "USA (Eastern)", "America/New_York"],
      ["Toronto", "Canada (Eastern)", "America/Toronto"],
      ["Chicago", "USA (Central)", "America/Chicago"],
      ["Denver", "USA (Mountain)", "America/Denver"],
      ["Los Angeles", "USA (Pacific)", "America/Los_Angeles"],
      ["Vancouver", "Canada (Pacific)", "America/Vancouver"],
      ["São Paulo", "Brazil", "America/Sao_Paulo"],
      ["London", "United Kingdom", "Europe/London"],
      ["Paris", "France", "Europe/Paris"],
      ["Berlin", "Germany", "Europe/Berlin"],
      ["Zurich", "Switzerland", "Europe/Zurich"],
      ["Dubai", "UAE", "Asia/Dubai"],
      ["Mumbai", "India", "Asia/Kolkata"],
      ["Bangkok", "Thailand", "Asia/Bangkok"],
      ["Singapore", "Singapore", "Asia/Singapore"],
      ["Shanghai / Beijing", "China", "Asia/Shanghai"],
      ["Hong Kong", "Hong Kong", "Asia/Hong_Kong"],
      ["Taipei", "Taiwan", "Asia/Taipei"],
      ["Tokyo", "Japan", "Asia/Tokyo"],
      ["Seoul", "South Korea", "Asia/Seoul"],
      ["Sydney", "Australia", "Australia/Sydney"],
      ["Auckland", "New Zealand", "Pacific/Auckland"],
    ];

    const allZones = typeof Intl.supportedValuesOf === "function"
      ? Intl.supportedValuesOf("timeZone")
      : WORLD_ZONES.map((z) => z[2]);

    const refTimeInput = document.getElementById("ref-time");
    const liveBtn = document.getElementById("live-btn");
    const convDt = document.getElementById("conv-dt");
    const convFrom = document.getElementById("conv-from");
    const convTo = document.getElementById("conv-to");
    const swapBtn = document.getElementById("swap-btn");
    const convResult = document.getElementById("conv-result");
    const tzFilter = document.getElementById("tz-filter");
    const tzGrid = document.getElementById("tz-grid");

    for (const tz of allZones) {
      const o1 = document.createElement("option");
      o1.value = tz; o1.textContent = tz;
      convFrom.appendChild(o1);
      const o2 = document.createElement("option");
      o2.value = tz; o2.textContent = tz;
      convTo.appendChild(o2);
    }
    convFrom.value = allZones.includes(localTz) ? localTz : "UTC";
    convTo.value = allZones.includes("Asia/Tokyo") ? "Asia/Tokyo" : "UTC";

    function toLocalInputStr(date) {
      const pad = (n) => String(n).padStart(2, "0");
      return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate()) +
        "T" + pad(date.getHours()) + ":" + pad(date.getMinutes());
    }
    convDt.value = toLocalInputStr(new Date());

    // Convert a wall-clock string YYYY-MM-DDTHH:MM interpreted in \`tz\` to a UTC Date
    function wallTimeToUtc(dtStr, tz) {
      const m = /^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2})/.exec(dtStr);
      if (!m) return new Date();
      const targetMs = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]);
      // Iteratively find offset
      let guess = targetMs;
      const fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
      });
      for (let i = 0; i < 2; i++) {
        const parts = Object.fromEntries(fmt.formatToParts(new Date(guess)).map((p) => [p.type, p.value]));
        const hr = parts.hour === "24" ? 0 : +parts.hour;
        const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, hr, +parts.minute, +parts.second);
        guess += targetMs - asUtc;
      }
      return new Date(guess);
    }

    function updateConversion() {
      const instant = wallTimeToUtc(convDt.value, convFrom.value);
      const outFmt = new Intl.DateTimeFormat(undefined, {
        timeZone: convTo.value, weekday: "short", year: "numeric", month: "short",
        day: "numeric", hour: "2-digit", minute: "2-digit", timeZoneName: "short",
      });
      convResult.textContent = outFmt.format(instant) + " (" + convTo.value + ")";
    }

    function getReferenceDate() {
      if (refTimeInput.value) return new Date(refTimeInput.value);
      return new Date();
    }

    function renderWorldClocks() {
      const ref = getReferenceDate();
      const q = tzFilter.value.trim().toLowerCase();
      tzGrid.textContent = "";

      const list = WORLD_ZONES.filter(([city, region, tz]) =>
        !q || city.toLowerCase().includes(q) || region.toLowerCase().includes(q) || tz.toLowerCase().includes(q)
      );

      for (const [city, region, tz] of list) {
        const tFmt = new Intl.DateTimeFormat(undefined, {
          timeZone: tz, hour: "2-digit", minute: "2-digit", second: refTimeInput.value ? undefined : "2-digit",
        });
        const dFmt = new Intl.DateTimeFormat(undefined, {
          timeZone: tz, weekday: "short", month: "short", day: "numeric", timeZoneName: "short",
        });
        const card = document.createElement("div");
        card.className = "tz-card";
        card.innerHTML =
          '<div class="tz-city"></div><div class="tz-zone"></div><div class="tz-time"></div><div class="tz-date"></div>';
        card.children[0].textContent = city;
        card.children[1].textContent = region + " · " + tz;
        card.children[2].textContent = tFmt.format(ref);
        card.children[3].textContent = dFmt.format(ref);
        tzGrid.appendChild(card);
      }
    }

    liveBtn.addEventListener("click", () => { refTimeInput.value = ""; renderWorldClocks(); });
    refTimeInput.addEventListener("input", renderWorldClocks);
    tzFilter.addEventListener("input", renderWorldClocks);
    convDt.addEventListener("input", updateConversion);
    convFrom.addEventListener("change", updateConversion);
    convTo.addEventListener("change", updateConversion);
    swapBtn.addEventListener("click", () => {
      const tmp = convFrom.value; convFrom.value = convTo.value; convTo.value = tmp;
      updateConversion();
    });

    updateConversion();
    renderWorldClocks();
    setInterval(() => { if (!refTimeInput.value) renderWorldClocks(); }, 1000);
  </script>
</body>
</html>`;
