import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from './calculator';

test('calculate는 사칙연산을 수행하고 0 나누기는 오류를 던진다', () => {
  assert.equal(calculate(3, '+', 4), 7);
  assert.equal(calculate(10, '-', 4), 6);
  assert.equal(calculate(6, '*', 7), 42);
  assert.equal(calculate(6, 'x', 7), 42);
  assert.equal(calculate(9, '/', 3), 3);
  assert.throws(() => calculate(1, '/', 0), /0으로 나눌 수 없습니다/);
});
