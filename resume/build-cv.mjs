import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (!existsSync(chrome)) throw new Error('Set CHROME_BIN to a local Chrome/Chromium executable.');
const profile = mkdtempSync(join(tmpdir(), 'portfolio-cv-'));
try {
  execFileSync(chrome, [
    '--headless', '--disable-gpu', '--no-pdf-header-footer',
    `--user-data-dir=${profile}`,
    `--print-to-pdf=${join(root, 'public/LeThienVu_CV.pdf')}`,
    pathToFileURL(join(root, 'resume/LeThienVu_CV_VI.html')).href,
  ], { stdio: 'pipe', timeout: 60000 });
  console.log('Generated public/LeThienVu_CV.pdf');
} finally {
  rmSync(profile, { recursive: true, force: true });
}
