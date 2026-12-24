import { QR_CLIENT_JS } from "./qr_lib.js";

export const QRCODE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="index, follow">
  <title>QR Code Generator | dk3zhang.com</title>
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
  --err: light-dark(#b91c1c, #fca5a5);
  color-scheme: light dark;
}
*, *::before, *::after { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100dvh;
  background: var(--bg);
  color: var(--text);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  line-height: 1.5;
}
.shell { max-width: 56rem; margin-inline: auto; padding: 1.25rem 1rem 3rem; }
header {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 0.75rem; margin-bottom: 1.25rem; padding-bottom: 0.875rem; border-bottom: 1px solid var(--border);
}
header h1 { margin: 0; font-size: clamp(1.25rem, 2.6vw, 1.6rem); letter-spacing: -0.02em; }
.back-link { color: var(--muted); text-decoration: none; font-size: 0.875rem; }
.back-link:hover { color: var(--text); }
.layout { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr); gap: 1.25rem; align-items: start; }
@media (max-width: 720px) { .layout { grid-template-columns: 1fr; } }
.card {
  background: var(--surface); border: 1px solid var(--border); border-radius: 0.875rem; padding: 1.25rem;
}
.tabs { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 1rem; }
.tab {
  min-height: 36px; padding: 0.3rem 0.75rem; border-radius: 999px; border: 1px solid var(--border);
  background: var(--surface); color: var(--muted); font: inherit; font-size: 0.875rem; font-weight: 500; cursor: pointer;
}
.tab[aria-selected="true"] { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); font-weight: 600; }
.field { display: flex; flex-direction: column; gap: 0.3rem; margin-bottom: 0.9rem; }
label { font-size: 0.875rem; font-weight: 600; }
input[type="text"], input[type="url"], input[type="email"], input[type="password"], textarea, select {
  font: inherit; font-size: max(1rem, 1em); padding: 0.6rem 0.75rem; min-height: 44px;
  border: 1px solid var(--border); border-radius: 0.5rem; background: var(--bg); color: var(--text); width: 100%;
}
textarea { min-height: 6rem; resize: vertical; }
.color-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 0.5rem; }
.color-field { display: flex; align-items: center; gap: 0.5rem; }
.color-field input[type="color"] { width: 40px; height: 36px; padding: 2px; border: 1px solid var(--border); border-radius: 0.375rem; background: var(--surface); cursor: pointer; }
.preview { display: flex; flex-direction: column; align-items: center; gap: 1rem; text-align: center; }
.qr-box {
  padding: 1rem; background: #fff; border-radius: 0.75rem; border: 1px solid var(--border);
  display: grid; place-items: center; max-width: 100%;
}
.qr-box svg { display: block; width: 220px; height: 220px; max-width: 100%; height: auto; }
.actions { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; width: 100%; }
.btn {
  min-height: 42px; padding: 0.45rem 0.9rem; border-radius: 0.5rem; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font: inherit; font-size: 0.875rem; font-weight: 500; cursor: pointer;
}
.btn-primary { background: var(--accent); border-color: var(--accent); color: light-dark(#fff, #0a1b17); font-weight: 600; }
.err { color: var(--err); font-size: 0.875rem; }
.hint { color: var(--muted); font-size: 0.8125rem; margin: 0; }
.drop-active { outline: 2px dashed var(--accent); outline-offset: 4px; }
:where(button, input, textarea, select, a):focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
[hidden] { display: none !important; }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <div>
        <h1>QR Code Generator</h1>
        <p class="hint">Generated locally in your browser. Paste text or drop a .txt file anywhere.</p>
      </div>
      <a class="back-link" href="/">&larr; dk3zhang.com</a>
    </header>

    <main class="layout" id="drop-zone">
      <section class="card">
        <div class="tabs" role="tablist" aria-label="QR code type">
          <button class="tab" type="button" role="tab" data-mode="text" aria-selected="true">URL / Text</button>
          <button class="tab" type="button" role="tab" data-mode="wifi" aria-selected="false">Wi-Fi</button>
          <button class="tab" type="button" role="tab" data-mode="email" aria-selected="false">Email</button>
        </div>

        <div id="panel-text">
          <div class="field">
            <label for="qr-text">URL or text</label>
            <textarea id="qr-text" placeholder="https://dk3zhang.com">https://dk3zhang.com</textarea>
          </div>
        </div>

        <div id="panel-wifi" hidden>
          <div class="field">
            <label for="wifi-ssid">Network name (SSID)</label>
            <input id="wifi-ssid" type="text" placeholder="MyWiFi">
          </div>
          <div class="field">
            <label for="wifi-pass">Password</label>
            <input id="wifi-pass" type="text" placeholder="Password (leave blank if open)">
          </div>
          <div class="field">
            <label for="wifi-sec">Security</label>
            <select id="wifi-sec">
              <option value="WPA">WPA / WPA2 / WPA3</option>
              <option value="WEP">WEP</option>
              <option value="nopass">None (open)</option>
            </select>
          </div>
        </div>

        <div id="panel-email" hidden>
          <div class="field">
            <label for="email-to">To email</label>
            <input id="email-to" type="email" placeholder="hello@example.com">
          </div>
          <div class="field">
            <label for="email-sub">Subject</label>
            <input id="email-sub" type="text" placeholder="Hello">
          </div>
          <div class="field">
            <label for="email-body">Message</label>
            <textarea id="email-body" placeholder="Optional message"></textarea>
          </div>
        </div>

        <div class="color-row">
          <div class="field">
            <label for="fg-color">Foreground</label>
            <div class="color-field">
              <input id="fg-color" type="color" value="#111827">
              <span class="hint" id="fg-hex">#111827</span>
            </div>
          </div>
          <div class="field">
            <label for="bg-color">Background</label>
            <div class="color-field">
              <input id="bg-color" type="color" value="#ffffff">
              <span class="hint" id="bg-hex">#ffffff</span>
            </div>
          </div>
        </div>
      </section>

      <section class="card preview">
        <div class="qr-box" id="qr-preview" aria-label="QR code preview"></div>
        <div id="qr-err" class="err" role="alert" hidden></div>
        <div class="actions">
          <button id="dl-png" type="button" class="btn btn-primary">Download PNG</button>
          <button id="dl-svg" type="button" class="btn">Download SVG</button>
        </div>
      </section>
    </main>
  </div>

  <script>${QR_CLIENT_JS}</script>
  <script>
    const tabs = document.querySelectorAll(".tab");
    const panels = {
      text: document.getElementById("panel-text"),
      wifi: document.getElementById("panel-wifi"),
      email: document.getElementById("panel-email"),
    };
    const qrText = document.getElementById("qr-text");
    const wifiSsid = document.getElementById("wifi-ssid");
    const wifiPass = document.getElementById("wifi-pass");
    const wifiSec = document.getElementById("wifi-sec");
    const emailTo = document.getElementById("email-to");
    const emailSub = document.getElementById("email-sub");
    const emailBody = document.getElementById("email-body");
    const fgColor = document.getElementById("fg-color");
    const bgColor = document.getElementById("bg-color");
    const fgHex = document.getElementById("fg-hex");
    const bgHex = document.getElementById("bg-hex");
    const qrPreview = document.getElementById("qr-preview");
    const qrErr = document.getElementById("qr-err");
    const dlPng = document.getElementById("dl-png");
    const dlSvg = document.getElementById("dl-svg");
    const dropZone = document.getElementById("drop-zone");

    let mode = "text";

    function escapeWifi(s) {
      return String(s).replace(/([\\\\;,:"])/g, "\\\\$1");
    }

    function getPayload() {
      if (mode === "wifi") {
        const ssid = wifiSsid.value.trim();
        if (!ssid) return "";
        const sec = wifiSec.value;
        const pass = sec === "nopass" ? "" : wifiPass.value;
        return "WIFI:T:" + sec + ";S:" + escapeWifi(ssid) + ";P:" + escapeWifi(pass) + ";;";
      }
      if (mode === "email") {
        const to = emailTo.value.trim();
        if (!to) return "";
        const params = new URLSearchParams();
        if (emailSub.value.trim()) params.set("subject", emailSub.value.trim());
        if (emailBody.value.trim()) params.set("body", emailBody.value.trim());
        const q = params.toString();
        return "mailto:" + to + (q ? "?" + q : "");
      }
      return qrText.value.trim();
    }

    function render() {
      fgHex.textContent = fgColor.value;
      bgHex.textContent = bgColor.value;
      const payload = getPayload();
      qrErr.hidden = true;
      if (!payload) {
        qrPreview.innerHTML = '<span class="hint">Enter content to generate a QR code.</span>';
        return;
      }
      try {
        qrPreview.innerHTML = QR.toSvg(payload, { fg: fgColor.value, bg: bgColor.value, size: 220 });
      } catch (err) {
        qrPreview.textContent = "";
        qrErr.textContent = err.message || "Could not generate QR code.";
        qrErr.hidden = false;
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        mode = tab.dataset.mode;
        tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        Object.entries(panels).forEach(([k, el]) => { el.hidden = k !== mode; });
        render();
      });
    });

    [qrText, wifiSsid, wifiPass, wifiSec, emailTo, emailSub, emailBody, fgColor, bgColor].forEach((el) => {
      el.addEventListener("input", render);
      el.addEventListener("change", render);
    });

    dlSvg.addEventListener("click", () => {
      const payload = getPayload();
      if (!payload) return;
      try {
        const svg = QR.toSvg(payload, { fg: fgColor.value, bg: bgColor.value, size: 512 });
        const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
        const a = document.createElement("a");
        a.href = url; a.download = "qrcode.svg"; a.click();
        URL.revokeObjectURL(url);
      } catch {}
    });

    dlPng.addEventListener("click", () => {
      const payload = getPayload();
      if (!payload) return;
      try {
        const canvas = document.createElement("canvas");
        QR.drawToCanvas(canvas, payload, { fg: fgColor.value, bg: bgColor.value, size: 1024 });
        const a = document.createElement("a");
        a.href = canvas.toDataURL("image/png");
        a.download = "qrcode.png"; a.click();
      } catch {}
    });

    // Drag & drop + paste file/text support
    dropZone.addEventListener("dragover", (e) => { e.preventDefault(); dropZone.classList.add("drop-active"); });
    dropZone.addEventListener("dragleave", () => dropZone.classList.remove("drop-active"));
    dropZone.addEventListener("drop", async (e) => {
      e.preventDefault();
      dropZone.classList.remove("drop-active");
      const file = e.dataTransfer?.files?.[0];
      if (file) {
        qrText.value = (await file.text()).slice(0, 200);
        tabs[0].click();
      }
    });
    window.addEventListener("paste", (e) => {
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") return;
      const text = e.clipboardData?.getData("text");
      if (text) {
        qrText.value = text.slice(0, 200);
        tabs[0].click();
      }
    });

    render();
  </script>
</body>
</html>`;
