import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateVat,
  formatCurrency,
  parseAmount,
  AmountValidationError,
} from "./calculator.js";

test("parses dot and comma decimal separators", () => {
  assert.equal(parseAmount("800"), 800);
  assert.equal(parseAmount("2400,50"), 2400.5);
  assert.equal(parseAmount("470.25"), 470.25);
});

test("rejects invalid amounts", () => {
  for (const value of ["", "abc", "-1", "0", "1000001", "12.345"]) {
    assert.throws(() => parseAmount(value), AmountValidationError);
  }
});

test("calculates VAT and total", () => {
  assert.deepEqual(calculateVat(800, 20), {
    amount: 800,
    vat: 160,
    total: 960,
    rate: 20,
  });
  assert.deepEqual(calculateVat(2400, 10), {
    amount: 2400,
    vat: 240,
    total: 2640,
    rate: 10,
  });
  assert.deepEqual(calculateVat(15000, 0), {
    amount: 15000,
    vat: 0,
    total: 15000,
    rate: 0,
  });
});

test("formats rubles with two decimal places", () => {
  assert.equal(formatCurrency(160), "160,00 ₽");
  assert.equal(formatCurrency(1260), "1\u00a0260,00 ₽");
});
