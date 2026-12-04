const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.join(__dirname, '..');

test('eas.json memiliki tiga profil lengkap (development, preview APK, production AAB)', () => {
  const eas = JSON.parse(fs.readFileSync(path.join(root, 'eas.json'), 'utf8'));
  assert.equal(eas.cli?.appVersionSource, 'local');

  assert.equal(eas.build?.development?.developmentClient, true);
  assert.equal(eas.build?.development?.android?.buildType, 'apk');

  assert.equal(eas.build?.preview?.developmentClient, false);
  assert.equal(eas.build?.preview?.distribution, 'internal');
  assert.equal(eas.build?.preview?.android?.buildType, 'apk');

  assert.equal(eas.build?.production?.android?.buildType, 'app-bundle');
});

test('app.json memiliki package Android unik, versionName, versionCode, dan plugin fast-tflite', () => {
  const app = JSON.parse(fs.readFileSync(path.join(root, 'app.json'), 'utf8'));
  assert.match(app.expo?.version ?? '', /^\d+\.\d+\.\d+$/);
  assert.equal(app.expo?.android?.package, 'id.notarisai.kelompok2');
  assert.equal(Number.isInteger(app.expo?.android?.versionCode), true);
  assert.equal(app.expo.android.versionCode >= 1, true);
  assert.equal(Boolean(app.expo?.extra?.eas?.projectId), true);
  assert.equal(Array.isArray(app.expo?.plugins), true);
  assert.equal(app.expo.plugins.includes('react-native-fast-tflite'), true);
});

test('metro.config.js mendaftarkan ekstensi aset tflite', () => {
  const metro = fs.readFileSync(path.join(root, 'metro.config.js'), 'utf8');
  assert.match(metro, /assetExts\.push\(['"]tflite['"]\)/);
});

const netSource = fs.readFileSync(path.join(root, 'src/utils/network-error.ts'), 'utf8');
const netSandbox = { exports: {} };
vm.runInNewContext(
  ts.transpileModule(netSource, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText,
  netSandbox,
);
const { isNetworkError, formatServerError, OFFLINE_ERROR_MESSAGE } = netSandbox.exports;

test('network-error menerjemahkan galat mode pesawat Android tanpa membocorkan host Supabase', () => {
  const androidOffline = new Error(
    'fetch failed: java.net.UnknownHostException: Unable to resolve host "krzyuwzyuzlmvsgdfzij.supabase.co": No address associated with hostname',
  );
  assert.equal(isNetworkError(androidOffline), true);
  const formatted = formatServerError(androidOffline, 'Gagal memuat.');
  assert.equal(formatted, OFFLINE_ERROR_MESSAGE);
  assert.doesNotMatch(formatted, /supabase|UnknownHostException|java\.net/i);
});

test('network-error mempertahankan pesan validasi bisnis dari server', () => {
  const rlsError = { message: 'Anda tidak memiliki izin mengubah tahap layanan ini.' };
  assert.equal(isNetworkError(rlsError), false);
  assert.equal(formatServerError(rlsError, 'Gagal.'), rlsError.message);
});

test('network-error menyaring pesan exception mentah dan memakai fallback', () => {
  const rawErr = { message: 'TypeError: Cannot read properties of undefined' };
  assert.equal(formatServerError(rawErr, 'Gagal memuat layanan.'), 'Gagal memuat layanan.');
});
