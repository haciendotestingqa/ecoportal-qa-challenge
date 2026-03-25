# Test Execution Report — HOYTS NZ Homepage Challenge

## Traceability

| Artifact | Path |
|----------|------|
| Test planning (Gherkin) | [`1-planning/HOYTS-NZ-test-planning.feature`](../1-planning/HOYTS-NZ-test-planning.feature) |
| Incidents after manual run | [`2-execution/HOYS-NZ-incidents-log.md`](HOYS-NZ-incidents-log.md) |

## Execution Summary

- **Execution date**: `2026-03-23`
- **Tester**: `Veronica Romero`
- **Environment**: Production — `https://www.hoyts.co.nz/`
- **Browsers / devices**:
  - **Desktop cases (TC-01 … TC-12)**: Chrome desktop (aligned with `HOYS-NZ-incidents-log.md`).
  - **Mobile / responsive cases (TC-13, TC-14)**: Executed **manually** using the browser’s **responsive / device toolbar** (viewport emulation), profile **Samsung Galaxy S20 Ultra** — not a native app; same manual exploratory steps as on a real narrow viewport.
- **Build / version**: `N/A` (public website)

---

## Test Case Execution Matrix

Results follow **TC-01 … TC-14** in [`HOYTS-NZ-test-planning.feature`](../1-planning/HOYTS-NZ-test-planning.feature). **Incident IDs** refer to [`HOYS-NZ-incidents-log.md`](HOYS-NZ-incidents-log.md).

### Overview (at a glance)

| TC ID | Area | Scenario (short) | Status | Incident(s) |
|:-----:|------|------------------|:------:|:-----------:|
| TC-01 | Smoke | Homepage core sections | Pass | — |
| TC-02 | Navigation | Movie card → detail | Pass | — |
| TC-03 | Navigation | Contact Us → support form | Pass | — |
| TC-04 | Navigation | Session Times | Pass | — |
| TC-05 | Navigation | Cinemas | Pass | — |
| TC-06 | Search | Valid movie search | **Fail** | INC-001 |
| TC-07 | Promotion | Promo CTA → destination | Pass | — |
| TC-08 | Regression | Logo → home | Pass | — |
| TC-09 | Negative | Invalid session search | Pass | — |
| TC-10 | Negative | Slow network fallback | Pass | — |
| TC-11 | Auth / validation | Registration form | **Fail** | INC-002 … INC-005 |
| TC-12 | Auth | Login / rewards profile | **Fail** | INC-006 |
| TC-13 | Mobile | Side menu | Pass | — |
| TC-14 | Mobile | Movie card + Book Now | Pass | — |

---

### Desktop — smoke & navigation (TC-01 … TC-05)

| TC ID | Type | Summary | Preconditions | Test Data | Steps (summary) | Expected Result | Actual Result | Execution Status | Severity | Incident | ID Jira |
|:-----:|------|-------------------|---------------|-----------|-----------------|----------|--------|:------:|:--------:|:---:|:----:|
| TC-01 | `@desktop` `@smoke` | Homepage loads core sections | User can open homepage | N/A | Load homepage | Branding, ≥1 movie card, ≥1 CTA visible | As expected | Pass | — | — | `TO_COMPLETE` |
| TC-02 | `@desktop` `@navigation` | Movie card → detail (status label outline) | Movie card on homepage | Title from home; released/upcoming outline | Open card → detail | Poster, title, status, rating, duration, date, Trailer/Watchlist, synopsis | As expected | Pass | — | — | `TO_COMPLETE` |
| TC-03 | `@desktop` `@navigation` | Contact Us (footer) → support form | Footer visible | N/A | Footer → Contact Us | Redirect to `support.hoyts.com.au/.../requests/new`, form usable | As expected | Pass | — | — | `TO_COMPLETE` |
| TC-04 | `@desktop` `@navigation` | Session Times from homepage | Header/home nav | N/A | Open Session Times | Session times page with search / content | As expected | Pass | — | — | `TO_COMPLETE` |
| TC-05 | `@desktop` `@navigation` | Cinemas from main navigation | Main nav available | N/A | Open Cinemas | Cinemas page lists locations | As expected | Pass | — | — | `TO_COMPLETE` |

---

### Desktop — search, promotion & regression (TC-06 … TC-08)

| TC ID | Type | Summary | Preconditions | Test Data | Steps (summary) | Expected Result | Actual Result | Execution Status | Severity | Incident | ID Jira |
|:-----:|------|-------------------|---------------|-----------|-----------------|----------|--------|:------:|:--------:|:---:|:----:|
| TC-06 | `@desktop` `@search` | Search with valid movie term | Search in header | e.g. `project hail mary` | Search by visible title | Relevant results; unrelated titles not shown as irrelevant | Unrelated title (`Dasara`) for exact query | **Fail** | Major | INC-001 | `TO_BE_CREATED` |
| TC-07 | `@desktop` `@promotion` | Homepage promotion → destination | Promo on homepage | Promo name + CTA | Click promo CTA | Destination matches promotion topic | As expected | Pass | — | — | `TO_COMPLETE` |
| TC-08 | `@desktop` `@regression` | Logo returns to homepage | On inner page from home | N/A | Click HOYTS logo | Back to home; hero / featured visible | As expected | Pass | — | — | `TO_COMPLETE` |

---

### Desktop — negative & resilience (TC-09 … TC-10)

| TC ID | Type | Summary | Preconditions | Test Data | Steps (summary) | Expected Result | Actual Result | Execution Status | Severity | Incident | ID Jira |
|:-----:|------|-------------------|---------------|-----------|-----------------|----------|--------|:------:|:--------:|:---:|:----:|
| TC-09 | `@desktop` `@negative` | Invalid session search (no-results) | Session Times flow | `zzzzz` *(per `.feature`)* | Invalid search | No-results; no technical error; can search again | As expected | Pass | — | — | `TO_COMPLETE` |
| TC-10 | `@desktop` `@negative` | Slow network / media fallback | DevTools slow 3G | Slow 3G, cache off | Reload home | Layout usable; CTAs clickable; no crash | As expected | Pass | — | — | `TO_COMPLETE` |

---

### Desktop — authentication & rewards (TC-11 … TC-12)

| TC ID | Type | Summary | Preconditions | Test Data | Steps (summary) | Expected Result | Actual Result | Execution Status | Severity | Incident | ID Jira |
|:-----:|------|-------------------|---------------|-----------|-----------------|----------|--------|:------:|:--------:|:---:|:----:|
| TC-11 | `@desktop` `@auth` `@form-validation` | Registration form validation | Rewards registration from home | Valid / invalid per field | Empty/invalid → Continue | Required fields + rules; min password; errors block submit | Numeric names, mobile accepts letters, no max pwd feedback; **Other** identity w/o free text | **Fail** | Maj / Min / Enh | INC-002–005 | `TO_BE_CREATED` |
| TC-12 | `@desktop` `@auth` | Login → authenticated session | Registered account | Valid credentials | Login | Logged in; account/rewards; **profile shows eligible benefits** | **Rewards benefits not visible** (60+ scenario) | **Fail** | Major | INC-006 | `TO_BE_CREATED` |

---

### Mobile / responsive (TC-13 … TC-14)

*Device toolbar / emulated viewport — **Samsung Galaxy S20 Ultra** (see Execution Summary).*

| TC ID | Type | Summary | Preconditions | Test Data | Steps (summary) | Expected Result | Actual Result | Execution Status | Severity | Incident | ID Jira |
|:-----:|------|-------------------|---------------|-----------|-----------------|----------|--------|:------:|:--------:|:---:|:----:|
| TC-13 | `@mobile` `@responsive` | Mobile menu (outline: menu options) | Responsive view | Samsung Galaxy S20 Ultra preset (Chrome DevTools) | Open side menu | Options per Examples; search; assistant; close; nav works | As expected | Pass | — | — | `TO_COMPLETE` |
| TC-14 | `@mobile` `@responsive` | Mobile movie card + Book Now | Responsive view | Samsung Galaxy S20 Ultra preset (Chrome DevTools) | Scroll → tap Book Now | Readable title; CTA; booking-related nav | As expected | Pass | — | — | `TO_COMPLETE` |

---

## Metrics (aligned with this run + `HOYS-NZ-incidents-log.md`)

### Test execution

| Metric | Value |
|--------|------:|
| Total planned | 14 |
| Total executed | 14 |
| Passed | 11 |
| Failed | 3 |
| Blocked | 0 |
| Not run | 0 |
| **Pass rate** | **78.57%** |
| **Execution coverage** | **100%** |

### Incidents

| Metric | Value |
|--------|------:|
| Total incidents logged | 6 |
| Status in log | QA - PENDING *(per incident)* |
| By **severity** | Major: 4 · Minor: 1 · Minor (Enhancement): 1 |
| By **type** | Defect: 4 · Error: 1 · Enhancement: 1 |
| **Incident density** (incidents ÷ executed TCs) | **0.43** |

### Mapping: TC → INC

| TC | Incident(s) |
|----|-------------|
| TC-06 | INC-001 |
| TC-11 | INC-002, INC-003, INC-004, INC-005 |
| TC-12 | INC-006 |

---
