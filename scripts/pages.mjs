import { mkdirSync, readFileSync, writeFileSync, globSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname } from 'node:path';

const revision = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
const pages = globSync('**/index.html', { cwd: 'dist' });
for (const file of pages) {
  const path = 'dist/' + file;
  const html = readFileSync(path, 'utf8');
  writeFileSync(path, html.replace('</head>', `<meta name="glossgurus-revision" content="${revision}">\n</head>`));
  if (file !== 'index.html' && file !== 'podbor/index.html' && !file.startsWith('uslugi/')) continue;
  const url = '/glossgurus/' + file.slice(0, -'index.html'.length);
  const legacy = 'dist/preview/' + file;
  mkdirSync(dirname(legacy), { recursive: true });
  writeFileSync(legacy, `<!doctype html><html lang="ru"><meta charset="utf-8">
<title>GlossGurus</title><meta name="robots" content="noindex">
<script>location.replace('${url}' + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${url}"></noscript>
<a href="${url}">Перейти на сайт GlossGurus</a></html>\n`);
}
writeFileSync('dist/.nojekyll', '');
