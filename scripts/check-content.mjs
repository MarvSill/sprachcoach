// Schnelle Prüfung des Lernstoffs vor jedem Build (läuft auch in GitHub Actions).
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['js/content.js', 'js/grammar.js']) vm.runInContext(readFileSync(f, 'utf8'), ctx);
const { COURSE, GRAMMAR, DIALOGS } = ctx.window;
const errors = [];
let n = 0;
for (const u of COURSE) for (const l of u.lessons) l.items.trim().split('\n').forEach((row, i) => {
  n++;
  const f = row.split('|');
  if (f.length !== 8) errors.push(`${l.id}.${i}: ${f.length} statt 8 Felder`);
  if (!f[0] || !f[1] || !f[2]) errors.push(`${l.id}.${i}: Deutsch, Englisch oder Niederländisch fehlt`);
});
for (const L of ['en', 'nl']) {
  for (const g of GRAMMAR[L]) g.q.forEach((q, i) => {
    if (!q[0].includes('___')) errors.push(`${g.id}.${i}: keine Lücke`);
    if (!(q[2] >= 0 && q[2] < q[1].length)) errors.push(`${g.id}.${i}: Lösungsindex ungültig`);
    if (new Set(q[1]).size !== q[1].length) errors.push(`${g.id}.${i}: doppelte Optionen`);
  });
  for (const d of DIALOGS[L]) d.q.forEach((q, i) => { if (!(q[2] >= 0 && q[2] < q[1].length)) errors.push(`${d.id}.${i}: Lösungsindex ungültig`); });
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Lernstoff ok: ${n} Einträge, ${GRAMMAR.en.length + GRAMMAR.nl.length} Grammatik-Module, ${DIALOGS.en.length + DIALOGS.nl.length} Dialoge.`);
