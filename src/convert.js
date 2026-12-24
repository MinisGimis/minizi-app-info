export const CONVERT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="index, follow">
  <title>File Converter | dk3zhang.com</title>
  <style>
    :root {
      --bg-light: #fafaf9;
      --bg-dark: #111214;
      --surface-light: #ffffff;
      --surface-dark: #191b1f;
      --surface-alt-light: #f4f4f5;
      --surface-alt-dark: #23262d;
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
      --danger-light: #b91c1c;
      --danger-dark: #f87171;
      --danger-soft-light: #fef2f2;
      --danger-soft-dark: #2c1618;

      --bg: var(--bg-light);
      --surface: var(--surface-light);
      --surface-alt: var(--surface-alt-light);
      --text: var(--text-light);
      --muted: var(--muted-light);
      --border: var(--border-light);
      --accent: var(--accent-light);
      --accent-soft: var(--accent-soft-light);
      --danger: var(--danger-light);
      --danger-soft: var(--danger-soft-light);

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
        --danger: var(--danger-dark);
        --danger-soft: var(--danger-soft-dark);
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
        --danger: light-dark(var(--danger-light), var(--danger-dark));
        --danger-soft: light-dark(var(--danger-soft-light), var(--danger-soft-dark));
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

    .shell {
      max-width: 56rem;
      margin-inline: auto;
      padding: 2rem 1.25rem 3.5rem;
    }

    main {
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 1rem;
      padding: clamp(1.25rem, 3vw, 2rem);
    }

    .heading-row {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.5rem 1rem;
    }

    h1 {
      margin: 0;
      font-size: clamp(1.5rem, 3vw, 1.9rem);
      line-height: 1.2;
      letter-spacing: -0.02em;
    }

    .privacy-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.2rem 0.65rem;
      border-radius: 999px;
      background-color: var(--accent-soft);
      color: var(--accent);
      font-size: 0.8125rem;
      font-weight: 600;
    }

    .subtitle {
      margin: 0.375rem 0 1.5rem;
      color: var(--muted);
      font-size: 0.9375rem;
    }

    /* Dropzone */
    .dropzone {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 0.625rem;
      padding: clamp(2.25rem, 6vw, 3.75rem) 1.5rem;
      border: 2px dashed var(--border);
      border-radius: 0.875rem;
      background-color: var(--surface-alt);
      cursor: pointer;
      transition: border-color 0.15s ease, background-color 0.15s ease;
    }

    .dropzone:hover,
    .dropzone.dragover {
      border-color: var(--accent);
      background-color: var(--accent-soft);
    }

    .dropzone:focus-within {
      outline: 3px solid var(--accent);
      outline-offset: 2px;
    }

    .dropzone svg {
      color: var(--accent);
      inline-size: 2.25rem;
      block-size: 2.25rem;
    }

    .dropzone-title {
      font-size: 1.0625rem;
      font-weight: 600;
    }

    .dropzone-hint {
      color: var(--muted);
      font-size: 0.875rem;
      max-width: 34rem;
    }

    .dropzone.compact {
      flex-direction: row;
      justify-content: space-between;
      text-align: left;
      padding: 0.875rem 1.125rem;
      gap: 0.75rem;
    }

    .dropzone.compact .dropzone-hint {
      display: none;
    }

    .dropzone.compact svg {
      inline-size: 1.375rem;
      block-size: 1.375rem;
    }

    .dropzone-left {
      display: flex;
      align-items: center;
      gap: 0.625rem;
    }

    /* Buttons */
    button,
    select,
    input[type="number"],
    input[type="text"] {
      font: inherit;
      font-size: max(0.9375rem, 1em);
      color: var(--text);
    }

    .btn-primary,
    .btn-secondary,
    .btn-ghost {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      min-height: 44px;
      padding: 0.5rem 1rem;
      border-radius: 0.5rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      text-decoration: none;
    }

    .btn-primary {
      border: 0;
      background-color: var(--accent);
      color: light-dark(#ffffff, #0a1b17);
    }

    .btn-primary:hover:not(:disabled) {
      filter: brightness(1.06);
    }

    .btn-secondary {
      border: 1px solid var(--border);
      background-color: var(--surface);
      color: var(--text);
    }

    .btn-secondary:hover:not(:disabled) {
      background-color: var(--surface-alt);
    }

    .btn-ghost {
      border: 0;
      background: transparent;
      color: var(--muted);
      padding-inline: 0.625rem;
    }

    .btn-ghost:hover:not(:disabled) {
      color: var(--danger);
      background-color: var(--danger-soft);
    }

    button:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    :where(button, select, input, a):focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 2px;
    }

    /* Toolbar */
    .workspace {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-top: 1.25rem;
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.875rem 1rem;
      border: 1px solid var(--border);
      border-radius: 0.75rem;
      background-color: var(--surface-alt);
    }

    .toolbar-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.625rem;
    }

    .inline-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--muted);
    }

    select,
    input[type="number"] {
      min-height: 40px;
      padding: 0.375rem 0.625rem;
      border: 1px solid var(--border);
      border-radius: 0.5rem;
      background-color: var(--surface);
    }

    /* Image options panel */
    .options-panel {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.875rem 1.5rem;
      padding: 0.875rem 1rem;
      border: 1px solid var(--border);
      border-radius: 0.75rem;
      font-size: 0.875rem;
    }

    .opt-field {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .opt-field input[type="range"] {
      accent-color: var(--accent);
      width: 7.5rem;
    }

    .opt-field input[type="number"] {
      width: 6rem;
    }

    .opt-field input[type="color"] {
      inline-size: 2.25rem;
      block-size: 2rem;
      padding: 0;
      border: 1px solid var(--border);
      border-radius: 0.375rem;
      background: transparent;
      cursor: pointer;
    }

    /* File list */
    .file-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.625rem;
    }

    .file-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 0.75rem 1rem;
      padding: 0.875rem 1rem;
      border: 1px solid var(--border);
      border-radius: 0.75rem;
      background-color: var(--surface);
    }

    .file-info {
      min-width: 0;
    }

    .file-name {
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .file-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.35rem 0.625rem;
      margin-top: 0.2rem;
      color: var(--muted);
      font-size: 0.8125rem;
    }

    .badge {
      display: inline-block;
      padding: 0.1rem 0.45rem;
      border-radius: 0.375rem;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      background-color: var(--surface-alt);
      color: var(--muted);
    }

    .badge.done {
      background-color: var(--accent-soft);
      color: var(--accent);
    }

    .badge.err {
      background-color: var(--danger-soft);
      color: var(--danger);
    }

    .file-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }

    .progress-wrap {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.875rem;
      color: var(--muted);
    }

    progress {
      flex: 1;
      height: 0.625rem;
      accent-color: var(--accent);
    }

    .status-line {
      font-size: 0.875rem;
      color: var(--muted);
      min-height: 1.25rem;
    }

    .supported {
      margin-top: 1.5rem;
      padding-top: 1.25rem;
      border-top: 1px solid var(--border);
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
      gap: 0.75rem 1.25rem;
      font-size: 0.875rem;
      color: var(--muted);
    }

    .supported strong {
      display: block;
      color: var(--text);
      margin-bottom: 0.15rem;
    }

    [hidden] {
      display: none !important;
    }

    @media (max-width: 600px) {
      .file-row {
        grid-template-columns: 1fr;
      }
      .file-actions {
        justify-content: flex-start;
      }
    }
  </style>
</head>
<body>
  <div class="shell">
    <main>
      <div class="heading-row">
        <h1>File Converter</h1>
        <span class="privacy-pill">Runs locally in browser</span>
      </div>
      <p class="subtitle">Drop one or more files to see what you can convert them into. Nothing is uploaded.</p>

      <label id="dropzone" class="dropzone" for="file-input">
        <input id="file-input" type="file" multiple class="visually-hidden">
        <span class="dropzone-left">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          <span id="dropzone-title" class="dropzone-title">Drop files here or click to browse</span>
        </span>
        <span class="dropzone-hint">Supports batch conversion of images, JSON, CSV, TSV, Markdown, HTML, XML, and plain text.</span>
      </label>

      <div id="workspace" class="workspace" hidden>
        <div class="toolbar">
          <div class="toolbar-group">
            <label for="batch-format" class="inline-label">Convert all to</label>
            <select id="batch-format">
              <option value="">Choose format...</option>
            </select>
            <button id="clear-btn" type="button" class="btn-ghost">Clear all</button>
          </div>
          <div class="toolbar-group">
            <button id="convert-btn" type="button" class="btn-primary">Convert All</button>
            <button id="zip-btn" type="button" class="btn-secondary" hidden>Download All (.zip)</button>
          </div>
        </div>

        <div id="image-options" class="options-panel" hidden>
          <div class="opt-field">
            <label for="img-quality">Quality</label>
            <input id="img-quality" type="range" min="10" max="100" value="88">
            <output id="img-quality-out" for="img-quality">88%</output>
          </div>
          <div class="opt-field">
            <label for="img-max-width">Max width (px)</label>
            <input id="img-max-width" type="number" min="16" max="10000" placeholder="Original">
          </div>
          <div class="opt-field">
            <label for="img-bg">Alpha fill</label>
            <input id="img-bg" type="color" value="#ffffff" title="Background color when converting transparent images to JPG or BMP">
          </div>
          <span style="color: var(--muted);">EXIF/GPS metadata stripped automatically</span>
        </div>

        <div id="progress-wrap" class="progress-wrap" hidden>
          <progress id="progress-bar" value="0" max="1"></progress>
          <span id="progress-text">0 / 0</span>
        </div>

        <ul id="file-list" class="file-list" aria-label="Queued files"></ul>
        <div id="status-line" class="status-line" role="status" aria-live="polite"></div>
      </div>

      <div class="supported">
        <div>
          <strong>Images</strong>
          PNG, JPG, WebP, GIF, BMP, SVG, AVIF, ICO* &rarr; PNG, JPG, WebP, BMP, ICO, PDF
        </div>
        <div>
          <strong>Data</strong>
          JSON &harr; CSV, TSV, YAML, TXT &middot; CSV/TSV &rarr; Markdown, HTML table &middot; XML &rarr; JSON
        </div>
        <div>
          <strong>Documents &amp; Text</strong>
          Markdown &rarr; HTML, TXT, PDF &middot; HTML &rarr; TXT, Markdown &middot; TXT &rarr; HTML, JSON, PDF
        </div>
      </div>
    </main>
  </div>

  <script>
    const state = {
      items: [],
      nextId: 1,
    };

    const fileInput = document.getElementById("file-input");
    const dropzone = document.getElementById("dropzone");
    const dropzoneTitle = document.getElementById("dropzone-title");
    const workspace = document.getElementById("workspace");
    const fileList = document.getElementById("file-list");
    const batchFormatSelect = document.getElementById("batch-format");
    const convertBtn = document.getElementById("convert-btn");
    const zipBtn = document.getElementById("zip-btn");
    const clearBtn = document.getElementById("clear-btn");
    const imageOptions = document.getElementById("image-options");
    const imgQuality = document.getElementById("img-quality");
    const imgQualityOut = document.getElementById("img-quality-out");
    const imgMaxWidth = document.getElementById("img-max-width");
    const imgBg = document.getElementById("img-bg");
    const progressWrap = document.getElementById("progress-wrap");
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");
    const statusLine = document.getElementById("status-line");

    imgQuality.addEventListener("input", () => {
      imgQualityOut.textContent = imgQuality.value + "%";
    });

    const FORMAT_LABELS = {
      png: "PNG Image",
      jpg: "JPG Image",
      webp: "WebP Image",
      bmp: "BMP Image",
      ico: "ICO Icon (256px)",
      pdf: "PDF Document",
      json: "JSON (Formatted)",
      "json-min": "JSON (Minified)",
      csv: "CSV",
      tsv: "TSV",
      yaml: "YAML",
      md: "Markdown",
      html: "HTML",
      txt: "Plain Text",
    };

    const IMAGE_EXTS = new Set(["png", "jpg", "jpeg", "webp", "gif", "bmp", "svg", "avif", "ico", "heic", "heif", "tif", "tiff"]);
    const IMAGE_TARGETS = ["png", "jpg", "webp", "bmp", "ico", "pdf"];

    function getExt(name) {
      const idx = name.lastIndexOf(".");
      return idx >= 0 ? name.slice(idx + 1).toLowerCase() : "";
    }

    function getBaseName(name) {
      const idx = name.lastIndexOf(".");
      return idx >= 0 ? name.slice(0, idx) : name;
    }

    function outputExtension(target) {
      if (target === "json-min") return "json";
      return target;
    }

    function detectKind(file) {
      const ext = getExt(file.name);
      const mime = (file.type || "").toLowerCase();

      if (mime.startsWith("image/") || IMAGE_EXTS.has(ext)) {
        return {
          kind: "image",
          label: (ext || mime.split("/")[1] || "img").toUpperCase(),
          targets: IMAGE_TARGETS.filter((t) => !(t === "jpg" && (ext === "jpg" || ext === "jpeg")) ? true : true),
          defaultTarget: ext === "png" ? "jpg" : "png",
        };
      }
      if (ext === "json" || mime === "application/json") {
        return {
          kind: "json",
          label: "JSON",
          targets: ["csv", "tsv", "yaml", "json-min", "json", "txt"],
          defaultTarget: "csv",
        };
      }
      if (ext === "csv" || mime === "text/csv") {
        return {
          kind: "csv",
          label: "CSV",
          targets: ["json", "tsv", "md", "html", "txt"],
          defaultTarget: "json",
        };
      }
      if (ext === "tsv" || mime === "text/tab-separated-values") {
        return {
          kind: "tsv",
          label: "TSV",
          targets: ["json", "csv", "md", "html", "txt"],
          defaultTarget: "json",
        };
      }
      if (ext === "md" || ext === "markdown" || mime === "text/markdown") {
        return {
          kind: "markdown",
          label: "MD",
          targets: ["html", "txt", "pdf"],
          defaultTarget: "html",
        };
      }
      if (ext === "html" || ext === "htm" || mime === "text/html") {
        return {
          kind: "html",
          label: "HTML",
          targets: ["txt", "md", "pdf"],
          defaultTarget: "txt",
        };
      }
      if (ext === "xml" || mime === "application/xml" || mime === "text/xml") {
        return {
          kind: "xml",
          label: "XML",
          targets: ["json", "txt"],
          defaultTarget: "json",
        };
      }
      if (mime.startsWith("text/") || ["txt", "log", "ini", "conf", "yaml", "yml"].includes(ext)) {
        return {
          kind: "text",
          label: (ext || "TXT").toUpperCase(),
          targets: ["html", "json", "pdf", "txt"],
          defaultTarget: "pdf",
        };
      }
      return {
        kind: "unsupported",
        label: (ext || "FILE").toUpperCase(),
        targets: [],
        defaultTarget: "",
      };
    }

    function formatBytes(bytes) {
      if (bytes < 1024) return bytes + " B";
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
      return (bytes / (1024 * 1024)).toFixed(2) + " MB";
    }

    function addFiles(files) {
      let added = 0;
      for (const file of files) {
        const info = detectKind(file);
        state.items.push({
          id: state.nextId++,
          file,
          info,
          target: info.defaultTarget,
          status: info.kind === "unsupported" ? "unsupported" : "ready",
          error: info.kind === "unsupported" ? "Unsupported format" : "",
          resultBlob: null,
          resultName: "",
          resultUrl: null,
        });
        added++;
      }
      if (added > 0) {
        statusLine.textContent = "Added " + added + " file" + (added === 1 ? "" : "s") + ".";
        render();
      }
    }

    function revokeItemUrl(item) {
      if (item.resultUrl) {
        URL.revokeObjectURL(item.resultUrl);
        item.resultUrl = null;
      }
    }

    function clearAll() {
      for (const item of state.items) revokeItemUrl(item);
      state.items = [];
      fileInput.value = "";
      statusLine.textContent = "";
      render();
    }

    function getCommonTargets() {
      const convertible = state.items.filter((i) => i.info.targets.length > 0);
      if (convertible.length === 0) return [];
      const union = new Set();
      for (const item of convertible) {
        for (const t of item.info.targets) union.add(t);
      }
      return Array.from(union);
    }

    function updateImageOptionsVisibility() {
      const hasImageTarget = state.items.some(
        (i) => i.info.kind === "image" && ["jpg", "webp", "png", "bmp", "ico", "pdf"].includes(i.target)
      );
      imageOptions.hidden = !hasImageTarget;
    }

    function render() {
      const hasItems = state.items.length > 0;
      workspace.hidden = !hasItems;
      dropzone.classList.toggle("compact", hasItems);
      dropzoneTitle.textContent = hasItems
        ? "Add more files (drop or click)"
        : "Drop files here or click to browse";

      const prevBatch = batchFormatSelect.value;
      batchFormatSelect.textContent = "";
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Choose format...";
      batchFormatSelect.append(placeholder);
      for (const t of getCommonTargets()) {
        const opt = document.createElement("option");
        opt.value = t;
        opt.textContent = FORMAT_LABELS[t] || t.toUpperCase();
        if (t === prevBatch) opt.selected = true;
        batchFormatSelect.append(opt);
      }

      updateImageOptionsVisibility();

      const doneItems = state.items.filter((i) => i.status === "done" && i.resultBlob);
      zipBtn.hidden = doneItems.length < 2;
      zipBtn.textContent = "Download All (" + doneItems.length + " .zip)";

      const convertibleCount = state.items.filter((i) => i.info.targets.length > 0).length;
      convertBtn.disabled = convertibleCount === 0;
      convertBtn.textContent = convertibleCount > 1 ? "Convert All (" + convertibleCount + ")" : "Convert";

      fileList.textContent = "";
      for (const item of state.items) {
        const li = document.createElement("li");
        li.className = "file-row";

        const infoDiv = document.createElement("div");
        infoDiv.className = "file-info";

        const nameDiv = document.createElement("div");
        nameDiv.className = "file-name";
        nameDiv.textContent = item.file.name;

        const metaDiv = document.createElement("div");
        metaDiv.className = "file-meta";

        const typeBadge = document.createElement("span");
        typeBadge.className = "badge";
        typeBadge.textContent = item.info.label;
        metaDiv.append(typeBadge);

        const sizeSpan = document.createElement("span");
        sizeSpan.textContent = formatBytes(item.file.size);
        metaDiv.append(sizeSpan);

        if (item.status === "converting") {
          const b = document.createElement("span");
          b.className = "badge";
          b.textContent = "Converting...";
          metaDiv.append(b);
        } else if (item.status === "done" && item.resultBlob) {
          const b = document.createElement("span");
          b.className = "badge done";
          const delta = item.file.size > 0
            ? Math.round(((item.resultBlob.size - item.file.size) / item.file.size) * 100)
            : 0;
          const deltaStr = delta < 0 ? " (" + delta + "%)" : delta > 0 ? " (+" + delta + "%)" : "";
          b.textContent = formatBytes(item.resultBlob.size) + deltaStr;
          metaDiv.append(b);
        } else if (item.status === "error" || item.status === "unsupported") {
          const b = document.createElement("span");
          b.className = "badge err";
          b.textContent = item.error || "Failed";
          metaDiv.append(b);
        }

        infoDiv.append(nameDiv, metaDiv);

        const actionsDiv = document.createElement("div");
        actionsDiv.className = "file-actions";

        if (item.info.targets.length > 0) {
          const arrow = document.createElement("span");
          arrow.setAttribute("aria-hidden", "true");
          arrow.textContent = "→";
          arrow.style.color = "var(--muted)";

          const sel = document.createElement("select");
          sel.setAttribute("aria-label", "Output format for " + item.file.name);
          for (const t of item.info.targets) {
            const opt = document.createElement("option");
            opt.value = t;
            opt.textContent = FORMAT_LABELS[t] || t.toUpperCase();
            if (t === item.target) opt.selected = true;
            sel.append(opt);
          }
          sel.addEventListener("change", () => {
            item.target = sel.value;
            item.status = "ready";
            item.error = "";
            revokeItemUrl(item);
            item.resultBlob = null;
            render();
          });
          actionsDiv.append(arrow, sel);
        }

        if (item.status === "done" && item.resultUrl) {
          const dl = document.createElement("a");
          dl.className = "btn-secondary";
          dl.href = item.resultUrl;
          dl.download = item.resultName;
          dl.textContent = "Download";
          actionsDiv.append(dl);
        }

        const rm = document.createElement("button");
        rm.type = "button";
        rm.className = "btn-ghost";
        rm.setAttribute("aria-label", "Remove " + item.file.name);
        rm.textContent = "Remove";
        rm.addEventListener("click", () => {
          revokeItemUrl(item);
          state.items = state.items.filter((x) => x.id !== item.id);
          render();
        });
        actionsDiv.append(rm);

        li.append(infoDiv, actionsDiv);
        fileList.append(li);
      }
    }

    batchFormatSelect.addEventListener("change", () => {
      const target = batchFormatSelect.value;
      if (!target) return;
      let changed = 0;
      for (const item of state.items) {
        if (item.info.targets.includes(target)) {
          item.target = target;
          item.status = "ready";
          item.error = "";
          revokeItemUrl(item);
          item.resultBlob = null;
          changed++;
        }
      }
      if (changed > 0) {
        statusLine.textContent = "Set " + changed + " compatible file" + (changed === 1 ? "" : "s") + " to " + (FORMAT_LABELS[target] || target.toUpperCase()) + ".";
      }
      render();
    });

    fileInput.addEventListener("change", () => {
      if (fileInput.files?.length) addFiles(fileInput.files);
      fileInput.value = "";
    });

    ["dragenter", "dragover"].forEach((ev) => {
      dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.add("dragover");
      });
    });

    ["dragleave", "drop"].forEach((ev) => {
      dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.remove("dragover");
      });
    });

    dropzone.addEventListener("drop", (e) => {
      if (e.dataTransfer?.files?.length) {
        addFiles(e.dataTransfer.files);
      }
    });

    window.addEventListener("dragover", (e) => e.preventDefault());
    window.addEventListener("drop", (e) => {
      e.preventDefault();
      if (e.target !== dropzone && !dropzone.contains(e.target) && e.dataTransfer?.files?.length) {
        addFiles(e.dataTransfer.files);
      }
    });
    window.addEventListener("paste", (e) => {
      const files = Array.from(e.clipboardData?.files || []);
      if (files.length) {
        addFiles(files);
        return;
      }
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") return;
      const items = Array.from(e.clipboardData?.items || []);
      const imgItem = items.find((it) => it.type.startsWith("image/"));
      if (imgItem) {
        const f = imgItem.getAsFile();
        if (f) addFiles([f]);
      } else {
        const text = e.clipboardData?.getData("text");
        if (text) {
          addFiles([new File([text], "pasted.txt", { type: "text/plain" })]);
        }
      }
    });

    clearBtn.addEventListener("click", clearAll);

    // ===== Image decoding & encoders =====
    async function loadImageToCanvas(file, maxWidth, fillBg) {
      let source;
      let w;
      let h;
      try {
        source = await createImageBitmap(file);
        w = source.width;
        h = source.height;
      } catch {
        // Fallback via <img> element (helps with SVG on some browsers)
        const url = URL.createObjectURL(file);
        try {
          const img = await new Promise((resolve, reject) => {
            const el = new Image();
            el.onload = () => resolve(el);
            el.onerror = () => reject(new Error("Browser could not decode this image format."));
            el.src = url;
          });
          source = img;
          w = img.naturalWidth || 800;
          h = img.naturalHeight || 600;
        } finally {
          URL.revokeObjectURL(url);
        }
      }

      let outW = w;
      let outH = h;
      if (maxWidth && maxWidth > 0 && w > maxWidth) {
        outW = Math.round(maxWidth);
        outH = Math.max(1, Math.round((h * maxWidth) / w));
      }

      const canvas = document.createElement("canvas");
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext("2d");
      if (fillBg) {
        ctx.fillStyle = fillBg;
        ctx.fillRect(0, 0, outW, outH);
      }
      ctx.drawImage(source, 0, 0, outW, outH);
      if (typeof source.close === "function") source.close();
      return canvas;
    }

    function canvasToBlob(canvas, mime, quality) {
      return new Promise((resolve, reject) => {
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error("Encoding failed."))),
          mime,
          quality
        );
      });
    }

    function encodeBmpFromCanvas(canvas) {
      const ctx = canvas.getContext("2d");
      const { width, height } = canvas;
      const imgData = ctx.getImageData(0, 0, width, height).data;
      const rowSize = Math.floor((24 * width + 31) / 32) * 4;
      const pixelBytes = rowSize * height;
      const buffer = new ArrayBuffer(54 + pixelBytes);
      const view = new DataView(buffer);
      const bytes = new Uint8Array(buffer);

      // BITMAPFILEHEADER
      view.setUint8(0, 0x42);
      view.setUint8(1, 0x4d);
      view.setUint32(2, 54 + pixelBytes, true);
      view.setUint32(10, 54, true);

      // BITMAPINFOHEADER
      view.setUint32(14, 40, true);
      view.setInt32(18, width, true);
      view.setInt32(22, height, true); // bottom-up
      view.setUint16(26, 1, true);
      view.setUint16(28, 24, true);
      view.setUint32(34, pixelBytes, true);

      for (let y = 0; y < height; y++) {
        const srcRow = (height - 1 - y) * width * 4;
        const dstRow = 54 + y * rowSize;
        for (let x = 0; x < width; x++) {
          const si = srcRow + x * 4;
          const di = dstRow + x * 3;
          bytes[di] = imgData[si + 2];     // B
          bytes[di + 1] = imgData[si + 1]; // G
          bytes[di + 2] = imgData[si];     // R
        }
      }
      return new Blob([buffer], { type: "image/bmp" });
    }

    async function encodeIcoFromCanvas(srcCanvas) {
      const size = Math.min(256, Math.max(srcCanvas.width, srcCanvas.height));
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const ctx = c.getContext("2d");
      const scale = Math.min(size / srcCanvas.width, size / srcCanvas.height);
      const dw = srcCanvas.width * scale;
      const dh = srcCanvas.height * scale;
      ctx.drawImage(srcCanvas, (size - dw) / 2, (size - dh) / 2, dw, dh);

      const pngBlob = await canvasToBlob(c, "image/png");
      const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());

      const out = new ArrayBuffer(6 + 16 + pngBytes.length);
      const view = new DataView(out);
      view.setUint16(0, 0, true); // reserved
      view.setUint16(2, 1, true); // ICO type
      view.setUint16(4, 1, true); // 1 image
      view.setUint8(6, size >= 256 ? 0 : size);
      view.setUint8(7, size >= 256 ? 0 : size);
      view.setUint8(8, 0);
      view.setUint8(9, 0);
      view.setUint16(10, 1, true);
      view.setUint16(12, 32, true);
      view.setUint32(14, pngBytes.length, true);
      view.setUint32(18, 22, true);
      new Uint8Array(out, 22).set(pngBytes);
      return new Blob([out], { type: "image/x-icon" });
    }

    function encodeJpegPdf(jpegBytes, imgW, imgH) {
      const pageW = 612; // US Letter pt
      const pageH = 792;
      const margin = 36;
      const scale = Math.min((pageW - margin * 2) / imgW, (pageH - margin * 2) / imgH);
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const x = (pageW - drawW) / 2;
      const y = (pageH - drawH) / 2;

      const enc = new TextEncoder();
      const chunks = [];
      const offsets = [0];
      let cursor = 0;

      const push = (data) => {
        const bytes = typeof data === "string" ? enc.encode(data) : data;
        chunks.push(bytes);
        cursor += bytes.length;
      };
      const startObj = (num) => {
        offsets[num] = cursor;
        push(num + " 0 obj\\n");
      };

      push("%PDF-1.4\\n%\\xFF\\xFF\\xFF\\xFF\\n");
      startObj(1);
      push("<< /Type /Catalog /Pages 2 0 R >>\\nendobj\\n");
      startObj(2);
      push("<< /Type /Pages /Kids [3 0 R] /Count 1 >>\\nendobj\\n");
      startObj(3);
      push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pageW + " " + pageH + "] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\\nendobj\\n");
      startObj(4);
      push("<< /Type /XObject /Subtype /Image /Width " + imgW + " /Height " + imgH + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpegBytes.length + " >>\\nstream\\n");
      push(jpegBytes);
      push("\\nendstream\\nendobj\\n");

      const content = "q\\n" + drawW.toFixed(2) + " 0 0 " + drawH.toFixed(2) + " " + x.toFixed(2) + " " + y.toFixed(2) + " cm\\n/Im0 Do\\nQ\\n";
      const contentBytes = enc.encode(content);
      startObj(5);
      push("<< /Length " + contentBytes.length + " >>\\nstream\\n");
      push(contentBytes);
      push("endstream\\nendobj\\n");

      const xrefOffset = cursor;
      push("xref\\n0 6\\n0000000000 65535 f \\n");
      for (let i = 1; i <= 5; i++) {
        push(String(offsets[i]).padStart(10, "0") + " 00000 n \\n");
      }
      push("trailer\\n<< /Size 6 /Root 1 0 R >>\\nstartxref\\n" + xrefOffset + "\\n%%EOF\\n");
      return new Blob(chunks, { type: "application/pdf" });
    }

    function encodeTextPdf(text) {
      const safe = text.replace(/\\r\\n/g, "\\n").replace(/\\r/g, "\\n");
      const wrapLine = (line, maxChars = 90) => {
        if (line.length <= maxChars) return [line];
        const out = [];
        let cur = line;
        while (cur.length > maxChars) {
          let split = cur.lastIndexOf(" ", maxChars);
          if (split <= 0) split = maxChars;
          out.push(cur.slice(0, split));
          cur = cur.slice(split).trimStart();
        }
        out.push(cur);
        return out;
      };
      const lines = [];
      for (const raw of safe.split("\\n")) {
        for (const w of wrapLine(raw)) {
          lines.push(w.replace(/[^\\x20-\\x7E]/g, "?"));
        }
      }
      const perPage = 48;
      const pages = [];
      for (let i = 0; i < Math.max(1, lines.length); i += perPage) {
        pages.push(lines.slice(i, i + perPage));
      }

      const esc = (s) => s.replace(/\\\\/g, "\\\\\\\\").replace(/\\(/g, "\\\\(").replace(/\\)/g, "\\\\)");
      const enc = new TextEncoder();
      const chunks = [];
      const offsets = [0];
      let cursor = 0;
      const push = (data) => {
        const bytes = typeof data === "string" ? enc.encode(data) : data;
        chunks.push(bytes);
        cursor += bytes.length;
      };
      const startObj = (num) => {
        offsets[num] = cursor;
        push(num + " 0 obj\\n");
      };

      push("%PDF-1.4\\n");
      startObj(1);
      push("<< /Type /Catalog /Pages 2 0 R >>\\nendobj\\n");

      const pageIds = pages.map((_, idx) => 4 + idx * 2);
      startObj(2);
      push("<< /Type /Pages /Kids [" + pageIds.map((id) => id + " 0 R").join(" ") + "] /Count " + pages.length + " >>\\nendobj\\n");
      startObj(3);
      push("<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>\\nendobj\\n");

      pages.forEach((pageLines, idx) => {
        const pageObj = 4 + idx * 2;
        const contentObj = 5 + idx * 2;
        startObj(pageObj);
        push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >> /Contents " + contentObj + " 0 R >>\\nendobj\\n");

        let stream = "BT\\n/F1 10 Tf\\n14 TL\\n48 744 Td\\n";
        for (const l of pageLines) {
          stream += "(" + esc(l) + ") Tj T*\\n";
        }
        stream += "ET\\n";
        const sBytes = enc.encode(stream);
        startObj(contentObj);
        push("<< /Length " + sBytes.length + " >>\\nstream\\n");
        push(sBytes);
        push("endstream\\nendobj\\n");
      });

      const totalObjs = 3 + pages.length * 2 + 1;
      const xrefOffset = cursor;
      push("xref\\n0 " + totalObjs + "\\n0000000000 65535 f \\n");
      for (let i = 1; i < totalObjs; i++) {
        push(String(offsets[i]).padStart(10, "0") + " 00000 n \\n");
      }
      push("trailer\\n<< /Size " + totalObjs + " /Root 1 0 R >>\\nstartxref\\n" + xrefOffset + "\\n%%EOF\\n");
      return new Blob(chunks, { type: "application/pdf" });
    }

    // ===== Text & data converters =====
    function parseDelimited(text, delimiter) {
      const rows = [];
      let row = [];
      let field = "";
      let inQuotes = false;
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const next = text[i + 1];
        if (inQuotes) {
          if (ch === '"' && next === '"') {
            field += '"';
            i++;
          } else if (ch === '"') {
            inQuotes = false;
          } else {
            field += ch;
          }
        } else if (ch === '"') {
          inQuotes = true;
        } else if (ch === delimiter) {
          row.push(field);
          field = "";
        } else if (ch === "\\r" && next === "\\n") {
          row.push(field);
          rows.push(row);
          row = [];
          field = "";
          i++;
        } else if (ch === "\\n" || ch === "\\r") {
          row.push(field);
          rows.push(row);
          row = [];
          field = "";
        } else {
          field += ch;
        }
      }
      if (field.length > 0 || row.length > 0) {
        row.push(field);
        rows.push(row);
      }
      return rows.filter((r) => !(r.length === 1 && r[0] === ""));
    }

    function rowsToDelimited(rows, delimiter) {
      return rows
        .map((row) =>
          row
            .map((cell) => {
              const s = cell == null ? "" : typeof cell === "object" ? JSON.stringify(cell) : String(cell);
              if (s.includes(delimiter) || s.includes('"') || s.includes("\\n") || s.includes("\\r")) {
                return '"' + s.replaceAll('"', '""') + '"';
              }
              return s;
            })
            .join(delimiter)
        )
        .join("\\n");
    }

    function rowsToObjects(rows) {
      if (rows.length === 0) return [];
      const headers = rows[0].map((h, i) => (h && h.trim() ? h.trim() : "column_" + (i + 1)));
      return rows.slice(1).map((row) => {
        const obj = {};
        headers.forEach((h, i) => {
          obj[h] = row[i] ?? "";
        });
        return obj;
      });
    }

    function objectsToRows(data) {
      const arr = Array.isArray(data) ? data : [data];
      if (arr.length === 0) return [];
      if (typeof arr[0] !== "object" || arr[0] === null) {
        return [["value"], ...arr.map((v) => [v])];
      }
      const keySet = new Set();
      for (const item of arr) {
        if (item && typeof item === "object") {
          Object.keys(item).forEach((k) => keySet.add(k));
        }
      }
      const headers = Array.from(keySet);
      return [headers, ...arr.map((item) => headers.map((k) => (item && typeof item === "object" ? item[k] ?? "" : "")))];
    }

    function toYaml(value, indent = 0) {
      const pad = "  ".repeat(indent);
      if (value === null || value === undefined) return "null";
      if (typeof value === "number" || typeof value === "boolean") return String(value);
      if (typeof value === "string") {
        if (/[:#\\n\\r"'{}\\[\\],&*!|>%@\`]|^\\s|\\s$/.test(value) || value === "" || /^(true|false|null|\\d+(\\.\\d+)?)$/i.test(value)) {
          return JSON.stringify(value);
        }
        return value;
      }
      if (Array.isArray(value)) {
        if (value.length === 0) return "[]";
        return value
          .map((item) => {
            if (item && typeof item === "object") {
              const nested = toYaml(item, indent + 1);
              return pad + "- " + nested.trimStart();
            }
            return pad + "- " + toYaml(item, indent + 1);
          })
          .join("\\n");
      }
      const keys = Object.keys(value);
      if (keys.length === 0) return "{}";
      return keys
        .map((k) => {
          const v = value[k];
          if (v && typeof v === "object" && ((Array.isArray(v) && v.length > 0) || (!Array.isArray(v) && Object.keys(v).length > 0))) {
            return pad + k + ":\\n" + toYaml(v, indent + 1);
          }
          return pad + k + ": " + toYaml(v, indent + 1);
        })
        .join("\\n");
    }

    function escHtml(s) {
      return String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
    }

    function rowsToHtmlTable(rows) {
      if (rows.length === 0) return "<!DOCTYPE html><html><body><table></table></body></html>";
      const head = "<thead><tr>" + rows[0].map((c) => "<th>" + escHtml(c) + "</th>").join("") + "</tr></thead>";
      const body = "<tbody>" + rows.slice(1).map((r) => "<tr>" + r.map((c) => "<td>" + escHtml(c) + "</td>").join("") + "</tr>").join("\\n") + "</tbody>";
      return "<!DOCTYPE html>\\n<html lang=\\"en\\"><head><meta charset=\\"utf-8\\"><style>body{font-family:system-ui,sans-serif;padding:1.5rem}table{border-collapse:collapse;width:100%}th,td{border:1px solid #d4d4d8;padding:.5rem .75rem;text-align:left}th{background:#f4f4f5}</style></head><body>\\n<table>\\n" + head + "\\n" + body + "\\n</table>\\n</body></html>";
    }

    function rowsToMarkdownTable(rows) {
      if (rows.length === 0) return "";
      const esc = (c) => String(c ?? "").replaceAll("|", "\\\\|").replace(/\\r?\\n/g, " ");
      const header = "| " + rows[0].map(esc).join(" | ") + " |";
      const sep = "| " + rows[0].map(() => "---").join(" | ") + " |";
      const body = rows.slice(1).map((r) => "| " + r.map(esc).join(" | ") + " |");
      return [header, sep, ...body].join("\\n");
    }

    function simpleMarkdownToHtml(md) {
      const lines = md.replace(/\\r\\n/g, "\\n").split("\\n");
      const out = [];
      let inList = false;
      const inline = (s) =>
        escHtml(s)
          .replace(/\\\`([^\\\`]+)\\\`/g, "<code>$1</code>")
          .replace(/\\*\\*([^*]+)\\*\\*/g, "<strong>$1</strong>")
          .replace(/\\*([^*]+)\\*/g, "<em>$1</em>")
          .replace(/\\[([^\\]]+)\\]\\((https?:\\/\\/[^)]+)\\)/g, '<a href="$2">$1</a>');

      for (const line of lines) {
        if (/^[-*]\\s+/.test(line)) {
          if (!inList) { out.push("<ul>"); inList = true; }
          out.push("<li>" + inline(line.replace(/^[-*]\\s+/, "")) + "</li>");
          continue;
        }
        if (inList) { out.push("</ul>"); inList = false; }
        const h = line.match(/^(#{1,6})\\s+(.*)$/);
        if (h) {
          out.push("<h" + h[1].length + ">" + inline(h[2]) + "</h" + h[1].length + ">");
        } else if (line.trim() === "") {
          out.push("");
        } else {
          out.push("<p>" + inline(line) + "</p>");
        }
      }
      if (inList) out.push("</ul>");
      return "<!DOCTYPE html>\\n<html lang=\\"en\\"><head><meta charset=\\"utf-8\\"><style>body{font-family:system-ui,sans-serif;max-width:44rem;margin:2rem auto;padding:0 1rem;line-height:1.6}code{background:#f4f4f5;padding:.1rem .3rem;border-radius:4px}</style></head><body>\\n" + out.join("\\n") + "\\n</body></html>";
    }

    function xmlNodeToJson(node) {
      if (node.nodeType === 3) return node.nodeValue.trim();
      const obj = {};
      if (node.attributes && node.attributes.length > 0) {
        obj["@attributes"] = {};
        for (const attr of node.attributes) obj["@attributes"][attr.name] = attr.value;
      }
      const children = Array.from(node.childNodes).filter((n) => n.nodeType === 1 || (n.nodeType === 3 && n.nodeValue.trim()));
      if (children.length === 1 && children[0].nodeType === 3) {
        const text = children[0].nodeValue.trim();
        return Object.keys(obj).length ? { ...obj, "#text": text } : text;
      }
      for (const child of children) {
        if (child.nodeType === 3) {
          obj["#text"] = (obj["#text"] ? obj["#text"] + " " : "") + child.nodeValue.trim();
        } else {
          const val = xmlNodeToJson(child);
          if (obj[child.nodeName] === undefined) obj[child.nodeName] = val;
          else if (Array.isArray(obj[child.nodeName])) obj[child.nodeName].push(val);
          else obj[child.nodeName] = [obj[child.nodeName], val];
        }
      }
      return obj;
    }

    function htmlToMarkdown(html) {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const walk = (node) => {
        if (node.nodeType === 3) return node.nodeValue;
        if (node.nodeType !== 1) return "";
        const tag = node.tagName.toLowerCase();
        if (tag === "script" || tag === "style") return "";
        const inner = Array.from(node.childNodes).map(walk).join("");
        if (/^h[1-6]$/.test(tag)) return "\\n" + "#".repeat(Number(tag[1])) + " " + inner.trim() + "\\n\\n";
        if (tag === "p" || tag === "div") return inner.trim() + "\\n\\n";
        if (tag === "li") return "- " + inner.trim() + "\\n";
        if (tag === "ul" || tag === "ol") return inner + "\\n";
        if (tag === "strong" || tag === "b") return "**" + inner + "**";
        if (tag === "em" || tag === "i") return "*" + inner + "*";
        if (tag === "code") return "\`" + inner + "\`";
        if (tag === "br") return "\\n";
        if (tag === "a") return "[" + inner + "](" + (node.getAttribute("href") || "") + ")";
        return inner;
      };
      return walk(doc.body).replace(/\\n{3,}/g, "\\n\\n").trim();
    }

    async function convertItem(item) {
      const { file, info, target } = item;
      const outName = getBaseName(file.name) + "." + outputExtension(target);

      if (info.kind === "image") {
        const quality = Math.min(1, Math.max(0.1, Number(imgQuality.value || 88) / 100));
        const maxW = Number(imgMaxWidth.value) > 0 ? Number(imgMaxWidth.value) : null;
        const fillBg = ["jpg", "bmp", "pdf"].includes(target) ? imgBg.value : null;
        const canvas = await loadImageToCanvas(file, maxW, fillBg);

        if (target === "png") return { blob: await canvasToBlob(canvas, "image/png"), name: outName };
        if (target === "jpg") return { blob: await canvasToBlob(canvas, "image/jpeg", quality), name: outName };
        if (target === "webp") return { blob: await canvasToBlob(canvas, "image/webp", quality), name: outName };
        if (target === "bmp") return { blob: encodeBmpFromCanvas(canvas), name: outName };
        if (target === "ico") return { blob: await encodeIcoFromCanvas(canvas), name: outName };
        if (target === "pdf") {
          const jpg = await canvasToBlob(canvas, "image/jpeg", quality);
          const jpgBytes = new Uint8Array(await jpg.arrayBuffer());
          return { blob: encodeJpegPdf(jpgBytes, canvas.width, canvas.height), name: outName };
        }
      }

      const text = await file.text();

      if (info.kind === "json") {
        const data = JSON.parse(text);
        if (target === "json") return { blob: new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }), name: outName };
        if (target === "json-min") return { blob: new Blob([JSON.stringify(data)], { type: "application/json" }), name: outName };
        if (target === "csv") return { blob: new Blob([rowsToDelimited(objectsToRows(data), ",")], { type: "text/csv" }), name: outName };
        if (target === "tsv") return { blob: new Blob([rowsToDelimited(objectsToRows(data), "\\t")], { type: "text/tab-separated-values" }), name: outName };
        if (target === "yaml") return { blob: new Blob([toYaml(data) + "\\n"], { type: "application/yaml" }), name: outName };
        if (target === "txt") return { blob: new Blob([JSON.stringify(data, null, 2)], { type: "text/plain" }), name: outName };
      }

      if (info.kind === "csv" || info.kind === "tsv") {
        const delim = info.kind === "csv" ? "," : "\\t";
        const rows = parseDelimited(text, delim);
        if (target === "json") return { blob: new Blob([JSON.stringify(rowsToObjects(rows), null, 2)], { type: "application/json" }), name: outName };
        if (target === "csv") return { blob: new Blob([rowsToDelimited(rows, ",")], { type: "text/csv" }), name: outName };
        if (target === "tsv") return { blob: new Blob([rowsToDelimited(rows, "\\t")], { type: "text/tab-separated-values" }), name: outName };
        if (target === "html") return { blob: new Blob([rowsToHtmlTable(rows)], { type: "text/html" }), name: outName };
        if (target === "md") return { blob: new Blob([rowsToMarkdownTable(rows)], { type: "text/markdown" }), name: outName };
        if (target === "txt") return { blob: new Blob([rowsToDelimited(rows, "  ")], { type: "text/plain" }), name: outName };
      }

      if (info.kind === "markdown") {
        if (target === "html") return { blob: new Blob([simpleMarkdownToHtml(text)], { type: "text/html" }), name: outName };
        if (target === "txt") {
          const doc = new DOMParser().parseFromString(simpleMarkdownToHtml(text), "text/html");
          return { blob: new Blob([doc.body.textContent.trim()], { type: "text/plain" }), name: outName };
        }
        if (target === "pdf") return { blob: encodeTextPdf(text), name: outName };
      }

      if (info.kind === "html") {
        const doc = new DOMParser().parseFromString(text, "text/html");
        if (target === "txt") return { blob: new Blob([(doc.body.textContent || "").trim()], { type: "text/plain" }), name: outName };
        if (target === "md") return { blob: new Blob([htmlToMarkdown(text)], { type: "text/markdown" }), name: outName };
        if (target === "pdf") return { blob: encodeTextPdf((doc.body.textContent || "").trim()), name: outName };
      }

      if (info.kind === "xml") {
        const doc = new DOMParser().parseFromString(text, "application/xml");
        const err = doc.querySelector("parsererror");
        if (err) throw new Error("Invalid XML");
        if (target === "json") {
          const root = { [doc.documentElement.nodeName]: xmlNodeToJson(doc.documentElement) };
          return { blob: new Blob([JSON.stringify(root, null, 2)], { type: "application/json" }), name: outName };
        }
        if (target === "txt") return { blob: new Blob([(doc.documentElement.textContent || "").trim()], { type: "text/plain" }), name: outName };
      }

      if (info.kind === "text") {
        if (target === "txt") return { blob: new Blob([text], { type: "text/plain" }), name: outName };
        if (target === "html") return { blob: new Blob(["<!DOCTYPE html>\\n<html lang=\\"en\\"><head><meta charset=\\"utf-8\\"></head><body><pre>" + escHtml(text) + "</pre></body></html>"], { type: "text/html" }), name: outName };
        if (target === "json") return { blob: new Blob([JSON.stringify(text.split(/\\r?\\n/), null, 2)], { type: "application/json" }), name: outName };
        if (target === "pdf") return { blob: encodeTextPdf(text), name: outName };
      }

      throw new Error("Conversion not supported.");
    }

    convertBtn.addEventListener("click", async () => {
      const queue = state.items.filter((i) => i.info.targets.length > 0);
      if (queue.length === 0) return;

      convertBtn.disabled = true;
      progressWrap.hidden = false;
      progressBar.max = queue.length;
      progressBar.value = 0;

      let okCount = 0;
      let errCount = 0;

      for (let idx = 0; idx < queue.length; idx++) {
        const item = queue[idx];
        item.status = "converting";
        item.error = "";
        render();
        try {
          const res = await convertItem(item);
          revokeItemUrl(item);
          item.resultBlob = res.blob;
          item.resultName = res.name;
          item.resultUrl = URL.createObjectURL(res.blob);
          item.status = "done";
          okCount++;
        } catch (err) {
          item.status = "error";
          item.error = err?.message || "Conversion failed";
          errCount++;
        }
        progressBar.value = idx + 1;
        progressText.textContent = (idx + 1) + " / " + queue.length;
        render();
      }

      convertBtn.disabled = false;
      statusLine.textContent =
        "Done: " + okCount + " converted" + (errCount ? ", " + errCount + " failed." : ".");
    });

    // ===== Zero-dependency ZIP writer (STORE mode + CRC32) =====
    const CRC_TABLE = (() => {
      const t = new Uint32Array(256);
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        t[n] = c >>> 0;
      }
      return t;
    })();

    function crc32(bytes) {
      let c = 0xffffffff;
      for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
      return (c ^ 0xffffffff) >>> 0;
    }

    async function buildZip(entries) {
      const enc = new TextEncoder();
      const parts = [];
      const central = [];
      let offset = 0;
      const usedNames = new Map();

      for (const entry of entries) {
        let name = entry.name;
        const count = usedNames.get(name) || 0;
        usedNames.set(name, count + 1);
        if (count > 0) {
          name = getBaseName(name) + " (" + count + ")." + getExt(name);
        }
        const nameBytes = enc.encode(name);
        const dataBytes = new Uint8Array(await entry.blob.arrayBuffer());
        const crc = crc32(dataBytes);

        const local = new ArrayBuffer(30 + nameBytes.length);
        const lv = new DataView(local);
        lv.setUint32(0, 0x04034b50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0x0800, true); // UTF-8
        lv.setUint16(8, 0, true); // STORE
        lv.setUint32(14, crc, true);
        lv.setUint32(18, dataBytes.length, true);
        lv.setUint32(22, dataBytes.length, true);
        lv.setUint16(26, nameBytes.length, true);
        new Uint8Array(local, 30).set(nameBytes);

        parts.push(new Uint8Array(local), dataBytes);

        const cd = new ArrayBuffer(46 + nameBytes.length);
        const cv = new DataView(cd);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint16(10, 0, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, dataBytes.length, true);
        cv.setUint32(24, dataBytes.length, true);
        cv.setUint16(28, nameBytes.length, true);
        cv.setUint32(42, offset, true);
        new Uint8Array(cd, 46).set(nameBytes);
        central.push(new Uint8Array(cd));

        offset += 30 + nameBytes.length + dataBytes.length;
      }

      const cdSize = central.reduce((sum, a) => sum + a.length, 0);
      const eocd = new ArrayBuffer(22);
      const ev = new DataView(eocd);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(8, entries.length, true);
      ev.setUint16(10, entries.length, true);
      ev.setUint32(12, cdSize, true);
      ev.setUint32(16, offset, true);

      return new Blob([...parts, ...central, new Uint8Array(eocd)], { type: "application/zip" });
    }

    zipBtn.addEventListener("click", async () => {
      const done = state.items.filter((i) => i.status === "done" && i.resultBlob);
      if (done.length === 0) return;
      zipBtn.disabled = true;
      try {
        const zipBlob = await buildZip(done.map((i) => ({ name: i.resultName, blob: i.resultBlob })));
        const url = URL.createObjectURL(zipBlob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "converted-files.zip";
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
      } finally {
        zipBtn.disabled = false;
      }
    });
  </script>
</body>
</html>`;
