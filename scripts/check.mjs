// "Lint": every HTML page must have a title and lang, every local link/script/stylesheet must exist, every JS file must parse.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const root = process.cwd(); let errors = 0;
const fail = (m) => { console.error('FAIL ' + m); errors++; };
const pages = fs.readdirSync(root).filter((f) => f.endsWith('.html'));
for (const f of pages) {
  const s = fs.readFileSync(f, 'utf8');
  if (!/<title>.+<\/title>/.test(s)) fail(`${f}: missing <title>`);
  if (!/<html[^>]*\blang=/.test(s)) fail(`${f}: missing lang attribute`);
  for (const m of s.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1]; if (/^(https?:|mailto:|#|javascript:|\/\/)/.test(u)) continue;
    const t = u.split(/[?#]/)[0]; if (t && !fs.existsSync(path.join(root, t))) fail(`${f}: broken link "${u}"`);
  }
}
for (const f of fs.readdirSync('js').filter((x) => x.endsWith('.js'))) {
  try { new vm.Script(fs.readFileSync(path.join('js', f), 'utf8'), { filename: f }); } catch (e) { fail(`js/${f}: ${e.message}`); }
}
if (errors) { console.error(`${errors} problem(s) found.`); process.exit(1); }
console.log(`OK: ${pages.length} pages and ${fs.readdirSync('js').length} scripts checked.`);
