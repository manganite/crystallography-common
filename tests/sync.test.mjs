// Übernahme in eine App: Kopie, Manifest, Prüfung erkennt Änderungen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, appendFileSync, readFileSync, rmSync, existsSync, cpSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sync, syncKern, versionVon, MANIFEST, KERN_MANIFEST } from '../tools/sync.mjs';
import { pruefen } from '../tools/check.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

test('sync legt lib/common und tools/common mit Manifest an; check findet Änderungen', () => {
  const app = mkdtempSync(join(tmpdir(), 'app-'));
  try {
    writeFileSync(join(app, 'index.html'), '<!doctype html>');
    const { manifest } = sync(ROOT, app);
    assert.equal(manifest.version, versionVon(ROOT));
    assert.ok('lib/common/css/base.css' in manifest.files);
    assert.ok('lib/common/js/quiz-seite.js' in manifest.files);
    assert.ok('lib/common/js/typen.js' in manifest.files);
    assert.ok('tools/common/check.mjs' in manifest.files);
    assert.deepEqual(JSON.parse(readFileSync(join(app, MANIFEST), 'utf8')).files, manifest.files);
    assert.deepEqual(pruefen(app), []);
    appendFileSync(join(app, 'lib/common/css/base.css'), '\n/* geändert */');
    writeFileSync(join(app, 'lib/common/js/neu.js'), '');
    assert.deepEqual(pruefen(app).sort(), ['nicht im Manifest: lib/common/js/neu.js', 'verändert: lib/common/css/base.css']);
    // erneut übernehmen stellt den Stand wieder her
    sync(ROOT, app);
    assert.deepEqual(pruefen(app), []);
  } finally {
    rmSync(app, { recursive: true, force: true });
  }
});

test('Version: semver, gleich in js/version.js und CHANGELOG.md', () => {
  const v = versionVon(ROOT);
  assert.match(v, /^\d+\.\d+\.\d+$/);
  assert.match(readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8'), new RegExp(`^## \\[${v.replace(/\./g, '\\.')}\\] - \\d{4}-\\d{2}-\\d{2}$`, 'm'));
});

/**
 * Ein nachgebautes symcrys: package/ mit package.json, LICENSE, dist/ und pkg/ (wie npm pack es ablegt), dazu das
 * gepackte .tgz. dist/node.js und dist/index.js merken sich, wer geladen wurde.
 */
function symcrysAttrappe(version = '0.18.1', name = 'symcrys') {
  const dir = mkdtempSync(join(tmpdir(), 'symcrys-quelle-'));
  const pkg = join(dir, 'package');
  mkdirSync(join(pkg, 'dist'), { recursive: true });
  mkdirSync(join(pkg, 'pkg'));
  const datei = (/** @type {string} */ f, /** @type {string | Uint8Array} */ inhalt) => writeFileSync(join(pkg, f), inhalt);
  datei('package.json', JSON.stringify({ name, version, type: 'module' }));
  datei('LICENSE', 'MIT License');
  datei('dist/index.js', "globalThis.symcrysGeladen = 'browser';\nexport * from './symcrys.js';\n");
  datei('dist/node.js', "globalThis.symcrysGeladen = 'node';\nexport * from './symcrys.js';\n");
  datei('dist/symcrys.js', `export const version = () => '${version}';\n//# sourceMappingURL=symcrys.js.map\n`);
  datei('dist/symcrys.js.map', '{}');
  datei('dist/symcrys.d.ts', 'export declare function version(): string;\n');
  datei('pkg/symcrys_wasm.js', 'export default 0;\n');
  datei('pkg/symcrys_wasm.d.ts', 'export {};\n');
  datei('pkg/symcrys_wasm_bg.wasm', Uint8Array.from([0, 97, 115, 109, 1, 0, 0, 0, 255, 254]));
  const tgz = join(dir, `symcrys-${version}.tgz`);
  const packen = () => { execFileSync('tar', ['-czf', tgz, '-C', dir, 'package']); return tgz; };
  packen();
  return { dir, pkg, tgz, packen };
}

/** Leere App mit index.html und package.json (damit Node die kopierten .js als Module liest). */
function leereApp() {
  const app = mkdtempSync(join(tmpdir(), 'app-'));
  writeFileSync(join(app, 'index.html'), '<!doctype html>');
  writeFileSync(join(app, 'package.json'), JSON.stringify({ type: 'module' }));
  return app;
}

test('syncKern übernimmt dist/, pkg/ und die Lizenz nach lib/kern/ mit Manifest; check findet Änderungen', () => {
  const app = leereApp();
  const { dir, pkg, tgz } = symcrysAttrappe();
  try {
    assert.deepEqual(pruefen(app).filter((f) => f.includes('lib/kern')), []); // ohne Kern nichts zu prüfen
    const { manifest } = syncKern(tgz, app);
    assert.deepEqual([manifest.name, manifest.version, manifest.quelle], ['symcrys', '0.18.1', 'symcrys-0.18.1.tgz']);
    assert.equal(manifest.paketSha256, createHash('sha256').update(readFileSync(tgz)).digest('hex'));
    assert.deepEqual(Object.keys(manifest.files).sort(), [
      'lib/kern/LICENSE.txt',
      'lib/kern/dist/index.js',
      'lib/kern/dist/node.js',
      'lib/kern/dist/symcrys.d.ts',
      'lib/kern/dist/symcrys.js',
      'lib/kern/index.d.ts',
      'lib/kern/index.js',
      'lib/kern/pkg/symcrys_wasm.js',
      'lib/kern/pkg/symcrys_wasm_bg.wasm',
    ]);
    // das WebAssembly bytegleich, der Code ohne Verweis auf die Source-Map, die nicht mitkommt
    assert.deepEqual(readFileSync(join(app, 'lib/kern/pkg/symcrys_wasm_bg.wasm')), readFileSync(join(pkg, 'pkg/symcrys_wasm_bg.wasm')));
    assert.equal(readFileSync(join(app, 'lib/kern/dist/symcrys.js'), 'utf8'), "export const version = () => '0.18.1';\n");
    assert.deepEqual(JSON.parse(readFileSync(join(app, KERN_MANIFEST), 'utf8')).files, manifest.files);
    const kern = (/** @type {string[]} */ f) => f.filter((x) => x.includes('lib/kern'));
    assert.deepEqual(kern(pruefen(app)), []);
    appendFileSync(join(app, 'lib/kern/index.js'), '// geändert');
    writeFileSync(join(app, 'lib/kern/neu.js'), '');
    assert.deepEqual(kern(pruefen(app)).sort(), ['nicht im Manifest: lib/kern/neu.js', 'verändert: lib/kern/index.js']);
    rmSync(join(app, KERN_MANIFEST));
    assert.deepEqual(kern(pruefen(app)), [`${KERN_MANIFEST} fehlt`]);
  } finally {
    rmSync(app, { recursive: true, force: true });
    rmSync(dir, { recursive: true, force: true });
  }
});

test('Der Einstieg lib/kern/index.js lädt in Node dist/node.js, im Browser dist/index.js', () => {
  const app = leereApp();
  const { dir, tgz } = symcrysAttrappe();
  try {
    syncKern(tgz, app);
    const lade = (/** @type {string} */ vorher) => spawnSync(process.execPath, ['--input-type=module', '-e',
      `const p = process; ${vorher} const m = await import('./lib/kern/index.js'); p.stdout.write(m.version() + ' ' + globalThis.symcrysGeladen);`,
    ], { cwd: app, encoding: 'utf8' });
    assert.equal(lade('').stdout, '0.18.1 node');
    assert.equal(lade('delete globalThis.process;').stdout, '0.18.1 browser'); // wie im Browser: kein process
  } finally {
    rmSync(app, { recursive: true, force: true });
    rmSync(dir, { recursive: true, force: true });
  }
});

test('syncKern verlangt das Paket symcrys mit allen Dateien und löscht die alte Kopie erst dann; sync() lässt lib/kern stehen', () => {
  const app = leereApp();
  const gut = symcrysAttrappe();
  const falsch = symcrysAttrappe('1.0.0', 'anderes');
  try {
    syncKern(gut.tgz, app);
    assert.throws(() => syncKern(gut.pkg, app), /kein Paket symcrys/);
    assert.throws(() => syncKern(falsch.tgz, app), /nicht symcrys/);
    rmSync(join(gut.pkg, 'pkg/symcrys_wasm_bg.wasm')); // wie ein Paket der früheren TypeScript-Bibliothek
    assert.throws(() => syncKern(gut.packen(), app), /pkg\/symcrys_wasm_bg\.wasm fehlt/);
    assert.ok(existsSync(join(app, 'lib/kern/pkg/symcrys_wasm_bg.wasm'))); // alte Kopie unberührt
    sync(ROOT, app);
    assert.ok(existsSync(join(app, KERN_MANIFEST)));
    assert.deepEqual(pruefen(app), []);
  } finally {
    rmSync(app, { recursive: true, force: true });
    rmSync(gut.dir, { recursive: true, force: true });
    rmSync(falsch.dir, { recursive: true, force: true });
  }
});

test('Aufruf --kern: im Ordner der App aus tools/common/, nicht im gemeinsamen Repository', () => {
  const app = mkdtempSync(join(tmpdir(), 'app-'));
  const { dir, tgz } = symcrysAttrappe();
  try {
    writeFileSync(join(app, 'index.html'), '<!doctype html>');
    cpSync(join(ROOT, 'tools'), join(app, 'tools/common'), { recursive: true });
    const inApp = spawnSync(process.execPath, [join(app, 'tools/common/sync.mjs'), '--kern', tgz], { encoding: 'utf8' });
    assert.equal(inApp.status, 0, inApp.stderr);
    assert.match(inApp.stdout, /symcrys 0\.18\.1 \(symcrys-0\.18\.1\.tgz\) nach lib\/kern/);
    assert.ok(existsSync(join(app, KERN_MANIFEST)));
    const imCommon = spawnSync(process.execPath, [join(ROOT, 'tools/sync.mjs'), '--kern', tgz], { encoding: 'utf8' });
    assert.equal(imCommon.status, 2);
  } finally {
    rmSync(app, { recursive: true, force: true });
    rmSync(dir, { recursive: true, force: true });
  }
});
