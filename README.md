# ecoPortal QA Technical Challenge Submission

[![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)

**Hecho por** [@haciendotestingqa](https://github.com/haciendotestingqa)

This repository contains the deliverables for the ecoPortal QA technical assessment based on the HOYTS NZ website.

## Test Target Website

- [https://www.hoyts.co.nz/](https://www.hoyts.co.nz/)

## Repository Structure

- [`1-planning/`](./1-planning/): Test planning in Gherkin; see [`1-planning/README.md`](./1-planning/README.md) for [`HOYTS-NZ-test-planning.feature`](./1-planning/HOYTS-NZ-test-planning.feature).
- [`2-execution/`](./2-execution/): Manual execution outputs, including incidents log (INC) and metrics; see [`2-execution/README.md`](./2-execution/README.md).
- [`3-automation/`](./3-automation/): Playwright in JavaScript (**TC-02** — home movie card click → detail); see [`3-automation/README.md`](./3-automation/README.md). Root [`.env.example`](./.env.example) variables include `BASE_URL` (optional) and **`TEST_MOVIE_TITLE`** (exact title as on the homepage).

## Incident tracking (INC)

Incidents are documented in:

- [`2-execution/HOYS-NZ-incidents-log.md`](./2-execution/HOYS-NZ-incidents-log.md) (**Type**: Defect / Error / Enhancement per incident)

Manual test execution (including test cases and links to Jira) is summarized in:

- [`2-execution/HOYS-NZ-test-execution-report.md`](./2-execution/HOYS-NZ-test-execution-report.md)

All test cases and incidents are also available in the Jira project:

- [haciendotestingqa.atlassian.net](https://haciendotestingqa.atlassian.net)
