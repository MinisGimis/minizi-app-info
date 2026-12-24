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

## Deploying

Worker source lives in `src/worker.js` and `src/pages.js`, configured in `wrangler.jsonc`.
