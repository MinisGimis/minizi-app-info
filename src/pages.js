import { QR_CLIENT_JS } from "./qr_lib.js";

const STYLES = `
:root {
  --bg-light: #fafaf9;
  --bg-dark: #111214;
  --surface-light: #ffffff;
  --surface-dark: #191b1f;
  --text-light: #18181b;
  --text-dark: #f4f4f5;
  --muted-light: #52525b;
  --muted-dark: #a1a1aa;
  --border-light: #e4e4e7;
  --border-dark: #2c2f36;
  --accent-light: #007864;
  --accent-dark: #72d8bc;
  --accent-soft-light: #e6f6f2;
  --accent-soft-dark: #142c27;

  --bg: var(--bg-light);
  --surface: var(--surface-light);
  --text: var(--text-light);
  --muted: var(--muted-light);
  --border: var(--border-light);
  --accent: var(--accent-light);
  --accent-soft: var(--accent-soft-light);

  color-scheme: light dark;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: var(--bg-dark);
    --surface: var(--surface-dark);
    --text: var(--text-dark);
    --muted: var(--muted-dark);
    --border: var(--border-dark);
    --accent: var(--accent-dark);
    --accent-soft: var(--accent-soft-dark);
  }
}

@supports (color: light-dark(white, black)) {
  :root {
    --bg: light-dark(var(--bg-light), var(--bg-dark));
    --surface: light-dark(var(--surface-light), var(--surface-dark));
    --text: light-dark(var(--text-light), var(--text-dark));
    --muted: light-dark(var(--muted-light), var(--muted-dark));
    --border: light-dark(var(--border-light), var(--border-dark));
    --accent: light-dark(var(--accent-light), var(--accent-dark));
    --accent-soft: light-dark(var(--accent-soft-light), var(--accent-soft-dark));
  }
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100dvh;
  background-color: var(--bg);
  color: var(--text);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

.visually-hidden:where(:not(:focus-within, :active)) {
  position: absolute !important;
  clip-path: inset(50%) !important;
  overflow: hidden !important;
  width: 1px !important;
  height: 1px !important;
  margin: -1px !important;
  padding: 0 !important;
  border: 0 !important;
  white-space: nowrap !important;
}

.skip-link:focus-visible {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 100;
  padding: 0.5rem 0.875rem;
  background: var(--surface);
  color: var(--text);
  border: 2px solid var(--accent);
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 600;
}

.shell {
  max-width: 44rem;
  margin-inline: auto;
  padding: 1.5rem 1.25rem 3rem;
}

header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.25rem;
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid var(--border);
}

.brand {
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--text);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  min-block-size: 44px;
}

nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

nav a {
  display: inline-flex;
  align-items: center;
  min-block-size: 44px;
  padding: 0.375rem 0.75rem;
  border-radius: 0.5rem;
  color: var(--muted);
  text-decoration: none;
  font-size: 0.9375rem;
  font-weight: 500;
}

nav a:hover {
  color: var(--text);
}

nav a[aria-current="page"] {
  background-color: var(--accent-soft);
  color: var(--accent);
}

main {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 0.875rem;
  padding: clamp(1.25rem, 3vw, 2rem);
}

h1 {
  margin: 0 0 0.375rem;
  font-size: clamp(1.5rem, 3vw, 1.85rem);
  line-height: 1.25;
  letter-spacing: -0.02em;
}

.meta {
  margin: 0 0 1.25rem;
  color: var(--muted);
  font-size: 0.9375rem;
}

h2 {
  margin: 1.5rem 0 0.375rem;
  font-size: 1.0625rem;
  line-height: 1.35;
}

p {
  margin: 0 0 0.75rem;
}

p:last-child {
  margin-bottom: 0;
}

ul {
  margin: 0.375rem 0 0.875rem;
  padding-left: 1.35rem;
}

li {
  margin-bottom: 0.35rem;
}

a {
  color: var(--accent);
  text-underline-offset: 0.2em;
}

:where(a:any-link):focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}

footer {
  margin-top: 1.5rem;
  color: var(--muted);
  font-size: 0.875rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem 1rem;
}
`;

export const BLANK_ROOT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="noindex, nofollow">
  <title>dk3zhang.com</title>
</head>
<body></body>
</html>`;

export const ROBOTS_TXT = `User-agent: *
Allow: /
`;

function renderMiniziPage({ title, currentPath, bodyHtml }) {
  const navItems = [
    { href: "/minizi/", label: "Support" },
    { href: "/minizi/privacy", label: "Privacy Policy" },
    { href: "/minizi/terms", label: "Terms &amp; Conditions" },
  ];

  const navLinks = navItems
    .map((item) => {
      const current = item.href === currentPath ? ' aria-current="page"' : "";
      return `<li><a href="${item.href}"${current}>${item.label}</a></li>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="noindex, nofollow">
  <title>${title} | MiniZi</title>
  <style>${STYLES}</style>
</head>
<body>
  <a href="#content" class="skip-link visually-hidden">Skip to content</a>
  <div class="shell">
    <header>
      <a class="brand" href="/minizi/">MiniZi</a>
      <nav aria-label="MiniZi">
        <ul>${navLinks}</ul>
      </nav>
    </header>
    <main>
      ${bodyHtml}
    </main>
    <footer>
      <span>MiniZi</span>
      <span><a href="mailto:minisgimis@gmail.com">minisgimis@gmail.com</a></span>
    </footer>
  </div>
</body>
</html>`;
}

export const MINIZI_SUPPORT_HTML = renderMiniziPage({
  title: "Support",
  currentPath: "/minizi/",
  bodyHtml: `
    <h1 id="content" tabindex="-1">MiniZi Support</h1>
    <p>Need help with MiniZi? Email <a href="mailto:minisgimis@gmail.com">minisgimis@gmail.com</a>.</p>

    <ul>
      <li><strong>Local data:</strong> Study progress, preferences, date of birth, and custom theme photos stay on your device.</li>
      <li><strong>Online Race:</strong> Uses Firebase for live multiplayer matches.</li>
      <li><strong>Handwriting:</strong> Requires a one-time on-device model download.</li>
      <li><strong>Subscriptions:</strong> Manage or cancel anytime in your Apple App Store or Google Play settings, or tap <em>Restore Purchases</em> in the app.</li>
    </ul>

    <p><a href="/minizi/privacy">Privacy Policy</a> · <a href="/minizi/terms">Terms &amp; Conditions</a></p>
  `,
});

export const MINIZI_PRIVACY_HTML = renderMiniziPage({
  title: "Privacy Policy",
  currentPath: "/minizi/privacy",
  bodyHtml: `
    <h1 id="content" tabindex="-1">Privacy Policy</h1>
    <p class="meta">Last updated: December 17, 2026</p>
    <p>MiniZi respects your privacy. This policy explains how the MiniZi app handles data.</p>

    <section>
      <h2>1. Stored on Your Device</h2>
      <p>Study progress, settings, date of birth (used only for age safety settings), and any photo you choose as a custom theme background are stored locally on your device and never uploaded to our servers. No account is required.</p>
    </section>

    <section>
      <h2>2. Online Race</h2>
      <p>If you play Online Race, an anonymous Firebase session ID along with your display name (always sent as "Player" for users under 13), avatar, study level, and match answers/scores are sent to and stored on our servers to run matches.</p>
    </section>

    <section>
      <h2>3. Optional Feedback</h2>
      <p>If you turn on "Share feedback," MiniZi sends anonymous quiz-answer comparisons to Firebase Analytics to improve dictionary grading—with no personal or device identifiers.</p>
    </section>

    <section>
      <h2>4. Purchases</h2>
      <p>Subscriptions are billed by the Apple App Store or Google Play. We do not collect or store payment details.</p>
    </section>

    <section>
      <h2>5. Third-Party Services</h2>
      <p>MiniZi uses Firebase (Auth, App Check, Firestore, Functions, Analytics) for multiplayer, security, and optional anonymous feedback, plus on-device tools for handwriting recognition (Google ML Kit) and speech synthesis. External links (such as Discord) follow their own policies.</p>
    </section>

    <section>
      <h2>6. Children's Privacy</h2>
      <p>To the best of our knowledge, we do not knowingly collect personal information from users under 13. For users under 13, safety protections automatically disable feedback sharing and external community links, hide other players' names in Online Race, and send only the default name "Player" to our servers (any custom nickname stays on-device). Online Race uses an anonymous session ID and gameplay data strictly to run matches. If you have any concerns or believe we have inadvertently collected personal data from a child under 13, please contact us at <a href="mailto:minisgimis@gmail.com">minisgimis@gmail.com</a> so we can promptly review and remove it.</p>
    </section>

    <section>
      <h2>7. Deletion &amp; Contact</h2>
      <p>Clear app data or uninstall the app to delete local data. For online data requests or questions, email <a href="mailto:minisgimis@gmail.com">minisgimis@gmail.com</a>. Updates to this policy will be posted here.</p>
    </section>
  `,
});

export const MINIZI_TERMS_HTML = renderMiniziPage({
  title: "Terms &amp; Conditions",
  currentPath: "/minizi/terms",
  bodyHtml: `
    <h1 id="content" tabindex="-1">Terms &amp; Conditions</h1>
    <p class="meta">Last updated: December 17, 2026</p>
    <p>By using MiniZi, you agree to these Terms.</p>

    <section>
      <h2>1. Use of the App</h2>
      <p>MiniZi is licensed for personal, non-commercial study. Do not misuse, disrupt, or reverse engineer the app or its online services.</p>
    </section>

    <section>
      <h2>2. Subscriptions</h2>
      <p>Optional auto-renewing subscriptions (Monthly or Annual, with free trials where eligible) are billed through the Apple App Store or Google Play. Subscriptions renew automatically unless canceled at least 24 hours before renewal in your store settings; uninstalling the app does not cancel. Refunds are handled by Apple or Google. On iOS, <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple's Standard EULA</a> also applies.</p>
    </section>

    <section>
      <h2>3. Online Race</h2>
      <p>Play fairly and choose an appropriate display name. Match data (an anonymous session ID, avatar, and gameplay results—with under-13 nicknames sent only as "Player") is stored on our servers to run matches. We may remove inappropriate names, restrict online access, or modify or discontinue online features at any time.</p>
    </section>

    <section>
      <h2>4. Disclaimer</h2>
      <p>MiniZi is provided "as is" for educational use without warranties. To the extent permitted by law, we are not liable for indirect damages or loss of locally stored data.</p>
    </section>

    <section>
      <h2>5. Privacy &amp; Updates</h2>
      <p>See our <a href="/minizi/privacy">Privacy Policy</a>. We may update these Terms here at any time. Questions? Email <a href="mailto:minisgimis@gmail.com">minisgimis@gmail.com</a>.</p>
    </section>
  `,
});

const FORM_STYLES = `
.tool-shell {
  max-width: 34rem;
  margin-inline: auto;
  padding: 2rem 1.25rem 3rem;
}

.tool-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-top: 1.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field label,
fieldset legend {
  font-size: 0.9375rem;
  font-weight: 600;
}

.hint {
  margin: 0;
  color: var(--muted);
  font-size: 0.875rem;
}

.prefix-row {
  display: flex;
  align-items: stretch;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  background-color: var(--bg);
  overflow: hidden;
}

.prefix-row:focus-within {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

.prefix {
  display: inline-flex;
  align-items: center;
  padding-inline: 0.75rem;
  color: var(--muted);
  font-size: 0.9375rem;
  border-inline-end: 1px solid var(--border);
  white-space: nowrap;
  user-select: none;
}

.prefix-row input {
  border: 0;
  border-radius: 0;
  flex: 1;
  min-width: 0;
  background: transparent;
}

.prefix-row input:focus-visible {
  outline: none;
}

input[type="url"],
input[type="text"],
input[type="password"],
input[type="date"] {
  font: inherit;
  font-size: max(1rem, 1em);
  min-height: 48px;
  padding: 0.625rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  background-color: var(--bg);
  color: var(--text);
  width: 100%;
}

input:user-invalid {
  border-color: #b91c1c;
}

:where(input, button):focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

fieldset {
  margin: 0;
  padding: 0;
  border: 0;
}

.radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  margin-top: 0.5rem;
}

.radio-option {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 44px;
  cursor: pointer;
}

.radio-option input[type="radio"] {
  accent-color: var(--accent);
  inline-size: 1.125rem;
  block-size: 1.125rem;
  margin: 0;
}

.date-wrap {
  margin-top: 0.5rem;
}

.password-row {
  display: flex;
  gap: 0.5rem;
  align-items: stretch;
}

.password-row input {
  flex: 1;
  min-width: 0;
}

.btn-primary,
.btn-secondary {
  font: inherit;
  font-size: max(1rem, 1em);
  font-weight: 600;
  min-height: 48px;
  padding: 0.625rem 1.125rem;
  border-radius: 0.5rem;
  cursor: pointer;
  white-space: nowrap;
}

.btn-primary {
  border: 0;
  background-color: var(--accent);
  color: light-dark(#ffffff, #0a1b17);
}

.btn-primary:hover {
  filter: brightness(1.06);
}

.btn-primary:disabled {
  opacity: 0.65;
  cursor: wait;
}

.btn-secondary {
  border: 1px solid var(--border);
  background-color: var(--surface);
  color: var(--text);
}

.notice {
  margin-top: 1.25rem;
  padding: 0.875rem 1rem;
  border-radius: 0.625rem;
  border: 1px solid var(--border);
  font-size: 0.9375rem;
}

.notice.error {
  border-color: light-dark(#dc2626, #f87171);
  background-color: light-dark(#fef2f2, #2c1618);
  color: light-dark(#991b1b, #fecaca);
}

.notice.success {
  border-color: var(--accent);
  background-color: var(--accent-soft);
}

.result-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 0.5rem;
}

.result-link {
  font-size: 1.0625rem;
  font-weight: 700;
  word-break: break-all;
}

.meta-line {
  margin: 0.5rem 0 0;
  color: var(--muted);
  font-size: 0.875rem;
}

[hidden] {
  display: none !important;
}
`;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatExpiry(expiresAt) {
  if (!expiresAt) return "Never expires";
  const date = new Date(expiresAt);
  return `Expires ${date.toISOString().slice(0, 10)} (UTC)`;
}

function renderToolPage({ title, bodyHtml, script = "", robots = "noindex, nofollow" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="${escapeHtml(robots)}">
  <title>${escapeHtml(title)} | dk3zhang.com</title>
  <style>${STYLES}${FORM_STYLES}</style>
</head>
<body>
  <div class="tool-shell">
    <main>
      ${bodyHtml}
    </main>
  </div>
  ${script ? `<script>${script}</script>` : ""}
</body>
</html>`;
}

export function renderUrlShortenerPage({
  origin = "https://dk3zhang.com",
  error = "",
  created = null,
  values = {},
} = {}) {
  const defaultDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);
  const selectedExpiry = values.expiryMode || "1m";
  const host = origin.replace(/^https?:\/\//, "");
  const shortUrl = created ? `${origin}/${created.slug}` : "";

  const statusHtml = error
    ? `<div id="status" class="notice error" role="alert">${escapeHtml(error)}</div>`
    : created
      ? `<div id="status" class="notice success" role="status" aria-live="polite">
          <div>Short link created:</div>
          <div class="result-row">
            <a id="short-link" class="result-link" href="${escapeHtml(shortUrl)}">${escapeHtml(shortUrl)}</a>
            <button id="copy-btn" type="button" class="btn-secondary">Copy</button>
          </div>
          <p class="meta-line">${escapeHtml(formatExpiry(created.expiresAt))}${created.hasPassword ? " · Password protected" : ""}</p>
        </div>`
      : `<div id="status" class="notice" role="status" aria-live="polite" hidden></div>`;

  const script = `${QR_CLIENT_JS}
    const form = document.getElementById("shorten-form");
    const statusBox = document.getElementById("status");
    const submitBtn = document.getElementById("submit-btn");
    const dateWrap = document.getElementById("expiry-date-wrap");
    const dateInput = document.getElementById("expiry-date");
    const passwordInput = document.getElementById("password");
    const togglePwdBtn = document.getElementById("toggle-password");

    function updateExpiryVisibility() {
      const selected = form.querySelector('input[name="expiryMode"]:checked')?.value;
      const showDate = selected === "date";
      dateWrap.hidden = !showDate;
      dateInput.required = showDate;
    }

    form.querySelectorAll('input[name="expiryMode"]').forEach((radio) => {
      radio.addEventListener("change", updateExpiryVisibility);
    });
    updateExpiryVisibility();

    togglePwdBtn.addEventListener("click", () => {
      const showing = passwordInput.type === "text";
      passwordInput.type = showing ? "password" : "text";
      togglePwdBtn.setAttribute("aria-pressed", String(!showing));
      togglePwdBtn.textContent = showing ? "Show" : "Hide";
    });

    function appendQrPreview(container, urlStr) {
      try {
        const wrap = document.createElement("div");
        wrap.style.cssText = "margin-top:0.9rem;display:flex;flex-wrap:wrap;align-items:center;gap:0.9rem;";
        const box = document.createElement("div");
        box.style.cssText = "padding:0.5rem;background:#fff;border-radius:0.5rem;border:1px solid var(--border);line-height:0;";
        box.innerHTML = QR.toSvg(urlStr, { fg: "#111827", bg: "#ffffff", size: 128 });
        const dlBtn = document.createElement("button");
        dlBtn.type = "button";
        dlBtn.className = "btn-secondary";
        dlBtn.textContent = "Download QR PNG";
        dlBtn.addEventListener("click", () => {
          const canvas = document.createElement("canvas");
          QR.drawToCanvas(canvas, urlStr, { fg: "#111827", bg: "#ffffff", size: 512 });
          const a = document.createElement("a");
          a.href = canvas.toDataURL("image/png");
          a.download = "short-link-qr.png";
          a.click();
        });
        wrap.append(box, dlBtn);
        container.appendChild(wrap);
      } catch {}
    }

    function wireCopyButton() {
      const copyBtn = document.getElementById("copy-btn");
      const link = document.getElementById("short-link");
      if (!copyBtn || !link) return;
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(link.href);
          copyBtn.textContent = "Copied";
          setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
        } catch {
          copyBtn.textContent = "Select link";
        }
      });
      if (!statusBox.querySelector("svg")) appendQrPreview(statusBox, link.href);
    }
    wireCopyButton();

    function showError(message) {
      statusBox.hidden = false;
      statusBox.className = "notice error";
      statusBox.setAttribute("role", "alert");
      statusBox.textContent = message;
    }

    function showSuccess(data) {
      statusBox.hidden = false;
      statusBox.className = "notice success";
      statusBox.setAttribute("role", "status");
      statusBox.textContent = "";

      const label = document.createElement("div");
      label.textContent = "Short link created:";

      const row = document.createElement("div");
      row.className = "result-row";

      const anchor = document.createElement("a");
      anchor.id = "short-link";
      anchor.className = "result-link";
      anchor.href = data.shortUrl;
      anchor.textContent = data.shortUrl;

      const copyBtn = document.createElement("button");
      copyBtn.id = "copy-btn";
      copyBtn.type = "button";
      copyBtn.className = "btn-secondary";
      copyBtn.textContent = "Copy";

      row.append(anchor, copyBtn);

      const meta = document.createElement("p");
      meta.className = "meta-line";
      const expiryLabel = data.expiresAt
        ? "Expires " + new Date(data.expiresAt).toISOString().slice(0, 10) + " (UTC)"
        : "Never expires";
      meta.textContent = expiryLabel + (data.hasPassword ? " · Password protected" : "");

      statusBox.append(label, row, meta);
      wireCopyButton();
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      submitBtn.disabled = true;
      const originalLabel = submitBtn.textContent;
      submitBtn.textContent = "Creating...";

      const fd = new FormData(form);
      const payload = {
        url: fd.get("url") || "",
        customSlug: fd.get("customSlug") || "",
        expiryMode: fd.get("expiryMode") || "1m",
        expiryDate: fd.get("expiryDate") || "",
        password: fd.get("password") || "",
      };

      try {
        const res = await fetch("/url", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) {
          showError(data.error || "Could not create short link.");
          return;
        }
        showSuccess(data);
        form.reset();
        updateExpiryVisibility();
        passwordInput.type = "password";
        togglePwdBtn.setAttribute("aria-pressed", "false");
        togglePwdBtn.textContent = "Show";
      } catch {
        showError("Network error. Please try again.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  `;

  return renderToolPage({
    title: "URL Shortener",
    robots: "index, follow",
    bodyHtml: `
      <h1>URL Shortener</h1>
      <p class="meta">Create a short link on ${escapeHtml(host)}.</p>

      <form id="shorten-form" class="tool-form" method="POST" action="/url">
        <div class="field">
          <label for="target-url">Destination URL <span aria-hidden="true">*</span></label>
          <input
            id="target-url"
            name="url"
            type="url"
            required
            maxlength="2048"
            placeholder="https://example.com/very/long/link"
            value="${escapeHtml(values.url || "")}"
            autocorrect="off"
            autocapitalize="none"
            spellcheck="false"
            enterkeyhint="next"
          >
        </div>

        <div class="field">
          <label for="custom-slug">Custom link (optional)</label>
          <div class="prefix-row">
            <span class="prefix">${escapeHtml(host)}/</span>
            <input
              id="custom-slug"
              name="customSlug"
              type="text"
              maxlength="64"
              pattern="[a-zA-Z0-9][a-zA-Z0-9_-]*"
              placeholder="3c12o3"
              value="${escapeHtml(values.customSlug || "")}"
              aria-describedby="slug-hint"
              autocorrect="off"
              autocapitalize="none"
              spellcheck="false"
              enterkeyhint="next"
            >
          </div>
          <p id="slug-hint" class="hint">Leave blank for a random 6-character code. Existing links are never overwritten.</p>
        </div>

        <fieldset>
          <legend>Expiry</legend>
          <div class="radio-group">
            <label class="radio-option">
              <input type="radio" name="expiryMode" value="1m"${selectedExpiry === "1m" ? " checked" : ""}>
              1 month
            </label>
            <label class="radio-option">
              <input type="radio" name="expiryMode" value="date"${selectedExpiry === "date" ? " checked" : ""}>
              Set date
            </label>
            <label class="radio-option">
              <input type="radio" name="expiryMode" value="never"${selectedExpiry === "never" ? " checked" : ""}>
              Never
            </label>
          </div>
          <div id="expiry-date-wrap" class="date-wrap"${selectedExpiry === "date" ? "" : " hidden"}>
            <label for="expiry-date" class="visually-hidden">Expiry date</label>
            <input
              id="expiry-date"
              name="expiryDate"
              type="date"
              value="${escapeHtml(values.expiryDate || defaultDate)}"
              min="${escapeHtml(new Date().toISOString().slice(0, 10))}"
            >
          </div>
        </fieldset>

        <div class="field">
          <label for="password">Password (optional)</label>
          <div class="password-row">
            <input
              id="password"
              name="password"
              type="password"
              maxlength="200"
              autocomplete="new-password"
              aria-describedby="password-hint"
              enterkeyhint="done"
            >
            <button id="toggle-password" type="button" class="btn-secondary" aria-pressed="false">Show</button>
          </div>
          <p id="password-hint" class="hint">If set, visitors must enter this password before redirecting.</p>
        </div>

        <button id="submit-btn" type="submit" class="btn-primary">Shorten URL</button>
      </form>

      ${statusHtml}
    `,
    script,
  });
}

export function renderPasswordPromptPage(slug, { error = "" } = {}) {
  const errorHtml = error
    ? `<div class="notice error" role="alert">${escapeHtml(error)}</div>`
    : "";

  return renderToolPage({
    title: "Password Required",
    bodyHtml: `
      <h1>Password Required</h1>
      <p class="meta">Enter the password to open <code>/${escapeHtml(slug)}</code>.</p>

      <form class="tool-form" method="POST" action="/${escapeHtml(slug)}">
        <div class="field">
          <label for="link-password">Password <span aria-hidden="true">*</span></label>
          <input
            id="link-password"
            name="password"
            type="password"
            required
            autocomplete="current-password"
            autofocus
            enterkeyhint="go"
          >
        </div>
        <button type="submit" class="btn-primary">Continue</button>
      </form>

      ${errorHtml}
    `,
  });
}

export function renderExpiredLinkPage(slug) {
  return renderToolPage({
    title: "Link Expired",
    bodyHtml: `
      <h1>Link Expired</h1>
      <p class="meta"><code>/${escapeHtml(slug)}</code> is no longer active.</p>
    `,
  });
}
