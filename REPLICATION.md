# Replication Protocol (`REPLICATION.md`)

Clean-clone instructions to independently verify static syntax/integrity checks and run the interactive browser workbench.

## 1. Prerequisites

- **Static Verification:** Node.js `>= 20` (zero external npm dependencies).
- **Interactive Browser Run:** Python 3 (`http.server`) or any static HTTP file server, plus a WebGL2-capable browser (Chrome/Edge, Firefox, or Safari).

## 2. Clean-Clone Verification Steps

```bash
git clone https://github.com/0thernes/dimension-omega-singularity.git
cd dimension-omega-singularity
node scripts/verify.mjs
```

Expected output: exit code `0`, confirming:
1. Every inline `<script>` block in `index.html`, `quantum_neural_manifold_3d.html`, and `studio.html` parses cleanly with zero JavaScript syntax errors.
2. `index.html` and `quantum_neural_manifold_3d.html` are byte-identical.
3. All 60 domain definitions (`id: 1`..`60`) are present in the catalog.
4. `VERSION`, `CHANGELOG.md`, and `CITATION.cff` agree on `5.4.0`.
5. Zero local Windows filesystem path leaks exist in tracked files.

## 3. Interactive Browser Run

```bash
python3 -m http.server 8080
```

Open <http://127.0.0.1:8080/index.html> (main DIMENSION Omega v5.4 workbench) or <http://127.0.0.1:8080/studio.html> (companion generative manifold synthesizer) and inspect browser DevTools console for zero uncaught errors.

## 4. Replication Log

| Date | Replicator | Environment | Scope Verified | Result |
|---|---|---|---|---|
| 2026-11-27 | Alexander Stephen Donahue (AI-assisted audit) | Windows 11, Node.js | `node scripts/verify.mjs` (inline JS syntax, mirror parity, 60-domain catalog, version sync, privacy check) | PASS (static only; WebGL2 runtime FPS not re-measured in headless run) |
