/**
 * Runs after `next build`. Fills the practical-details blocks in the machine-readable
 * text files (llms.txt, llms-full.txt) from app/lib/practical-details.json, so the
 * location, working languages and advisory format live in one place and the English
 * and Hebrew copies cannot drift.
 *
 * The source files in public/ carry empty markers; this script writes the served
 * copies into out/. A missing marker throws, so a silent no-op cannot ship.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const facts = JSON.parse(readFileSync('app/lib/practical-details.json', 'utf8'));

const blocks = {
  en: [
    '## Practical details',
    '',
    `- Based in: ${facts.en.location}`,
    `- Working languages: ${facts.en.languages}`,
    `- Advisory format: ${facts.en.advisory}`,
  ].join('\n'),
  he: [
    '### פרטים פרקטיים',
    '',
    `- מיקום: ${facts.he.location}`,
    `- שפות עבודה: ${facts.he.languages}`,
    `- פורמט ייעוץ: ${facts.he.advisory}`,
  ].join('\n'),
};

const files = ['llms.txt', 'llms-full.txt'];

for (const file of files) {
  let text = readFileSync(`public/${file}`, 'utf8');
  for (const [lang, block] of Object.entries(blocks)) {
    const pattern = new RegExp(
      `<!-- practical-details-${lang}:start -->[\\s\\S]*?<!-- practical-details-${lang}:end -->`,
    );
    if (!pattern.test(text)) {
      throw new Error(`build-llm-text: missing practical-details-${lang} marker in public/${file}`);
    }
    text = text.replace(pattern, block);
  }
  writeFileSync(`out/${file}`, text);
  console.log(`build-llm-text: out/${file} written`);
}
