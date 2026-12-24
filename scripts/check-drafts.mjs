// Uruchamiane automatycznie po `npm run build` (postbuild w package.json).
// Szuka w out/ znaczników [DO UZUPEŁNIENIA: ...] i kończy się błędem, jeśli jakiś jest.
// Dzięki temu szkic tekstu nie trafi przypadkiem na serwer (seo.md, punkt 3.2).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = "out";
const MARK = "DO UZUPEŁNIENIA";
const TEXT_FILES = /\.(html|txt|xml|json)$/;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (TEXT_FILES.test(name)) yield path;
  }
}

const found = [];
for (const file of walk(OUT)) {
  const text = readFileSync(file, "utf8");
  const count = text.split(MARK).length - 1;
  if (count > 0 && file.endsWith(".html")) {
    // Tylko pełne znaczniki z widocznego tekstu; twarde spacje zamieniamy na zwykłe, żeby nie było duplikatów.
    const marks = text.match(/\[DO UZUPEŁNIENIA:[^\]"<\\]*\]/g) ?? [];
    const examples = [...new Set(marks.map((m) => m.replace(/\u00a0|&nbsp;/g, " ")))];
    found.push({ file: relative(OUT, file), count, examples });
  } else if (count > 0) {
    found.push({ file: relative(OUT, file), count, examples: [] });
  }
}

if (found.length === 0) {
  console.log(`check-drafts: brak znaczników „${MARK}” w ${OUT}/. Można wgrywać.`);
  process.exit(0);
}

console.error(`\n✖ check-drafts: w ${OUT}/ są szkice z „${MARK}”. NIE WGRYWAJ tego na serwer.\n`);
for (const { file, count, examples } of found.filter((f) => f.file.endsWith(".html"))) {
  console.error(`  ${file} (${count})`);
  for (const e of examples) console.error(`    - ${e}`);
}
const other = found.filter((f) => !f.file.endsWith(".html")).length;
if (other > 0) console.error(`  oraz ${other} plików pomocniczych (.txt, .json) z tymi samymi tekstami`);
console.error(`\nUzupełnij te miejsca w src/data/serviceTexts.ts i zbuduj stronę ponownie.\n`);
process.exit(1);
