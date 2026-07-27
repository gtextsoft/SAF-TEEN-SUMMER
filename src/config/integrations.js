/**
 * The two external services this site talks to.
 *
 * Both are plain URLs — there are no API keys, no backend and nothing secret
 * in this project. If either link changes, change it here.
 */

/** Formspree form that receives registration details. */
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xlgqakna'

/** Paystack hosted payment page. The ₦200,000 fee is configured ON the page. */
export const PAYSTACK_PAYMENT_URL = 'https://paystack.shop/pay/qt9ga8oaqg'

/**
 * Build the checkout URL with the payer's details prefilled.
 *
 * Paystack payment pages accept `email`, `first_name`, `last_name`, `amount`
 * and `read-only` (note the hyphen) as query parameters.
 *
 * We deliberately do NOT pass `amount`. The payment page already has the fee
 * configured, and sending it here would let a hand-edited URL change what the
 * customer gets charged.
 *
 * `read-only=email` locks the email field so the Paystack receipt always
 * matches the address on the Formspree submission — that address is how you
 * match a payment back to a registration.
 */
export function buildPaymentUrl({ email, firstName, lastName }) {
  const url = new URL(PAYSTACK_PAYMENT_URL)
  if (email) url.searchParams.set('email', email)
  if (firstName) url.searchParams.set('first_name', firstName)
  if (lastName) url.searchParams.set('last_name', lastName)
  url.searchParams.set('read-only', 'email')
  return url.toString()
}
