import test from 'node:test';
import assert from 'node:assert/strict';
import { add } from '../src/calculator.js';

test('sum adds two numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('sum handles negative numbers', () => {
  assert.equal(add(-2, 3), 1);
});
