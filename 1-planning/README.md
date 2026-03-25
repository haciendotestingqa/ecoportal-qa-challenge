# 1. Test planning (Gherkin)

This folder holds **behaviour-driven test design** for the QA challenge.

## Main file

- [`HOYTS-NZ-test-planning.feature`](./HOYTS-NZ-test-planning.feature)

Single Gherkin **Feature** for homepage journeys on **[HOYTS NZ](https://www.hoyts.co.nz/)**: *HOYTS NZ homepage user journeys* (cinema customer discovers movies, promotions, and session entry points).

| Item | Description |
|------|-------------|
| **Background** | Every scenario starts from opening the production homepage URL. |
| **Scope** | **TC-01 … TC-14** — desktop-focused **TC-01–12**, mobile/responsive **TC-13–14**. |
| **Tags** | Examples: `@desktop`, `@mobile`, `@smoke`, `@navigation`, `@search`, `@auth`, `@negative`, etc. |

### Scenario groups (by section in the file)

1. **TC-01 … TC-05** — Desktop smoke and core navigation (home sections, **TC-02** movie card → detail with status label outline, Contact Us, Session Times, Cinemas).
2. **TC-06 … TC-08** — Search, promotion banner, logo regression to home.
3. **TC-09 … TC-10** — Negative / resilience (invalid session search, slow or broken media).
4. **TC-11 … TC-12** — Authentication (registration validation, login with valid credentials).
5. **TC-13 … TC-14** — Mobile/responsive (menu outline with many menu options, movie card visibility and Book Now).

**Scenario Outlines** (parameterised examples): **TC-02** (released vs upcoming status labels) and **TC-13** (each main mobile menu option).

### Traceability

Manual execution and results are linked from:

- [`2-execution/HOYS-NZ-test-execution-report.md`](../2-execution/HOYS-NZ-test-execution-report.md)
- [`2-execution/HOYS-NZ-incidents-log.md`](../2-execution/HOYS-NZ-incidents-log.md)
- [`2-execution/README.md`](../2-execution/README.md)

Automated Playwright coverage in this repo targets **TC-02** only (see [`3-automation/README.md`](../3-automation/README.md)).
