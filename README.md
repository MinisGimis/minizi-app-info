# minizi-app-info

Public support, privacy policy, and terms & conditions for MiniZi, deployed to Cloudflare Workers on `dk3zhang.com/minizi/`.

## Routes

- `https://dk3zhang.com/` — Minimal glass navigation hub (excludes `/minizi` and custom short links; unrecognized paths redirect here)
- `https://dk3zhang.com/minizi/` — MiniZi Support
- `https://dk3zhang.com/minizi/privacy` — MiniZi Privacy Policy
- `https://dk3zhang.com/minizi/terms` — MiniZi Terms & Conditions
- `https://dk3zhang.com/url` — Simple URL shortener (`dk3zhang.com/<slug>`, backed by `LINKS` KV)
- `https://dk3zhang.com/convert` — Client-side batch file converter (images, JSON/CSV/TSV/YAML/XML, Markdown/HTML/TXT, PDF)
- `https://dk3zhang.com/json` — Client-side JSON formatter, validator, minifier, and multi-view diff viewer
- `https://dk3zhang.com/qrcode` — Client-side QR code generator (URL/text, Wi-Fi, email; PNG & SVG)
- `https://dk3zhang.com/text` — Word/character counter, reading time, and case/line tools
- `https://dk3zhang.com/timezone` — World clocks and timezone converter
- `https://dk3zhang.com/metadata` — Bulk metadata viewer and eraser (JPEG, PNG, WebP)
- `https://dk3zhang.com/color` — Image dominant color palette extractor and eyedropper
- `https://dk3zhang.com/unit` — Unit converter
- `https://dk3zhang.com/wheel` — Spin wheel, coin flip, and dice roller
- `https://dk3zhang.com/timeuntil` — Shareable URL-encoded countdown timer
- `https://dk3zhang.com/sitemap.xml` — XML sitemap for public routes only
- `https://dk3zhang.com/llms.txt` — LLM discovery index for public routes only

## Deploying

Worker source lives in `src/worker.js` and `src/pages.js`, configured in `wrangler.jsonc`.
