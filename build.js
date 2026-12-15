// Gumagawa ng public/index.html mula sa template.html at presyo.txt.
// Pinapatakbo ito ng Render tuwing may pagbabago (walang kailangang i-install).
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'public');
const SITE_URL = (process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || '').replace(/\/$/, '');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Basahin ang presyo.txt
const lines = fs.readFileSync(path.join(ROOT, 'presyo.txt'), 'utf8').split(/\r?\n/);
const groups = [];
const byName = {};
for (const raw of lines) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  const parts = line.split('|').map(p => p.trim());
  if (parts.length < 3 || !parts[0] || !parts[1]) {
    console.warn('Nilaktawan (kulang ang |):', line);
    continue;
  }
  const [cat, item, price, note] = parts;
  if (!byName[cat]) { byName[cat] = { name: cat, rows: [] }; groups.push(byName[cat]); }
  byName[cat].rows.push({ item, price, note: note || '' });
}
if (!groups.length) throw new Error('Walang nabasang presyo sa presyo.txt');

const fmtPrice = p => {
  const n = p.replace(/[₱,\s]/g, '');
  if (/^\d+(\.\d+)?$/.test(n)) return { text: '₱' + Number(n).toLocaleString('en-PH', { maximumFractionDigits: 2 }), ask: false };
  return { text: p || 'Magtanong', ask: true };
};

const pricesHtml = groups.map(g => {
  const rows = g.rows.map(r => {
    const p = fmtPrice(r.price);
    const note = r.note ? `<small>${esc(r.note)}</small>` : '';
    return `          <div class="prow"><span class="it">${esc(r.item)}${note}</span><span class="lead" aria-hidden="true"></span><span class="pr${p.ask ? ' ask' : ''}">${esc(p.text)}</span></div>`;
  }).join('\n');
  return `        <div class="pgroup">\n          <h3>${esc(g.name)}</h3>\n${rows}\n        </div>`;
}).join('\n');

// Petsa ngayon sa oras ng Pilipinas
const now = new Date();
const updated = now.toLocaleDateString('en-PH', { timeZone: 'Asia/Manila', month: 'short', day: 'numeric', year: 'numeric' });
const year = now.toLocaleDateString('en-PH', { timeZone: 'Asia/Manila', year: 'numeric' });

let html = fs.readFileSync(path.join(ROOT, 'template.html'), 'utf8');
html = html
  .replace('{{PRICES}}', pricesHtml)
  .replace('{{UPDATED}}', esc(updated))
  .replace('{{YEAR}}', esc(year))
  .replace('{{CANONICAL}}', SITE_URL ? `<link rel="canonical" href="${SITE_URL}/">\n<meta property="og:url" content="${SITE_URL}/">` : '')
  .split('{{SITE_URL}}').join(SITE_URL);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), html);
// Kopyahin ang logo at iba pang larawan na nasa tabi ng file na ito
for (const f of fs.readdirSync(ROOT)) {
  if (/\.(jpe?g|png|webp|gif|svg|ico)$/i.test(f)) fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f));
}
fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\n' + (SITE_URL ? `Sitemap: ${SITE_URL}/sitemap.xml\n` : ''));
if (SITE_URL) {
  const iso = now.toISOString().slice(0, 10);
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE_URL}/</loc><lastmod>${iso}</lastmod></url></urlset>\n`);
}
console.log(`OK: ${groups.length} kategorya, ${groups.reduce((a, g) => a + g.rows.length, 0)} presyo, SITE_URL=${SITE_URL || '(wala)'}`);
