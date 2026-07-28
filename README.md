# Summer Tech & Creative Leadership Training

Marketing site and registration portal for the 4-week Summer Training Program —
Stephen Akintayo Foundation, in partnership with Stephen Akintayo University.

A static React site. No backend, no database, no API keys, nothing secret in
this repository. It talks to exactly two services, both by plain URL:

- **Formspree** — receives registration details
- **Paystack** — a hosted payment page takes the ₦200,000 fee

## Quick start

```bash
npm install
npm run dev          # → http://localhost:5173
```

| Script            | Does                         |
| ----------------- | ---------------------------- |
| `npm run dev`     | Dev server                   |
| `npm run build`   | Production bundle to `dist/` |
| `npm run preview` | Serve the built bundle       |
| `npm run lint`    | oxlint                       |

## Stack

React 19 · Vite 8 · Tailwind CSS 4 · Framer Motion 12 · React Router 7 ·
lucide-react

---

## The registration flow

1. Parent fills in [`/register`](src/pages/Register.jsx). Validation runs
   against [`shared/registration.js`](shared/registration.js).
2. On submit, the details `POST` as JSON to Formspree, which emails them to
   whoever owns the form.
3. Only after Formspree responds `{"ok":true}` does the browser redirect to the
   Paystack payment page, with the guardian's `email`, `first_name` and
   `last_name` prefilled. The email is sent `read-only` so it cannot be edited.
4. Paystack takes the payment and emails the parent its receipt.
5. Paystack redirects back to
   [`/register/complete`](src/pages/RegistrationComplete.jsx).

Step 2 fully completes before step 3 begins — if Formspree errors, the message
is shown on the form and the browser never leaves for Paystack. Nobody can pay
without their details being captured first.

Both URLs live in
[`src/config/integrations.js`](src/config/integrations.js).

### Matching payments to registrations

There is no automated link between the two services, so **the email address is
the key**. That is why the site sends it to Paystack as `read-only` — it
guarantees the address on the receipt is identical to the one on the Formspree
submission. To reconcile, match your Formspree inbox against the Paystack
transactions list on email.

Be aware that a parent can submit the form and then abandon checkout. That entry
still lands in your Formspree inbox looking identical to a paid one — the
Paystack dashboard is the only proof of payment.

---

## Going live

### 1. Formspree

Confirm the form at `https://formspree.io/f/xlgqakna` is verified and that
notifications reach the right inbox. **The free tier caps at 50 submissions per
month** and rejects everything after that — check the plan against your expected
intake before launch.

### 2. Paystack payment page

In the Paystack dashboard, on payment page `qt9ga8oaqg`:

- Confirm the amount is **₦200,000**. The site deliberately does not pass an
  `amount` in the URL; if it did, anyone could edit the URL and change what they
  are charged.
- Set the **redirect / success URL** to
  `https://<your-domain>/register/complete`.
- Set a **custom success message** — this appears in the receipt email, so use
  it to welcome the parent and say what happens next.

### 3. Turn on customer receipts

Dashboard → **Settings → Preferences** → enable **"Email receipts to
customers"**, and set your **support email address** under contact settings —
that address appears on the receipt so parents know who to contact.

This is what gives the parent a confirmation email after paying. Verify it is on
before launch; without it they receive nothing.

### 4. Deploy

`npm run build`, then deploy `dist/` to any static host — Vercel, Netlify,
Cloudflare Pages. `vercel.json` and `public/_redirects` are included so deep
links like `/register/complete` survive a hard refresh.

### 5. Test with one real payment

Complete the form yourself and pay. Confirm: the submission reaches Formspree,
the receipt reaches your inbox, and the browser lands back on
`/register/complete`.

---

## Project layout

```
shared/registration.js       Validation rules and the fee constant
src/
  config/integrations.js     Formspree + Paystack URLs, prefill builder
  data/program.js            All site copy. Edit here, not in components.
  lib/
    formspree.js             Builds and submits the registration
    utils.js                 cn() class merger
    motion.js                Shared Framer Motion variants
    icons.js                 Icon name → component registry
  components/
    ui/                      Button, Field, Section, Reveal
    layout/                  Navbar, Footer, ScrollManager
    sections/                Hero, Programme, Curriculum, Electives,
                             Facility, Outcomes, Faq, CallToAction
  pages/                     Home, Register, RegistrationComplete, NotFound
```

### Editing content

Nearly all copy lives in [`src/data/program.js`](src/data/program.js) —
schedule, venue, curriculum pillars, FAQs, nav links.

Contact email, phone, social links and the registration deadline
(9 August 2026) are all set.

**One placeholder remains**, marked `TODO` in `keyFacts`:

- `startDate` — the programme start date. It is **not rendered anywhere** yet,
  so it is safe to launch without it, but fill it in before adding a countdown
  or a "starts on…" line.

### Brand colours

Defined as `@theme` tokens at the top of [`src/index.css`](src/index.css) —
`--color-brand-*` (navy) and `--color-accent-*` (gold). Change them there and
the whole site re-skins; no component hard-codes a colour. The current palette
is a sensible default, not the Foundation's official brand palette.

---

## Accessibility

Labelled controls with `aria-invalid` / `aria-describedby`, focus moves to the
first invalid field on submit, a skip-to-content link, and semantic accordion
markup. All animation is disabled under `prefers-reduced-motion`.
