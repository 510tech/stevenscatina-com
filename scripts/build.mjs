import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';

// A directory with unexpected files must never be published as this site.
const files = ['index.html', 'assets/510tech-wordmark.svg', 'assets/steven-scatina.jpg'];
mkdirSync('dist/assets', { recursive: true });
for (const name of readdirSync('dist', { recursive: true })) {
  if (name !== 'assets' && !files.includes(name.replaceAll('\\', '/'))) {
    throw new Error('Unexpected file in dist. Build in a clean directory.');
  }
}
for (const file of files) copyFileSync(file, 'dist/' + file);
