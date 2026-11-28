// Builds a static export with the GitHub Pages basePath, on any OS.
import { spawnSync } from 'node:child_process';

const bin = process.platform === 'win32' ? 'next.cmd' : 'next';
const result = spawnSync(bin, ['build'], {
  stdio: 'inherit',
  env: { ...process.env, GITHUB_PAGES: 'true' },
});

process.exit(result.status ?? 1);
