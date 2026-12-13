#!/usr/bin/env node
import { calculate } from './calculator';

const USAGE = '사용법: calc <숫자> <연산자 + - x * / ^> <숫자>\n예: calc 3 + 4';

function parseNumber(value: string): number {
  const n = Number(value);
  if (value.trim() === '' || Number.isNaN(n)) {
    throw new Error(`숫자가 아닙니다: ${value}`);
  }
  return n;
}

function main(argv: string[]): void {
  if (argv.length !== 3) {
    console.error(USAGE);
    process.exitCode = 1;
    return;
  }

  try {
    const [left, op, right] = argv;
    const result = calculate(parseNumber(left), op, parseNumber(right));
    console.log(result);
  } catch (err) {
    console.error(`오류: ${(err as Error).message}`);
    console.error(USAGE);
    process.exitCode = 1;
  }
}

main(process.argv.slice(2));
