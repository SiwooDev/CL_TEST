# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A small TypeScript CLI calculator (`calc <number> <operator> <number>`). Requires Node.js 20+. No runtime dependencies; dev dependencies are only `typescript` and `@types/node`.

## Commands

```bash
npm install
npm run build              # tsc: src/ -> dist/ (CommonJS, ES2022, strict)
npm start -- 3 + 4         # run the built CLI (node dist/index.js)
npm test                   # tsc, then node --test dist/calculator.test.js
```

There is no linter or formatter configured.

Tests use Node's built-in runner (`node:test` + `node:assert/strict`), not Jest/Vitest. They run against the **compiled** output in `dist/`, so always compile first. To run a single test by name:

```bash
npx tsc && node --test --test-name-pattern="<pattern>" dist/calculator.test.js
```

Test files live next to the source (`src/*.test.ts`) and are compiled into `dist/` along with everything else. `npm test` only runs `dist/calculator.test.js`; a new test file must be added to the `test` script.

## Architecture

- `src/calculator.ts` — pure logic. `calculate(a, op, b)` switches on the operator string and throws `Error` for division by zero or an unknown operator. `x` and `*` are both multiplication.
- `src/index.ts` — CLI entry point (has the `#!/usr/bin/env node` shebang; exposed as the `calc` bin via `npm link`). It validates argument count, parses numbers (rejecting empty/NaN input), calls `calculate`, and on any error prints `오류: <message>` plus the usage text and sets `process.exitCode = 1` (it does not call `process.exit`).

Adding an operator touches several places: the `switch` and `Operator` type in `calculator.ts`, the `USAGE` string in `index.ts`, the operator table in `README.md`, and the tests.

## Conventions

- User-facing messages, error messages, test names, and the README are written in **Korean**; keep new ones consistent.
- Tests assert on error messages with regexes matching the Korean text, so changing a message requires updating the test.

## Shell caveats (from README)

- Prefer `x` over `*` for multiplication on the command line; some shells glob-expand `*`.
- In Git Bash, a bare `/` argument gets rewritten as a path, so division fails. Run division examples in PowerShell or cmd.
