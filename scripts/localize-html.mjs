/**
 * Runs after `next build`. The root layout renders <html lang="en"> on every page,
 * so this sets the right language and direction on the Hebrew pages' static HTML
 * (out/he/**). Browsers, screen readers and search engines read it from <html>.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LOCALES = [{ dir: 'out/he', lang: 'he', textDir: 'rtl' }];

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

for (const { dir, lang, textDir } of LOCALES) {
  const files = htmlFiles(dir);
  if (files.length === 0) throw new Error(`localize-html: no HTML files in ${dir}`);
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const updated = html.replace(/<html lang="en"/, `<html lang="${lang}" dir="${textDir}"`);
    if (updated === html) throw new Error(`localize-html: no <html lang="en"> in ${file}`);
    writeFileSync(file, updated);
    console.log(`localize-html: ${file} -> lang="${lang}" dir="${textDir}"`);
  }
}
