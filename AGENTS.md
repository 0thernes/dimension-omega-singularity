# AGENTS.md

Canonical instructions for every coding agent working in `dimension-omega-singularity`.
`CLAUDE.md`, `GEMINI.md`, `.cursor/rules/build-standard.mdc`, and `llms.txt` point here. Edit this file, never the pointers.

## Project

- Name: `dimension-omega-singularity`
- Purpose: Static HTML/WebGL2/WebAudio 6-DOF non-Euclidean manifold and artificial-life visualization workbench (`v5.4.0`).
- Owner: Alexander Stephen Donahue (Independent Researcher, 0thernes, Spokane, WA, USA; ORCID `0009-0006-8168-9648`)
- Manifest: `repo.yaml` (Build Standard for LLMs v1.2.0)
- Stack: Static HTML5, vanilla JavaScript (ES2022), WebGL2 GLSL ES 3.00, WebAudio API, Node.js 20+ (verification script)
- Layout:
  - `index.html` and byte-identical `quantum_neural_manifold_3d.html`: Main DIMENSION Omega v5.4 workbench
  - `studio.html`: Companion generative manifold synthesizer
  - `TSOTCHKE_1000_BIOLOGIC_SUBSTRATES_REPORT.md`, `SUPER_INTELLIGENCE_1000_HIGH_WEIRDNESS_REPORT.md`, `ALIFE_CONSCIOUSNESS_1000_CREATURE_REPORT.md`: 3,000-mechanism catalog docs
  - `scripts/verify.mjs`: Deterministic static HTML/JS syntax, parity, and metadata checker
- Status: active (experimental research visualization)

## Commands

- Verify syntax, parity, and version sync: `node scripts/verify.mjs`
- Local preview server: `python3 -m http.server 8080`

## Hard Rules (Build Standard v1.2.0)

- R1. Nothing may gate, block, or slow a commit or push. No branch protection, no required status checks, no commit/tag signing requirements, no git hooks, and no failing lint/coverage gates that block commits.
- R2. Commit and push straight to `main`. No pull requests and no feature branches.
- R3. CI is informational. CI reports results on every push. A red CI run is a finding to fix, never a barrier.
- R4. Banned tools and files: no Dependabot/Renovate auto-PRs, no PR templates, no CodeRabbit, no `.github/copilot-instructions.md`, no `FUNDING.yml` unless requested.
- R5. One-person lean, not corporate. Prefer plain text and single commands over ceremony.
- R6. Never fabricate. Every claim, number, and test result must come from a real run of the current code.
- R7. Classify every finding as exactly one of: `bug`, `error`, `issue`, `problem`, `concern`, `dilemma`, `conflict`, `gap`, `hole`, `blindspot`.
- R8. Precedence: owner's explicit instruction, then these hard rules, then Build Standard items, then ecosystem conventions.

## Scientific Honesty & Privacy Rules

- **Real-vs-Metaphor:** Never claim phenomenal consciousness, sentience, biological life, AGI, or physical quantum hardware speedup. All biological and cognitive labels are deterministic classical simulation indicators (`LIMITATIONS.md`).
- **Privacy Firewall:** Never commit local drive-letter or user-home filesystem paths, private repository names, or secrets into any tracked file or commit message.
- **No Unformed Entity Claims:** Credit `Alexander Stephen Donahue (Independent Researcher, 0thernes, Spokane, WA, USA)`; never assert an unformed LLC.
- **License Ownership:** Do not invent or alter a `LICENSE` file without explicit owner instruction.

## Known Traps

- `index.html` and `quantum_neural_manifold_3d.html` are maintained as byte-identical mirrors; update both together and verify with `node scripts/verify.mjs`.
- Inline `<script>` blocks inside the HTML files are large (~300 KB); always run `node scripts/verify.mjs` after editing to catch JavaScript syntax regressions immediately.
