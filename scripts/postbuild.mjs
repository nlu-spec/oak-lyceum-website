// Writes per-route HTML (correct titles and Open Graph tags for crawlers), sitemap.xml and robots.txt.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { loadEnv } from 'vite';
const env = loadEnv('production', process.cwd());
const site = (env.VITE_SITE_URL || 'https://oaklyceum.org').replace(/\/$/, '');
const seo = JSON.parse(readFileSync('src/lib/seo.json', 'utf8'));
const html = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
for (const [path, [title, desc]] of Object.entries(seo)) {
  const out = html
    .replace(/<title>.*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(name="description" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(property="og:description" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(property="og:url" content=")[^"]*/, `$1${site}${path}`)
    .replace(/(property="og:image" content=")[^"]*/, `$1${site}/images/og.png`)
    .replace(/(rel="canonical" href=")[^"]*/, `$1${site}${path}`);
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path === '/' ? '' : path}/index.html`, out);
}
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(seo).map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
