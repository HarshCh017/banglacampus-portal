import fs from 'fs';
import path from 'path';

const appDir = path.join(process.cwd(), 'src', 'app');
const nextDir = path.join(process.cwd(), '.next');

// Clean .next entirely to avoid stale pages/_document / _app artifacts
// that cause "Cannot find module for page: /_document" errors on Windows.
if (fs.existsSync(nextDir)) {
  fs.rmSync(nextDir, { recursive: true, force: true });
  console.log('[Prepare Build] Cleaned stale .next directory.');
}

function ensureDir(p) {
  if (!fs.existsSync(p)) {
    fs.mkdirSync(p, { recursive: true });
  }
}

ensureDir(path.join(nextDir, 'types', 'app'));
ensureDir(path.join(nextDir, 'server', 'app'));
ensureDir(path.join(nextDir, 'server', 'pages'));
ensureDir(path.join(nextDir, 'static', 'chunks', 'app'));

function walk(dir, rel) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const relPath = path.join(rel, entry.name);
      ensureDir(path.join(nextDir, 'types', 'app', relPath));
      ensureDir(path.join(nextDir, 'server', 'app', relPath));
      ensureDir(path.join(nextDir, 'static', 'chunks', 'app', relPath));
      walk(path.join(dir, entry.name), relPath);
    }
  }
}

walk(appDir, '');
console.log('[Prepare Build] All .next app directories pre-created.');
