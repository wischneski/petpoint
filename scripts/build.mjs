import { spawnSync } from 'node:child_process';
import { readlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

function defaultBundler() {
  if (process.platform === 'win32') {
    try {
      readlinkSync(import.meta.filename);
    } catch (error) {
      // Webpack's Next.js file tracer can't handle EISDIR from readlink on regular files.
      if (error.code === 'EISDIR') return '--turbopack';
    }
  }

  return '--webpack';
}

const args = process.argv.slice(2);
if (!args.some((arg) => ['--webpack', '--turbopack', '--turbo'].includes(arg))) {
  args.unshift(defaultBundler());
}

const next = fileURLToPath(import.meta.resolve('next/dist/bin/next'));
const result = spawnSync(process.execPath, [next, 'build', ...args], { stdio: 'inherit' });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
