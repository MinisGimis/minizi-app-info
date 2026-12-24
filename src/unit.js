export const UNIT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="robots" content="index, follow">
  <title>Unit Converter | dk3zhang.com</title>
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
.shell { max-width: 52rem; margin-inline: auto; padding: 1.25rem 1rem 3rem; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 1.25rem; padding-bottom: 0.875rem; border-bottom: 1px solid var(--border); }
header h1 { margin: 0; font-size: clamp(1.25rem, 2.5vw, 1.55rem); letter-spacing: -0.02em; }
.back-link { color: var(--muted); text-decoration: none; font-size: 0.875rem; }
.cats { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1rem; }
.cat-btn {
  min-height: 36px; padding: 0.3rem 0.8rem; border-radius: 999px; border: 1px solid var(--border);
  background: var(--surface); color: var(--muted); font: inherit; font-size: 0.875rem; font-weight: 500; cursor: pointer;
}
.cat-btn[aria-selected="true"] { background: var(--accent-soft); border-color: var(--accent); color: var(--accent); font-weight: 600; }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: 0.875rem; padding: 1.25rem; margin-bottom: 1.25rem; }
.conv-grid { display: grid; grid-template-columns: 1fr auto 1fr; gap: 0.75rem; align-items: end; }
@media (max-width: 600px) { .conv-grid { grid-template-columns: 1fr; } }
.field { display: flex; flex-direction: column; gap: 0.35rem; }
label { font-size: 0.8125rem; font-weight: 600; color: var(--muted); }
input, select {
  font: inherit; font-size: max(1rem, 1em); min-height: 44px; padding: 0.5rem 0.75rem;
  border: 1px solid var(--border); border-radius: 0.5rem; background: var(--bg); color: var(--text); width: 100%;
}
.btn {
  min-height: 44px; padding: 0.45rem 0.85rem; border-radius: 0.5rem; border: 1px solid var(--border);
  background: var(--surface); color: var(--text); font: inherit; font-size: 0.9rem; font-weight: 500; cursor: pointer;
}
.all-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr)); gap: 0.65rem; }
.all-item { background: var(--bg); border: 1px solid var(--border); border-radius: 0.6rem; padding: 0.6rem 0.75rem; }
.all-val { font-weight: 700; font-size: 1.02rem; font-variant-numeric: tabular-nums; }
.all-unit { font-size: 0.78rem; color: var(--muted); }
:where(button, input, select, a):focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
  </style>
</head>
<body>
  <div class="shell">
    <header>
      <h1>Unit Converter</h1>
      <a class="back-link" href="/">&larr; dk3zhang.com</a>
    </header>

    <main>
      <div class="cats" id="cats" role="tablist" aria-label="Unit category"></div>

      <section class="card">
        <div class="conv-grid">
          <div class="field">
            <label for="from-val">From</label>
            <input id="from-val" type="number" step="any" value="1">
            <select id="from-unit" aria-label="Source unit"></select>
          </div>
          <button id="swap-btn" type="button" class="btn" aria-label="Swap units">&harr;</button>
          <div class="field">
            <label for="to-val">To</label>
            <input id="to-val" type="number" step="any">
            <select id="to-unit" aria-label="Target unit"></select>
          </div>
        </div>
      </section>

      <section class="card">
        <h2 style="margin:0 0 0.75rem;font-size:1rem;">All Equivalents</h2>
        <div class="all-grid" id="all-grid"></div>
      </section>
    </main>
  </div>

  <script>
    const CATEGORIES = {
      Length: {
        base: "m",
        units: {
          mm: ["Millimeters (mm)", 0.001],
          cm: ["Centimeters (cm)", 0.01],
          m: ["Meters (m)", 1],
          km: ["Kilometers (km)", 1000],
          in: ["Inches (in)", 0.0254],
          ft: ["Feet (ft)", 0.3048],
          yd: ["Yards (yd)", 0.9144],
          mi: ["Miles (mi)", 1609.344],
        },
        defaults: ["km", "mi"],
      },
      Weight: {
        base: "kg",
        units: {
          mg: ["Milligrams (mg)", 0.000001],
          g: ["Grams (g)", 0.001],
          kg: ["Kilograms (kg)", 1],
          t: ["Metric Tons (t)", 1000],
          oz: ["Ounces (oz)", 0.028349523125],
          lb: ["Pounds (lb)", 0.45359237],
          st: ["Stone (st)", 6.35029318],
        },
        defaults: ["kg", "lb"],
      },
      Temperature: {
        temp: true,
        units: {
          C: ["Celsius (°C)"],
          F: ["Fahrenheit (°F)"],
          K: ["Kelvin (K)"],
        },
        defaults: ["C", "F"],
      },
      Volume: {
        base: "L",
        units: {
          ml: ["Milliliters (mL)", 0.001],
          L: ["Liters (L)", 1],
          tsp: ["Teaspoons (US tsp)", 0.00492892],
          tbsp: ["Tablespoons (US tbsp)", 0.0147868],
          cup: ["Cups (US)", 0.236588],
          floz: ["Fluid Ounces (US)", 0.0295735],
          pt: ["Pints (US)", 0.473176],
          qt: ["Quarts (US)", 0.946353],
          gal: ["Gallons (US)", 3.78541],
        },
        defaults: ["L", "gal"],
      },
      Speed: {
        base: "mps",
        units: {
          mps: ["m/s", 1],
          kph: ["km/h", 1 / 3.6],
          mph: ["mph", 0.44704],
          kn: ["Knots", 0.514444],
        },
        defaults: ["kph", "mph"],
      },
      Area: {
        base: "sqm",
        units: {
          sqm: ["Square Meters (m²)", 1],
          sqkm: ["Square Kilometers (km²)", 1e6],
          sqft: ["Square Feet (ft²)", 0.09290304],
          sqyd: ["Square Yards (yd²)", 0.83612736],
          acre: ["Acres", 4046.8564224],
          ha: ["Hectares (ha)", 10000],
        },
        defaults: ["sqm", "sqft"],
      },
      Data: {
        base: "B",
        units: {
          B: ["Bytes (B)", 1],
          KB: ["Kilobytes (KB)", 1000],
          MB: ["Megabytes (MB)", 1e6],
          GB: ["Gigabytes (GB)", 1e9],
          TB: ["Terabytes (TB)", 1e12],
          KiB: ["Kibibytes (KiB)", 1024],
          MiB: ["Mebibytes (MiB)", 1048576],
          GiB: ["Gibibytes (GiB)", 1073741824],
        },
        defaults: ["GB", "GiB"],
      },
    };

    const catsEl = document.getElementById("cats");
    const fromVal = document.getElementById("from-val");
    const toVal = document.getElementById("to-val");
    const fromUnit = document.getElementById("from-unit");
    const toUnit = document.getElementById("to-unit");
    const swapBtn = document.getElementById("swap-btn");
    const allGrid = document.getElementById("all-grid");

    let activeCat = "Length";

    function fmtNum(n) {
      if (!Number.isFinite(n)) return "";
      if (n === 0) return "0";
      const abs = Math.abs(n);
      if (abs >= 1e9 || abs < 1e-6) return n.toPrecision(6);
      return Number(n.toPrecision(8)).toString();
    }

    function convert(val, from, to, catKey) {
      const cat = CATEGORIES[catKey];
      if (cat.temp) {
        let c = val;
        if (from === "F") c = (val - 32) * 5 / 9;
        else if (from === "K") c = val - 273.15;
        if (to === "C") return c;
        if (to === "F") return c * 9 / 5 + 32;
        return c + 273.15;
      }
      const inBase = val * cat.units[from][1];
      return inBase / cat.units[to][1];
    }

    function renderAll(val, from) {
      const cat = CATEGORIES[activeCat];
      allGrid.textContent = "";
      if (!Number.isFinite(val)) return;
      for (const [key, info] of Object.entries(cat.units)) {
        const res = convert(val, from, key, activeCat);
        const div = document.createElement("div");
        div.className = "all-item";
        div.innerHTML = '<div class="all-val"></div><div class="all-unit"></div>';
        div.children[0].textContent = fmtNum(res);
        div.children[1].textContent = info[0];
        allGrid.appendChild(div);
      }
    }

    function recalc(dir = "forward") {
      if (dir === "forward") {
        const v = parseFloat(fromVal.value);
        if (Number.isFinite(v)) {
          toVal.value = fmtNum(convert(v, fromUnit.value, toUnit.value, activeCat));
          renderAll(v, fromUnit.value);
        } else {
          toVal.value = ""; allGrid.textContent = "";
        }
      } else {
        const v = parseFloat(toVal.value);
        if (Number.isFinite(v)) {
          fromVal.value = fmtNum(convert(v, toUnit.value, fromUnit.value, activeCat));
          renderAll(parseFloat(fromVal.value), fromUnit.value);
        } else {
          fromVal.value = ""; allGrid.textContent = "";
        }
      }
    }

    function selectCategory(key) {
      activeCat = key;
      catsEl.querySelectorAll("button").forEach((b) => {
        b.setAttribute("aria-selected", String(b.dataset.cat === key));
      });
      const cat = CATEGORIES[key];
      fromUnit.textContent = "";
      toUnit.textContent = "";
      for (const [u, info] of Object.entries(cat.units)) {
        const o1 = document.createElement("option"); o1.value = u; o1.textContent = info[0]; fromUnit.appendChild(o1);
        const o2 = document.createElement("option"); o2.value = u; o2.textContent = info[0]; toUnit.appendChild(o2);
      }
      fromUnit.value = cat.defaults[0];
      toUnit.value = cat.defaults[1];
      recalc("forward");
    }

    for (const key of Object.keys(CATEGORIES)) {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "cat-btn"; btn.dataset.cat = key; btn.setAttribute("role", "tab");
      btn.textContent = key;
      btn.addEventListener("click", () => selectCategory(key));
      catsEl.appendChild(btn);
    }

    fromVal.addEventListener("input", () => recalc("forward"));
    toVal.addEventListener("input", () => recalc("reverse"));
    fromUnit.addEventListener("change", () => recalc("forward"));
    toUnit.addEventListener("change", () => recalc("forward"));
    swapBtn.addEventListener("click", () => {
      const t = fromUnit.value; fromUnit.value = toUnit.value; toUnit.value = t;
      recalc("forward");
    });

    selectCategory("Length");
  </script>
</body>
</html>`;
