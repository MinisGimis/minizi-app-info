export const TIMEUNTIL_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="index, follow">
  <title>Countdown Timer | dk3zhang.com</title>
  <style>
:root {
  --bg: light-dark(#fafaf9, #111214);
  --surface: light-dark(#ffffff, #191b1f);
  --text: light-dark(#18181b, #f4f4f5);
  --muted: light-dark(#52525b, #a1a1aa);
  --border: light-dark(#e4e4e7, #2c2f36);
  --accent: light-dark(#007864, #72d8bc);
  --accent-soft: light-dark(#e6f6f2, #142c27);
  color-scheme: light dark;
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; min-height: 100dvh; background: var(--bg); color: var(--text); font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.5; }
.shell { max-width: 50rem; margin-inline: auto; padding: 1.25rem 1rem 3rem; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 1.5rem; padding-bottom: 0.875rem; border-bottom: 1px solid var(--border); }
header h1 { margin: 0; font-size: 1.3rem; }
.back-link { color: var(--muted); text-decoration: none; font-size: 0.875rem; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: 1rem; padding: 1.5rem; margin-bottom: 1.25rem; }
.countdown-title { text-align: center; font-size: clamp(1.4rem, 3.5vw, 2rem); font-weight: 700; margin: 0 0 0.35rem; letter-spacing: -0.02em; }
.countdown-target { text-align: center; color: var(--muted); font-size: 0.9375rem; margin: 0 0 1.25rem; }
.units { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.75rem; }
@media (max-width: 520px) { .units { grid-template-columns: repeat(2, 1fr); } }
.unit { background: var(--bg); border: 1px solid var(--border); border-radius: 0.75rem; padding: 1rem 0.5rem; text-align: center; }
.unit-num { font-size: clamp(1.9rem, 5vw, 2.8rem); font-weight: 700; line-height: 1.1; font-variant-numeric: tabular-nums; color: var(--accent); }
.unit-lbl { font-size: 0.8rem; color: var(--muted); margin-top: 0.25rem; text-transform: uppercase; letter-spacing: 0.05em; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 0.9rem; }
@media (max-width: 560px) { .form-row { grid-template-columns: 1fr; } }
label { display: block; font-size: 0.8125rem; font-weight: 600; color: var(--muted); margin-bottom: 0.3rem; }
input {
  font: inherit; font-size: max(1rem, 1em); min-height: 44px; padding: 0.5rem 0.75rem;
  border: 1px solid var(--border); border-radius: 0.5rem; background: var(--bg); color: var(--text); width: 100%;
}
.actions { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-top: 1rem; }
.btn {
  min-height: 42px; padding: 0.45rem 0.95rem; border-radius: 0.5rem; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font: inherit; font-size: 0.875rem; font-weight: 500; cursor: pointer;
}
.btn-primary { background: var(--accent); border-color: var(--accent); color: light-dark(#fff, #0a1b17); font-weight: 600; }
.share-box { margin-top: 0.9rem; padding: 0.7rem 0.9rem; border-radius: 0.6rem; background: var(--accent-soft); border: 1px solid var(--accent); font-size: 0.875rem; word-break: break-all; }
.done-msg { text-align: center; font-size: 1.25rem; font-weight: 600; color: var(--accent); margin-top: 1rem; }
:where(button, input, a):focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
[hidden] { display: none !important; }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <h1>Time Until</h1>
      <a class="back-link" href="/">&larr; dk3zhang.com</a>
    </header>

    <main>
      <section class="card" id="display-card" hidden>
        <h2 class="countdown-title" id="cd-title"></h2>
        <p class="countdown-target" id="cd-target"></p>
        <div class="units">
          <div class="unit"><div class="unit-num" id="u-d">0</div><div class="unit-lbl">Days</div></div>
          <div class="unit"><div class="unit-num" id="u-h">0</div><div class="unit-lbl">Hours</div></div>
          <div class="unit"><div class="unit-num" id="u-m">0</div><div class="unit-lbl">Minutes</div></div>
          <div class="unit"><div class="unit-num" id="u-s">0</div><div class="unit-lbl">Seconds</div></div>
        </div>
        <div class="done-msg" id="done-msg" hidden>The time has arrived!</div>
        <div class="actions">
          <button type="button" class="btn btn-primary" id="copy-link-btn">Copy shareable link</button>
          <button type="button" class="btn" id="new-btn">Create another</button>
        </div>
      </section>

      <section class="card" id="builder-card">
        <h2 style="margin:0 0 0.9rem;font-size:1.1rem;">Create a shareable countdown</h2>
        <form id="cd-form">
          <div class="form-row">
            <div>
              <label for="ev-title">Event title (optional)</label>
              <input id="ev-title" type="text" maxlength="100" placeholder="New Year 2027">
            </div>
            <div>
              <label for="ev-dt">Target date &amp; time *</label>
              <input id="ev-dt" type="datetime-local" required>
            </div>
          </div>
          <button type="submit" class="btn btn-primary">Create countdown link</button>
        </form>
        <div id="share-box" class="share-box" hidden></div>
      </section>
    </main>
  </div>

  <script>
    const params = new URLSearchParams(location.search);
    const displayCard = document.getElementById("display-card");
    const builderCard = document.getElementById("builder-card");
    const cdTitle = document.getElementById("cd-title");
    const cdTarget = document.getElementById("cd-target");
    const doneMsg = document.getElementById("done-msg");
    const copyLinkBtn = document.getElementById("copy-link-btn");
    const newBtn = document.getElementById("new-btn");
    const form = document.getElementById("cd-form");
    const evTitle = document.getElementById("ev-title");
    const evDt = document.getElementById("ev-dt");
    const shareBox = document.getElementById("share-box");

    // Default picker to tomorrow at noon
    const dflt = new Date(Date.now() + 86400_000);
    dflt.setHours(12, 0, 0, 0);
    const pad = (n) => String(n).padStart(2, "0");
    evDt.value = dflt.getFullYear() + "-" + pad(dflt.getMonth() + 1) + "-" + pad(dflt.getDate()) + "T12:00";

    let targetMs = null;
    let timer = null;

    function startCountdown(ms, title) {
      targetMs = ms;
      cdTitle.textContent = title || "Countdown";
      cdTarget.textContent = new Date(ms).toLocaleString(undefined, {
        weekday: "long", year: "numeric", month: "long", day: "numeric",
        hour: "2-digit", minute: "2-digit", timeZoneName: "short",
      });
      displayCard.hidden = false;
      builderCard.hidden = true;
      document.title = (title || "Countdown") + " | dk3zhang.com";

      const update = () => {
        const diff = targetMs - Date.now();
        if (diff <= 0) {
          document.getElementById("u-d").textContent = "0";
          document.getElementById("u-h").textContent = "0";
          document.getElementById("u-m").textContent = "0";
          document.getElementById("u-s").textContent = "0";
          doneMsg.hidden = false;
          return;
        }
        doneMsg.hidden = true;
        const totalSec = Math.floor(diff / 1000);
        const days = Math.floor(totalSec / 86400);
        const hours = Math.floor((totalSec % 86400) / 3600);
        const mins = Math.floor((totalSec % 3600) / 60);
        const secs = totalSec % 60;
        document.getElementById("u-d").textContent = String(days);
        document.getElementById("u-h").textContent = pad(hours);
        document.getElementById("u-m").textContent = pad(mins);
        document.getElementById("u-s").textContent = pad(secs);
      };
      update();
      clearInterval(timer);
      timer = setInterval(update, 1000);
    }

    const rawT = params.get("t") || params.get("to");
    if (rawT) {
      const parsed = /^\\d+$/.test(rawT) ? Number(rawT) : Date.parse(rawT);
      if (Number.isFinite(parsed)) {
        startCountdown(parsed, params.get("title") || params.get("label") || "");
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!evDt.value) return;
      const ms = new Date(evDt.value).getTime();
      if (!Number.isFinite(ms)) return;
      const url = new URL(location.origin + "/timeuntil");
      url.searchParams.set("t", String(ms));
      if (evTitle.value.trim()) url.searchParams.set("title", evTitle.value.trim());
      history.replaceState(null, "", url.toString());
      shareBox.textContent = url.toString();
      shareBox.hidden = false;
      startCountdown(ms, evTitle.value.trim());
    });

    copyLinkBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        copyLinkBtn.textContent = "Copied!";
        setTimeout(() => { copyLinkBtn.textContent = "Copy shareable link"; }, 1600);
      } catch {
        copyLinkBtn.textContent = "Copy from address bar";
      }
    });

    newBtn.addEventListener("click", () => {
      clearInterval(timer);
      displayCard.hidden = true;
      builderCard.hidden = false;
      history.replaceState(null, "", "/timeuntil");
      document.title = "Countdown Timer | dk3zhang.com";
    });
  </script>
</body>
</html>`;
