export const PAINT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="noindex, nofollow">
  <title>Paint | dk3zhang.com</title>
  <style>
    :root {
      --bg-light: #f3f4f6;
      --bg-dark: #111214;
      --surface-light: #ffffff;
      --surface-dark: #1b1d22;
      --surface-2-light: #f9fafb;
      --surface-2-dark: #23262d;
      --text-light: #18181b;
      --text-dark: #f4f4f5;
      --muted-light: #52525b;
      --muted-dark: #a1a1aa;
      --border-light: #d4d4d8;
      --border-dark: #323640;
      --accent-light: #007864;
      --accent-dark: #72d8bc;
      --accent-soft-light: #e6f6f2;
      --accent-soft-dark: #142c27;
      --stage-light: #e5e7eb;
      --stage-dark: #0d0e11;

      --bg: var(--bg-light);
      --surface: var(--surface-light);
      --surface-2: var(--surface-2-light);
      --text: var(--text-light);
      --muted: var(--muted-light);
      --border: var(--border-light);
      --accent: var(--accent-light);
      --accent-soft: var(--accent-soft-light);
      --stage: var(--stage-light);

      color-scheme: light dark;
    }

    @media (prefers-color-scheme: dark) {
      :root {
        --bg: var(--bg-dark);
        --surface: var(--surface-dark);
        --surface-2: var(--surface-2-dark);
        --text: var(--text-dark);
        --muted: var(--muted-dark);
        --border: var(--border-dark);
        --accent: var(--accent-dark);
        --accent-soft: var(--accent-soft-dark);
        --stage: var(--stage-dark);
      }
    }

    @supports (color: light-dark(white, black)) {
      :root {
        --bg: light-dark(var(--bg-light), var(--bg-dark));
        --surface: light-dark(var(--surface-light), var(--surface-dark));
        --surface-2: light-dark(var(--surface-2-light), var(--surface-2-dark));
        --text: light-dark(var(--text-light), var(--text-dark));
        --muted: light-dark(var(--muted-light), var(--muted-dark));
        --border: light-dark(var(--border-light), var(--border-dark));
        --accent: light-dark(var(--accent-light), var(--accent-dark));
        --accent-soft: light-dark(var(--accent-soft-light), var(--accent-soft-dark));
        --stage: light-dark(var(--stage-light), var(--stage-dark));
      }
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      height: 100dvh;
      display: flex;
      flex-direction: column;
      background: var(--bg);
      color: var(--text);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 0.875rem;
      overflow: hidden;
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

    header.toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 0.75rem;
      padding: 0.5rem 0.75rem;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      z-index: 10;
    }

    .group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem;
      padding-inline-end: 0.75rem;
      border-inline-end: 1px solid var(--border);
    }

    .group:last-child {
      padding-inline-end: 0;
      border-inline-end: 0;
    }

    .brand {
      font-weight: 700;
      font-size: 0.95rem;
      letter-spacing: -0.01em;
      padding-inline-end: 0.25rem;
      user-select: none;
    }

    button {
      font: inherit;
      font-size: 0.8125rem;
      font-weight: 500;
      min-height: 36px;
      padding: 0.25rem 0.6rem;
      border-radius: 0.45rem;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      white-space: nowrap;
    }

    button:hover:not(:disabled) {
      border-color: var(--accent);
    }

    button:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    button[aria-pressed="true"] {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--accent);
      font-weight: 600;
    }

    .select-combo {
      position: relative;
      display: inline-flex;
    }

    .select-combo > button:first-child {
      border-start-end-radius: 0;
      border-end-end-radius: 0;
      border-inline-end-width: 0;
    }

    .select-combo > button.combo-arrow {
      border-start-start-radius: 0;
      border-end-start-radius: 0;
      padding-inline: 0.4rem;
    }

    .select-menu {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      min-width: 140px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 0.5rem;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
      padding: 0.25rem;
      display: flex;
      flex-direction: column;
      gap: 2px;
      z-index: 30;
    }

    .select-menu button {
      width: 100%;
      justify-content: space-between;
      border: 0;
      background: transparent;
      text-align: left;
      min-height: 34px;
      padding: 0.25rem 0.6rem;
    }

    .select-menu button:hover:not(:disabled) {
      background: var(--surface-2);
    }

    .select-menu button[aria-checked="true"] {
      background: var(--accent-soft);
      color: var(--accent);
      font-weight: 600;
    }

    .menu-key {
      color: var(--muted);
      font-size: 0.72rem;
      font-weight: 500;
    }

    button.primary {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
      font-weight: 600;
    }

    @media (prefers-color-scheme: dark) {
      button.primary {
        color: #091d18;
      }
    }

    button.primary:hover:not(:disabled) {
      filter: brightness(1.06);
    }

    :where(button, input):focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }

    .color-controls {
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }

    input[type="color"] {
      width: 36px;
      height: 36px;
      padding: 2px;
      border: 1px solid var(--border);
      border-radius: 0.45rem;
      background: var(--surface-2);
      cursor: pointer;
    }

    .swatches {
      display: flex;
      flex-wrap: wrap;
      gap: 3px;
      max-width: 196px;
    }

    .swatch {
      width: 20px;
      height: 20px;
      min-height: 20px;
      padding: 0;
      border-radius: 4px;
      border: 1px solid color-mix(in srgb, var(--text) 25%, transparent);
    }

    .swatch[aria-pressed="true"] {
      outline: 2px solid var(--accent);
      outline-offset: 1px;
    }

    .size-control {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: var(--muted);
      font-size: 0.8125rem;
    }

    .size-control input[type="range"] {
      width: 88px;
      accent-color: var(--accent);
    }

    .fill-toggle {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      font-size: 0.8125rem;
      cursor: pointer;
      user-select: none;
    }

    .fill-toggle input[type="checkbox"] {
      accent-color: var(--accent);
      width: 16px;
      height: 16px;
      margin: 0;
    }

    .dim-inputs {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      color: var(--muted);
      font-size: 0.8125rem;
    }

    .dim-inputs input[type="number"] {
      width: 66px;
      min-height: 36px;
      padding: 0.2rem 0.4rem;
      border: 1px solid var(--border);
      border-radius: 0.4rem;
      background: var(--surface-2);
      color: var(--text);
      font: inherit;
      font-size: 0.8125rem;
    }

    main.stage {
      flex: 1;
      overflow: auto;
      background: var(--stage);
      display: flex;
      align-items: flex-start;
      justify-content: flex-start;
      padding: 1.25rem;
      position: relative;
    }

    main.stage.drag-over::after {
      content: "Drop image to place on canvas";
      position: fixed;
      inset: 0;
      background: color-mix(in srgb, var(--accent) 18%, transparent);
      border: 3px dashed var(--accent);
      display: grid;
      place-items: center;
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text);
      pointer-events: none;
      z-index: 50;
    }

    .canvas-frame {
      position: relative;
      margin: auto;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.16);
      background: #ffffff;
      line-height: 0;
      flex-shrink: 0;
    }

    canvas#canvas {
      display: block;
      background: #ffffff;
      touch-action: none;
      cursor: crosshair;
      max-width: none;
    }

    canvas#canvas.tool-eyedropper {
      cursor: cell;
    }

    canvas#canvas.tool-text {
      cursor: text;
    }

    .marquee-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 4;
    }

    .selection-overlay {
      position: absolute;
      border: 2px dashed var(--accent);
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.85);
      cursor: move;
      touch-action: none;
      z-index: 6;
      user-select: none;
    }

    .selection-overlay canvas {
      display: block;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }

    .handle {
      position: absolute;
      width: 12px;
      height: 12px;
      background: #ffffff;
      border: 2px solid var(--accent);
      border-radius: 2px;
      touch-action: none;
      z-index: 7;
    }

    .handle.nw { left: -6px; top: -6px; cursor: nwse-resize; }
    .handle.ne { right: -6px; top: -6px; cursor: nesw-resize; }
    .handle.sw { left: -6px; bottom: -6px; cursor: nesw-resize; }
    .handle.se { right: -6px; bottom: -6px; cursor: nwse-resize; }

    .text-overlay {
      position: absolute;
      min-width: 120px;
      padding: 2px 4px;
      margin: 0;
      border: 1px dashed var(--accent);
      background: rgba(255, 255, 255, 0.9);
      color: #000000;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      line-height: 1.2;
      outline: none;
      z-index: 8;
    }

    footer.statusbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem 1rem;
      padding: 0.35rem 0.75rem;
      background: var(--surface);
      border-top: 1px solid var(--border);
      color: var(--muted);
      font-size: 0.75rem;
    }

    .status-items {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem 1.25rem;
      align-items: center;
    }

    .toast {
      color: var(--accent);
      font-weight: 600;
    }

    .toast.error {
      color: #dc2626;
    }

    [hidden] {
      display: none !important;
    }

    @media (pointer: coarse) {
      button {
        min-height: 44px;
        padding: 0.35rem 0.7rem;
      }
      .swatch {
        width: 24px;
        height: 24px;
        min-height: 24px;
      }
      .dim-inputs input[type="number"] {
        min-height: 44px;
      }
      .handle {
        width: 18px;
        height: 18px;
      }
      .handle.nw { left: -9px; top: -9px; }
      .handle.ne { right: -9px; top: -9px; }
      .handle.sw { left: -9px; bottom: -9px; }
      .handle.se { right: -9px; bottom: -9px; }
    }
  </style>
</head>
<body>
  <header class="toolbar" aria-label="Drawing toolbar">
    <div class="group">
      <span class="brand">Paint</span>
    </div>

    <div class="group" role="toolbar" aria-label="Tools">
      <div class="select-combo" id="select-combo">
        <button type="button" id="select-tool-btn" aria-pressed="false" title="Select &amp; Move (S / F)">Select</button>
        <button type="button" id="select-menu-btn" class="combo-arrow" aria-haspopup="menu" aria-expanded="false" aria-controls="select-menu" aria-label="Choose selection shape">▾</button>
        <div id="select-menu" class="select-menu" role="menu" aria-label="Selection shape" hidden>
          <button type="button" role="menuitemradio" data-select-mode="select" aria-checked="true">
            <span>Rectangle</span><span class="menu-key">S</span>
          </button>
          <button type="button" role="menuitemradio" data-select-mode="lasso" aria-checked="false">
            <span>Custom</span><span class="menu-key">F</span>
          </button>
        </div>
      </div>
      <button type="button" data-tool="brush" aria-pressed="true" title="Brush (B)">Brush</button>
      <button type="button" data-tool="eraser" aria-pressed="false" title="Eraser (E)">Eraser</button>
      <div class="select-combo" id="shape-combo">
        <button type="button" id="shape-tool-btn" aria-pressed="false" title="Line (L)">Line</button>
        <button type="button" id="shape-menu-btn" class="combo-arrow" aria-haspopup="menu" aria-expanded="false" aria-controls="shape-menu" aria-label="Choose shape">▾</button>
        <div id="shape-menu" class="select-menu" role="menu" aria-label="Shapes" hidden>
          <button type="button" role="menuitemradio" data-shape-mode="line" aria-checked="true">
            <span>Line</span><span class="menu-key">L</span>
          </button>
          <button type="button" role="menuitemradio" data-shape-mode="rect" aria-checked="false">
            <span>Rectangle</span><span class="menu-key">R</span>
          </button>
          <button type="button" role="menuitemradio" data-shape-mode="ellipse" aria-checked="false">
            <span>Ellipse</span><span class="menu-key">O</span>
          </button>
        </div>
      </div>
      <button type="button" data-tool="fill" aria-pressed="false" title="Fill Bucket (G)">Fill</button>
      <button type="button" data-tool="text" aria-pressed="false" title="Text (T)">Text</button>
      <button type="button" data-tool="eyedropper" aria-pressed="false" title="Color Picker (I)">Pick</button>
    </div>

    <div class="group" id="selection-actions" hidden>
      <button type="button" id="commit-sel-btn" class="primary" title="Flatten selection onto canvas (Enter)">Apply</button>
      <button type="button" id="cancel-sel-btn" title="Cancel selection (Esc)">Cancel</button>
    </div>

    <div class="group color-controls">
      <label for="color-picker" class="visually-hidden">Color</label>
      <input type="color" id="color-picker" value="#18181b" title="Custom color">
      <div class="swatches" id="swatches" aria-label="Color palette"></div>
    </div>

    <div class="group">
      <label class="size-control" for="size-slider">
        <span>Size</span>
        <input type="range" id="size-slider" min="1" max="60" value="4">
        <span id="size-value" style="min-width: 2.2em; text-align: right;">4px</span>
      </label>
      <label class="fill-toggle" for="fill-shape">
        <input type="checkbox" id="fill-shape">
        <span>Fill</span>
      </label>
    </div>

    <div class="group">
      <button type="button" id="undo-btn" disabled title="Undo (Ctrl/Cmd+Z)">Undo</button>
      <button type="button" id="redo-btn" disabled title="Redo (Ctrl/Cmd+Shift+Z)">Redo</button>
      <button type="button" id="clear-btn" title="Clear canvas">Clear</button>
    </div>

    <div class="group dim-inputs">
      <label for="canvas-w" class="visually-hidden">Canvas width</label>
      <input type="number" id="canvas-w" min="100" max="3000" step="10" value="1000" aria-label="Width">
      <span aria-hidden="true">×</span>
      <label for="canvas-h" class="visually-hidden">Canvas height</label>
      <input type="number" id="canvas-h" min="100" max="3000" step="10" value="640" aria-label="Height">
      <button type="button" id="resize-btn" title="Resize canvas">Resize</button>
    </div>

    <div class="group">
      <button type="button" id="paste-btn" title="Paste image from clipboard (Ctrl/Cmd+V)">Paste</button>
      <button type="button" id="open-btn" title="Open image file">Open</button>
      <input type="file" id="file-input" accept="image/*" hidden>
      <button type="button" id="copy-btn" title="Copy drawing as PNG">Copy PNG</button>
      <button type="button" id="save-btn" class="primary" title="Save as PNG (Ctrl/Cmd+S)">Save PNG</button>
    </div>
  </header>

  <main class="stage" id="stage" aria-label="Canvas workspace">
    <div class="canvas-frame" id="canvas-frame">
      <canvas id="canvas" width="1000" height="640" aria-label="Drawing canvas"></canvas>
      <svg id="marquee-svg" class="marquee-svg" aria-hidden="true"></svg>
    </div>
  </main>

  <footer class="statusbar">
    <div class="status-items">
      <span id="status-dims">1000 × 640</span>
      <span id="status-coords">—</span>
      <span id="status-hint">Tip: Paste (Ctrl/Cmd+V) or drop images to place &amp; drag · Enter applies · Esc cancels</span>
    </div>
    <span id="toast" class="toast" role="status" aria-live="polite"></span>
  </footer>

  <script>
    const PALETTE = [
      "#000000", "#52525b", "#a1a1aa", "#ffffff",
      "#dc2626", "#ea580c", "#facc15", "#16a34a",
      "#007864", "#2563eb", "#7c3aed", "#ec4899",
      "#78350f", "#0ea5e9", "#84cc16", "#f97316",
    ];
    const MAX_HISTORY = 20;
    const MAX_AUTO_CANVAS = 2000;

    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const stage = document.getElementById("stage");
    const frame = document.getElementById("canvas-frame");
    const marqueeSvg = document.getElementById("marquee-svg");
    const colorPicker = document.getElementById("color-picker");
    const swatchesEl = document.getElementById("swatches");
    const sizeSlider = document.getElementById("size-slider");
    const sizeValue = document.getElementById("size-value");
    const fillShapeEl = document.getElementById("fill-shape");
    const selectionActions = document.getElementById("selection-actions");
    const commitSelBtn = document.getElementById("commit-sel-btn");
    const cancelSelBtn = document.getElementById("cancel-sel-btn");
    const undoBtn = document.getElementById("undo-btn");
    const redoBtn = document.getElementById("redo-btn");
    const clearBtn = document.getElementById("clear-btn");
    const widthInput = document.getElementById("canvas-w");
    const heightInput = document.getElementById("canvas-h");
    const resizeBtn = document.getElementById("resize-btn");
    const pasteBtn = document.getElementById("paste-btn");
    const openBtn = document.getElementById("open-btn");
    const fileInput = document.getElementById("file-input");
    const copyBtn = document.getElementById("copy-btn");
    const saveBtn = document.getElementById("save-btn");
    const statusDims = document.getElementById("status-dims");
    const statusCoords = document.getElementById("status-coords");
    const toastEl = document.getElementById("toast");
    const toolButtons = Array.from(document.querySelectorAll("[data-tool]"));
    const selectToolBtn = document.getElementById("select-tool-btn");
    const selectMenuBtn = document.getElementById("select-menu-btn");
    const selectMenu = document.getElementById("select-menu");
    const selectModeButtons = Array.from(document.querySelectorAll("[data-select-mode]"));
    const shapeToolBtn = document.getElementById("shape-tool-btn");
    const shapeMenuBtn = document.getElementById("shape-menu-btn");
    const shapeMenu = document.getElementById("shape-menu");
    const shapeModeButtons = Array.from(document.querySelectorAll("[data-shape-mode]"));

    let activeTool = "brush";
    let selectMode = "select";
    let shapeMode = "line";
    let activeColor = "#18181b";
    let brushSize = 4;
    let isDrawing = false;
    let startX = 0;
    let startY = 0;
    let snapshotBeforeShape = null;
    let lassoPoints = [];
    let hasEdited = false;
    let activeTextInput = null;
    let toastTimer = null;

    // Active floating selection: { x, y, w, h, canvas, el, baseBefore, hadEdited }
    let activeSelection = null;
    let dragState = null;

    const history = [];
    let historyIndex = -1;

    function showToast(msg, isError = false) {
      toastEl.textContent = msg;
      toastEl.className = isError ? "toast error" : "toast";
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.textContent = "";
      }, 2800);
    }

    function setCanvasDimensions(w, h) {
      canvas.width = w;
      canvas.height = h;
      widthInput.value = w;
      heightInput.value = h;
      statusDims.textContent = w + " × " + h;
      marqueeSvg.setAttribute("viewBox", "0 0 " + w + " " + h);
    }

    function fillWhite(w = canvas.width, h = canvas.height) {
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    function updateHistoryButtons() {
      undoBtn.disabled = historyIndex <= 0 && !activeSelection;
      redoBtn.disabled = historyIndex >= history.length - 1;
    }

    function pushHistory() {
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
      if (historyIndex < history.length - 1) {
        history.splice(historyIndex + 1);
      }
      history.push({ width: canvas.width, height: canvas.height, data: img });
      if (history.length > MAX_HISTORY) {
        history.shift();
      } else {
        historyIndex++;
      }
      updateHistoryButtons();
    }

    function restoreHistoryEntry(entry) {
      if (canvas.width !== entry.width || canvas.height !== entry.height) {
        setCanvasDimensions(entry.width, entry.height);
      }
      ctx.putImageData(entry.data, 0, 0);
      updateHistoryButtons();
    }

    function clearMarquee() {
      marqueeSvg.innerHTML = "";
    }

    function updateSelectionOverlayStyle() {
      if (!activeSelection) return;
      const el = activeSelection.el;
      el.style.left = (activeSelection.x / canvas.width) * 100 + "%";
      el.style.top = (activeSelection.y / canvas.height) * 100 + "%";
      el.style.width = (activeSelection.w / canvas.width) * 100 + "%";
      el.style.height = (activeSelection.h / canvas.height) * 100 + "%";
    }

    function destroySelectionOverlay() {
      if (!activeSelection) return;
      activeSelection.el.remove();
      activeSelection = null;
      dragState = null;
      selectionActions.hidden = true;
      updateHistoryButtons();
    }

    function commitSelection({ silent = false } = {}) {
      if (!activeSelection) return false;
      const sel = activeSelection;
      ctx.drawImage(sel.canvas, sel.x, sel.y, sel.w, sel.h);
      destroySelectionOverlay();
      hasEdited = true;
      pushHistory();
      if (!silent) showToast("Selection applied");
      return true;
    }

    function cancelSelection({ silent = false } = {}) {
      if (!activeSelection) return false;
      const sel = activeSelection;
      if (sel.baseBefore) {
        restoreHistoryEntry(sel.baseBefore);
      }
      hasEdited = sel.hadEdited;
      destroySelectionOverlay();
      if (!silent) showToast("Selection canceled");
      return true;
    }

    function deleteSelection() {
      if (!activeSelection) return false;
      const wasPaste = activeSelection.isPaste;
      destroySelectionOverlay();
      if (!wasPaste) {
        hasEdited = true;
        pushHistory();
      }
      showToast("Selection deleted");
      return true;
    }

    function createFloatingSelection({ x, y, w, h, contentCanvas, baseBefore, hadEdited, isPaste = false }) {
      const el = document.createElement("div");
      el.className = "selection-overlay";
      el.setAttribute("aria-label", "Active selection — drag to move, corners to resize");

      contentCanvas.style.width = "100%";
      contentCanvas.style.height = "100%";
      el.appendChild(contentCanvas);

      for (const dir of ["nw", "ne", "sw", "se"]) {
        const handle = document.createElement("div");
        handle.className = "handle " + dir;
        handle.dataset.dir = dir;
        handle.addEventListener("pointerdown", (e) => startSelectionResize(e, dir));
        el.appendChild(handle);
      }

      el.addEventListener("pointerdown", startSelectionMove);
      frame.appendChild(el);

      activeSelection = {
        x,
        y,
        w,
        h,
        canvas: contentCanvas,
        el,
        baseBefore,
        hadEdited,
        isPaste,
      };
      selectionActions.hidden = false;
      updateSelectionOverlayStyle();
      updateHistoryButtons();
    }

    function startSelectionMove(e) {
      if (!activeSelection) return;
      if (e.target.classList.contains("handle")) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      e.stopPropagation();

      const coords = getCanvasCoords(e);
      dragState = {
        mode: "move",
        startX: coords.x,
        startY: coords.y,
        origX: activeSelection.x,
        origY: activeSelection.y,
      };
      activeSelection.el.setPointerCapture(e.pointerId);
    }

    function startSelectionResize(e, dir) {
      if (!activeSelection) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      e.stopPropagation();

      const coords = getCanvasCoords(e);
      dragState = {
        mode: "resize",
        dir,
        startX: coords.x,
        startY: coords.y,
        origX: activeSelection.x,
        origY: activeSelection.y,
        origW: activeSelection.w,
        origH: activeSelection.h,
      };
      e.target.setPointerCapture(e.pointerId);
    }

    document.addEventListener("pointermove", (e) => {
      if (!dragState || !activeSelection) return;
      const coords = getCanvasCoords(e);
      const dx = coords.x - dragState.startX;
      const dy = coords.y - dragState.startY;

      if (dragState.mode === "move") {
        activeSelection.x = Math.round(dragState.origX + dx);
        activeSelection.y = Math.round(dragState.origY + dy);
        updateSelectionOverlayStyle();
        return;
      }

      const minSize = 10;
      const aspect = dragState.origW / dragState.origH;
      let { origX: x, origY: y, origW: w, origH: h, dir } = dragState;

      let newW = dir.includes("e") ? w + dx : w - dx;
      let newH = dir.includes("s") ? h + dy : h - dy;

      if (e.shiftKey && aspect > 0) {
        if (Math.abs(dx) >= Math.abs(dy)) {
          newH = newW / aspect;
        } else {
          newW = newH * aspect;
        }
      }

      newW = Math.max(minSize, Math.round(newW));
      newH = Math.max(minSize, Math.round(newH));

      const newX = dir.includes("w") ? Math.round(x + (w - newW)) : x;
      const newY = dir.includes("n") ? Math.round(y + (h - newH)) : y;

      activeSelection.x = newX;
      activeSelection.y = newY;
      activeSelection.w = newW;
      activeSelection.h = newH;
      updateSelectionOverlayStyle();
    });

    document.addEventListener("pointerup", () => {
      dragState = null;
    });

    document.addEventListener("pointercancel", () => {
      dragState = null;
    });

    function undo() {
      commitActiveText();
      if (activeSelection) {
        cancelSelection();
        return;
      }
      if (historyIndex <= 0) return;
      historyIndex--;
      restoreHistoryEntry(history[historyIndex]);
    }

    function redo() {
      commitActiveText();
      commitSelection({ silent: true });
      if (historyIndex >= history.length - 1) return;
      historyIndex++;
      restoreHistoryEntry(history[historyIndex]);
    }

    function closeSelectMenu() {
      selectMenu.hidden = true;
      selectMenuBtn.setAttribute("aria-expanded", "false");
    }

    function closeShapeMenu() {
      shapeMenu.hidden = true;
      shapeMenuBtn.setAttribute("aria-expanded", "false");
    }

    function updateSelectControls() {
      const isSelectActive = activeTool === "select" || activeTool === "lasso";
      selectToolBtn.setAttribute("aria-pressed", String(isSelectActive));
      selectMenuBtn.setAttribute("aria-pressed", String(isSelectActive));
      selectToolBtn.textContent = selectMode === "lasso" ? "Custom" : "Select";
      selectToolBtn.title = selectMode === "lasso" ? "Custom Select & Move (F)" : "Rectangle Select & Move (S)";
      for (const btn of selectModeButtons) {
        btn.setAttribute("aria-checked", String(btn.dataset.selectMode === selectMode));
      }
    }

    function updateShapeControls() {
      const isShapeActive = activeTool === "line" || activeTool === "rect" || activeTool === "ellipse";
      const labels = { line: "Line", rect: "Rect", ellipse: "Ellipse" };
      const titles = { line: "Line (L)", rect: "Rectangle (R)", ellipse: "Ellipse (O)" };
      shapeToolBtn.setAttribute("aria-pressed", String(isShapeActive));
      shapeMenuBtn.setAttribute("aria-pressed", String(isShapeActive));
      shapeToolBtn.textContent = labels[shapeMode];
      shapeToolBtn.title = titles[shapeMode];
      for (const btn of shapeModeButtons) {
        btn.setAttribute("aria-checked", String(btn.dataset.shapeMode === shapeMode));
      }
    }

    function setTool(tool) {
      commitActiveText();
      if (tool === "select" || tool === "lasso") {
        selectMode = tool;
      } else if (tool === "line" || tool === "rect" || tool === "ellipse") {
        shapeMode = tool;
      }
      if (activeSelection && tool !== activeTool) {
        commitSelection({ silent: true });
      }
      activeTool = tool;
      for (const btn of toolButtons) {
        btn.setAttribute("aria-pressed", String(btn.dataset.tool === tool));
      }
      updateSelectControls();
      updateShapeControls();
      canvas.classList.toggle("tool-eyedropper", tool === "eyedropper");
      canvas.classList.toggle("tool-text", tool === "text");
    }

    function setColor(hex) {
      activeColor = hex.toLowerCase();
      colorPicker.value = activeColor;
      for (const sw of swatchesEl.querySelectorAll(".swatch")) {
        sw.setAttribute("aria-pressed", String(sw.dataset.color === activeColor));
      }
    }

    function buildSwatches() {
      for (const hex of PALETTE) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "swatch";
        btn.dataset.color = hex;
        btn.style.backgroundColor = hex;
        btn.title = hex;
        btn.setAttribute("aria-label", "Color " + hex);
        btn.setAttribute("aria-pressed", String(hex === activeColor));
        btn.addEventListener("click", () => setColor(hex));
        swatchesEl.appendChild(btn);
      }
    }

    function getCanvasCoords(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY,
      };
    }

    function hexToRgba(hex) {
      const clean = hex.replace("#", "");
      return [
        Number.parseInt(clean.slice(0, 2), 16),
        Number.parseInt(clean.slice(2, 4), 16),
        Number.parseInt(clean.slice(4, 6), 16),
        255,
      ];
    }

    function rgbToHex(r, g, b) {
      return (
        "#" +
        [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")
      );
    }

    function floodFill(startXInt, startYInt, fillHex, tolerance = 24) {
      const w = canvas.width;
      const h = canvas.height;
      if (startXInt < 0 || startYInt < 0 || startXInt >= w || startYInt >= h) return;

      const img = ctx.getImageData(0, 0, w, h);
      const data = img.data;
      const startIdx = (startYInt * w + startXInt) * 4;
      const targetR = data[startIdx];
      const targetG = data[startIdx + 1];
      const targetB = data[startIdx + 2];
      const [fillR, fillG, fillB, fillA] = hexToRgba(fillHex);

      if (
        Math.abs(targetR - fillR) <= 1 &&
        Math.abs(targetG - fillG) <= 1 &&
        Math.abs(targetB - fillB) <= 1
      ) {
        return;
      }

      const visited = new Uint8Array(w * h);
      const stack = [startXInt, startYInt];

      function matches(idx) {
        return (
          Math.abs(data[idx] - targetR) <= tolerance &&
          Math.abs(data[idx + 1] - targetG) <= tolerance &&
          Math.abs(data[idx + 2] - targetB) <= tolerance
        );
      }

      while (stack.length > 0) {
        const y = stack.pop();
        const x = stack.pop();
        if (x < 0 || y < 0 || x >= w || y >= h) continue;
        const pos = y * w + x;
        if (visited[pos]) continue;
        const idx = pos * 4;
        if (!matches(idx)) continue;

        visited[pos] = 1;
        data[idx] = fillR;
        data[idx + 1] = fillG;
        data[idx + 2] = fillB;
        data[idx + 3] = fillA;

        stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
      }

      ctx.putImageData(img, 0, 0);
      hasEdited = true;
      pushHistory();
    }

    function drawShape(tool, x0, y0, x1, y1, shiftKey) {
      ctx.save();
      ctx.strokeStyle = activeColor;
      ctx.fillStyle = activeColor;
      ctx.lineWidth = brushSize;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      let dx = x1 - x0;
      let dy = y1 - y0;

      if (tool === "line") {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      } else if (tool === "rect") {
        if (shiftKey) {
          const side = Math.max(Math.abs(dx), Math.abs(dy));
          dx = Math.sign(dx || 1) * side;
          dy = Math.sign(dy || 1) * side;
        }
        if (fillShapeEl.checked) {
          ctx.fillRect(x0, y0, dx, dy);
        } else {
          ctx.strokeRect(x0, y0, dx, dy);
        }
      } else if (tool === "ellipse") {
        if (shiftKey) {
          const side = Math.max(Math.abs(dx), Math.abs(dy));
          dx = Math.sign(dx || 1) * side;
          dy = Math.sign(dy || 1) * side;
        }
        const cx = x0 + dx / 2;
        const cy = y0 + dy / 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.abs(dx) / 2, Math.abs(dy) / 2, 0, 0, Math.PI * 2);
        if (fillShapeEl.checked) {
          ctx.fill();
        } else {
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    function drawRectMarquee(x0, y0, x1, y1) {
      const rx = Math.min(x0, x1);
      const ry = Math.min(y0, y1);
      const rw = Math.abs(x1 - x0);
      const rh = Math.abs(y1 - y0);
      marqueeSvg.innerHTML =
        '<rect x="' + rx + '" y="' + ry + '" width="' + rw + '" height="' + rh +
        '" fill="rgba(0,120,100,0.08)" stroke="#007864" stroke-width="2" stroke-dasharray="6 4" vector-effect="non-scaling-stroke" />';
    }

    function drawLassoMarquee(points) {
      if (points.length < 2) return;
      const pts = points.map((p) => p.x.toFixed(1) + "," + p.y.toFixed(1)).join(" ");
      marqueeSvg.innerHTML =
        '<polygon points="' + pts +
        '" fill="rgba(0,120,100,0.08)" stroke="#007864" stroke-width="2" stroke-dasharray="6 4" vector-effect="non-scaling-stroke" />';
    }

    function liftRectSelection(x0, y0, x1, y1) {
      const rx = Math.max(0, Math.floor(Math.min(x0, x1)));
      const ry = Math.max(0, Math.floor(Math.min(y0, y1)));
      const rx2 = Math.min(canvas.width, Math.ceil(Math.max(x0, x1)));
      const ry2 = Math.min(canvas.height, Math.ceil(Math.max(y0, y1)));
      const rw = rx2 - rx;
      const rh = ry2 - ry;
      if (rw < 4 || rh < 4) return;

      const baseBefore = {
        width: canvas.width,
        height: canvas.height,
        data: ctx.getImageData(0, 0, canvas.width, canvas.height),
      };
      const hadEdited = hasEdited;

      const clip = document.createElement("canvas");
      clip.width = rw;
      clip.height = rh;
      clip.getContext("2d").drawImage(canvas, rx, ry, rw, rh, 0, 0, rw, rh);

      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(rx, ry, rw, rh);
      ctx.restore();

      createFloatingSelection({
        x: rx,
        y: ry,
        w: rw,
        h: rh,
        contentCanvas: clip,
        baseBefore,
        hadEdited,
      });
      showToast("Drag to move · Enter to apply · Del to delete");
    }

    function liftLassoSelection(points) {
      if (points.length < 3) return;
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const p of points) {
        if (p.x < minX) minX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.x > maxX) maxX = p.x;
        if (p.y > maxY) maxY = p.y;
      }
      const rx = Math.max(0, Math.floor(minX));
      const ry = Math.max(0, Math.floor(minY));
      const rx2 = Math.min(canvas.width, Math.ceil(maxX));
      const ry2 = Math.min(canvas.height, Math.ceil(maxY));
      const rw = rx2 - rx;
      const rh = ry2 - ry;
      if (rw < 4 || rh < 4) return;

      const baseBefore = {
        width: canvas.width,
        height: canvas.height,
        data: ctx.getImageData(0, 0, canvas.width, canvas.height),
      };
      const hadEdited = hasEdited;

      const clip = document.createElement("canvas");
      clip.width = rw;
      clip.height = rh;
      const cctx = clip.getContext("2d");
      cctx.save();
      cctx.beginPath();
      cctx.moveTo(points[0].x - rx, points[0].y - ry);
      for (let i = 1; i < points.length; i++) {
        cctx.lineTo(points[i].x - rx, points[i].y - ry);
      }
      cctx.closePath();
      cctx.clip();
      cctx.drawImage(canvas, rx, ry, rw, rh, 0, 0, rw, rh);
      cctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.restore();

      createFloatingSelection({
        x: rx,
        y: ry,
        w: rw,
        h: rh,
        contentCanvas: clip,
        baseBefore,
        hadEdited,
      });
      showToast("Drag to move · Enter to apply · Del to delete");
    }

    function commitActiveText() {
      if (!activeTextInput) return;
      const input = activeTextInput;
      const value = input.value.trim();
      const x = Number.parseFloat(input.dataset.cx);
      const y = Number.parseFloat(input.dataset.cy);
      const fontSize = Math.max(14, brushSize * 4);
      activeTextInput = null;
      input.remove();

      if (value) {
        ctx.save();
        ctx.fillStyle = activeColor;
        ctx.font = fontSize + 'px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        ctx.textBaseline = "top";
        ctx.fillText(value, x, y);
        ctx.restore();
        hasEdited = true;
        pushHistory();
      }
    }

    function openTextOverlay(cx, cy) {
      commitActiveText();
      const fontSize = Math.max(14, brushSize * 4);
      const input = document.createElement("input");
      input.type = "text";
      input.className = "text-overlay";
      input.placeholder = "Type text…";
      input.dataset.cx = String(cx);
      input.dataset.cy = String(cy);
      input.style.left = (cx / canvas.width) * 100 + "%";
      input.style.top = (cy / canvas.height) * 100 + "%";
      input.style.fontSize = fontSize + "px";
      input.style.color = activeColor;

      input.addEventListener("keydown", (e) => {
        e.stopPropagation();
        if (e.key === "Enter") {
          e.preventDefault();
          commitActiveText();
        } else if (e.key === "Escape") {
          activeTextInput = null;
          input.remove();
        }
      });
      input.addEventListener("blur", () => {
        commitActiveText();
      });

      frame.appendChild(input);
      activeTextInput = input;
      requestAnimationFrame(() => input.focus());
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;

      // Clicking outside a floating selection commits it immediately.
      if (activeSelection) {
        commitSelection({ silent: true });
        if (activeTool === "select" || activeTool === "lasso") {
          // Allow starting a new selection right away.
        } else {
          return;
        }
      }

      const { x, y } = getCanvasCoords(e);

      if (activeTool === "eyedropper") {
        const px = ctx.getImageData(Math.floor(x), Math.floor(y), 1, 1).data;
        setColor(rgbToHex(px[0], px[1], px[2]));
        setTool("brush");
        showToast("Picked " + activeColor);
        return;
      }

      if (activeTool === "fill") {
        floodFill(Math.floor(x), Math.floor(y), activeColor);
        return;
      }

      if (activeTool === "text") {
        openTextOverlay(x, y);
        return;
      }

      commitActiveText();
      isDrawing = true;
      startX = x;
      startY = y;
      canvas.setPointerCapture(e.pointerId);

      if (activeTool === "select") {
        drawRectMarquee(x, y, x, y);
      } else if (activeTool === "lasso") {
        lassoPoints = [{ x, y }];
        drawLassoMarquee(lassoPoints);
      } else if (activeTool === "brush" || activeTool === "eraser") {
        ctx.save();
        ctx.strokeStyle = activeTool === "eraser" ? "#ffffff" : activeColor;
        ctx.fillStyle = activeTool === "eraser" ? "#ffffff" : activeColor;
        ctx.lineWidth = brushSize;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.restore();
      } else {
        snapshotBeforeShape = ctx.getImageData(0, 0, canvas.width, canvas.height);
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      const { x, y } = getCanvasCoords(e);
      statusCoords.textContent = Math.round(x) + ", " + Math.round(y);
      if (!isDrawing) return;

      if (activeTool === "select") {
        drawRectMarquee(startX, startY, x, y);
      } else if (activeTool === "lasso") {
        const last = lassoPoints[lassoPoints.length - 1];
        if (!last || Math.hypot(x - last.x, y - last.y) >= 3) {
          lassoPoints.push({ x, y });
          drawLassoMarquee(lassoPoints);
        }
      } else if (activeTool === "brush" || activeTool === "eraser") {
        ctx.save();
        ctx.strokeStyle = activeTool === "eraser" ? "#ffffff" : activeColor;
        ctx.lineWidth = brushSize;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.restore();
        startX = x;
        startY = y;
      } else if (snapshotBeforeShape) {
        ctx.putImageData(snapshotBeforeShape, 0, 0);
        drawShape(activeTool, startX, startY, x, y, e.shiftKey);
      }
    });

    function finishStroke(e) {
      if (!isDrawing) return;
      isDrawing = false;

      if (activeTool === "select") {
        const { x, y } = getCanvasCoords(e);
        clearMarquee();
        liftRectSelection(startX, startY, x, y);
        return;
      }

      if (activeTool === "lasso") {
        clearMarquee();
        const pts = lassoPoints;
        lassoPoints = [];
        liftLassoSelection(pts);
        return;
      }

      if (snapshotBeforeShape) {
        const { x, y } = getCanvasCoords(e);
        ctx.putImageData(snapshotBeforeShape, 0, 0);
        drawShape(activeTool, startX, startY, x, y, e.shiftKey);
        snapshotBeforeShape = null;
      }
      hasEdited = true;
      pushHistory();
    }

    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);
    canvas.addEventListener("pointerleave", () => {
      statusCoords.textContent = "—";
    });

    function resizeCanvas(newW, newH) {
      const w = Math.max(100, Math.min(3000, Math.round(newW)));
      const h = Math.max(100, Math.min(3000, Math.round(newH)));
      const saved = ctx.getImageData(0, 0, canvas.width, canvas.height);
      setCanvasDimensions(w, h);
      fillWhite(w, h);
      ctx.putImageData(saved, 0, 0);
    }

    async function placeImageBlob(blob) {
      commitActiveText();
      commitSelection({ silent: true });

      let bitmap;
      try {
        bitmap = await createImageBitmap(blob);
      } catch {
        showToast("Could not read that image.", true);
        return;
      }

      const baseBefore = {
        width: canvas.width,
        height: canvas.height,
        data: ctx.getImageData(0, 0, canvas.width, canvas.height),
      };
      const hadEdited = hasEdited;
      const imgW = bitmap.width;
      const imgH = bitmap.height;

      const off = document.createElement("canvas");
      off.width = imgW;
      off.height = imgH;
      off.getContext("2d").drawImage(bitmap, 0, 0);
      bitmap.close?.();

      let x = 0;
      let y = 0;
      let w = imgW;
      let h = imgH;

      if (!hasEdited) {
        const scale = Math.min(1, MAX_AUTO_CANVAS / Math.max(imgW, imgH));
        const targetW = Math.max(100, Math.round(imgW * scale));
        const targetH = Math.max(100, Math.round(imgH * scale));
        setCanvasDimensions(targetW, targetH);
        fillWhite(targetW, targetH);
        w = Math.round(imgW * scale);
        h = Math.round(imgH * scale);
        x = Math.round((targetW - w) / 2);
        y = Math.round((targetH - h) / 2);
      } else {
        const scale = Math.min(1, canvas.width / imgW, canvas.height / imgH);
        w = Math.round(imgW * scale);
        h = Math.round(imgH * scale);
        x = Math.round((canvas.width - w) / 2);
        y = Math.round((canvas.height - h) / 2);
      }

      createFloatingSelection({
        x,
        y,
        w,
        h,
        contentCanvas: off,
        baseBefore,
        hadEdited,
        isPaste: true,
      });
      showToast("Drag to position · Corners to resize · Enter to apply");
    }

    // Paste via Ctrl/Cmd+V
    document.addEventListener("paste", (e) => {
      if (e.target === activeTextInput) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const blob = item.getAsFile();
          if (blob) {
            e.preventDefault();
            placeImageBlob(blob);
          }
          return;
        }
      }
    });

    // Paste button via Clipboard API
    pasteBtn.addEventListener("click", async () => {
      if (!navigator.clipboard?.read) {
        showToast("Use Ctrl/Cmd+V to paste an image", true);
        return;
      }
      try {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imgType = item.types.find((t) => t.startsWith("image/"));
          if (imgType) {
            const blob = await item.getType(imgType);
            await placeImageBlob(blob);
            return;
          }
        }
        showToast("No image found on clipboard", true);
      } catch {
        showToast("Clipboard blocked — press Ctrl/Cmd+V instead", true);
      }
    });

    // Open image file
    openBtn.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
      const file = fileInput.files?.[0];
      if (file) placeImageBlob(file);
      fileInput.value = "";
    });

    // Drag & drop image onto stage
    stage.addEventListener("dragover", (e) => {
      e.preventDefault();
      stage.classList.add("drag-over");
    });
    stage.addEventListener("dragleave", (e) => {
      if (e.target === stage) stage.classList.remove("drag-over");
    });
    stage.addEventListener("drop", (e) => {
      e.preventDefault();
      stage.classList.remove("drag-over");
      const file = Array.from(e.dataTransfer?.files || []).find((f) =>
        f.type.startsWith("image/"),
      );
      if (file) placeImageBlob(file);
      else showToast("Drop an image file (PNG, JPG, WebP…)", true);
    });

    // Save PNG
    function savePng() {
      commitActiveText();
      commitSelection({ silent: true });
      canvas.toBlob((blob) => {
        if (!blob) {
          showToast("Could not export PNG", true);
          return;
        }
        const stamp = new Date()
          .toISOString()
          .replace("T", "-")
          .replace(/[:.]/g, "")
          .slice(0, 17);
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "paint-" + stamp + ".png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        showToast("Saved PNG");
      }, "image/png");
    }

    saveBtn.addEventListener("click", savePng);

    // Copy PNG to clipboard
    copyBtn.addEventListener("click", async () => {
      commitActiveText();
      commitSelection({ silent: true });
      if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
        showToast("Copy PNG not supported in this browser", true);
        return;
      }
      try {
        const blob = await new Promise((resolve) =>
          canvas.toBlob(resolve, "image/png"),
        );
        if (!blob) throw new Error("no blob");
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);
        showToast("Copied PNG to clipboard");
      } catch {
        showToast("Could not copy image to clipboard", true);
      }
    });

    // Controls wiring
    toolButtons.forEach((btn) => {
      btn.addEventListener("click", () => setTool(btn.dataset.tool));
    });
    selectToolBtn.addEventListener("click", () => {
      closeSelectMenu();
      setTool(selectMode);
    });
    selectMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeShapeMenu();
      const willOpen = selectMenu.hidden;
      selectMenu.hidden = !willOpen;
      selectMenuBtn.setAttribute("aria-expanded", String(willOpen));
    });
    selectModeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        closeSelectMenu();
        setTool(btn.dataset.selectMode);
      });
    });
    shapeToolBtn.addEventListener("click", () => {
      closeShapeMenu();
      setTool(shapeMode);
    });
    shapeMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeSelectMenu();
      const willOpen = shapeMenu.hidden;
      shapeMenu.hidden = !willOpen;
      shapeMenuBtn.setAttribute("aria-expanded", String(willOpen));
    });
    shapeModeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        closeShapeMenu();
        setTool(btn.dataset.shapeMode);
      });
    });
    document.addEventListener("click", (e) => {
      if (!selectMenu.hidden && !e.target.closest("#select-combo")) {
        closeSelectMenu();
      }
      if (!shapeMenu.hidden && !e.target.closest("#shape-combo")) {
        closeShapeMenu();
      }
    });
    commitSelBtn.addEventListener("click", () => commitSelection());
    cancelSelBtn.addEventListener("click", () => cancelSelection());
    colorPicker.addEventListener("input", (e) => setColor(e.target.value));
    sizeSlider.addEventListener("input", (e) => {
      brushSize = Number(e.target.value);
      sizeValue.textContent = brushSize + "px";
    });
    undoBtn.addEventListener("click", undo);
    redoBtn.addEventListener("click", redo);
    clearBtn.addEventListener("click", () => {
      commitActiveText();
      destroySelectionOverlay();
      fillWhite();
      hasEdited = false;
      pushHistory();
      showToast("Canvas cleared");
    });
    resizeBtn.addEventListener("click", () => {
      const w = Number(widthInput.value);
      const h = Number(heightInput.value);
      if (!Number.isFinite(w) || !Number.isFinite(h)) return;
      commitActiveText();
      commitSelection({ silent: true });
      resizeCanvas(w, h);
      pushHistory();
      showToast("Resized to " + canvas.width + " × " + canvas.height);
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const mod = e.metaKey || e.ctrlKey;
      const key = e.key.toLowerCase();

      if (e.key === "Escape" && (!selectMenu.hidden || !shapeMenu.hidden)) {
        closeSelectMenu();
        closeShapeMenu();
        return;
      }

      if (activeSelection && !mod) {
        if (e.key === "Enter") {
          e.preventDefault();
          commitSelection();
          return;
        }
        if (e.key === "Escape") {
          e.preventDefault();
          cancelSelection();
          return;
        }
        if (e.key === "Delete" || e.key === "Backspace") {
          e.preventDefault();
          deleteSelection();
          return;
        }
        const step = e.shiftKey ? 10 : 1;
        if (e.key === "ArrowLeft") { e.preventDefault(); activeSelection.x -= step; updateSelectionOverlayStyle(); return; }
        if (e.key === "ArrowRight") { e.preventDefault(); activeSelection.x += step; updateSelectionOverlayStyle(); return; }
        if (e.key === "ArrowUp") { e.preventDefault(); activeSelection.y -= step; updateSelectionOverlayStyle(); return; }
        if (e.key === "ArrowDown") { e.preventDefault(); activeSelection.y += step; updateSelectionOverlayStyle(); return; }
      }

      if (mod && key === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
        return;
      }
      if (mod && key === "y") {
        e.preventDefault();
        redo();
        return;
      }
      if (mod && key === "s") {
        e.preventDefault();
        savePng();
        return;
      }
      if (mod) return;

      const map = {
        s: "select",
        f: "lasso",
        b: "brush",
        e: "eraser",
        l: "line",
        r: "rect",
        o: "ellipse",
        g: "fill",
        t: "text",
        i: "eyedropper",
      };
      if (map[key]) {
        setTool(map[key]);
      } else if (key === "[") {
        brushSize = Math.max(1, brushSize - 1);
        sizeSlider.value = String(brushSize);
        sizeValue.textContent = brushSize + "px";
      } else if (key === "]") {
        brushSize = Math.min(60, brushSize + 1);
        sizeSlider.value = String(brushSize);
        sizeValue.textContent = brushSize + "px";
      }
    });

    // Initialize
    buildSwatches();
    setCanvasDimensions(1000, 640);
    fillWhite();
    pushHistory();
  </script>
</body>
</html>`;
