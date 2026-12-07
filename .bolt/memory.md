# Project memory

## Product intent & audience

- Services business (conservatory/roof installations) with a price-guide page (`/price-guide`, file `price-guide.html`) as its conversion-focused "Page 2".
- Multi-page site: Page 1 (`index.html`, `/`) plus the price-guide page; lead capture via phone-based CTA ("Book My Call" buttons + calendar/booking section).
- Pricing positioning: single starting price per card ("Your price from £1,995" across all four: Lean-to, Edwardian, Victorian, P-Shaped), backed by free-survey → fixed written quote flow.

## Brand personality & voice

- Friendly, direct, low-friction; trust-driven ("No deposit · Fixed written quotes · 10-year guarantee").
- CTA copy emphasizes speed and ease ("One Quick Call Away", "Book My Call").

## Visual design & UX direction

- Price cards: each has an image, description, "Most popular" tag on one card, and a `.price-card__price` block with small uppercase label + price rendered inline on one line (label styled to flow with price to fit narrow screens).
- The "X% of our customers choose this" lines were removed from all four cards (user request); cards now contain image, description, tag, price, and button only.
- Page structure: top dark hero section with an offer-pill span, sectioned body, `.price-note` under the cards, bottom CTA block ("Your Quote Is One Quick Call Away").
- Responsive check target: 375px mobile; price label + price must fit one line.

## Decisions, constraints & rationale

- Hard rules (do not break): no £ prices on `index.html`; no phone numbers, emails, addresses, or tel:/mailto: links anywhere; nav = logo + one "Book My Call" button only; footer = plain text, no links.
- All four price cards standardized to one starting price (£1,995) with label "Your price from"; a `<!-- GUIDE PRICE — from client quote-options page, subject to survey -->` comment marks the price block.
- Hero offer pill replaced old upgrade offer with trust messaging ("No deposit · Fixed written quotes · 10-year guarantee"); old `<!-- OFFER ... -->` comment removed.
- `.price-note` states starting prices are subject to free survey; fixed written quote confirmed after survey.
- CTA heading previously trimmed from "Your Fixed Quote…" to "Your Quote Is One Quick Call Away" (user-requested).
- User applies small, isolated copy/visual edits one at a time; prefers explicit "change nothing else" scoping.
- Search-check practice: verify removals project-wide (e.g. no "X,XXX", "1,495"); README/docs may also contain stale placeholder text that must be cleaned to pass whole-project checks.

## Open questions & assumptions

- Assumed CTA section targets phone contact rather than a form; not yet confirmed.
- Industry inferred as conservatory/roof installations from card names and roof-upgrade offer; brand colors/typography not yet observed.
- Single £1,995 price applied uniformly per user request; per-conservatory-type price differentiation may return later (source: client quote-options page, subject to survey).
- Reason for removing the customer-choice percentage lines unknown; may be re-added in another form.