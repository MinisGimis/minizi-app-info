export const JSON_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="index, follow">
  <title>JSON Formatter &amp; Diff | dk3zhang.com</title>
  <style>
:root {
  --bg-light: #fafaf9;
  --bg-dark: #111214;
  --surface-light: #ffffff;
  --surface-dark: #191b1f;
  --surface-alt-light: #f4f4f5;
  --surface-alt-dark: #22252b;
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
  --ok-text-light: #166534;
  --ok-text-dark: #86efac;
  --ok-bg-light: #dcfce7;
  --ok-bg-dark: #143220;
  --err-text-light: #991b1b;
  --err-text-dark: #fca5a5;
  --err-bg-light: #fee2e2;
  --err-bg-dark: #3b181a;
  --warn-text-light: #92400e;
  --warn-text-dark: #fcd34d;
  --warn-bg-light: #fef3c7;
  --warn-bg-dark: #382a10;

  --bg: var(--bg-light);
  --surface: var(--surface-light);
  --surface-alt: var(--surface-alt-light);
  --text: var(--text-light);
  --muted: var(--muted-light);
  --border: var(--border-light);
  --accent: var(--accent-light);
  --accent-soft: var(--accent-soft-light);
  --ok-text: var(--ok-text-light);
  --ok-bg: var(--ok-bg-light);
  --err-text: var(--err-text-light);
  --err-bg: var(--err-bg-light);
  --warn-text: var(--warn-text-light);
  --warn-bg: var(--warn-bg-light);

  color-scheme: light dark;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: var(--bg-dark);
    --surface: var(--surface-dark);
    --surface-alt: var(--surface-alt-dark);
    --text: var(--text-dark);
    --muted: var(--muted-dark);
    --border: var(--border-dark);
    --accent: var(--accent-dark);
    --accent-soft: var(--accent-soft-dark);
    --ok-text: var(--ok-text-dark);
    --ok-bg: var(--ok-bg-dark);
    --err-text: var(--err-text-dark);
    --err-bg: var(--err-bg-dark);
    --warn-text: var(--warn-text-dark);
    --warn-bg: var(--warn-bg-dark);
  }
}

@supports (color: light-dark(white, black)) {
  :root {
    --bg: light-dark(var(--bg-light), var(--bg-dark));
    --surface: light-dark(var(--surface-light), var(--surface-dark));
    --surface-alt: light-dark(var(--surface-alt-light), var(--surface-alt-dark));
    --text: light-dark(var(--text-light), var(--text-dark));
    --muted: light-dark(var(--muted-light), var(--muted-dark));
    --border: light-dark(var(--border-light), var(--border-dark));
    --accent: light-dark(var(--accent-light), var(--accent-dark));
    --accent-soft: light-dark(var(--accent-soft-light), var(--accent-soft-dark));
    --ok-text: light-dark(var(--ok-text-light), var(--ok-text-dark));
    --ok-bg: light-dark(var(--ok-bg-light), var(--ok-bg-dark));
    --err-text: light-dark(var(--err-text-light), var(--err-text-dark));
    --err-bg: light-dark(var(--err-bg-light), var(--err-bg-dark));
    --warn-text: light-dark(var(--warn-text-light), var(--warn-text-dark));
    --warn-bg: light-dark(var(--warn-bg-light), var(--warn-bg-dark));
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
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

.app-shell {
  max-width: 90rem;
  margin-inline: auto;
  padding: 1.25rem 1rem 3rem;
}

.top-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.25rem;
  margin-bottom: 1rem;
  padding-bottom: 0.875rem;
  border-bottom: 1px solid var(--border);
}

.title-group h1 {
  margin: 0;
  font-size: clamp(1.25rem, 2.4vw, 1.55rem);
  letter-spacing: -0.02em;
}

.title-group p {
  margin: 0.15rem 0 0;
  color: var(--muted);
  font-size: 0.875rem;
}

.global-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.indent-label {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.875rem;
  color: var(--muted);
}

select,
button,
input[type="text"],
textarea {
  font: inherit;
  color: var(--text);
}

select {
  min-height: 38px;
  padding: 0.25rem 0.6rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  background-color: var(--surface);
  font-size: 0.875rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  min-height: 38px;
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  background-color: var(--surface);
  color: var(--text);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}

.btn:hover {
  background-color: var(--surface-alt);
}

.btn-primary {
  border-color: var(--accent);
  background-color: var(--accent);
  color: light-dark(#ffffff, #0a1b17);
  font-weight: 600;
}

.btn-primary:hover {
  filter: brightness(1.06);
  background-color: var(--accent);
}

.btn-sm {
  min-height: 32px;
  padding: 0.2rem 0.55rem;
  font-size: 0.8125rem;
}

.btn-danger:hover {
  color: var(--err-text);
  border-color: var(--err-text);
  background-color: var(--err-bg);
}

:where(button, select, input, textarea):focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

.views-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
  gap: 1rem;
}

.panel {
  display: flex;
  flex-direction: column;
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  overflow: hidden;
  min-width: 0;
}

.panel-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.625rem 0.75rem;
  background-color: var(--surface-alt);
  border-bottom: 1px solid var(--border);
}

.panel-title-wrap {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
  flex: 1;
}

.panel-name {
  width: 100%;
  max-width: 11rem;
  min-height: 30px;
  padding: 0.15rem 0.45rem;
  border: 1px solid transparent;
  border-radius: 0.375rem;
  background: transparent;
  font-weight: 600;
  font-size: 0.9375rem;
}

.panel-name:hover,
.panel-name:focus {
  border-color: var(--border);
  background-color: var(--surface);
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;
}

.badge-empty {
  color: var(--muted);
  background-color: var(--surface);
  border: 1px solid var(--border);
}

.badge-ok {
  color: var(--ok-text);
  background-color: var(--ok-bg);
}

.badge-err {
  color: var(--err-text);
  background-color: var(--err-bg);
}

.panel-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--border);
}

.json-input {
  width: 100%;
  min-height: 18rem;
  padding: 0.875rem;
  border: 0;
  resize: vertical;
  background-color: var(--surface);
  color: var(--text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
  font-size: 0.84rem;
  line-height: 1.55;
  tab-size: 2;
}

.panel-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  border-top: 1px solid var(--border);
  font-size: 0.8125rem;
  color: var(--muted);
  background-color: var(--surface-alt);
}

.panel-error {
  color: var(--err-text);
  background-color: var(--err-bg);
  padding: 0.5rem 0.75rem;
  font-size: 0.8125rem;
  border-top: 1px solid var(--border);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.diff-section {
  margin-top: 1.5rem;
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  overflow: hidden;
}

.diff-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  background-color: var(--surface-alt);
  border-bottom: 1px solid var(--border);
}

.diff-header h2 {
  margin: 0;
  font-size: 1.0625rem;
}

.diff-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
}

.diff-controls label {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.mode-toggle {
  display: inline-flex;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  overflow: hidden;
  background-color: var(--surface);
}

.mode-toggle button {
  min-height: 36px;
  padding: 0.25rem 0.7rem;
  border: 0;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
}

.mode-toggle button[aria-pressed="true"] {
  background-color: var(--accent-soft);
  color: var(--accent);
  font-weight: 600;
}

.diff-summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1rem;
  border-bottom: 1px solid var(--border);
  font-size: 0.875rem;
}

.diff-body {
  max-height: 32rem;
  overflow: auto;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.8125rem;
  line-height: 1.5;
}

.diff-empty {
  padding: 1.25rem 1rem;
  color: var(--muted);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 0.9rem;
}

.diff-table {
  width: 100%;
  border-collapse: collapse;
}

.diff-table th,
.diff-table td {
  padding: 0.45rem 0.75rem;
  border-bottom: 1px solid var(--border);
  text-align: left;
  vertical-align: top;
  word-break: break-word;
}

.diff-table th {
  position: sticky;
  top: 0;
  background-color: var(--surface-alt);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--muted);
}

.diff-row-add {
  background-color: var(--ok-bg);
  color: var(--ok-text);
}

.diff-row-rem {
  background-color: var(--err-bg);
  color: var(--err-text);
}

.diff-row-chg {
  background-color: var(--warn-bg);
  color: var(--warn-text);
}

.line-row {
  display: grid;
  grid-template-columns: 2.25rem 2.25rem 1.25rem minmax(0, 1fr);
  gap: 0 0.4rem;
  padding: 0.1rem 0.65rem;
  white-space: pre-wrap;
  word-break: break-word;
}

.line-num {
  color: var(--muted);
  text-align: right;
  user-select: none;
  opacity: 0.8;
}

.line-add {
  background-color: var(--ok-bg);
  color: var(--ok-text);
}

.line-rem {
  background-color: var(--err-bg);
  color: var(--err-text);
}

.toast {
  position: fixed;
  bottom: 1.25rem;
  right: 1.25rem;
  padding: 0.6rem 0.9rem;
  border-radius: 0.5rem;
  background-color: var(--text);
  color: var(--bg);
  font-size: 0.875rem;
  font-weight: 500;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
  z-index: 50;
}

.sr-only {
  position: absolute;
  clip-path: inset(50%);
  overflow: hidden;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  white-space: nowrap;
}

[hidden] {
  display: none !important;
}
  </style>
</head>
<body>
  <div class="app-shell">
    <header class="top-bar">
      <div class="title-group">
        <h1>JSON Formatter &amp; Diff</h1>
        <p>Runs locally in your browser. Nothing is uploaded. Add multiple views to compare.</p>
      </div>
      <div class="global-actions">
        <label class="indent-label" for="indent-select">
          Indent
          <select id="indent-select">
            <option value="2" selected>2 spaces</option>
            <option value="4">4 spaces</option>
            <option value="tab">Tab</option>
          </select>
        </label>
        <button id="format-all-btn" type="button" class="btn" hidden>Format all</button>
        <button id="minify-all-btn" type="button" class="btn" title="Remove whitespace so JSON fits on one compact line" hidden>Minify all</button>
        <button id="sort-all-btn" type="button" class="btn" hidden>Sort keys all</button>
        <button id="add-view-btn" type="button" class="btn btn-primary">+ Add view</button>
      </div>
    </header>

    <main>
      <section id="views-grid" class="views-grid" aria-label="JSON views"></section>

      <section id="diff-section" class="diff-section" aria-labelledby="diff-heading" hidden>
        <div class="diff-header">
          <h2 id="diff-heading">Compare Views</h2>
          <div class="diff-controls">
            <label for="diff-left">
              Base
              <select id="diff-left"></select>
            </label>
            <label for="diff-right">
              Compare
              <select id="diff-right"></select>
            </label>
            <div class="mode-toggle" role="group" aria-label="Diff mode">
              <button id="mode-semantic" type="button" aria-pressed="true">JSON diff</button>
              <button id="mode-line" type="button" aria-pressed="false">Line diff</button>
            </div>
          </div>
        </div>
        <div id="diff-summary" class="diff-summary" aria-live="polite"></div>
        <div id="diff-body" class="diff-body"></div>
      </section>
    </main>
  </div>

  <div id="toast" class="toast" role="status" aria-live="polite" hidden></div>

  <script>
    const viewsGrid = document.getElementById("views-grid");
    const addViewBtn = document.getElementById("add-view-btn");
    const formatAllBtn = document.getElementById("format-all-btn");
    const minifyAllBtn = document.getElementById("minify-all-btn");
    const sortAllBtn = document.getElementById("sort-all-btn");
    const indentSelect = document.getElementById("indent-select");
    const diffSection = document.getElementById("diff-section");
    const diffLeftSelect = document.getElementById("diff-left");
    const diffRightSelect = document.getElementById("diff-right");
    const modeSemanticBtn = document.getElementById("mode-semantic");
    const modeLineBtn = document.getElementById("mode-line");
    const diffSummary = document.getElementById("diff-summary");
    const diffBody = document.getElementById("diff-body");
    const toastEl = document.getElementById("toast");

    let nextId = 1;
    let views = [];
    let diffMode = "semantic";
    let toastTimer = null;

    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1800);
    }

    function getIndent() {
      const val = indentSelect.value;
      if (val === "tab") return "\t";
      return Number(val) || 2;
    }

    function formatBytes(bytes) {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
      return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    }

    function getLineColFromError(text, message) {
      const posMatch = /position\\s+(\\d+)/i.exec(message);
      if (posMatch) {
        const pos = Number(posMatch[1]);
        let line = 1;
        let col = 1;
        for (let i = 0; i < pos && i < text.length; i++) {
          if (text[i] === "\\n") { line++; col = 1; }
          else { col++; }
        }
        return message + " (line " + line + ", col " + col + ")";
      }
      return message;
    }

    function parseJsonSafe(text) {
      const trimmed = text.trim();
      if (!trimmed) return { empty: true };
      try {
        const value = JSON.parse(trimmed);
        return { empty: false, valid: true, value };
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        return { empty: false, valid: false, error: getLineColFromError(trimmed, msg) };
      }
    }

    function sortKeysDeep(value) {
      if (Array.isArray(value)) return value.map(sortKeysDeep);
      if (value && typeof value === "object") {
        const out = {};
        for (const key of Object.keys(value).sort()) {
          out[key] = sortKeysDeep(value[key]);
        }
        return out;
      }
      return value;
    }

    function countSummary(value) {
      if (Array.isArray(value)) return value.length + (value.length === 1 ? " item" : " items");
      if (value && typeof value === "object") {
        const n = Object.keys(value).length;
        return n + (n === 1 ? " key" : " keys");
      }
      return typeof value;
    }

    function updatePanelStatus(view) {
      const parsed = parseJsonSafe(view.text);
      const bytes = new Blob([view.text]).size;
      view.parsed = parsed;

      if (parsed.empty) {
        view.badgeEl.className = "badge badge-empty";
        view.badgeEl.textContent = "Empty";
        view.errorEl.hidden = true;
        view.errorEl.textContent = "";
        view.statsEl.textContent = "0 B";
      } else if (parsed.valid) {
        view.badgeEl.className = "badge badge-ok";
        view.badgeEl.textContent = "Valid · " + countSummary(parsed.value);
        view.errorEl.hidden = true;
        view.errorEl.textContent = "";
        view.statsEl.textContent = formatBytes(bytes) + " · " + view.text.split("\\n").length + " lines";
      } else {
        view.badgeEl.className = "badge badge-err";
        view.badgeEl.textContent = "Invalid";
        view.errorEl.hidden = false;
        view.errorEl.textContent = parsed.error;
        view.statsEl.textContent = formatBytes(bytes) + " · " + view.text.split("\\n").length + " lines";
      }
    }

    function formatView(view, { minify = false, sort = false } = {}) {
      const parsed = parseJsonSafe(view.text);
      if (parsed.empty) return false;
      if (!parsed.valid) {
        updatePanelStatus(view);
        return false;
      }
      const data = sort ? sortKeysDeep(parsed.value) : parsed.value;
      const next = minify ? JSON.stringify(data) : JSON.stringify(data, null, getIndent());
      view.text = next;
      view.textareaEl.value = next;
      updatePanelStatus(view);
      return true;
    }

    function createViewElement(view) {
      const panel = document.createElement("article");
      panel.className = "panel";
      panel.dataset.viewId = String(view.id);

      const header = document.createElement("div");
      header.className = "panel-header";

      const titleWrap = document.createElement("div");
      titleWrap.className = "panel-title-wrap";

      const nameInput = document.createElement("input");
      nameInput.type = "text";
      nameInput.className = "panel-name";
      nameInput.value = view.name;
      nameInput.setAttribute("aria-label", "View name");
      nameInput.addEventListener("input", () => {
        view.name = nameInput.value.trim() || ("JSON " + view.id);
        syncDiffSelectors();
        renderDiff();
      });

      const badge = document.createElement("span");
      badge.className = "badge badge-empty";
      badge.textContent = "Empty";
      titleWrap.append(nameInput, badge);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn btn-sm btn-danger";
      removeBtn.textContent = "Remove";
      removeBtn.setAttribute("aria-label", "Remove " + view.name);
      removeBtn.addEventListener("click", () => {
        if (views.length <= 1) return;
        views = views.filter((v) => v.id !== view.id);
        panel.remove();
        syncLayoutControls();
        syncDiffSelectors();
        renderDiff();
      });

      header.append(titleWrap, removeBtn);

      const toolbar = document.createElement("div");
      toolbar.className = "panel-toolbar";

      const formatBtn = document.createElement("button");
      formatBtn.type = "button";
      formatBtn.className = "btn btn-sm btn-primary";
      formatBtn.textContent = "Format";
      formatBtn.addEventListener("click", () => {
        if (formatView(view)) {
          showToast("Formatted " + view.name);
          renderDiff();
        }
      });

      const minifyBtn = document.createElement("button");
      minifyBtn.type = "button";
      minifyBtn.className = "btn btn-sm";
      minifyBtn.textContent = "Minify";
      minifyBtn.title = "Strip all whitespace to a single compact line (great for APIs or storage)";
      minifyBtn.addEventListener("click", () => {
        if (formatView(view, { minify: true })) {
          showToast("Minified " + view.name);
          renderDiff();
        }
      });

      const sortBtn = document.createElement("button");
      sortBtn.type = "button";
      sortBtn.className = "btn btn-sm";
      sortBtn.textContent = "Sort keys";
      sortBtn.title = "Recursively sort object keys alphabetically";
      sortBtn.addEventListener("click", () => {
        if (formatView(view, { sort: true })) {
          showToast("Sorted keys in " + view.name);
          renderDiff();
        }
      });

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "btn btn-sm";
      copyBtn.textContent = "Copy";
      copyBtn.addEventListener("click", async () => {
        if (!view.text) return;
        try {
          await navigator.clipboard.writeText(view.text);
          showToast("Copied " + view.name);
        } catch {
          view.textareaEl.select();
          showToast("Press Ctrl/Cmd+C to copy");
        }
      });

      const uploadInput = document.createElement("input");
      uploadInput.type = "file";
      uploadInput.accept = ".json,application/json,text/plain";
      uploadInput.hidden = true;
      uploadInput.addEventListener("change", async () => {
        const file = uploadInput.files?.[0];
        if (!file) return;
        const text = await file.text();
        view.text = text;
        view.textareaEl.value = text;
        if (file.name) {
          view.name = file.name;
          nameInput.value = file.name;
          syncDiffSelectors();
        }
        updatePanelStatus(view);
        renderDiff();
        uploadInput.value = "";
      });

      const uploadBtn = document.createElement("button");
      uploadBtn.type = "button";
      uploadBtn.className = "btn btn-sm";
      uploadBtn.textContent = "Open file";
      uploadBtn.addEventListener("click", () => uploadInput.click());

      const downloadBtn = document.createElement("button");
      downloadBtn.type = "button";
      downloadBtn.className = "btn btn-sm";
      downloadBtn.textContent = "Download";
      downloadBtn.addEventListener("click", () => {
        if (!view.text) return;
        const blob = new Blob([view.text], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = view.name.endsWith(".json") ? view.name : (view.name.replace(/[^a-zA-Z0-9_-]+/g, "-") || "data") + ".json";
        a.click();
        URL.revokeObjectURL(url);
      });

      const clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "btn btn-sm";
      clearBtn.textContent = "Clear";
      clearBtn.addEventListener("click", () => {
        view.text = "";
        view.textareaEl.value = "";
        updatePanelStatus(view);
        renderDiff();
      });

      toolbar.append(formatBtn, minifyBtn, sortBtn, copyBtn, uploadBtn, downloadBtn, clearBtn, uploadInput);

      const textarea = document.createElement("textarea");
      textarea.className = "json-input";
      textarea.placeholder = 'Paste JSON here, e.g. {"hello": "world"}';
      textarea.spellcheck = false;
      textarea.setAttribute("autocorrect", "off");
      textarea.setAttribute("autocapitalize", "none");
      textarea.setAttribute("aria-label", view.name + " JSON input");
      textarea.value = view.text;
      textarea.addEventListener("input", () => {
        view.text = textarea.value;
        updatePanelStatus(view);
        renderDiff();
      });

      const errorEl = document.createElement("div");
      errorEl.className = "panel-error";
      errorEl.setAttribute("role", "alert");
      errorEl.hidden = true;

      const footer = document.createElement("div");
      footer.className = "panel-footer";
      const statsEl = document.createElement("span");
      statsEl.textContent = "0 B";
      const hintEl = document.createElement("span");
      hintEl.textContent = "Minify = compact single line";
      footer.append(statsEl, hintEl);

      panel.append(header, toolbar, textarea, errorEl, footer);

      view.panelEl = panel;
      view.removeBtnEl = removeBtn;
      view.badgeEl = badge;
      view.errorEl = errorEl;
      view.statsEl = statsEl;
      view.textareaEl = textarea;

      updatePanelStatus(view);
      return panel;
    }

    function addView(initialText = "") {
      const id = nextId++;
      const view = {
        id,
        name: "JSON " + id,
        text: initialText,
        parsed: { empty: true },
      };
      views.push(view);
      const el = createViewElement(view);
      viewsGrid.appendChild(el);
      syncLayoutControls();
      syncDiffSelectors();
      renderDiff();
      return view;
    }

    function syncLayoutControls() {
      const multi = views.length >= 2;
      formatAllBtn.hidden = !multi;
      minifyAllBtn.hidden = !multi;
      sortAllBtn.hidden = !multi;
      diffSection.hidden = !multi;
      for (const v of views) {
        v.removeBtnEl.hidden = !multi;
      }
    }

    function syncDiffSelectors() {
      const prevLeft = diffLeftSelect.value;
      const prevRight = diffRightSelect.value;
      diffLeftSelect.textContent = "";
      diffRightSelect.textContent = "";

      for (const v of views) {
        const optL = document.createElement("option");
        optL.value = String(v.id);
        optL.textContent = v.name;
        diffLeftSelect.appendChild(optL);

        const optR = document.createElement("option");
        optR.value = String(v.id);
        optR.textContent = v.name;
        diffRightSelect.appendChild(optR);
      }

      if (views.length >= 2) {
        const hasPrevLeft = views.some((v) => String(v.id) === prevLeft);
        const hasPrevRight = views.some((v) => String(v.id) === prevRight);
        diffLeftSelect.value = hasPrevLeft ? prevLeft : String(views[0].id);
        diffRightSelect.value = hasPrevRight && prevRight !== diffLeftSelect.value
          ? prevRight
          : String(views.find((v) => String(v.id) !== diffLeftSelect.value)?.id ?? views[1].id);
      }
    }

    function computeJsonDiff(a, b, path = "$", out = []) {
      if (Object.is(a, b)) return out;

      const aIsArr = Array.isArray(a);
      const bIsArr = Array.isArray(b);
      const aIsObj = a !== null && typeof a === "object" && !aIsArr;
      const bIsObj = b !== null && typeof b === "object" && !bIsArr;

      if (aIsArr && bIsArr) {
        const maxLen = Math.max(a.length, b.length);
        for (let i = 0; i < maxLen; i++) {
          const itemPath = path + "[" + i + "]";
          if (i >= a.length) {
            out.push({ type: "added", path: itemPath, after: b[i] });
          } else if (i >= b.length) {
            out.push({ type: "removed", path: itemPath, before: a[i] });
          } else {
            computeJsonDiff(a[i], b[i], itemPath, out);
          }
        }
        return out;
      }

      if (aIsObj && bIsObj) {
        const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
        for (const key of Array.from(keys).sort()) {
          const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key)
            ? "." + key
            : "[" + JSON.stringify(key) + "]";
          const nextPath = path + safeKey;
          const inA = Object.prototype.hasOwnProperty.call(a, key);
          const inB = Object.prototype.hasOwnProperty.call(b, key);
          if (!inA && inB) {
            out.push({ type: "added", path: nextPath, after: b[key] });
          } else if (inA && !inB) {
            out.push({ type: "removed", path: nextPath, before: a[key] });
          } else {
            computeJsonDiff(a[key], b[key], nextPath, out);
          }
        }
        return out;
      }

      out.push({ type: "changed", path, before: a, after: b });
      return out;
    }

    function shortVal(val) {
      return JSON.stringify(val);
    }

    function computeLineDiff(textA, textB) {
      const a = textA.split("\\n");
      const b = textB.split("\\n");
      if (a.length * b.length > 160000) {
        return { tooLarge: true, rows: [] };
      }
      const m = a.length;
      const n = b.length;
      const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
      for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
          if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
          else dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
        }
      }
      const rows = [];
      let i = 0;
      let j = 0;
      let added = 0;
      let removed = 0;
      while (i < m && j < n) {
        if (a[i] === b[j]) {
          rows.push({ type: "same", left: i + 1, right: j + 1, text: a[i] });
          i++; j++;
        } else if (dp[i + 1][j] >= dp[i][j + 1]) {
          rows.push({ type: "removed", left: i + 1, right: "", text: a[i] });
          removed++; i++;
        } else {
          rows.push({ type: "added", left: "", right: j + 1, text: b[j] });
          added++; j++;
        }
      }
      while (i < m) {
        rows.push({ type: "removed", left: i + 1, right: "", text: a[i] });
        removed++; i++;
      }
      while (j < n) {
        rows.push({ type: "added", left: "", right: j + 1, text: b[j] });
        added++; j++;
      }
      return { tooLarge: false, rows, added, removed };
    }

    function renderDiffSummaryBadges(items) {
      diffSummary.textContent = "";
      for (const item of items) {
        const span = document.createElement("span");
        span.className = "badge " + item.cls;
        span.textContent = item.label;
        diffSummary.appendChild(span);
      }
    }

    function renderDiffEmpty(message) {
      diffBody.textContent = "";
      const div = document.createElement("div");
      div.className = "diff-empty";
      div.textContent = message;
      diffBody.appendChild(div);
    }

    function renderDiff() {
      if (views.length < 2) return;
      const left = views.find((v) => String(v.id) === diffLeftSelect.value);
      const right = views.find((v) => String(v.id) === diffRightSelect.value);
      if (!left || !right) return;

      if (diffMode === "semantic") {
        if (left.parsed.empty || right.parsed.empty) {
          renderDiffSummaryBadges([{ cls: "badge-empty", label: "Waiting for input" }]);
          renderDiffEmpty("Paste JSON into both selected views to compare them.");
          return;
        }
        if (!left.parsed.valid || !right.parsed.valid) {
          renderDiffSummaryBadges([{ cls: "badge-err", label: "Invalid JSON" }]);
          renderDiffEmpty("Fix the JSON syntax error in one of the selected views, or switch to Line diff.");
          return;
        }
        const changes = computeJsonDiff(left.parsed.value, right.parsed.value);
        if (changes.length === 0) {
          renderDiffSummaryBadges([{ cls: "badge-ok", label: "Identical" }]);
          renderDiffEmpty("No differences found between " + left.name + " and " + right.name + " (key order and formatting ignored).");
          return;
        }
        let added = 0;
        let removed = 0;
        let changed = 0;
        for (const c of changes) {
          if (c.type === "added") added++;
          else if (c.type === "removed") removed++;
          else changed++;
        }
        const summary = [];
        if (added) summary.push({ cls: "badge-ok", label: "+" + added + " added" });
        if (removed) summary.push({ cls: "badge-err", label: "-" + removed + " removed" });
        if (changed) summary.push({ cls: "badge-empty", label: "~" + changed + " changed" });
        renderDiffSummaryBadges(summary);

        const table = document.createElement("table");
        table.className = "diff-table";
        const thead = document.createElement("thead");
        const headRow = document.createElement("tr");
        for (const text of ["Change", "Path", left.name, right.name]) {
          const th = document.createElement("th");
          th.scope = "col";
          th.textContent = text;
          headRow.appendChild(th);
        }
        thead.appendChild(headRow);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");
        for (const c of changes) {
          const tr = document.createElement("tr");
          tr.className = c.type === "added" ? "diff-row-add" : c.type === "removed" ? "diff-row-rem" : "diff-row-chg";
          const symbol = c.type === "added" ? "+ Added" : c.type === "removed" ? "- Removed" : "~ Changed";
          const beforeText = c.type === "added" ? "—" : shortVal(c.before);
          const afterText = c.type === "removed" ? "—" : shortVal(c.after);
          for (const val of [symbol, c.path, beforeText, afterText]) {
            const td = document.createElement("td");
            td.textContent = val;
            tr.appendChild(td);
          }
          tbody.appendChild(tr);
        }
        table.appendChild(tbody);
        diffBody.textContent = "";
        diffBody.appendChild(table);
      } else {
        const leftText = left.parsed.valid ? JSON.stringify(left.parsed.value, null, getIndent()) : left.text;
        const rightText = right.parsed.valid ? JSON.stringify(right.parsed.value, null, getIndent()) : right.text;
        if (!leftText && !rightText) {
          renderDiffSummaryBadges([{ cls: "badge-empty", label: "Waiting for input" }]);
          renderDiffEmpty("Paste content into both selected views to compare lines.");
          return;
        }
        const diff = computeLineDiff(leftText, rightText);
        if (diff.tooLarge) {
          renderDiffSummaryBadges([{ cls: "badge-err", label: "Too large" }]);
          renderDiffEmpty("Inputs are too large for line-by-line diff. Use JSON diff instead.");
          return;
        }
        if (diff.added === 0 && diff.removed === 0) {
          renderDiffSummaryBadges([{ cls: "badge-ok", label: "Identical" }]);
          renderDiffEmpty("No line differences found.");
          return;
        }
        const summary = [];
        if (diff.added) summary.push({ cls: "badge-ok", label: "+" + diff.added + " lines" });
        if (diff.removed) summary.push({ cls: "badge-err", label: "-" + diff.removed + " lines" });
        renderDiffSummaryBadges(summary);

        diffBody.textContent = "";
        const frag = document.createDocumentFragment();
        for (const row of diff.rows) {
          const line = document.createElement("div");
          line.className = "line-row" + (row.type === "added" ? " line-add" : row.type === "removed" ? " line-rem" : "");
          const lNum = document.createElement("span");
          lNum.className = "line-num";
          lNum.textContent = String(row.left);
          const rNum = document.createElement("span");
          rNum.className = "line-num";
          rNum.textContent = String(row.right);
          const sym = document.createElement("span");
          sym.textContent = row.type === "added" ? "+" : row.type === "removed" ? "-" : " ";
          const content = document.createElement("span");
          content.textContent = row.text;
          line.append(lNum, rNum, sym, content);
          frag.appendChild(line);
        }
        diffBody.appendChild(frag);
      }
    }

    addViewBtn.addEventListener("click", () => {
      const created = addView("");
      created.textareaEl.focus();
    });

    formatAllBtn.addEventListener("click", () => {
      let count = 0;
      for (const v of views) if (formatView(v)) count++;
      showToast("Formatted " + count + " view" + (count === 1 ? "" : "s"));
      renderDiff();
    });

    minifyAllBtn.addEventListener("click", () => {
      let count = 0;
      for (const v of views) if (formatView(v, { minify: true })) count++;
      showToast("Minified " + count + " view" + (count === 1 ? "" : "s"));
      renderDiff();
    });

    sortAllBtn.addEventListener("click", () => {
      let count = 0;
      for (const v of views) if (formatView(v, { sort: true })) count++;
      showToast("Sorted keys in " + count + " view" + (count === 1 ? "" : "s"));
      renderDiff();
    });

    diffLeftSelect.addEventListener("change", renderDiff);
    diffRightSelect.addEventListener("change", renderDiff);
    indentSelect.addEventListener("change", renderDiff);

    modeSemanticBtn.addEventListener("click", () => {
      diffMode = "semantic";
      modeSemanticBtn.setAttribute("aria-pressed", "true");
      modeLineBtn.setAttribute("aria-pressed", "false");
      renderDiff();
    });

    modeLineBtn.addEventListener("click", () => {
      diffMode = "line";
      modeSemanticBtn.setAttribute("aria-pressed", "false");
      modeLineBtn.setAttribute("aria-pressed", "true");
      renderDiff();
    });

    // Global drag & drop + paste support
    window.addEventListener("dragover", (e) => e.preventDefault());
    window.addEventListener("drop", async (e) => {
      e.preventDefault();
      const files = Array.from(e.dataTransfer?.files || []);
      if (!files.length) return;
      for (const file of files) {
        const text = await file.text();
        const target = views.find((v) => !v.text.trim()) || addView("");
        target.text = text;
        target.textareaEl.value = text;
        if (file.name) {
          target.name = file.name;
          const nameInput = target.panelEl?.querySelector(".panel-name");
          if (nameInput) nameInput.value = file.name;
        }
        updatePanelStatus(target);
      }
      syncDiffSelectors();
      renderDiff();
    });
    window.addEventListener("paste", (e) => {
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") return;
      const text = e.clipboardData?.getData("text");
      if (!text) return;
      const target = views.find((v) => !v.text.trim()) || addView("");
      target.text = text;
      target.textareaEl.value = text;
      updatePanelStatus(target);
      renderDiff();
    });

    // Start with one clean empty view ready to paste into.
    addView("");
  </script>
</body>
</html>`;
