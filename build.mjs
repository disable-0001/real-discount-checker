// node build.mjs: writes docs/**/index.html, docs/sitemap.xml and the README files from texts.mjs.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import T from "./texts.mjs";
const SITE = "https://disable-0001.github.io/real-discount-checker/", REPO = "https://github.com/disable-0001/real-discount-checker";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const html = (s) => esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const law = (l) => `https://eur-lex.europa.eu/legal-content/${l.toUpperCase()}/TXT/?uri=CELEX:01998L0006-20220528`;
const court = (l) => `https://curia.europa.eu/jcms/upload/docs/application/pdf/2024-09/cp240152${l === "nl" ? "en" : l}.pdf`;
const alts = Object.entries(T).map(([l, t]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${t.dir}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}">`;

for (const [l, t] of Object.entries(T)) {
  const up = t.dir ? "../" : "";
  const ld = { "@context": "https://schema.org", "@type": "WebApplication", name: t.title, url: SITE + t.dir, description: t.description, inLanguage: l, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, creator: { "@type": "Organization", name: "HYPEIBIZA", url: "https://hypeibiza.com/" } };
  mkdirSync("docs/" + t.dir, { recursive: true });
  writeFileSync(`docs/${t.dir}index.html`, `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${SITE}${t.dir}">
${alts}
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<nav>${Object.entries(T).map(([k, o]) => k === l ? `<b>${o.name}</b>` : `<a href="${up}${o.dir || "./"}" lang="${k}" hreflang="${k}">${o.name}</a>`).join(" ")}</nav>
<main>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.short)}</p>
<form id="f" onsubmit="return false">
<label>${esc(t.now)}<input name="now" inputmode="decimal" required placeholder="91.00"></label>
<label>${esc(t.tag)}<input name="tag" inputmode="decimal" placeholder="130.00"></label>
<label class="wide">${esc(t.hist)}<textarea name="hist" rows="6" required placeholder="2026-11-03 100.00&#10;2026-11-17 88.00&#10;110.00"></textarea></label>
<button>${esc(t.go)}</button>
</form>
<div id="out" role="status"></div>
<p class="note">${esc(t.priv)}</p>
<h2>${esc(t.exT)}</h2>
<p>${esc(t.ex)}</p>
<h2>${esc(t.howT)}</h2>
<ol>${t.how.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
<h2>${esc(t.factsT)}</h2>
<ul>${t.facts.map(([x, u]) => `<li>${esc(x)} <a href="${u}">hypeibiza.com</a></li>`).join("")}</ul>
<h2>${esc(t.ruleT)}</h2>
<p>${esc(t.rule)} <a href="${esc(law(l))}">${esc(t.law)}</a>, <a href="${court(l)}">${esc(t.court)}</a>.</p>
</main>
<footer><p>${html(t.who)} <a href="${t.dataUrl}">${esc(t.data)}</a>. <a href="${REPO}">GitHub</a>.</p></footer>
<script type="module">
import { check, parse, price } from "${up || "./"}discount.js";
const R = ${JSON.stringify(t.r)}, V = ${JSON.stringify(t.v)}, f = document.getElementById("f"), out = document.getElementById("out");
const eur = new Intl.NumberFormat("${l}", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), pct = new Intl.NumberFormat("${l}", { style: "percent", maximumFractionDigits: 1 });
f.addEventListener("submit", (e) => {
  e.preventDefault();
  const r = check(price(f.now.value), price(f.tag.value), parse(f.hist.value));
  out.replaceChildren();
  const p = document.createElement("p"); p.className = "verdict"; p.textContent = r ? V[r.verdict] : V.none; out.append(p);
  if (!r) return;
  const dl = document.createElement("dl");
  for (const [k, v] of [[R.promised, r.promised === null ? null : pct.format(r.promised / 100)], [R.real, pct.format(r.real / 100)], [R.usual, eur.format(r.usual)], [R.low, r.low30 === null ? null : eur.format(r.low30)]]) {
    if (v === null) continue;
    const dt = document.createElement("dt"), dd = document.createElement("dd"); dt.textContent = k; dd.textContent = v; dl.append(dt, dd);
  }
  out.append(dl);
});
</script>
</body>
</html>
`);
  writeFileSync(t.readme, `# ${t.h1}

${t.short}

**[${t.open}](${SITE}${t.dir})**: ${t.description}

![${t.title}](docs/img/${l}.png)

## ${t.exT}

${t.ex}

## ${t.howT}

${t.how.map((x, i) => `${i + 1}. ${x}`).join("\n")}

## ${t.factsT}

${t.facts.map(([x, u]) => `- ${x} [hypeibiza.com](${u})`).join("\n")}

[${t.data}](${t.dataUrl}) (CSV, CC BY 4.0).

## ${t.ruleT}

${t.rule} [${t.law}](${law(l)}), [${t.court}](${court(l)}).

## ${t.cliT}

\`\`\`bash
node docs/discount.js 91 130 example.csv 2026-11-27
\`\`\`

\`\`\`json
{ "verdict": "below_usual", "usual": 100, "low30": 88, "promised": 30, "real": 9, "against_low30": -3.4 }
\`\`\`

\`\`\`js
import { check, parse } from "./docs/discount.js";
check(91, 130, parse("2026-11-17 88\\n2026-11-24 110\\n100"));
\`\`\`

## ${t.other}

${Object.entries(T).filter(([k]) => k !== l).map(([, o]) => `[${o.name}](${o.readme})`).join(" · ")}

${t.who}

MIT
`);
}
writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(T).map((t) => `<url><loc>${SITE}${t.dir}</loc></url>`).join("\n")}\n</urlset>\n`);
