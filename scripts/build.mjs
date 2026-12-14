// Build: copy the deployable files into dist/ (this is what Docker/nginx and Vercel serve).
import fs from 'node:fs';
import path from 'node:path';
const out = path.resolve('dist');
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
const pages = fs.readdirSync('.').filter((f) => f.endsWith('.html'));
for (const f of pages) fs.copyFileSync(f, path.join(out, f));
for (const d of ['css', 'js', 'img']) fs.cpSync(d, path.join(out, d), { recursive: true });
if (!fs.existsSync(path.join(out, 'index.html'))) { console.error('Build failed: index.html is missing.'); process.exit(1); }
console.log(`Built dist/ with ${pages.length} pages, css/ and js/.`);
