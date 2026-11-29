import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tutorialsDir = join(root, 'src/app/tutorials');
const codeViewer = join(root, 'src/app/shared/components/code-viewer/code-viewer');
const outputName = 'sources.generated.ts';
const check = process.argv.includes('--check');

const languages = { html: 'xml', ts: 'typescript', scss: 'scss', css: 'css', json: 'json' };

function rank(name) {
  if (name.endsWith('.spec.ts')) return 2;
  if (name.endsWith('.html')) return 0;
  if (name.endsWith('.ts')) return 1;
  return 3;
}

function exampleDirs() {
  if (!existsSync(tutorialsDir)) return [];
  return readdirSync(tutorialsDir)
    .map((tutorial) => join(tutorialsDir, tutorial, 'examples'))
    .filter((dir) => existsSync(dir))
    .flatMap((dir) => readdirSync(dir).map((example) => join(dir, example)))
    .filter((dir) => statSync(dir).isDirectory());
}

async function render(dir) {
  const files = readdirSync(dir)
    .filter((name) => name !== outputName && statSync(join(dir, name)).isFile())
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((name) => ({
      name,
      language: languages[name.split('.').at(-1)] ?? 'plaintext',
      code: readFileSync(join(dir, name), 'utf8').replace(/\n$/, ''),
    }));
  const importPath = relative(dir, codeViewer).split(sep).join('/');
  const source = [
    `import { CodeFile } from '${importPath.startsWith('.') ? importPath : `./${importPath}`}';`,
    '',
    `export const SOURCES: readonly CodeFile[] = ${JSON.stringify(files)};`,
    '',
  ].join('\n');
  const outputPath = join(dir, outputName);
  const config = await prettier.resolveConfig(outputPath);
  return { outputPath, content: await prettier.format(source, { ...config, filepath: outputPath }) };
}

let stale = [];
for (const dir of exampleDirs()) {
  const { outputPath, content } = await render(dir);
  const current = existsSync(outputPath) ? readFileSync(outputPath, 'utf8') : '';
  if (current === content) continue;
  if (check) {
    stale.push(relative(root, outputPath));
  } else {
    writeFileSync(outputPath, content);
    console.log(`Updated ${relative(root, outputPath)}`);
  }
}

if (stale.length) {
  console.error(`Out of date, run "npm run snippets":\n${stale.map((p) => `  ${p}`).join('\n')}`);
  process.exit(1);
}
