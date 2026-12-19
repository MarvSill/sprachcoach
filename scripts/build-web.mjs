// Baut den Web-Teil der Android-App nach www/:
// dieselbe App wie auf claude.ai, plus Anmeldung (Supabase), Android-Sprachausgabe und eingebaute Schrift.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const OUT = 'www';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT + '/js', { recursive: true });
mkdirSync(OUT + '/fonts', { recursive: true });

for (const f of ['content.js', 'grammar.js', 'app.js', 'native.js', 'config.native.js']) cpSync('js/' + f, `${OUT}/js/${f}`);
cpSync('node_modules/@supabase/supabase-js/dist/umd/supabase.js', `${OUT}/js/supabase.js`);

const weights = [400, 500, 600, 700, 800];
let fontCss = '';
for (const w of weights) {
  cpSync(`node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-${w}-normal.woff2`, `${OUT}/fonts/pjs-${w}.woff2`);
  fontCss += `@font-face{font-family:'Plus Jakarta Sans';font-style:normal;font-display:swap;font-weight:${w};src:url(fonts/pjs-${w}.woff2) format('woff2')}\n`;
}

let html = readFileSync('index.html', 'utf8');
const must = (re, what) => { if (!re.test(html)) throw new Error('index.html: ' + what + ' nicht gefunden'); };
must(/<link[^>]+fonts\.googleapis[^>]+>/, 'Google-Fonts-Link');
html = html.replace(/<link rel="preconnect"[^>]*>\n?/g, '').replace(/<link[^>]+fonts\.googleapis[^>]+>\n?/, `<style>${fontCss}</style>\n`);
must(/<script src="js\/content\.js"><\/script>/, 'content.js');
html = html.replace('<script src="js/content.js"></script>', '<script src="js/config.native.js"></script>\n<script src="js/supabase.js"></script>\n<script src="js/native.js"></script>\n<script src="js/content.js"></script>');
writeFileSync(`${OUT}/index.html`, html);
console.log('www/ gebaut');
