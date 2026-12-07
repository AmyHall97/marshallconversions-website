# marshall-conversions-website

Two-page guide-price lead funnel for **Marshall Conservatory Conversions** (conservatory roof replacements).

| Route | File | Purpose |
|---|---|---|
| `/` | `index.html` | Page 1: opt-in with the GHL survey embed |
| `/price-guide` | `price-guide.html` | Page 2: guide-price cards plus the GHL calendar embed |
| `/guide-price` | `guide-price.html` | Redirects to `/price-guide` |
| any other | `404.html` | Not-found page |

Flat file structure (no folders) so GitHub's web upload can't overwrite anything.

## Commands

```bash
npm install
npm run dev       # local dev (rewrites /price-guide and /guide-price)
npm run build     # outputs to dist/
npm run preview   # serve the built site (same rewrites)
npx wrangler deploy
```

## Cloudflare Worker

`wrangler.jsonc` serves `./dist` as static assets (`html_handling: auto-trailing-slash`, `not_found_handling: 404-page`).
Build command: `npm run build` · Deploy command: `npx wrangler deploy` · Custom domain: `price-guide.<domain>`.

## Placeholders to replace (search the code for these)

- `GUIDE PRICE PLACEHOLDER`: four `£X,XXX – £X,XXX` guide prices on Page 2
- `SALES DATA PLACEHOLDER`: four "X% of our customers choose this" lines on Page 2
- `VERIFY which tier is most popular`: the "Most popular" tag (currently on Victorian)
- `OFFER`: "Solid roof upgrades from just £1,495", taken from the client's current ad. Verify it before launch.
- `TODO (GHL)`: set the survey redirect to `https://price-guide.<domain>/price-guide`
- `TODO: pass selected tier`: in `price-guide.js`

## Rules for future edits

- No contact info anywhere (no phone, email, address, tel:/mailto:).
- Page 1: no prices, and every button links only to `#form`.
- Nav is the logo plus one CTA only. The footer is plain text with no links and no coverage area.
- The Page 2 calendar section is always visible.
