const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
const source = path.join(root, 'dist');
const output = path.join(root, 'site');
const files = ['index.html', 'style.css', 'catalog.js', 'app.js', 'catalog-update.js'];
for (const file of files) {
  const sourceFile = path.join(source, file);
  if (file.endsWith('.js')) execFileSync(process.execPath, ['--check', sourceFile], { stdio: 'inherit' });
  if (!fs.statSync(sourceFile).isFile()) throw new Error(`Missing source file: ${file}`);
}
const html = fs.readFileSync(path.join(source, 'index.html'), 'utf8');
for (const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const asset = match[1];
  if (/^(?:https?:|mailto:|\.\/)/.test(asset)) continue;
  if (asset.startsWith('/') || !files.includes(asset)) throw new Error(`Unsupported local asset reference: ${asset}`);
}
fs.mkdirSync(output, { recursive: true });
for (const file of files) fs.copyFileSync(path.join(source, file), path.join(output, file));
fs.writeFileSync(path.join(output, '.nojekyll'), '');
console.log(`Built ${files.length} assets into site/. Relative URLs support the GitHub Pages project path.`);
