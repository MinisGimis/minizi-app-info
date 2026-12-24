export const WHEEL_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="index, follow">
  <title>Wheel, Coin &amp; Dice | dk3zhang.com</title>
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
.shell { max-width: 58rem; margin-inline: auto; padding: 1.25rem 1rem 3rem; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 1rem; padding-bottom: 0.875rem; border-bottom: 1px solid var(--border); }
header h1 { margin: 0; font-size: clamp(1.25rem, 2.5vw, 1.55rem); letter-spacing: -0.02em; }
.back-link { color: var(--muted); text-decoration: none; font-size: 0.875rem; }
.tabs { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1rem; }
.tab {
  min-height: 38px; padding: 0.35rem 0.9rem; border-radius: 999px; border: 1px solid var(--border);
  background: var(--surface); color: var(--muted); font: inherit; font-size: 0.875rem; font-weight: 500; cursor: pointer;
}
.tab[aria-selected="true"] { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); font-weight: 600; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: 0.875rem; padding: 1.25rem; }
.wheel-layout { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); gap: 1.25rem; align-items: start; }
@media (max-width: 720px) { .wheel-layout { grid-template-columns: 1fr; } }
.wheel-stage { position: relative; display: grid; place-items: center; }
.pointer {
  position: absolute; top: -6px; left: 50%; transform: translateX(-50%);
  width: 0; height: 0; border-left: 14px solid transparent; border-right: 14px solid transparent;
  border-top: 24px solid var(--accent); z-index: 2; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
}
canvas { max-width: 100%; height: auto; display: block; }
textarea {
  width: 100%; min-height: 12rem; padding: 0.75rem; border: 1px solid var(--border); border-radius: 0.5rem;
  background: var(--bg); color: var(--text); font: inherit; font-size: max(1rem, 1em); resize: vertical;
}
.btn {
  min-height: 44px; padding: 0.5rem 1rem; border-radius: 0.5rem; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font: inherit; font-size: 0.9rem; font-weight: 500; cursor: pointer;
}
.btn-primary { background: var(--accent); border-color: var(--accent); color: light-dark(#fff, #0a1b17); font-weight: 600; }
.result-banner {
  margin-top: 1rem; padding: 0.85rem 1rem; border-radius: 0.625rem; text-align: center;
  background: var(--accent-soft); border: 1px solid var(--accent); font-size: 1.35rem; font-weight: 700;
}
.center-stage { display: flex; flex-direction: column; align-items: center; gap: 1rem; padding: 1.5rem 0; }
.coin {
  width: 128px; height: 128px; border-radius: 50%; display: grid; place-items: center;
  background: var(--accent-soft); border: 4px solid var(--accent); font-size: 1.5rem; font-weight: 700;
  transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
}
.dice-grid { display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center; }
.die {
  min-width: 72px; height: 72px; border-radius: 0.85rem; display: grid; place-items: center;
  background: var(--bg); border: 2px solid var(--accent); font-size: 1.9rem; font-weight: 700;
}
select, input[type="number"] {
  font: inherit; min-height: 42px; padding: 0.4rem 0.65rem; border: 1px solid var(--border);
  border-radius: 0.5rem; background: var(--bg); color: var(--text);
}
:where(button, input, textarea, select, a):focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
[hidden] { display: none !important; }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <h1>Random Picker</h1>
      <a class="back-link" href="/">&larr; dk3zhang.com</a>
    </header>

    <div class="tabs" role="tablist" aria-label="Random tool">
      <button class="tab" type="button" role="tab" data-tab="wheel" aria-selected="true">Spin Wheel</button>
      <button class="tab" type="button" role="tab" data-tab="coin" aria-selected="false">Coin Flip</button>
      <button class="tab" type="button" role="tab" data-tab="dice" aria-selected="false">Dice Roll</button>
    </div>

    <main>
      <section class="card" id="panel-wheel">
        <div class="wheel-layout">
          <div>
            <div class="wheel-stage">
              <div class="pointer" aria-hidden="true"></div>
              <canvas id="wheel-canvas" width="380" height="380"></canvas>
            </div>
            <div style="display:flex;gap:0.5rem;justify-content:center;margin-top:1rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="spin-btn">Spin!</button>
              <button type="button" class="btn" id="remove-winner-btn" hidden>Remove winner</button>
            </div>
            <div class="result-banner" id="wheel-result" role="status" aria-live="polite" hidden></div>
          </div>
          <div>
            <label for="wheel-items" style="display:block;font-weight:600;font-size:0.875rem;margin-bottom:0.35rem;">Options (one per line, or drop/paste a list)</label>
            <textarea id="wheel-items">Pizza
Sushi
Tacos
Ramen
Burgers
Thai</textarea>
          </div>
        </div>
      </section>

      <section class="card" id="panel-coin" hidden>
        <div class="center-stage">
          <div class="coin" id="coin-face" aria-live="polite">?</div>
          <button type="button" class="btn btn-primary" id="flip-btn">Flip coin</button>
          <div id="coin-stats" style="color:var(--muted);font-size:0.875rem;">Heads: 0 · Tails: 0</div>
        </div>
      </section>

      <section class="card" id="panel-dice" hidden>
        <div class="center-stage">
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;align-items:center;justify-content:center;">
            <label>Count <input id="dice-count" type="number" min="1" max="12" value="2" style="width:4.5rem;"></label>
            <label>Sides
              <select id="dice-sides">
                <option value="4">d4</option>
                <option value="6" selected>d6</option>
                <option value="8">d8</option>
                <option value="10">d10</option>
                <option value="12">d12</option>
                <option value="20">d20</option>
                <option value="100">d100</option>
              </select>
            </label>
            <button type="button" class="btn btn-primary" id="roll-btn">Roll</button>
          </div>
          <div class="dice-grid" id="dice-grid"></div>
          <div id="dice-total" style="font-weight:700;font-size:1.15rem;" role="status" aria-live="polite"></div>
        </div>
      </section>
    </main>
  </div>

  <script>
    function randInt(max) {
      const buf = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / max) * max;
      let val;
      do { crypto.getRandomValues(buf); val = buf[0]; } while (val >= limit);
      return val % max;
    }

    // Tabs
    const tabs = document.querySelectorAll(".tab");
    const panels = {
      wheel: document.getElementById("panel-wheel"),
      coin: document.getElementById("panel-coin"),
      dice: document.getElementById("panel-dice"),
    };
    tabs.forEach((t) => {
      t.addEventListener("click", () => {
        tabs.forEach((x) => x.setAttribute("aria-selected", String(x === t)));
        Object.entries(panels).forEach(([k, el]) => { el.hidden = k !== t.dataset.tab; });
      });
    });

    // Spin Wheel
    const canvas = document.getElementById("wheel-canvas");
    const ctx = canvas.getContext("2d");
    const itemsEl = document.getElementById("wheel-items");
    const spinBtn = document.getElementById("spin-btn");
    const removeWinnerBtn = document.getElementById("remove-winner-btn");
    const wheelResult = document.getElementById("wheel-result");
    const COLORS = ["#0d9488", "#2563eb", "#7c3aed", "#db2777", "#ea580c", "#ca8a04", "#16a34a", "#0891b2"];

    let angle = 0;
    let spinning = false;
    let lastWinnerIndex = -1;

    function getItems() {
      return itemsEl.value.split("\\n").map((s) => s.trim()).filter(Boolean);
    }

    function drawWheel() {
      const list = getItems();
      const cx = canvas.width / 2, cy = canvas.height / 2, r = 175;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!list.length) return;
      const slice = (Math.PI * 2) / list.length;
      list.forEach((label, i) => {
        const start = angle + i * slice;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, start, start + slice);
        ctx.closePath();
        ctx.fillStyle = COLORS[i % COLORS.length];
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.6)";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(start + slice / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#fff";
        ctx.font = "600 15px system-ui, sans-serif";
        const text = label.length > 16 ? label.slice(0, 15) + "…" : label;
        ctx.fillText(text, r - 14, 5);
        ctx.restore();
      });
      ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fillStyle = "#fff"; ctx.fill();
    }

    spinBtn.addEventListener("click", () => {
      const list = getItems();
      if (spinning || list.length === 0) return;
      spinning = true;
      wheelResult.hidden = true;
      removeWinnerBtn.hidden = true;
      const winnerIdx = randInt(list.length);
      const slice = (Math.PI * 2) / list.length;
      // Pointer is at top (-PI/2)
      const targetAngle = -Math.PI / 2 - (winnerIdx + 0.5) * slice;
      const spins = 5 + randInt(3);
      const startAngle = angle;
      const endAngle = targetAngle + spins * Math.PI * 2 + Math.ceil((startAngle - targetAngle) / (Math.PI * 2)) * Math.PI * 2;
      const startTime = performance.now();
      const duration = 3600;

      function frame(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const ease = 1 - Math.pow(1 - t, 3);
        angle = startAngle + (endAngle - startAngle) * ease;
        drawWheel();
        if (t < 1) {
          requestAnimationFrame(frame);
        } else {
          spinning = false;
          lastWinnerIndex = winnerIdx;
          wheelResult.textContent = list[winnerIdx];
          wheelResult.hidden = false;
          removeWinnerBtn.hidden = list.length <= 1;
        }
      }
      requestAnimationFrame(frame);
    });

    removeWinnerBtn.addEventListener("click", () => {
      const list = getItems();
      if (lastWinnerIndex >= 0 && lastWinnerIndex < list.length) {
        list.splice(lastWinnerIndex, 1);
        itemsEl.value = list.join("\\n");
        lastWinnerIndex = -1;
        removeWinnerBtn.hidden = true;
        drawWheel();
      }
    });

    itemsEl.addEventListener("input", drawWheel);
    window.addEventListener("dragover", (e) => e.preventDefault());
    window.addEventListener("drop", async (e) => {
      e.preventDefault();
      const f = e.dataTransfer?.files?.[0];
      if (f) { itemsEl.value = await f.text(); drawWheel(); }
    });
    drawWheel();

    // Coin Flip
    let heads = 0, tails = 0, flips = 0;
    const coinFace = document.getElementById("coin-face");
    const coinStats = document.getElementById("coin-stats");
    document.getElementById("flip-btn").addEventListener("click", () => {
      const isHeads = randInt(2) === 0;
      flips++;
      coinFace.style.transform = "rotateY(" + (flips * 720) + "deg)";
      if (isHeads) heads++; else tails++;
      coinFace.textContent = isHeads ? "Heads" : "Tails";
      coinStats.textContent = "Heads: " + heads + " · Tails: " + tails;
    });

    // Dice Roll
    const diceCount = document.getElementById("dice-count");
    const diceSides = document.getElementById("dice-sides");
    const diceGrid = document.getElementById("dice-grid");
    const diceTotal = document.getElementById("dice-total");
    document.getElementById("roll-btn").addEventListener("click", () => {
      const count = Math.min(12, Math.max(1, parseInt(diceCount.value, 10) || 1));
      const sides = parseInt(diceSides.value, 10) || 6;
      diceGrid.textContent = "";
      let total = 0;
      for (let i = 0; i < count; i++) {
        const val = randInt(sides) + 1;
        total += val;
        const d = document.createElement("div");
        d.className = "die"; d.textContent = String(val);
        diceGrid.appendChild(d);
      }
      diceTotal.textContent = count > 1 ? "Total: " + total : "Rolled: " + total;
    });
  </script>
</body>
</html>`;
