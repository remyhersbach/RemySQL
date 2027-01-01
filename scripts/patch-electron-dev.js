#!/usr/bin/env node
// Patches the local Electron.app bundle for development:
//  - CFBundleName / CFBundleDisplayName → RemySQL  (dock tooltip, menus)
//  - CFBundleExecutable → RemySQL                   (app switcher process name)
//  - Renames the main executable to RemySQL and links MacOS/Electron to it
//  - Updates electron/path.txt                      (keeps npx electron working)
//  - Re-signs the macOS bundle after editing Info.plist
//  - Makes node-pty's macOS spawn-helper executable (required for PTY sessions)
// Runs automatically via "postinstall" in package.json.

// Electron 44 downloads its runtime on first require rather than postinstall.
// Install it before patching the bundle (also prepares npm start on other OSes).
require('electron');

if (process.platform !== 'darwin') process.exit(0);

const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chmodSync, existsSync, lstatSync, readdirSync, renameSync, writeFileSync } = require('node:fs');

const bundle = path.join(__dirname, '..', 'node_modules', 'electron', 'dist', 'Electron.app');
const plist  = path.join(bundle, 'Contents', 'Info.plist');
const macos  = path.join(bundle, 'Contents', 'MacOS');
const originalExecutable = path.join(macos, 'Electron');
const renamedExecutable = path.join(macos, 'RemySQL');
const pathtxt = path.join(__dirname, '..', 'node_modules', 'electron', 'path.txt');
const buddy  = '/usr/libexec/PlistBuddy';

try {
  execFileSync(buddy, ['-c', 'Set :CFBundleName RemySQL', plist]);
  execFileSync(buddy, ['-c', 'Set :CFBundleDisplayName RemySQL', plist]);
  execFileSync(buddy, ['-c', 'Set :CFBundleExecutable RemySQL', plist]);
  if (existsSync(originalExecutable) && !lstatSync(originalExecutable).isSymbolicLink()) {
    renameSync(originalExecutable, renamedExecutable);
  }
  execFileSync('/bin/ln', ['-sf', 'RemySQL', originalExecutable]);
  execFileSync('/usr/bin/codesign', ['--force', '--deep', '--sign', '-', bundle]);
  writeFileSync(pathtxt, 'Electron.app/Contents/MacOS/RemySQL');
  console.log('Electron.app gepatcht → RemySQL');
} catch (e) {
  console.warn('patch-electron-dev: overgeslagen —', e.message);
}

try {
  const prebuilds = path.join(__dirname, '..', 'node_modules', 'node-pty', 'prebuilds');
  if (existsSync(prebuilds)) {
    for (const dir of readdirSync(prebuilds)) {
      if (!dir.startsWith('darwin-')) continue;
      const helper = path.join(prebuilds, dir, 'spawn-helper');
      if (existsSync(helper)) chmodSync(helper, 0o755);
    }
    console.log('node-pty spawn-helper uitvoerbaar gemaakt');
  }
} catch (e) {
  console.warn('patch-electron-dev: node-pty spawn-helper niet gepatcht —', e.message);
}
