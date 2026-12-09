# Test Plan — Multi-Step Form

Covers the five requirements in `README.md`. Each case has an ID, steps and an expected result, so it can be run by hand today and automated later.

## Scope

| README section | Cases |
| --- | --- |
| 1. Form state management | ST-1 … ST-5 |
| 2. Step navigation | NAV-1 … NAV-9 |
| 3. Form validation | VAL-1 … VAL-16 |
| 4. Progress indicator | PRG-1 … PRG-5 |
| 5. Form submission | SUB-1 … SUB-6 |
| Technical requirements | TEC-1 … TEC-4 |

Out of scope: backend integration (submission is a `console.log`), cross-browser matrix beyond one Chromium and one non-Chromium browser.

## Assumptions to confirm

The README leaves these open. The cases below assume the answer in the right-hand column; change the cases if the decision differs.

| Open point | Assumed |
| --- | --- |
| Is **About** required? ("required, as appropriate") | Yes, required |
| Is whitespace-only input valid? | No — values are trimmed before validation |
| Username minimum of 3 — counted before or after trimming? | After trimming |
| Going back from step 3 to step 1: is step 2 still "complete"? | Yes — a step stays complete once the user has progressed past it |
| Does blur on an untouched, empty field show an error? | Yes |
| When does an error disappear? | As soon as the value becomes valid (on change) |

## Test data

**Valid set**

| Field | Value |
| --- | --- |
| username | `janesmith` |
| about | `Frontend developer.` |
| first-name | `Jane` |
| last-name | `Smith` |
| email | `jane.smith@example.com` |
| country | `Canada` |
| street-address | `123 Main St` |
| city | `Toronto` |
| region | `ON` |
| postal-code | `M5V 2T6` |

**Email samples**

| Valid | Invalid |
| --- | --- |
| `a@b.co` | `jane` |
| `jane.smith@example.com` | `jane@` |
| `jane+tag@sub.example.org` | `@example.com` |
| | `jane@example` |
| | `jane smith@example.com` |
| | `jane@@example.com` |

## 1. Form state management

| ID | Steps | Expected |
| --- | --- | --- |
| ST-1 | Type into every field on each step | Each field shows what was typed; no field mirrors another |
| ST-2 | Fill step 1, go Next, go Previous | `username` and `about` still hold their values |
| ST-3 | Fill steps 1–3, go back to step 1, forward to step 3 | All ten fields still hold their values |
| ST-4 | On step 3 pick `Mexico`, go Previous, go Next | Country is still `Mexico` |
| ST-5 | Load the page fresh | All text fields are empty, country is `United States`, step 1 is shown |

## 2. Step navigation

| ID | Steps | Expected |
| --- | --- | --- |
| NAV-1 | Open step 1 | Only **Next** is shown; no Previous, no Submit |
| NAV-2 | Reach step 2 | **Previous** and **Next** are shown |
| NAV-3 | Reach step 3 | **Previous** and **Submit** are shown; no Next |
| NAV-4 | Step 1 valid, click Next | Step 2 is shown |
| NAV-5 | Step 1 invalid, click Next | Stays on step 1, errors shown |
| NAV-6 | Step 2 invalid, click Next | Stays on step 2, errors shown |
| NAV-7 | Step 2 with invalid or empty fields, click Previous | Goes to step 1 — Previous is never blocked by validation |
| NAV-8 | Step 1 valid, press Enter inside `username` | Moves to step 2, does not submit; nothing is logged |
| NAV-9 | Step 2 valid, click Next once | Lands on step 3 and stays there — the same click must not also submit (no console output, no step 3 errors) |

## 3. Form validation

### Rules

| ID | Field | Input | Expected |
| --- | --- | --- | --- |
| VAL-1 | username | empty | "required" error |
| VAL-2 | username | `ab` | "at least 3 characters" error |
| VAL-3 | username | `abc` | Valid |
| VAL-4 | username | three spaces | Error |
| VAL-5 | about | empty | "required" error |
| VAL-6 | first-name, last-name | empty, one at a time | "required" error on the empty one only |
| VAL-7 | email | empty | "required" error |
| VAL-8 | email | each invalid sample | "valid email" error, distinct from the required message |
| VAL-9 | email | each valid sample | Valid |
| VAL-10 | street-address, city, region, postal-code | empty, one at a time | "required" error on the empty one only |
| VAL-11 | country | default selection | Valid; never shows an error |

### Behaviour

| ID | Steps | Expected |
| --- | --- | --- |
| VAL-12 | Focus `username`, leave it empty, tab away | Error appears under `username` only; `about` shows none |
| VAL-13 | Fresh step, click Next without touching anything | Every invalid field on that step shows its error at once |
| VAL-14 | Trigger an error, then type a valid value | Error and invalid styling disappear |
| VAL-15 | Trigger an error on any field | Message is rendered with `ErrorMessage` directly under the field, and the input has the `data-invalid` red styling |
| VAL-16 | Fail validation on step 1, fix it, go to step 2 | Step 2 opens with no errors — untouched fields are not flagged in advance |

Also check on VAL-13 that the message names the problem ("Username must be at least 3 characters"), not a generic "Invalid".

## 4. Progress indicator

| ID | Steps | Expected |
| --- | --- | --- |
| PRG-1 | Fresh load | Profile = current, the other two = upcoming |
| PRG-2 | Progress to step 2 | Profile = complete (check icon), Personal information = current, Address = upcoming |
| PRG-3 | Progress to step 3 | First two = complete, Address = current |
| PRG-4 | Click Next on an invalid step 1 | Indicator does not change |
| PRG-5 | From step 3 go Previous twice | Profile = current; Personal information stays complete (see assumptions) |

Exactly one step carries `aria-current="step"` in every case.

## 5. Form submission

| ID | Steps | Expected |
| --- | --- | --- |
| SUB-1 | Fill everything with the valid set, click Submit | `console.log` is called exactly once with one object |
| SUB-2 | Inspect the logged object from SUB-1 | Exactly these ten keys with the entered values: `username`, `about`, `first-name`, `last-name`, `email`, `country`, `street-address`, `city`, `region`, `postal-code` |
| SUB-3 | Step 3 with an empty required field, click Submit | Nothing is logged, errors shown, stays on step 3 |
| SUB-4 | Step 3 valid, press Enter inside a field | Same result as clicking Submit |
| SUB-5 | Fill all, go back and change `username`, return to step 3, Submit | Logged object holds the new `username` |
| SUB-6 | Submit successfully, watch the page | No page reload, no navigation |

## Technical requirements

| ID | Check | Expected |
| --- | --- | --- |
| TEC-1 | `pnpm build` | Type-check and build pass with no errors |
| TEC-2 | `pnpm lint` | Biome reports no errors |
| TEC-3 | Compare each step against the original markup, light and dark mode, narrow and wide viewport | Layout and styling unchanged apart from error states |
| TEC-4 | Complete the full flow with the browser console open | No React warnings (controlled/uncontrolled switch, missing keys) and no runtime errors |

## Accessibility checks

| ID | Check | Expected |
| --- | --- | --- |
| A11Y-1 | Complete the whole form with keyboard only | Every field and button reachable in visual order |
| A11Y-2 | Inspect an invalid field | `aria-invalid="true"` and the error linked via `aria-describedby` |
| A11Y-3 | Click Next on an invalid step | Focus moves to the first invalid field |
| A11Y-4 | Change step | Focus lands on the new step's first field or heading, not lost on a removed button |

These go beyond the README; treat failures as improvements, not blockers.

## Automation

The repo has no test runner. Recommended split:

- **Unit (Vitest)** — the validation functions: VAL-1 … VAL-11 as a table-driven test. Cheapest and covers the most rules.
- **Component (Vitest + React Testing Library + user-event)** — ST, NAV, PRG and VAL-12 … VAL-16, rendering `<App />`. SUB cases spy on `console.log`.
- **End-to-end (Playwright), optional** — one happy path (SUB-1/SUB-2) and NAV-9, which depends on real browser click and submit behaviour that jsdom does not reproduce reliably.

## Exit criteria

- All ST, NAV, VAL, PRG, SUB and TEC cases pass.
- Every item under "Assumptions to confirm" is decided and the cases match the decision.
