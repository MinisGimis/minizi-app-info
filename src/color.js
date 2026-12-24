export const COLOR_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="index, follow">
  <title>Color Palette &amp; Eyedropper | dk3zhang.com</title>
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
.drop-zone {
  border: 2px dashed var(--border); border-radius: 0.875rem; padding: 1.75rem 1.25rem; text-align: center;
  background: var(--surface); cursor: pointer; margin-bottom: 1.25rem;
}
.drop-zone.active { border-color: var(--accent); background: var(--accent-soft); }
.layout { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.9fr); gap: 1.25rem; align-items: start; }
@media (max-width: 780px) { .layout { grid-template-columns: 1fr; } }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: 0.875rem; padding: 1rem; }
.canvas-wrap { position: relative; border-radius: 0.5rem; overflow: hidden; border: 1px solid var(--border); background: var(--surface-alt); display: grid; place-items: center; }
canvas { display: block; max-width: 100%; height: auto; cursor: crosshair; }
.btn {
  min-height: 38px; padding: 0.35rem 0.8rem; border-radius: 0.5rem; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font: inherit; font-size: 0.875rem; font-weight: 500; cursor: pointer;
}
.btn-primary { background: var(--accent); border-color: var(--accent); color: light-dark(#fff, #0a1b17); font-weight: 600; }
.swatches { display: grid; grid-template-columns: repeat(auto-fill, minmax(7.2rem, 1fr)); gap: 0.65rem; margin-top: 0.75rem; }
.swatch { border: 1px solid var(--border); border-radius: 0.625rem; overflow: hidden; background: var(--bg); cursor: pointer; text-align: left; padding: 0; font: inherit; }
.swatch-color { height: 56px; width: 100%; }
.swatch-info { padding: 0.4rem 0.5rem; font-size: 0.78rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
.picked-bar { display: flex; align-items: center; gap: 0.75rem; padding: 0.65rem; border-radius: 0.625rem; border: 1px solid var(--border); background: var(--bg); margin-bottom: 1rem; }
.picked-chip { width: 42px; height: 42px; border-radius: 0.5rem; border: 1px solid var(--border); flex-shrink: 0; }
.toast { position: fixed; bottom: 1.25rem; right: 1.25rem; padding: 0.55rem 0.9rem; border-radius: 0.5rem; background: var(--text); color: var(--bg); font-size: 0.875rem; }
:where(button, a):focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
[hidden] { display: none !important; }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <div>
        <h1>Color Palette &amp; Eyedropper</h1>
        <p class="hint">Select, drag &amp; drop, or paste an image to extract dominant hex codes or pick any pixel.</p>
      </div>
      <a class="back-link" href="/">&larr; dk3zhang.com</a>
    </header>

    <main>
      <div class="drop-zone" id="drop-zone" tabindex="0" role="button" aria-label="Upload an image">
        <p style="margin:0;font-weight:600;">Drop an image here, paste (Ctrl/Cmd+V), or click to select</p>
        <input id="file-input" type="file" accept="image/*" hidden>
      </div>

      <div class="layout" id="workspace" hidden>
        <section class="card">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="hint" id="hover-hint">Click anywhere on the image to pick a color.</span>
            <button type="button" class="btn" id="native-dropper" hidden>Screen Eyedropper</button>
          </div>
          <div class="canvas-wrap">
            <canvas id="img-canvas"></canvas>
          </div>
        </section>

        <section class="card">
          <div class="picked-bar">
            <div class="picked-chip" id="picked-chip"></div>
            <div style="min-width:0;flex:1;">
              <div style="font-weight:700;font-family:ui-monospace,monospace;" id="picked-hex">#000000</div>
              <div class="hint" id="picked-rgb" style="font-size:0.75rem;">rgb(0, 0, 0)</div>
            </div>
            <button type="button" class="btn btn-primary" id="copy-picked">Copy</button>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <h2 style="margin:0;font-size:1rem;">Dominant Palette</h2>
            <button type="button" class="btn" id="copy-all">Copy all</button>
          </div>
          <div class="swatches" id="swatches"></div>
        </section>
      </div>
    </main>
  </div>
  <div id="toast" class="toast" role="status" aria-live="polite" hidden></div>

  <script>
    const dropZone = document.getElementById("drop-zone");
    const fileInput = document.getElementById("file-input");
    const workspace = document.getElementById("workspace");
    const canvas = document.getElementById("img-canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const swatchesEl = document.getElementById("swatches");
    const pickedChip = document.getElementById("picked-chip");
    const pickedHex = document.getElementById("picked-hex");
    const pickedRgb = document.getElementById("picked-rgb");
    const copyPicked = document.getElementById("copy-picked");
    const copyAll = document.getElementById("copy-all");
    const hoverHint = document.getElementById("hover-hint");
    const nativeDropper = document.getElementById("native-dropper");
    const toastEl = document.getElementById("toast");

    let currentPalette = [];
    let currentHex = "#000000";
    let toastTimer = null;

    if (typeof window.EyeDropper === "function") nativeDropper.hidden = false;

    function toast(msg) {
      toastEl.textContent = msg; toastEl.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1600);
    }

    function toHex(r, g, b) {
      return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
    }

    function setPicked(r, g, b) {
      currentHex = toHex(r, g, b);
      pickedChip.style.backgroundColor = currentHex;
      pickedHex.textContent = currentHex;
      pickedRgb.textContent = "rgb(" + r + ", " + g + ", " + b + ")";
    }

    // Simple bucketed dominant color quantization
    function extractPalette(imageData, count = 8) {
      const d = imageData.data;
      const buckets = new Map();
      const step = Math.max(4, Math.floor(d.length / 4 / 8000) * 4);
      for (let i = 0; i < d.length; i += step) {
        if (d[i + 3] < 128) continue;
        const r = d[i] & 0xf0, g = d[i + 1] & 0xf0, b = d[i + 2] & 0xf0;
        const key = (r << 16) | (g << 8) | b;
        const entry = buckets.get(key) || { r: 0, g: 0, b: 0, n: 0 };
        entry.r += d[i]; entry.g += d[i + 1]; entry.b += d[i + 2]; entry.n++;
        buckets.set(key, entry);
      }
      const sorted = Array.from(buckets.values()).sort((a, b) => b.n - a.n);
      const picked = [];
      for (const b of sorted) {
        const rgb = [Math.round(b.r / b.n), Math.round(b.g / b.n), Math.round(b.b / b.n)];
        const tooClose = picked.some((p) =>
          Math.hypot(p[0] - rgb[0], p[1] - rgb[1], p[2] - rgb[2]) < 42
        );
        if (!tooClose) picked.push(rgb);
        if (picked.length >= count) break;
      }
      return picked;
    }

    function renderPalette() {
      swatchesEl.textContent = "";
      for (const [r, g, b] of currentPalette) {
        const hex = toHex(r, g, b);
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "swatch";
        btn.innerHTML = '<div class="swatch-color" style="background:' + hex + '"></div><div class="swatch-info">' + hex + '</div>';
        btn.addEventListener("click", async () => {
          setPicked(r, g, b);
          try { await navigator.clipboard.writeText(hex); toast("Copied " + hex); }
          catch { toast("Selected " + hex); }
        });
        swatchesEl.appendChild(btn);
      }
    }

    function loadImageFile(file) {
      if (!file || !file.type.startsWith("image/")) return;
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
        currentPalette = extractPalette(data, 8);
        if (currentPalette.length) setPicked(...currentPalette[0]);
        renderPalette();
        workspace.hidden = false;
      };
      img.src = url;
    }

    function pickAtEvent(e) {
      const rect = canvas.getBoundingClientRect();
      const x = Math.min(canvas.width - 1, Math.max(0, Math.floor(((e.clientX - rect.left) / rect.width) * canvas.width)));
      const y = Math.min(canvas.height - 1, Math.max(0, Math.floor(((e.clientY - rect.top) / rect.height) * canvas.height)));
      const px = ctx.getImageData(x, y, 1, 1).data;
      return [px[0], px[1], px[2]];
    }

    canvas.addEventListener("mousemove", (e) => {
      if (!canvas.width) return;
      const [r, g, b] = pickAtEvent(e);
      hoverHint.textContent = "Hover: " + toHex(r, g, b) + " · click to pick";
    });
    canvas.addEventListener("click", async (e) => {
      const [r, g, b] = pickAtEvent(e);
      setPicked(r, g, b);
      try { await navigator.clipboard.writeText(currentHex); toast("Copied " + currentHex); } catch {}
    });

    nativeDropper.addEventListener("click", async () => {
      try {
        const res = await new window.EyeDropper().open();
        const hex = res.sRGBHex.toUpperCase();
        const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
        setPicked(r, g, b);
        await navigator.clipboard.writeText(hex);
        toast("Copied " + hex);
      } catch {}
    });

    copyPicked.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(currentHex); toast("Copied " + currentHex); } catch {}
    });
    copyAll.addEventListener("click", async () => {
      const all = currentPalette.map((rgb) => toHex(...rgb)).join(", ");
      if (!all) return;
      try { await navigator.clipboard.writeText(all); toast("Copied palette"); } catch {}
    });

    dropZone.addEventListener("click", () => fileInput.click());
    dropZone.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); } });
    fileInput.addEventListener("change", () => { if (fileInput.files?.[0]) loadImageFile(fileInput.files[0]); fileInput.value = ""; });
    dropZone.addEventListener("dragover", (e) => { e.preventDefault(); dropZone.classList.add("active"); });
    dropZone.addEventListener("dragleave", () => dropZone.classList.remove("active"));
    dropZone.addEventListener("drop", (e) => { e.preventDefault(); dropZone.classList.remove("active"); if (e.dataTransfer?.files?.[0]) loadImageFile(e.dataTransfer.files[0]); });
    window.addEventListener("dragover", (e) => e.preventDefault());
    window.addEventListener("drop", (e) => { e.preventDefault(); if (e.dataTransfer?.files?.[0]) loadImageFile(e.dataTransfer.files[0]); });
    window.addEventListener("paste", (e) => {
      for (const item of Array.from(e.clipboardData?.items || [])) {
        if (item.type.startsWith("image/")) {
          const f = item.getAsFile();
          if (f) { loadImageFile(f); break; }
        }
      }
    });
  </script>
</body>
</html>`;
