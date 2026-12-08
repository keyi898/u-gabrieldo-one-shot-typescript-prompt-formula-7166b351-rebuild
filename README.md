# One-Shot TypeScript Prompt Formula

A small program that writes a reusable prompt formula — the text a developer
pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in one
shot.

The formula sets the agent's role, then lays down non-negotiable engineering
constraints (strict typing with no escape hatches, explicit error handling),
tests-first development, a clean build + lint gate, a self-verification loop
with required proof before anything is called shipped, and placeholders /
short variants so it adapts to any project.

## Run

```sh
node main.ts
```

Node 22+, standard library only, no network, deterministic. Writes the
formula to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

## Competition

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/keyi898/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-rebuild/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/keyi898/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-rebuild/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) on make.fun.
