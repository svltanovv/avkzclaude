/*
  Cottage prices: the calculator and the price line next to every form read them from here,
  so a price change here changes the texts too.
*/

/** list price with a 30% down payment */
export const BASE_LIST_PRICE = 120_000_000
/** the lowest fixed price (100% payment, also the mortgage price) */
export const MORTGAGE_FIXED_PRICE = 110_000_000
/** the smallest down payment for the 0% installment, in percent of the list price */
export const MIN_DOWN_PAYMENT_PCT = 30
export const MIN_DOWN_PAYMENT = (BASE_LIST_PRICE * MIN_DOWN_PAYMENT_PCT) / 100

/** 110_000_000 → "110", 112_500_000 → "112,5" (with a non-breaking space before "млн" left to the caller) */
export function mlnNumber(value: number): string {
  const mln = value / 1_000_000
  return Number.isInteger(mln) ? String(mln) : mln.toLocaleString('ru-RU', { maximumFractionDigits: 1 })
}
