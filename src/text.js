export const TEXT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="index, follow">
  <title>Text Tools &amp; Word Counter | dk3zhang.com</title>
  <style>
:root {
  --bg: light-dark(#fafaf9, #111214);
  --surface: light-dark(#ffffff, #191b1f);
  --surface-alt: light-dark(#f4f4f5, #22252b);
  --text: light-dark(#18181b, #f4f4f5);
  --muted: light-dark(#52525b, #a1a1aa);
  --border: light-dark(#e4e4e7, #2c2f36);
  --accent: light-dark(#007864, #72d8bc);
  color-scheme: light dark;
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; min-height: 100dvh; background: var(--bg); color: var(--text); font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.5; }
.shell { max-width: 62rem; margin-inline: auto; padding: 1.25rem 1rem 3rem; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 1rem; padding-bottom: 0.875rem; border-bottom: 1px solid var(--border); }
header h1 { margin: 0; font-size: clamp(1.25rem, 2.5vw, 1.55rem); letter-spacing: -0.02em; }
.hint { margin: 0.15rem 0 0; color: var(--muted); font-size: 0.875rem; }
.back-link { color: var(--muted); text-decoration: none; font-size: 0.875rem; }
.back-link:hover { color: var(--text); }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(7.2rem, 1fr)); gap: 0.65rem; margin-bottom: 1rem; }
.stat { background: var(--surface); border: 1px solid var(--border); border-radius: 0.75rem; padding: 0.7rem 0.85rem; }
.stat-val { font-size: 1.3rem; font-weight: 700; line-height: 1.2; font-variant-numeric: tabular-nums; }
.stat-lbl { font-size: 0.75rem; color: var(--muted); margin-top: 0.1rem; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: 0.875rem; overflow: hidden; }
.toolbar { display: flex; flex-wrap: wrap; gap: 0.35rem; padding: 0.65rem 0.75rem; background: var(--surface-alt); border-bottom: 1px solid var(--border); }
.btn {
  min-height: 34px; padding: 0.25rem 0.65rem; border-radius: 0.45rem; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font: inherit; font-size: 0.8125rem; font-weight: 500; cursor: pointer;
}
.btn:hover { background: var(--bg); }
.btn-primary { background: var(--accent); border-color: var(--accent); color: light-dark(#fff, #0a1b17); font-weight: 600; }
textarea {
  width: 100%; min-height: 20rem; padding: 1rem; border: 0; resize: vertical;
  background: var(--surface); color: var(--text); font: inherit; font-size: max(1rem, 1em); line-height: 1.6;
}
.drop-active { outline: 2px dashed var(--accent); outline-offset: 4px; }
:where(button, textarea, a):focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.toast { position: fixed; bottom: 1.25rem; right: 1.25rem; padding: 0.55rem 0.9rem; border-radius: 0.5rem; background: var(--text); color: var(--bg); font-size: 0.875rem; }
[hidden] { display: none !important; }
  </style>
</head>
<body>
  <div class="shell" id="drop-zone">
    <header>
      <div>
        <h1>Text Tools &amp; Word Counter</h1>
        <p class="hint">Paste text or drag &amp; drop a .txt / .md file. Runs locally in your browser.</p>
      </div>
      <a class="back-link" href="/">&larr; dk3zhang.com</a>
    </header>

    <main>
      <section class="stats" aria-label="Text statistics">
        <div class="stat"><div class="stat-val" id="s-words">0</div><div class="stat-lbl">Words</div></div>
        <div class="stat"><div class="stat-val" id="s-chars">0</div><div class="stat-lbl">Characters</div></div>
        <div class="stat"><div class="stat-val" id="s-nospace">0</div><div class="stat-lbl">No spaces</div></div>
        <div class="stat"><div class="stat-val" id="s-sentences">0</div><div class="stat-lbl">Sentences</div></div>
        <div class="stat"><div class="stat-val" id="s-lines">0</div><div class="stat-lbl">Lines</div></div>
        <div class="stat"><div class="stat-val" id="s-read">0s</div><div class="stat-lbl">Read time (225 wpm)</div></div>
        <div class="stat"><div class="stat-val" id="s-speak">0s</div><div class="stat-lbl">Speak time (150 wpm)</div></div>
      </section>

      <section class="card">
        <div class="toolbar">
          <button type="button" class="btn" data-op="upper">UPPERCASE</button>
          <button type="button" class="btn" data-op="lower">lowercase</button>
          <button type="button" class="btn" data-op="title">Title Case</button>
          <button type="button" class="btn" data-op="sentence">Sentence case</button>
          <button type="button" class="btn" data-op="camel">camelCase</button>
          <button type="button" class="btn" data-op="snake">snake_case</button>
          <button type="button" class="btn" data-op="kebab">kebab-case</button>
          <button type="button" class="btn" data-op="trim">Trim lines</button>
          <button type="button" class="btn" data-op="dedupe">Remove dupes</button>
          <button type="button" class="btn" data-op="sort">Sort lines</button>
          <button type="button" class="btn" data-op="oneline">Join lines</button>
          <button type="button" class="btn btn-primary" id="copy-btn">Copy</button>
          <button type="button" class="btn" id="open-btn">Open file</button>
          <button type="button" class="btn" id="dl-btn">Download</button>
          <button type="button" class="btn" id="clear-btn">Clear</button>
          <input id="file-input" type="file" accept=".txt,.md,.csv,.log,text/*" hidden>
        </div>
        <textarea id="input" placeholder="Start typing, paste text, or drop a file here..."></textarea>
      </section>
    </main>
  </div>
  <div id="toast" class="toast" role="status" aria-live="polite" hidden></div>

  <script>
    const input = document.getElementById("input");
    const dropZone = document.getElementById("drop-zone");
    const fileInput = document.getElementById("file-input");
    const toastEl = document.getElementById("toast");
    let toastTimer = null;

    function toast(msg) {
      toastEl.textContent = msg;
      toastEl.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1600);
    }

    function fmtTime(words, wpm) {
      if (words === 0) return "0s";
      const secs = Math.max(1, Math.round((words / wpm) * 60));
      if (secs < 60) return secs + "s";
      const m = Math.floor(secs / 60);
      const s = secs % 60;
      return m + "m" + (s ? " " + s + "s" : "");
    }

    function updateStats() {
      const text = input.value;
      const trimmed = text.trim();
      const words = trimmed ? trimmed.split(/\\s+/).length : 0;
      const chars = text.length;
      const noSpace = text.replace(/\\s/g, "").length;
      const sentences = trimmed ? (trimmed.match(/[.!?]+(\\s|$)/g) || []).length || 1 : 0;
      const lines = text ? text.split("\\n").length : 0;

      document.getElementById("s-words").textContent = words.toLocaleString();
      document.getElementById("s-chars").textContent = chars.toLocaleString();
      document.getElementById("s-nospace").textContent = noSpace.toLocaleString();
      document.getElementById("s-sentences").textContent = sentences.toLocaleString();
      document.getElementById("s-lines").textContent = lines.toLocaleString();
      document.getElementById("s-read").textContent = fmtTime(words, 225);
      document.getElementById("s-speak").textContent = fmtTime(words, 150);
    }

    function splitWords(str) {
      return str
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ")
        .trim()
        .split(/\\s+/)
        .filter(Boolean);
    }

    const ops = {
      upper: (s) => s.toUpperCase(),
      lower: (s) => s.toLowerCase(),
      title: (s) => s.toLowerCase().replace(/\\b\\w/g, (c) => c.toUpperCase()),
      sentence: (s) => s.toLowerCase().replace(/(^\\s*\\w|[.!?]\\s+\\w)/g, (c) => c.toUpperCase()),
      camel: (s) => {
        const w = splitWords(s).map((x) => x.toLowerCase());
        return w.map((x, i) => (i === 0 ? x : x.charAt(0).toUpperCase() + x.slice(1))).join("");
      },
      snake: (s) => splitWords(s).map((x) => x.toLowerCase()).join("_"),
      kebab: (s) => splitWords(s).map((x) => x.toLowerCase()).join("-"),
      trim: (s) => s.split("\\n").map((l) => l.trim()).join("\\n"),
      dedupe: (s) => Array.from(new Set(s.split("\\n"))).join("\\n"),
      sort: (s) => s.split("\\n").sort((a, b) => a.localeCompare(b)).join("\\n"),
      oneline: (s) => s.replace(/\\s+/g, " ").trim(),
    };

    document.querySelectorAll("[data-op]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!input.value) return;
        input.value = ops[btn.dataset.op](input.value);
        updateStats();
        toast("Applied " + btn.textContent);
      });
    });

    document.getElementById("copy-btn").addEventListener("click", async () => {
      if (!input.value) return;
      try { await navigator.clipboard.writeText(input.value); toast("Copied"); }
      catch { input.select(); toast("Press Ctrl/Cmd+C"); }
    });
    document.getElementById("open-btn").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", async () => {
      const f = fileInput.files?.[0];
      if (!f) return;
      input.value = await f.text();
      updateStats();
      fileInput.value = "";
    });
    document.getElementById("dl-btn").addEventListener("click", () => {
      if (!input.value) return;
      const url = URL.createObjectURL(new Blob([input.value], { type: "text/plain" }));
      const a = document.createElement("a");
      a.href = url; a.download = "text.txt"; a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById("clear-btn").addEventListener("click", () => { input.value = ""; updateStats(); });

    dropZone.addEventListener("dragover", (e) => { e.preventDefault(); dropZone.classList.add("drop-active"); });
    dropZone.addEventListener("dragleave", () => dropZone.classList.remove("drop-active"));
    dropZone.addEventListener("drop", async (e) => {
      e.preventDefault();
      dropZone.classList.remove("drop-active");
      const f = e.dataTransfer?.files?.[0];
      if (f) { input.value = await f.text(); updateStats(); }
    });
    window.addEventListener("paste", (e) => {
      if (document.activeElement === input) return;
      const t = e.clipboardData?.getData("text");
      if (t) { input.value = t; updateStats(); }
    });

    input.addEventListener("input", updateStats);
    updateStats();
  </script>
</body>
</html>`;
