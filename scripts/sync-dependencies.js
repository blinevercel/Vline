import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, '..');

try {
  console.log('[v0] Syncing npm dependencies...');
  execSync('npm install', {
    cwd: projectRoot,
    stdio: 'inherit'
  });
  console.log('[v0] Dependencies synchronized successfully');
  process.exit(0);
} catch (error) {
  console.error('[v0] Error syncing dependencies:', error.message);
  process.exit(1);
}
