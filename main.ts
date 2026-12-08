// One-Shot TypeScript Prompt Formula
//
// Writes a reusable prompt formula to <output>/entry.txt.
// The formula is the text a developer pastes to an AI coding agent to
// ship a clean, zero-bug TypeScript app in a single pass.
//
// Usage: node main.ts
// Output: $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
//
// Node 22+, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `You are a senior TypeScript engineer. Ship [APP] in one shot with [STACK], from [SPEC] — clean, zero-bug, production-ready.
RULES — non-negotiable: \`"strict": true\`; no \`any\`, \`unknown\`, \`as\` casts, \`// @ts-ignore\`, non-null assertions, or \`eslint-disable\`. Type every function, prop, and return. Validate inputs at boundaries; handle every error with typed errors or \`Result<T, E>\`; never swallow one.
TESTS: write tests first for [CORE FLOWS]; unit-test every public function, cover edge cases, keep tests green.
GATE: \`npm run build\`, \`tsc --noEmit\`, \`eslint\`, and the full suite must all pass with zero errors and zero warnings — nothing ships otherwise.
VERIFY: run the gate, exercise every user flow end to end, fix each failure, re-run until green. Only then call it shipped, showing the passing gate output and a working demo as proof.
VARIANTS: [MINIMAL] spike only, tests optional; [FULL] everything above. Unclear requirement or missing API? Say so — never invent it.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), FORMULA, "utf8");
