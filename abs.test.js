const { test } = require('node:test');
const assert = require('node:assert/strict');
const { abs } = require('./abs');

test('abs of negative integer', () => {
  assert.equal(abs(-5), 5);
});

test('abs of positive number', () => {
  assert.equal(abs(5), 5);
});

test('abs of zero', () => {
  assert.equal(abs(0), 0);
});

test('abs of numeric string', () => {
  assert.equal(abs('-7'), 7);
});

test('abs of float', () => {
  assert.equal(abs(-3.5), 3.5);
});
