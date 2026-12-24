// Clean SEO + LLM SEO data & helpers for dk3zhang.com
// Intentionally excludes /minizi and all user-created short links.

export const SITE_ORIGIN = "https://dk3zhang.com";
export const SITE_EMAIL = "dk3zhang@uwaterloo.ca";
export const SITE_OG_IMAGE = `${SITE_ORIGIN}/assets/lake-bg.jpg`;

export const PUBLIC_TOOLS = [
  {
    path: "/paint",
    name: "Paint",
    category: "DesignApplication",
    description: "Simple browser drawing canvas with brushes, shapes, text, selection tools, and image paste.",
  },
  {
    path: "/url",
    name: "URL Shortener",
    category: "UtilitiesApplication",
    description: "Create short links on dk3zhang.com with custom slugs, optional expiry dates, password protection, and QR codes.",
  },
  {
    path: "/qrcode",
    name: "QR Code Generator",
    category: "UtilitiesApplication",
    description: "Generate customizable QR codes for URLs, text, WiFi networks, and email with PNG and SVG download.",
  },
  {
    path: "/convert",
    name: "File Converter",
    category: "UtilitiesApplication",
    description: "Convert multiple files in the browser across images, JSON, CSV, TSV, YAML, XML, Markdown, HTML, TXT, and PDF.",
  },
  {
    path: "/json",
    name: "JSON Formatter & Diff",
    category: "DeveloperApplication",
    description: "Format, validate, minify, sort keys, and compare multiple JSON views with semantic or line diff.",
  },
  {
    path: "/text",
    name: "Text Tools & Word Counter",
    category: "UtilitiesApplication",
    description: "Count words, characters, sentences, lines, and estimated reading time, plus case conversion and line cleanup.",
  },
  {
    path: "/timezone",
    name: "Time Zone Converter",
    category: "UtilitiesApplication",
    description: "Live world clocks for major cities and countries plus a date and time converter between time zones.",
  },
  {
    path: "/metadata",
    name: "Metadata Viewer & Eraser",
    category: "UtilitiesApplication",
    description: "Inspect and selectively or bulk strip EXIF, GPS, XMP, IPTC, and text metadata from JPEG, PNG, and WebP files.",
  },
  {
    path: "/color",
    name: "Color Palette & Eyedropper",
    category: "DesignApplication",
    description: "Extract dominant hex color palettes from images and pick exact pixel colors with an interactive eyedropper.",
  },
  {
    path: "/unit",
    name: "Unit Converter",
    category: "UtilitiesApplication",
    description: "Convert between length, weight, temperature, volume, speed, area, and data storage units.",
  },
  {
    path: "/wheel",
    name: "Random Picker, Coin Flip & Dice",
    category: "UtilitiesApplication",
    description: "Spin a custom random picker wheel, flip an animated coin, or roll animated dice up to d100.",
  },
  {
    path: "/timeuntil",
    name: "Time Until Countdown",
    category: "UtilitiesApplication",
    description: "Create shareable countdown links with the target date, time, and event title stored in the URL.",
  },
];

export const ROBOTS_TXT_SEO = `User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Meta-ExternalAgent
Allow: /

User-agent: CCBot
Allow: /

User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;

export const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_ORIGIN}/</loc>
    <priority>1.0</priority>
  </url>
${PUBLIC_TOOLS.map(
  (t) => `  <url>
    <loc>${SITE_ORIGIN}${t.path}</loc>
    <priority>0.8</priority>
  </url>`
).join("\n")}
</urlset>
`;

export const LLMS_TXT = `# dk3zhang.com

> Personal website hosting a collection of simple, fast, browser based everyday utilities with no sign up required.

Contact: ${SITE_EMAIL}
Website: ${SITE_ORIGIN}/

## Tools

${PUBLIC_TOOLS.map((t) => `- [${t.name}](${SITE_ORIGIN}${t.path}): ${t.description}`).join("\n")}
`;

function escAttr(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function buildHeadTags({ path, title, description, isHome = false }) {
  const url = `${SITE_ORIGIN}${path}`;
  const jsonLd = isHome
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            name: "dk3zhang.com",
            url: `${SITE_ORIGIN}/`,
            description,
          },
          {
            "@type": "Person",
            name: "dk3zhang",
            url: `${SITE_ORIGIN}/`,
            email: `mailto:${SITE_EMAIL}`,
          },
          {
            "@type": "ItemList",
            name: "Browser Tools",
            itemListElement: PUBLIC_TOOLS.map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: t.name,
              url: `${SITE_ORIGIN}${t.path}`,
            })),
          },
        ],
      }
    : {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: title,
        url,
        description,
        applicationCategory:
          PUBLIC_TOOLS.find((t) => t.path === path)?.category || "UtilitiesApplication",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        author: {
          "@type": "Person",
          name: "dk3zhang",
          url: `${SITE_ORIGIN}/`,
          email: `mailto:${SITE_EMAIL}`,
        },
      };

  const ldJsonSafe = JSON.stringify(jsonLd).replaceAll("<", "\\u003c");
  return `
  <meta name="description" content="${escAttr(description)}">
  <meta name="author" content="dk3zhang">
  <link rel="canonical" href="${escAttr(url)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="dk3zhang.com">
  <meta property="og:title" content="${escAttr(title)}">
  <meta property="og:description" content="${escAttr(description)}">
  <meta property="og:url" content="${escAttr(url)}">
  <meta property="og:image" content="${escAttr(SITE_OG_IMAGE)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escAttr(title)}">
  <meta name="twitter:description" content="${escAttr(description)}">
  <meta name="twitter:image" content="${escAttr(SITE_OG_IMAGE)}">
  <script type="application/ld+json">${ldJsonSafe}</script>`;
}

export function injectSeoTags(html, pathname) {
  const normalized = pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;

  let meta;
  if (normalized === "/") {
    meta = {
      path: "/",
      title: "dk3zhang.com",
      description:
        "Personal website with simple browser tools including a URL shortener, QR code generator, file converter, JSON formatter, paint canvas, text counter, metadata eraser, color picker, timezone converter, unit converter, random picker wheel, and countdown timer.",
      isHome: true,
    };
  } else {
    const tool = PUBLIC_TOOLS.find((t) => t.path === normalized);
    if (!tool) return html;
    meta = {
      path: tool.path,
      title: `${tool.name} | dk3zhang.com`,
      description: tool.description,
      isHome: false,
    };
  }

  const tags = buildHeadTags(meta);
  return html.replace("</head>", `${tags}\n</head>`);
}
