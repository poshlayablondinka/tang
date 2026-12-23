export const MAX_AMOUNT = 1_000_000;

export class AmountValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "AmountValidationError";
  }
}

export function parseAmount(rawAmount) {
  if (typeof rawAmount !== "string" || rawAmount.trim() === "") {
    throw new AmountValidationError("Введите сумму");
  }

  const normalizedAmount = rawAmount.trim().replace(",", ".");
  if (/^-\d+(?:\.\d{1,2})?$/.test(normalizedAmount)) {
    throw new AmountValidationError("Сумма должна быть больше нуля");
  }
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalizedAmount)) {
    throw new AmountValidationError("Введите число с точностью до копеек");
  }

  const amount = Number(normalizedAmount);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new AmountValidationError("Сумма должна быть больше нуля");
  }
  if (amount > MAX_AMOUNT) {
    throw new AmountValidationError("Сумма не должна превышать 1 000 000 ₽");
  }

  return Math.round(amount * 100) / 100;
}

export function calculateVat(amount, rate) {
  if (!Number.isFinite(amount) || amount <= 0 || amount > MAX_AMOUNT) {
    throw new AmountValidationError("Некорректная сумма");
  }
  if (![0, 10, 20].includes(rate)) {
    throw new AmountValidationError("Некорректная ставка НДС");
  }

  const vat = Math.round(amount * rate) / 100;
  const total = Math.round((amount + vat) * 100) / 100;

  return { amount, vat, total, rate };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value) + " ₽";
}
