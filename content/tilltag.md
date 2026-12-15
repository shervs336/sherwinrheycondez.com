# Tilltag: case study

**Role:** Design and development (solo)
**Type:** Transaction enrichment API with a published evaluation
**Stack:** Python 3.13, FastAPI, Pydantic 2, scikit-learn, RapidFuzz, Jinja2, uv, pytest + Hypothesis, mypy, Docker, Render
**Links:** [Live](https://tilltag.onrender.com) · [Evaluation](https://tilltag.onrender.com/evals) · [API reference](https://tilltag.onrender.com/docs) · [Code](https://github.com/shervs336/tilltag)

![Tilltag](thumbnail@2x.png)

---

## Short version (for a portfolio card)

> An API that reads raw bank descriptors and returns the merchant, a category, refunds and recurring charges, with the reasons for each answer. A cleaner, rules, a 246-merchant catalog and a small scikit-learn model run cheapest-first, and the model abstains instead of guessing.
>
> Results: 99.3% precision on businesses it has never seen, 98.1% accuracy on 158 hand-labelled lines, and 92.5% precision / 90.0% recall on recurring series, at about 7,600 rows a second on one core.

---

## Problem

Bank statements say `PURCHASE AUTHORIZED ON 03/14 SQ *FOXGLOVE BISTRO Oakland CA S4630…`. Budgeting apps, accounting tools and lenders all need "Foxglove Bistro, restaurants, Oakland", and most of them rent that answer from a vendor whose accuracy they can't see. The usual home-grown version is a keyword list that files everything it doesn't know under the nearest category. I wanted an enrichment service that explains each answer, knows when it doesn't know, and publishes how often it's right.

## Approach

- **Normalize first, and keep a record.** Bank boilerplate, processor prefixes (Square, Toast, PayPal and eight more), reference numbers, card digits, store numbers, dates, phone numbers and the trailing city and state are stripped in order. Each removal is listed in the answer.
- **Cheapest and most certain first.**
  - Rules for lines with no merchant (salary, interest, transfers, cash, card payments, fees, rent, tax), matched on wording and on which way the money moved.
  - A catalog of 246 merchants and the aliases that actually appear on statements: exact, whole-word prefix, domain, then a fuzzy match on the start of the name for truncation and typos.
  - A model for the long tail of local businesses.
- **A model that can say "not sure".** TF-IDF over character and word n-grams into logistic regression. Below 50% confidence the row is "uncategorized", and the model's top three guesses come back as alternatives.
- **Recurring series.** Group by merchant, match the gaps to a cadence (allowing skipped months), and check the amounts hold steady. Each series says whether it's still active and when the next charge is due.
- **Two ways in.** `POST /v1/enrich` for up to 1,000 rows; CSV upload as a background job with server-sent progress events and CSV or JSON results.

![Playground](screenshots/desktop/02-playground.png)

## Key decisions

| Decision | Why |
|---|---|
| Linear model, not an LLM | Statements are short, noisy and high-volume. A 6 MB model answers about 7,600 rows a second on one core, costs nothing per call, trains deterministically in 35 seconds, and its probabilities are good enough to abstain on. |
| Rules before the catalog | `CHASE CREDIT CRD AUTOPAY` contains a bank's name but is a card payment, not a purchase. Direction matters too: money out is never salary. |
| Abstain below 50% | The threshold sweep shows 50% keeps 92.8% of answers on unseen businesses at 99.3% precision, while most guesses about unknown brands become "uncategorized". A blank costs a user one click; a wrong category costs their trust. |
| Generated training data, held-out tests | There's no public labelled corpus of bank descriptors. The generator writes real US, UK and German statement formats, and holds out merchants, business names, business types and rule templates, so the test sets measure what they claim to. |
| Jobs in memory | One process, short-lived results. A restart costs a re-upload, not data, and there's no database to run. |
| Render's free Docker service | Free with no card, and it builds from the Dockerfile. The image trains and evaluates the model during the build, so the live `/evals` page is the report of the model it serves. It sleeps when idle, so the first visit takes about a minute. (Hugging Face Spaces was the first choice, but Docker Spaces now need a paid plan.) |

## The evaluation at work

Four test sets, because "accuracy" alone hides the interesting part:

| Set | What's held out | Accuracy | Answered | Precision |
|---|---|---|---|---|
| Seen | only the exact descriptor | 95.6% | 96.1% | 99.5% |
| **Unseen** | the business ("Foxglove Bistro" when it has learned bistros) | 92.2% | 92.8% | **99.3%** |
| Novel | brands and business types never shown | 26.2% | 36.8% | 71.2% |
| **Hand-labelled** | the generator itself: 158 lines written by hand | **98.1%** | 99.4% | 98.7% |

The first split put new names and new business types in the same "unseen" set and scored 27%. That number was true but useless: it mixed "a new bistro" (which the model should get) with "JetBlue, when it has never heard of JetBlue" (which nothing could). Separating them showed the model was doing its job on the first and abstaining correctly on most of the second.

Reading mistakes also fixed the matcher:
- "UNITED WAY DONATION" matched United Airlines, because the alias `UNITED 016` normalizes to `UNITED`. Aliases that normalizing shortens are now trusted only as the whole descriptor.
- "MICROSOFT" matched Xbox through the truncation rule. A descriptor that is whole words of a longer name is now ambiguous, not truncated.

The hand-labelled score is optimistic, and the evaluation page says why: the first run scored 93.0%, and some vocabulary I then added to the generator (motel, natural gas, Mexican grill) came from reading those misses.

![Evaluation](screenshots/desktop/05-evals.png)

## Challenges

- **Speed.** The first pipeline did 2,400 rows a second; a profile showed 60% of the time in prefix matching, which compared every descriptor with every alias. Indexing aliases by first word, and fuzzy candidates by their first two letters, brought it to about 7,600.
- **"Coffee every three days" is not a subscription.** Frequency-based detectors flag habits. Requiring the gaps to match a calendar cadence and the amounts to hold steady (fixed, one price change, or a bounded spread for utilities) separates them; synthetic accounts include both, plus cancelled subscriptions, price rises, skipped months and fortnightly pay.
- **Colorado or company?** `PEETS COFFEE CO` is a company; `TARGET DENVER CO` is a state. A trailing `CO` now means "company" only after words like COFFEE, TRADING or `&`.
- **Toolchain.** Windows Application Control blocks parts of the Python toolchain on my machine, so everything (uv, training, tests, screenshots) runs in containers, the same as CI.

## Testing

- 85 tests: table-driven cleaning and matching cases, Hypothesis properties for the normalizer and amount parsing, recurring detection traps, and the API (validation as `application/problem+json`, row-based rate limiting, the full job lifecycle including the event stream).
- A quality gate that fails the build if accuracy, unseen precision, merchant precision or recurring recall fall below set floors.
- `mypy --strict` and `ruff` clean. CI trains from scratch on every push, runs the gate, then builds and smoke-tests the Docker image.

## Result

- **99.3% precision** on businesses never seen in training, **98.1% accuracy** on hand-labelled lines, and **63% of unknowable rows declined** rather than guessed.
- Recurring series at **92.5% precision and 90.0% recall**, with the right cadence for every series found.
- About **7,600 rows a second** on one core; a year-long statement (388 rows) runs as a job in under a tenth of a second.

| Why a row got its answer | Recurring series | Phone |
|---|---|---|
| ![Reasons](screenshots/desktop/03-reasons.png) | ![Recurring](screenshots/desktop/04-recurring.png) | ![Phone](screenshots/mobile/02-playground.png) |

## What I'd do next

- A second hand-labelled set, written by someone else and never used for tuning.
- A fallback for brands the catalog doesn't know: look the cleaned name up once (a search API or a small LLM call), cache the answer, and add it to the catalog.
- Per-user corrections that feed back into the catalog, with the model retrained on a schedule.
