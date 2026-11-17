import { execFileSync } from 'node:child_process';
import { watch } from 'node:fs';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../', import.meta.url));
const debounceMs = 1200;

function git(args, captureOutput = false) {
  try {
    return execFileSync('git', args, {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: captureOutput ? ['ignore', 'pipe', 'pipe'] : 'inherit',
    }).trim();
  } catch (error) {
    const detail = error.stderr?.toString().trim() || error.message;
    console.error(`git ${args.join(' ')} failed: ${detail}`);
    process.exit(1);
  }
}

const initialChanges = git(['status', '--porcelain'], true);
if (initialChanges) {
  console.error(
    'Auto-sync stopped: commit, stash, or discard existing changes before starting.',
  );
  console.error(initialChanges);
  process.exit(1);
}

const upstream = git(
  ['rev-parse', '--abbrev-ref', '--symbolic-full-name', '@{upstream}'],
  true,
);
if (!upstream) {
  console.error('Auto-sync stopped: the current branch has no configured upstream.');
  process.exit(1);
}

console.log(`Watching ${repoRoot} for changes. Press Ctrl+C to stop.`);

let timer;
const watcher = watch(repoRoot, { recursive: true }, (_eventType, filename) => {
  if (filename && filename.toString().split(/[\\/]/).includes('.git')) return;

  clearTimeout(timer);
  timer = setTimeout(() => {
    if (!git(['status', '--porcelain'], true)) return;

    git(['add', '.']);
    if (!git(['diff', '--cached', '--name-only'], true)) return;

    git(['commit', '-m', 'auto update']);
    git(['push']);
  }, debounceMs);
});

watcher.on('error', (error) => {
  console.error(`File watcher failed: ${error.message}`);
  watcher.close();
  process.exitCode = 1;
});
