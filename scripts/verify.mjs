#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const read = (rel) => readFileSync(resolve(root, rel), 'utf8');
const errors = [];

// 1. Validate inline JS syntax in all HTML entrypoints
for (const htmlFile of ['index.html', 'quantum_neural_manifold_3d.html', 'studio.html']) {
  const html = read(htmlFile);
  const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
  if (scripts.length === 0) {
    errors.push(`${htmlFile}: expected at least one inline <script> block`);
    continue;
  }
  scripts.forEach((m, idx) => {
    try {
      new vm.Script(m[1], { filename: `${htmlFile}#script${idx + 1}` });
    } catch (err) {
      errors.push(`${htmlFile}#script${idx + 1}: JS SyntaxError: ${err.message}`);
    }
  });
}

// 2. Verify index.html and quantum_neural_manifold_3d.html mirror parity
const idxBytes = readFileSync(resolve(root, 'index.html'));
const mirrorBytes = readFileSync(resolve(root, 'quantum_neural_manifold_3d.html'));
if (!idxBytes.equals(mirrorBytes)) {
  errors.push('index.html and quantum_neural_manifold_3d.html are not byte-identical');
}

// 3. Verify 60 domains present in index.html
const idxText = idxBytes.toString('utf8');
for (let id = 1; id <= 60; id++) {
  if (!new RegExp('\\{\\s*id:\\s*' + id + '\\s*,').test(idxText)) {
    errors.push(`index.html missing domain definition id: ${id}`);
  }
}

// 4. Version consistency across VERSION, CHANGELOG.md, CITATION.cff
const ver = read('VERSION').trim();
if (!/^\d+\.\d+\.\d+$/.test(ver)) {
  errors.push(`VERSION is not semver: '${ver}'`);
}
if (!read('CHANGELOG.md').includes(`[${ver}]`)) {
  errors.push(`CHANGELOG.md missing [${ver}] section`);
}
if (!read('CITATION.cff').includes(`version: "${ver}"`)) {
  errors.push(`CITATION.cff missing version: "${ver}"`);
}

// 5. Local path leak guard
const localPathRe = /(?:[A-Za-z]:\\|file:\/\/\/[A-Za-z]:|C:\/Users\/|Z:\/\[Vibe|%5BVibe)/i;
for (const f of [
  'index.html',
  'quantum_neural_manifold_3d.html',
  'studio.html',
  'ALIFE_CONSCIOUSNESS_1000_CREATURE_REPORT.md',
  'SUPER_INTELLIGENCE_1000_HIGH_WEIRDNESS_REPORT.md',
  'TSOTCHKE_1000_BIOLOGIC_SUBSTRATES_REPORT.md',
  'README.md',
  'CLAIMS.md',
  'LIMITATIONS.md',
  'REPLICATION.md',
]) {
  if (localPathRe.test(read(f))) {
    errors.push(`Local filesystem path pattern detected in ${f}`);
  }
}

if (errors.length > 0) {
  console.error('[FAIL] dimension-omega-singularity verification failed:');
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}
console.log(`[PASS] dimension-omega-singularity v${ver}: HTML inline JS syntax (3 files), mirror parity, 60 domains, version sync, and local-path checks all passed.`);
