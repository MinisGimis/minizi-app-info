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
Disallow: /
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
