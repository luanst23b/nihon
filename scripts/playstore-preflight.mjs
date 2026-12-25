#!/usr/bin/env node
/**
 * Haru Japanese — Google Play (CH Play) & OWASP MASVS / MobSF Pre-Flight Gate
 * Kiểm tra tự động toàn bộ điều kiện kỹ thuật, bảo mật và pháp lý trước khi build AAB nộp CH Play.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function readJson(relPath) {
  const full = path.join(ROOT, relPath);
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function exists(relPath) {
  return fs.existsSync(path.join(ROOT, relPath));
}

const checks = [];

function check(name, fn) {
  try {
    const detail = fn();
    checks.push({ name, ok: true, detail });
  } catch (err) {
    checks.push({
      name,
      ok: false,
      detail: err instanceof Error ? err.message : String(err),
    });
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

const appJson = readJson('mobile/app.json');
const easJson = readJson('mobile/eas.json');
const backendPkg = readJson('backend/package.json');
const mobilePkg = readJson('mobile/package.json');
const androidCfg = appJson.expo?.android ?? {};
const plugins = appJson.expo?.plugins ?? [];

check('1. Android Package ID & VersionCode (Google Play Identity)', () => {
  assert(
    typeof androidCfg.package === 'string' &&
      /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*){2,}$/.test(androidCfg.package),
    `Invalid Android package name: ${androidCfg.package}`,
  );
  assert(
    Number.isInteger(androidCfg.versionCode) && androidCfg.versionCode >= 1,
    `Invalid android.versionCode: ${androidCfg.versionCode}`,
  );
  return `${androidCfg.package} (versionCode=${androidCfg.versionCode})`;
});

check('2. OWASP MASVS / MobSF Android Manifest Hardening', () => {
  assert(
    androidCfg.allowBackup === false,
    'mobile/app.json expo.android.allowBackup MUST be false',
  );
  const blocked = new Set(androidCfg.blockedPermissions ?? []);
  assert(
    blocked.has('android.permission.SYSTEM_ALERT_WINDOW') &&
      blocked.has('android.permission.WRITE_EXTERNAL_STORAGE'),
    'blockedPermissions should block SYSTEM_ALERT_WINDOW & WRITE_EXTERNAL_STORAGE',
  );
  const perms = new Set(androidCfg.permissions ?? []);
  const banned = [
    'android.permission.ACCESS_FINE_LOCATION',
    'android.permission.READ_CONTACTS',
    'android.permission.CAMERA',
  ].filter((p) => perms.has(p));
  assert(banned.length === 0, `Unnecessary dangerous permissions: ${banned.join(', ')}`);
  return 'allowBackup=false, minimal permissions & blocked transitive perms';
});

check('3. Expo Build Properties (R8/ProGuard, No Cleartext, 16KB SO alignment)', () => {
  const bpEntry = plugins.find(
    (p) => Array.isArray(p) && p[0] === 'expo-build-properties',
  );
  assert(bpEntry && bpEntry[1]?.android, 'Missing configured expo-build-properties android plugin');
  const bp = bpEntry[1].android;
  assert(bp.enableMinifyInReleaseBuilds === true, 'enableMinifyInReleaseBuilds must be true');
  assert(bp.enableShrinkResourcesInReleaseBuilds === true, 'enableShrinkResourcesInReleaseBuilds must be true');
  assert(bp.usesCleartextTraffic === false, 'usesCleartextTraffic must be false for Play Store release');
  assert(bp.useLegacyPackaging === false, 'useLegacyPackaging must be false for 16KB page size alignment');
  assert(mobilePkg.dependencies?.['expo-build-properties'], 'Missing expo-build-properties in mobile/package.json');
  return 'R8 minify + shrinkResources + usesCleartextTraffic=false + 16KB packaging ready';
});

check('4. EAS Build AAB Profile & Google Play Closed Testing Track', () => {
  assert(
    easJson.build?.production?.android?.buildType === 'app-bundle',
    'eas.json build.production.android.buildType must be app-bundle (.aab)',
  );
  assert(
    easJson.submit?.production?.android?.track === 'internal',
    'eas.json submit.production.android.track should target internal testing track',
  );
  return 'buildType=app-bundle (.aab), track=internal';
});

check('5. Google Play Account Deletion (In-App + Public Web Portal) & PDPL 91/2025/QH15', () => {
  const legalCtrl = readText('backend/src/modules/legal/legal.controller.ts');
  const legalScreen = readText('mobile/app/legal.tsx');
  const registerScreen = readText('mobile/app/(auth)/register.tsx');
  assert(
    legalCtrl.includes("Get('privacy-policy')") &&
      legalCtrl.includes("Get('account-deletion')") &&
      legalCtrl.includes("Post('account-deletion')"),
    'Missing public web legal/account-deletion endpoints for Google Play Console',
  );
  assert(
    legalScreen.includes('deleteAccount') && legalScreen.includes('/legal/account-deletion'),
    'Missing in-app deletion or web deletion link in mobile/app/legal.tsx',
  );
  assert(
    registerScreen.includes('useState(false)') && registerScreen.includes('acceptedPrivacy'),
    'Privacy consent checkbox must default to unchecked (false)',
  );
  return 'In-app DELETE /users/me + /api/legal/account-deletion + voluntary consent';
});

check('6. Google Play IAP Policy & AI Safety / User Report & Block', () => {
  const pricingScreen = readText('mobile/app/pricing.tsx');
  const safetyUtil = readText('backend/src/common/security/content-safety.util.ts');
  const mobileSafety = readText('mobile/src/lib/content-safety.ts');
  assert(
    !/sepay|vietqr|chuyển khoản ngân hàng/i.test(pricingScreen),
    'mobile/app/pricing.tsx must NOT offer third-party bank QR checkout inside Play Store app',
  );
  assert(
    safetyUtil.includes('containsPromptInjection') && safetyUtil.includes('isAiInputUnsafe'),
    'Missing Garak-style prompt injection shield in backend/src/common/security/content-safety.util.ts',
  );
  assert(
    mobileSafety.includes('containsBlockedContent') && exists('mobile/app/ranking.tsx'),
    'Missing mobile content safety filter or community ranking safety controls',
  );
  return 'IAP Store-compliant + AI Prompt-Injection/Content filter + UGC Report/Block';
});

check('7. Backend Security Stack (Helmet, @nestjs/throttler, eslint-plugin-security)', () => {
  const deps = backendPkg.dependencies ?? {};
  const devDeps = backendPkg.devDependencies ?? {};
  const mainTs = readText('backend/src/main.ts');
  const appModule = readText('backend/src/app.module.ts');
  const eslintCfg = readText('backend/eslint.config.mjs');
  assert(deps.helmet, 'Missing helmet in backend/package.json');
  assert(deps['@nestjs/throttler'], 'Missing @nestjs/throttler in backend/package.json');
  assert(devDeps['eslint-plugin-security'], 'Missing eslint-plugin-security in backend/package.json');
  assert(mainTs.includes('helmet('), 'backend/src/main.ts must register helmet()');
  assert(appModule.includes('ThrottlerModule') && appModule.includes('ThrottlerGuard'), 'backend/src/app.module.ts must wire ThrottlerModule & ThrottlerGuard');
  assert(eslintCfg.includes('eslint-plugin-security'), 'backend/eslint.config.mjs must enable eslint-plugin-security');
  return 'Helmet + ThrottlerModule + eslint-plugin-security verified';
});

check('8. Security Tooling & CI Pipelines (Semgrep MASVS, Nuclei DAST, Gitleaks, Trivy)', () => {
  const semgrep = readText('.semgrep.yml');
  const ci = readText('.github/workflows/ci-security.yml');
  assert(exists('scripts/nuclei/haru-api-security.yaml'), 'Missing scripts/nuclei/haru-api-security.yaml');
  assert(semgrep.includes('haru-mobile-no-async-storage-secrets'), 'Missing MASVS rules in .semgrep.yml');
  assert(ci.includes('playstore-preflight') && ci.includes('nuclei') && ci.includes('mobsf'), 'CI workflow missing Play Store / Nuclei / MobSF jobs');
  return 'Semgrep MASVS + Nuclei template + MobSF CI + Pre-flight wired';
});

console.log('\n=== Haru Japanese Google Play & Security Pre-Flight Check ===');
let failed = 0;
for (const c of checks) {
  console.log(`${c.ok ? '[PASS]' : '[FAIL]'} ${c.name}: ${c.detail}`);
  if (!c.ok) failed += 1;
}
console.log(`\nSummary: ${checks.length - failed}/${checks.length} Play Store checks passed.\n`);
process.exit(failed > 0 ? 1 : 0);

