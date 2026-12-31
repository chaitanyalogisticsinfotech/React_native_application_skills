// check-project.mjs - runs the project's checks and lists risky code.
// It only reads files. It does not fix or change anything.
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

if (!existsSync('package.json')) {
  console.log('No package.json here. Run this from the project root.');
  process.exit(1);
}
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
let failed = false;

// 1. Run a check and remember if it failed.
const run = (label, command) => {
  console.log(`\n== ${label}: ${command}`);
  try {
    execSync(command, { stdio: 'inherit' });
    console.log(`PASS ${label}`);
  } catch {
    failed = true;
    console.log(`FAIL ${label}`);
  }
};

// --no-install stops npx from downloading a tool the project does not have.
if (existsSync('tsconfig.json')) run('Type-check', 'npx --no-install tsc --noEmit');
else console.log('SKIP Type-check (no tsconfig.json)');
for (const name of ['lint', 'test']) {
  if (pkg.scripts?.[name]) run(name, `npm run ${name}`);
  else console.log(`SKIP ${name} (no script)`);
}

// 2. Simple text search for common mistakes. These are hints and need a human look.
const rules = [
  ['console.log left in code', /console\.log\(/],
  ['"any" type', /(:\s*any\b|\bas any\b)/],
  ['ts-ignore', /@ts-ignore/],
  ['possible hardcoded secret', /(api[_-]?key|secret|password|token)\s*[:=]\s*['"][A-Za-z0-9_\-.]{12,}['"]/i],
  ['token saved in AsyncStorage', /AsyncStorage\.setItem\([^)]*token/i],
  ['insecure http address', /['"`]http:\/\/(?!localhost|10\.0\.2\.2|127\.0\.0\.1)/],
];

const scan = (path) => {
  if (statSync(path).isDirectory()) {
    readdirSync(path)
      .filter((name) => name !== 'node_modules')
      .forEach((name) => scan(join(path, name)));
  } else if (/\.(ts|tsx|js|jsx)$/.test(path)) {
    readFileSync(path, 'utf8').split('\n').forEach((line, index) => {
      for (const [label, pattern] of rules) {
        // Print only the location, so a real secret is never copied into logs.
        if (pattern.test(line)) console.log(`WARN ${label}: ${path}:${index + 1}`);
      }
    });
  }
};

console.log('\n== Risky patterns');
const targets = ['src', 'App.tsx', 'App.js'].filter((path) => existsSync(path));
if (targets.length) targets.forEach(scan);
else console.log('SKIP (no src folder or App file)');

process.exit(failed ? 1 : 0);
