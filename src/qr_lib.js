// Compact, zero-dependency QR Code generator (Byte mode, EC Level M, Versions 1-10).
// Returns JS source string that can be embedded directly in client-side HTML pages.

export const QR_CLIENT_JS = `
const QR = (() => {
  // Reed-Solomon GF(256) with primitive polynomial 0x11d
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  }
  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

  function rsGenPoly(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGenPoly(ecLen);
    const rem = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ rem[0];
      rem.copyWithin(0, 1);
      rem[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) rem[j] ^= gfMul(gen[j + 1], factor);
      }
    }
    return rem;
  }

  // [version, dataCodewords, ecPerBlock, numBlocksGroup1, dataPerBlockGroup1, numBlocksGroup2, dataPerBlockGroup2, alignCenters]
  const VERSIONS = [
    null,
    [1,  16, 10, 1, 16, 0,  0, []],
    [2,  28, 16, 1, 28, 0,  0, [6, 18]],
    [3,  44, 26, 1, 44, 0,  0, [6, 22]],
    [4,  64, 18, 2, 32, 0,  0, [6, 26]],
    [5,  86, 24, 2, 43, 0,  0, [6, 30]],
    [6, 108, 16, 4, 27, 0,  0, [6, 34]],
    [7, 124, 18, 4, 31, 0,  0, [6, 22, 38]],
    [8, 154, 22, 2, 38, 2, 39, [6, 24, 42]],
    [9, 182, 22, 3, 36, 2, 37, [6, 26, 46]],
    [10,216, 26, 4, 43, 1, 44, [6, 28, 50]],
  ];

  function encodeData(text) {
    const bytes = new TextEncoder().encode(text);
    let info = null;
    for (let v = 1; v < VERSIONS.length; v++) {
      const cap = VERSIONS[v][1];
      const countBits = v <= 9 ? 8 : 16;
      const neededBytes = Math.ceil((4 + countBits + bytes.length * 8) / 8);
      if (neededBytes <= cap) { info = VERSIONS[v]; break; }
    }
    if (!info) throw new Error("Text too long for QR code (max ~213 bytes).");

    const [ver, totalData, ecLen, b1, d1, b2, d2, align] = info;
    const countBits = ver <= 9 ? 8 : 16;
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4); // byte mode
    pushBits(bytes.length, countBits);
    for (const b of bytes) pushBits(b, 8);
    // Terminator
    const maxBits = totalData * 8;
    for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      codewords.push(byte);
    }
    const pads = [0xec, 0x11];
    let padIdx = 0;
    while (codewords.length < totalData) {
      codewords.push(pads[padIdx++ % 2]);
    }

    // Split into blocks and compute EC
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < b1; i++) {
      const blk = codewords.slice(offset, offset + d1);
      offset += d1;
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(blk, ecLen));
    }
    for (let i = 0; i < b2; i++) {
      const blk = codewords.slice(offset, offset + d2);
      offset += d2;
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(blk, ecLen));
    }

    const interleaved = [];
    const maxD = Math.max(d1, d2);
    for (let i = 0; i < maxD; i++) {
      for (const blk of dataBlocks) if (i < blk.length) interleaved.push(blk[i]);
    }
    for (let i = 0; i < ecLen; i++) {
      for (const blk of ecBlocks) interleaved.push(blk[i]);
    }
    return { ver, align, stream: interleaved };
  }

  function makeFormatBits(mask) {
    // EC level M = 0b00
    const data = (0b00 << 3) | mask;
    let rem = data << 10;
    for (let i = 14; i >= 10; i--) {
      if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function makeVersionBits(ver) {
    if (ver < 7) return 0;
    let rem = ver << 12;
    for (let i = 17; i >= 12; i--) {
      if ((rem >> i) & 1) rem ^= 0x1f25 << (i - 12);
    }
    return (ver << 12) | rem;
  }

  function buildMatrix(text) {
    const { ver, align, stream } = encodeData(text);
    const size = ver * 4 + 17;
    const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, v) => {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      mat[r][c] = v ? 1 : 0;
      isFunc[r][c] = 1;
    };

    const drawFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = tr + dr, c = tc + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const dark =
            dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFunc(r, c, dark);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    for (const ar of align) {
      for (const ac of align) {
        if ((ar === 6 && ac === 6) || (ar === 6 && ac === align[align.length - 1]) || (ar === align[align.length - 1] && ac === 6)) {
          continue;
        }
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(ar + dr, ac + dc, dark);
          }
        }
      }
    }

    // Reserve format info + dark module
    for (let i = 0; i < 9; i++) {
      if (!isFunc[8][i]) setFunc(8, i, 0);
      if (!isFunc[i][8]) setFunc(i, 8, 0);
    }
    for (let i = 0; i < 8; i++) {
      if (!isFunc[8][size - 1 - i]) setFunc(8, size - 1 - i, 0);
      if (!isFunc[size - 1 - i][8]) setFunc(size - 1 - i, 8, 0);
    }
    setFunc(size - 8, 8, 1);

    // Version info for v >= 7
    if (ver >= 7) {
      const vBits = makeVersionBits(ver);
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >> i) & 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    // Place data bits (zigzag)
    let bitIdx = 0;
    const totalBits = stream.length * 8;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (isFunc[r][c]) continue;
          const bit = bitIdx < totalBits ? ((stream[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) : 0;
          mat[r][c] = bit;
          bitIdx++;
        }
      }
      upward = !upward;
    }

    const applyMask = (m) => {
      const out = mat.map((row) => new Uint8Array(row));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (isFunc[r][c]) continue;
          let inv = false;
          if (m === 0) inv = (r + c) % 2 === 0;
          else if (m === 1) inv = r % 2 === 0;
          else if (m === 2) inv = c % 3 === 0;
          else if (m === 3) inv = (r + c) % 3 === 0;
          else if (m === 4) inv = (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
          else if (m === 5) inv = ((r * c) % 2) + ((r * c) % 3) === 0;
          else if (m === 6) inv = (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
          else inv = (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
          if (inv) out[r][c] ^= 1;
        }
      }
      const fBits = makeFormatBits(m);
      for (let i = 0; i <= 5; i++) out[8][i] = (fBits >> (14 - i)) & 1;
      out[8][7] = (fBits >> 8) & 1;
      out[8][8] = (fBits >> 7) & 1;
      out[7][8] = (fBits >> 6) & 1;
      for (let i = 0; i <= 5; i++) out[5 - i][8] = (fBits >> (5 - i)) & 1;
      for (let i = 0; i < 8; i++) out[8][size - 1 - i] = (fBits >> i) & 1;
      for (let i = 0; i < 7; i++) out[size - 7 + i][8] = (fBits >> (14 - i)) & 1;
      return out;
    };

    const penalty = (g) => {
      let score = 0;
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 1; c < size; c++) {
          if (g[r][c] === g[r][c - 1]) run++;
          else { if (run >= 5) score += 3 + (run - 5); run = 1; }
        }
        if (run >= 5) score += 3 + (run - 5);
      }
      for (let c = 0; c < size; c++) {
        let run = 1;
        for (let r = 1; r < size; r++) {
          if (g[r][c] === g[r - 1][c]) run++;
          else { if (run >= 5) score += 3 + (run - 5); run = 1; }
        }
        if (run >= 5) score += 3 + (run - 5);
      }
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v = g[r][c];
          if (v === g[r][c + 1] && v === g[r + 1][c] && v === g[r + 1][c + 1]) score += 3;
        }
      }
      return score;
    };

    let bestGrid = null;
    let bestScore = Infinity;
    for (let m = 0; m < 8; m++) {
      const g = applyMask(m);
      const s = penalty(g);
      if (s < bestScore) { bestScore = s; bestGrid = g; }
    }
    return bestGrid;
  }

  function toSvg(text, { fg = "#000000", bg = "#ffffff", margin = 4, size = 256 } = {}) {
    const grid = buildMatrix(text);
    const n = grid.length;
    const total = n + margin * 2;
    let d = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r][c]) {
          d += "M" + (c + margin) + "," + (r + margin) + "h1v1h-1z";
        }
      }
    }
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + " " + total +
      '" width="' + size + '" height="' + size + '" shape-rendering="crispEdges">' +
      '<rect width="100%" height="100%" fill="' + bg + '"/>' +
      '<path d="' + d + '" fill="' + fg + '"/></svg>'
    );
  }

  function drawToCanvas(canvas, text, { fg = "#000000", bg = "#ffffff", margin = 4, size = 512 } = {}) {
    const grid = buildMatrix(text);
    const n = grid.length;
    const total = n + margin * 2;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const cell = size / total;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = fg;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r][c]) {
          const x = Math.floor((c + margin) * cell);
          const y = Math.floor((r + margin) * cell);
          const w = Math.ceil((c + margin + 1) * cell) - x;
          const h = Math.ceil((r + margin + 1) * cell) - y;
          ctx.fillRect(x, y, w, h);
        }
      }
    }
  }

  return { buildMatrix, toSvg, drawToCanvas };
})();
`;
