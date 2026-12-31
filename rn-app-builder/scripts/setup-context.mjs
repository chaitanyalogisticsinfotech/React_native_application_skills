// setup-context.mjs - copies AI_CONTEXT, AGENTS.md and CLAUDE.md into the project.
// It never overwrites a file that already exists.
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const templates = join(dirname(fileURLToPath(import.meta.url)), '..', 'templates');
const project = process.cwd();

// Stop early if we are not inside a JavaScript project folder.
if (!existsSync(join(project, 'package.json'))) {
  console.log('No package.json here. Run this from the project root (or create the app first).');
  process.exit(1);
}

// Copies one file or a whole folder.
const copy = (from, to) => {
  if (statSync(from).isDirectory()) {
    mkdirSync(to, { recursive: true });
    readdirSync(from).forEach((name) => copy(join(from, name), join(to, name)));
  } else if (existsSync(to)) {
    console.log('kept    ', to.replace(project, '.'));
  } else {
    copyFileSync(from, to);
    console.log('created ', to.replace(project, '.'));
  }
};

readdirSync(templates).forEach((name) => copy(join(templates, name), join(project, name)));
