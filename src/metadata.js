export const METADATA_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="index, follow">
  <title>Metadata Viewer &amp; Eraser | dk3zhang.com</title>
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
  --warn: light-dark(#92400e, #fcd34d);
  --warn-bg: light-dark(#fef3c7, #382a10);
  --ok: light-dark(#166534, #86efac);
  --ok-bg: light-dark(#dcfce7, #143220);
  color-scheme: light dark;
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; min-height: 100dvh; background: var(--bg); color: var(--text); font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.5; }
.shell { max-width: 62rem; margin-inline: auto; padding: 1.25rem 1rem 3rem; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 1.25rem; padding-bottom: 0.875rem; border-bottom: 1px solid var(--border); }
header h1 { margin: 0; font-size: clamp(1.25rem, 2.5vw, 1.55rem); letter-spacing: -0.02em; }
.hint { margin: 0.15rem 0 0; color: var(--muted); font-size: 0.875rem; }
.back-link { color: var(--muted); text-decoration: none; font-size: 0.875rem; }
.drop-zone {
  border: 2px dashed var(--border); border-radius: 0.875rem; padding: 2rem 1.25rem; text-align: center;
  background: var(--surface); cursor: pointer; transition: border-color 160ms ease, background 160ms ease;
}
.drop-zone.active { border-color: var(--accent); background: var(--accent-soft); }
.bulk-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; margin: 1.15rem 0; }
.btn {
  min-height: 38px; padding: 0.35rem 0.8rem; border-radius: 0.5rem; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font: inherit; font-size: 0.875rem; font-weight: 500; cursor: pointer;
}
.btn-primary { background: var(--accent); border-color: var(--accent); color: light-dark(#fff, #0a1b17); font-weight: 600; }
.btn-sm { min-height: 30px; padding: 0.15rem 0.55rem; font-size: 0.78rem; }
.file-card { background: var(--surface); border: 1px solid var(--border); border-radius: 0.875rem; margin-bottom: 0.9rem; overflow: hidden; }
.file-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.75rem 1rem; background: var(--surface-alt); border-bottom: 1px solid var(--border); }
.file-name { font-weight: 600; word-break: break-all; }
.file-meta { font-size: 0.8rem; color: var(--muted); }
.meta-list { padding: 0.5rem 1rem 0.9rem; }
.meta-row { display: grid; grid-template-columns: minmax(0, 12rem) minmax(0, 1fr) auto; gap: 0.5rem; align-items: center; padding: 0.45rem 0; border-bottom: 1px solid var(--border); font-size: 0.84rem; }
.meta-row:last-child { border-bottom: 0; }
.meta-key { font-weight: 600; }
.meta-val { color: var(--muted); word-break: break-word; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.78rem; }
.badge { display: inline-flex; padding: 0.15rem 0.5rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; }
.badge-warn { background: var(--warn-bg); color: var(--warn); }
.badge-ok { background: var(--ok-bg); color: var(--ok); }
:where(button, a, label):focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
[hidden] { display: none !important; }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <div>
        <h1>Metadata Viewer &amp; Eraser</h1>
        <p class="hint">Inspect and strip EXIF, XMP, IPTC, GPS, and text chunks locally. Nothing is uploaded.</p>
      </div>
      <a class="back-link" href="/">&larr; dk3zhang.com</a>
    </header>

    <main>
      <div class="drop-zone" id="drop-zone" tabindex="0" role="button" aria-label="Upload files to inspect metadata">
        <p style="margin:0;font-weight:600;">Drop files here, paste an image, or click to select</p>
        <p class="hint">Supports bulk JPEG, PNG, and WebP metadata stripping (plus inspection for any file).</p>
        <input id="file-input" type="file" multiple hidden>
      </div>

      <div class="bulk-bar" id="bulk-bar" hidden>
        <span class="hint" id="bulk-summary"></span>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="clean-all-btn">Clean all &amp; download</button>
          <button type="button" class="btn" id="clear-list-btn">Clear list</button>
        </div>
      </div>

      <div id="file-list"></div>
    </main>
  </div>

  <script>
    const dropZone = document.getElementById("drop-zone");
    const fileInput = document.getElementById("file-input");
    const bulkBar = document.getElementById("bulk-bar");
    const bulkSummary = document.getElementById("bulk-summary");
    const fileList = document.getElementById("file-list");
    const cleanAllBtn = document.getElementById("clean-all-btn");
    const clearListBtn = document.getElementById("clear-list-btn");

    let items = [];
    const td = new TextDecoder("latin1");

    function fmtSize(b) {
      if (b < 1024) return b + " B";
      if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
      return (b / 1048576).toFixed(2) + " MB";
    }

    function detectKind(bytes, name) {
      if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpeg";
      if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "png";
      if (bytes.length >= 12 && td.decode(bytes.subarray(0, 4)) === "RIFF" && td.decode(bytes.subarray(8, 12)) === "WEBP") return "webp";
      return "other";
    }

    // Parse JPEG metadata segments (APP1-APP15, COM)
    function parseJpeg(bytes) {
      const entries = [];
      let pos = 2;
      while (pos + 4 <= bytes.length && bytes[pos] === 0xff) {
        const marker = bytes[pos + 1];
        if (marker === 0xda || marker === 0xd9) break;
        if (marker >= 0xd0 && marker <= 0xd7) { pos += 2; continue; }
        const len = (bytes[pos + 2] << 8) | bytes[pos + 3];
        const segEnd = pos + 2 + len;
        if (segEnd > bytes.length) break;
        const payload = bytes.subarray(pos + 4, segEnd);
        if (marker >= 0xe1 && marker <= 0xef || marker === 0xfe) {
          const head = td.decode(payload.subarray(0, Math.min(28, payload.length)));
          let label = "APP" + (marker - 0xe0);
          if (marker === 0xfe) label = "Comment (COM)";
          else if (head.startsWith("Exif")) label = "EXIF / GPS";
          else if (head.startsWith("http://ns.adobe.com/xap")) label = "XMP Metadata";
          else if (head.startsWith("Photoshop")) label = "IPTC / Photoshop";
          else if (head.startsWith("ICC_PROFILE")) label = "ICC Color Profile";
          const hasGps = label === "EXIF / GPS" && td.decode(payload).includes("GPS");
          entries.push({
            id: "seg_" + pos,
            key: label + (hasGps ? " (may include GPS)" : ""),
            value: fmtSize(len - 2) + " segment",
            start: pos,
            end: segEnd,
            remove: label !== "ICC Color Profile",
          });
        }
        pos = segEnd;
      }
      return entries;
    }

    function stripJpeg(bytes, removeIds) {
      const removeSet = new Set(removeIds);
      const chunks = [bytes.subarray(0, 2)];
      let pos = 2;
      while (pos + 4 <= bytes.length && bytes[pos] === 0xff) {
        const marker = bytes[pos + 1];
        if (marker === 0xda) { chunks.push(bytes.subarray(pos)); break; }
        if (marker === 0xd9) { chunks.push(bytes.subarray(pos, pos + 2)); break; }
        const len = (bytes[pos + 2] << 8) | bytes[pos + 3];
        const segEnd = pos + 2 + len;
        if (segEnd > bytes.length) { chunks.push(bytes.subarray(pos)); break; }
        if (!removeSet.has("seg_" + pos)) chunks.push(bytes.subarray(pos, segEnd));
        pos = segEnd;
      }
      return concatBytes(chunks);
    }

    // Parse PNG metadata chunks (tEXt, iTXt, zTXt, eXIf, tIME, pHYs)
    const PNG_META = new Set(["tEXt", "iTXt", "zTXt", "eXIf", "tIME", "pHYs"]);
    function parsePng(bytes) {
      const entries = [];
      let pos = 8;
      const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      while (pos + 12 <= bytes.length) {
        const len = view.getUint32(pos);
        const type = td.decode(bytes.subarray(pos + 4, pos + 8));
        const chunkEnd = pos + 12 + len;
        if (chunkEnd > bytes.length) break;
        if (PNG_META.has(type)) {
          const data = bytes.subarray(pos + 8, pos + 8 + len);
          let val = fmtSize(len);
          if (type === "tEXt" || type === "iTXt") {
            const preview = td.decode(data.subarray(0, Math.min(120, data.length))).replace(/\\x00+/g, ": ");
            val = preview;
          }
          entries.push({ id: "png_" + pos, key: "PNG " + type, value: val, start: pos, end: chunkEnd, remove: true });
        }
        if (type === "IEND") break;
        pos = chunkEnd;
      }
      return entries;
    }

    function stripPng(bytes, removeIds) {
      const removeSet = new Set(removeIds);
      const chunks = [bytes.subarray(0, 8)];
      let pos = 8;
      const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      while (pos + 12 <= bytes.length) {
        const len = view.getUint32(pos);
        const type = td.decode(bytes.subarray(pos + 4, pos + 8));
        const chunkEnd = pos + 12 + len;
        if (chunkEnd > bytes.length) break;
        if (!removeSet.has("png_" + pos)) chunks.push(bytes.subarray(pos, chunkEnd));
        if (type === "IEND") break;
        pos = chunkEnd;
      }
      return concatBytes(chunks);
    }

    // Parse WebP metadata chunks (EXIF, XMP )
    const WEBP_META = new Set(["EXIF", "XMP "]);
    function parseWebp(bytes) {
      const entries = [];
      const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      let pos = 12;
      while (pos + 8 <= bytes.length) {
        const type = td.decode(bytes.subarray(pos, pos + 4));
        const len = view.getUint32(pos + 4, true);
        const padded = len + (len % 2);
        const end = pos + 8 + padded;
        if (end > bytes.length) break;
        if (WEBP_META.has(type)) {
          entries.push({ id: "webp_" + pos, key: "WebP " + type.trim(), value: fmtSize(len), start: pos, end, remove: true });
        }
        pos = end;
      }
      return entries;
    }

    function stripWebp(bytes, removeIds) {
      const removeSet = new Set(removeIds);
      const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      const body = [];
      let pos = 12;
      while (pos + 8 <= bytes.length) {
        const type = td.decode(bytes.subarray(pos, pos + 4));
        const len = view.getUint32(pos + 4, true);
        const padded = len + (len % 2);
        const end = pos + 8 + padded;
        if (end > bytes.length) break;
        if (!removeSet.has("webp_" + pos)) body.push(bytes.subarray(pos, end));
        pos = end;
      }
      const totalBody = body.reduce((s, c) => s + c.length, 0);
      const header = new Uint8Array(12);
      header.set(bytes.subarray(0, 4), 0);
      new DataView(header.buffer).setUint32(4, 4 + totalBody, true);
      header.set(bytes.subarray(8, 12), 8);
      return concatBytes([header, ...body]);
    }

    function concatBytes(parts) {
      const total = parts.reduce((s, p) => s + p.length, 0);
      const out = new Uint8Array(total);
      let off = 0;
      for (const p of parts) { out.set(p, off); off += p.length; }
      return out;
    }

    function downloadBytes(bytes, name, mime) {
      const url = URL.createObjectURL(new Blob([bytes], { type: mime || "application/octet-stream" }));
      const a = document.createElement("a");
      a.href = url; a.download = name; a.click();
      URL.revokeObjectURL(url);
    }

    function cleanFilename(name) {
      const dot = name.lastIndexOf(".");
      return dot > 0 ? name.slice(0, dot) + "-clean" + name.slice(dot) : name + "-clean";
    }

    function cleanItem(item, removeIds) {
      if (item.kind === "jpeg") return stripJpeg(item.bytes, removeIds);
      if (item.kind === "png") return stripPng(item.bytes, removeIds);
      if (item.kind === "webp") return stripWebp(item.bytes, removeIds);
      return item.bytes;
    }

    // Minimal CRC32 + store ZIP for bulk download
    const CRC_TABLE = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let j = 0; j < 8; j++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      CRC_TABLE[i] = c >>> 0;
    }
    function crc32(bytes) {
      let c = 0xffffffff;
      for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
      return (c ^ 0xffffffff) >>> 0;
    }
    function buildZip(files) {
      const enc = new TextEncoder();
      const locals = [];
      const centrals = [];
      let offset = 0;
      for (const f of files) {
        const nb = enc.encode(f.name);
        const crc = crc32(f.data);
        const lh = new Uint8Array(30 + nb.length);
        const lv = new DataView(lh.buffer);
        lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true);
        lv.setUint32(14, crc, true); lv.setUint32(18, f.data.length, true); lv.setUint32(22, f.data.length, true);
        lv.setUint16(26, nb.length, true); lh.set(nb, 30);
        locals.push(lh, f.data);

        const ch = new Uint8Array(46 + nb.length);
        const cv = new DataView(ch.buffer);
        cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
        cv.setUint32(16, crc, true); cv.setUint32(20, f.data.length, true); cv.setUint32(24, f.data.length, true);
        cv.setUint16(28, nb.length, true); cv.setUint32(42, offset, true); ch.set(nb, 46);
        centrals.push(ch);
        offset += lh.length + f.data.length;
      }
      const cdSize = centrals.reduce((s, c) => s + c.length, 0);
      const end = new Uint8Array(22);
      const ev = new DataView(end.buffer);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true);
      ev.setUint32(12, cdSize, true); ev.setUint32(16, offset, true);
      return concatBytes([...locals, ...centrals, end]);
    }

    async function addFiles(fileListObj) {
      for (const file of Array.from(fileListObj)) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const kind = detectKind(bytes, file.name);
        let entries = [];
        if (kind === "jpeg") entries = parseJpeg(bytes);
        else if (kind === "png") entries = parsePng(bytes);
        else if (kind === "webp") entries = parseWebp(bytes);
        items.push({ file, bytes, kind, entries });
      }
      render();
    }

    function render() {
      bulkBar.hidden = items.length === 0;
      const totalTags = items.reduce((s, it) => s + it.entries.length, 0);
      bulkSummary.textContent = items.length + " file" + (items.length === 1 ? "" : "s") + " · " + totalTags + " removable metadata block" + (totalTags === 1 ? "" : "s");
      fileList.textContent = "";

      items.forEach((item, idx) => {
        const card = document.createElement("article");
        card.className = "file-card";

        const head = document.createElement("div");
        head.className = "file-head";
        const left = document.createElement("div");
        const fn = document.createElement("div");
        fn.className = "file-name"; fn.textContent = item.file.name;
        const fm = document.createElement("div");
        fm.className = "file-meta";
        fm.textContent = fmtSize(item.file.size) + " · " + (item.file.type || item.kind.toUpperCase()) + " · Modified " + new Date(item.file.lastModified).toLocaleDateString();
        left.append(fn, fm);

        const right = document.createElement("div");
        right.style.cssText = "display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap;";
        const badge = document.createElement("span");
        badge.className = "badge " + (item.entries.length ? "badge-warn" : "badge-ok");
        badge.textContent = item.entries.length ? item.entries.length + " metadata found" : "Clean";
        right.appendChild(badge);

        if (item.kind !== "other" && item.entries.length > 0) {
          const dlBtn = document.createElement("button");
          dlBtn.type = "button"; dlBtn.className = "btn btn-sm btn-primary"; dlBtn.textContent = "Download cleaned";
          dlBtn.addEventListener("click", () => {
            const ids = item.entries.filter((e) => e.remove).map((e) => e.id);
            downloadBytes(cleanItem(item, ids), cleanFilename(item.file.name), item.file.type);
          });
          right.appendChild(dlBtn);
        }

        const rmBtn = document.createElement("button");
        rmBtn.type = "button"; rmBtn.className = "btn btn-sm"; rmBtn.textContent = "Remove";
        rmBtn.addEventListener("click", () => { items.splice(idx, 1); render(); });
        right.appendChild(rmBtn);

        head.append(left, right);
        card.appendChild(head);

        if (item.entries.length > 0) {
          const list = document.createElement("div");
          list.className = "meta-list";
          for (const entry of item.entries) {
            const row = document.createElement("div");
            row.className = "meta-row";
            const k = document.createElement("span"); k.className = "meta-key"; k.textContent = entry.key;
            const v = document.createElement("span"); v.className = "meta-val"; v.textContent = entry.value;
            const lbl = document.createElement("label");
            lbl.style.cssText = "display:inline-flex;align-items:center;gap:0.35rem;font-size:0.78rem;cursor:pointer;white-space:nowrap;";
            const cb = document.createElement("input");
            cb.type = "checkbox"; cb.checked = entry.remove;
            cb.addEventListener("change", () => { entry.remove = cb.checked; });
            lbl.append(cb, "Strip");
            row.append(k, v, lbl);
            list.appendChild(row);
          }
          card.appendChild(list);
        } else if (item.kind === "other") {
          const p = document.createElement("p");
          p.className = "hint"; p.style.padding = "0.75rem 1rem";
          p.textContent = "Binary stripping is supported for JPEG, PNG, and WebP. File metadata shown above.";
          card.appendChild(p);
        }
        fileList.appendChild(card);
      });
    }

    cleanAllBtn.addEventListener("click", () => {
      const cleanable = items.filter((it) => it.kind !== "other");
      if (cleanable.length === 0) return;
      if (cleanable.length === 1) {
        const it = cleanable[0];
        const ids = it.entries.filter((e) => e.remove).map((e) => e.id);
        downloadBytes(cleanItem(it, ids), cleanFilename(it.file.name), it.file.type);
        return;
      }
      const zip = buildZip(cleanable.map((it) => ({
        name: cleanFilename(it.file.name),
        data: cleanItem(it, it.entries.filter((e) => e.remove).map((e) => e.id)),
      })));
      downloadBytes(zip, "cleaned-files.zip", "application/zip");
    });

    clearListBtn.addEventListener("click", () => { items = []; render(); });

    dropZone.addEventListener("click", () => fileInput.click());
    dropZone.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fileInput.click(); } });
    fileInput.addEventListener("change", () => { if (fileInput.files?.length) addFiles(fileInput.files); fileInput.value = ""; });
    dropZone.addEventListener("dragover", (e) => { e.preventDefault(); dropZone.classList.add("active"); });
    dropZone.addEventListener("dragleave", () => dropZone.classList.remove("active"));
    dropZone.addEventListener("drop", (e) => { e.preventDefault(); dropZone.classList.remove("active"); if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files); });
    window.addEventListener("dragover", (e) => e.preventDefault());
    window.addEventListener("drop", (e) => { e.preventDefault(); if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files); });
    window.addEventListener("paste", (e) => { if (e.clipboardData?.files?.length) addFiles(e.clipboardData.files); });
  </script>
</body>
</html>`;
