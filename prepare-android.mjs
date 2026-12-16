import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
if (Number(process.versions.node.split('.')[0]) < 24) throw new Error('Install Node.js 24 or newer for Capacitor 9.');
const cap = resolve('node_modules/@capacitor/cli/bin/capacitor');
function run(command, args, env = process.env) {
  const result = spawnSync(command, args, { stdio: 'inherit', env });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} failed (${result.status})`);
}
// A relative Vite base is essential for the bundled APK, independent of Pages settings.
const env = { ...process.env, VITE_BASE_PATH: './' };
run(process.execPath, [resolve('node_modules/typescript/bin/tsc'), '--noEmit'], env);
run(process.execPath, [resolve('node_modules/vite/bin/vite.js'), 'build'], env);
if (!existsSync('android/app/src/main/AndroidManifest.xml')) run(process.execPath, [cap, 'add', 'android']);
run(process.execPath, [cap, 'sync', 'android']);
const manifestPath = 'android/app/src/main/AndroidManifest.xml';
const iconDir = 'android/app/src/main/res/drawable-nodpi';
mkdirSync(iconDir, { recursive: true });
copyFileSync('public/icons/icon-512.png', `${iconDir}/jtube_launcher.png`);
let manifest = readFileSync(manifestPath, 'utf8');
manifest = manifest.replace(/android:icon="[^"]*"/, 'android:icon="@drawable/jtube_launcher"');
manifest = manifest.replace(/android:roundIcon="[^"]*"/, 'android:roundIcon="@drawable/jtube_launcher"');
writeFileSync(manifestPath, manifest);
console.log('Android project prepared. Run Gradle assembleDebug to generate the APK.');
