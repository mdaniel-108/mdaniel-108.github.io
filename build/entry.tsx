import { renderToStaticMarkup } from "react-dom/server";
import Profile from "../../lokota-pilot/src/app/daniel-muepu/Profile";
import { en, fr, type Content } from "../../lokota-pilot/src/app/daniel-muepu/content";
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";

const SITE = "https://mdaniel-108.github.io";
const out = process.argv[2];
const css = process.argv[3];
const lk = "../lokota-pilot/src/app/globals.css";

const all = readFileSync(lk, "utf8");
const start = all.indexOf("/* -- Personal research page");
const end = all.indexOf("/* -- Auth ---");
const base = `*,*::before,*::after{box-sizing:border-box}
:root{--font-sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}
html{scroll-behavior:smooth}
body{margin:0;background:#fff;color:#1e293b;font-family:var(--font-sans);line-height:1.6;-webkit-text-size-adjust:100%}
img{max-width:100%}
`;
writeFileSync(`${out}/${css}`, base + all.slice(start, end));

function page(c: Content, path: string, other: string) {
  const body = renderToStaticMarkup(<Profile c={{ ...c, switchHref: other }} />);
  const url = SITE + path;
  return `<!DOCTYPE html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${c.meta.title}</title>
<meta name="description" content="${c.meta.description}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}/">
<link rel="alternate" hreflang="fr" href="${SITE}/fr/">
<meta property="og:type" content="profile">
<meta property="og:title" content="${c.meta.title}">
<meta property="og:description" content="${c.meta.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/people/daniel-muepu.webp">
<link rel="icon" href="data:,">
<link rel="stylesheet" href="/${css}">
</head>
<body>
${body}
</body>
</html>
`;
}

mkdirSync(`${out}/fr`, { recursive: true });
mkdirSync(`${out}/people`, { recursive: true });
writeFileSync(`${out}/index.html`, page(en, "/", "/fr/"));
writeFileSync(`${out}/fr/index.html`, page(fr, "/fr/", "/"));
copyFileSync("../lokota-pilot/public/people/daniel-muepu.webp", `${out}/people/daniel-muepu.webp`);
writeFileSync(`${out}/.nojekyll`, "");
console.log("built");
