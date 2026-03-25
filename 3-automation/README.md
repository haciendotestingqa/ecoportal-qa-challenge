# 3. Playwright automation (JavaScript) — TC-02

As requested, an **intermediate-level** test case was selected. The chosen case is **TC-02**, which validates navigation from a homepage movie card (title or poster) to the movie detail page and verifies key detail content such as status label, metadata, primary actions, and synopsis.

**Flow:** open the [HOYTS NZ homepage](https://www.hoyts.co.nz/), **click a movie card** (poster link when present; otherwise the title link), then assert the movie detail page per [`1-planning/HOYTS-NZ-test-planning.feature`](../1-planning/HOYTS-NZ-test-planning.feature) (TC-02).

**Layout:** tests live under [`tests/`](./tests/); **Page Object Model** classes are under [`pages/`](./pages/) ([`HomePage.js`](./pages/HomePage.js), [`MovieDetailPage.js`](./pages/MovieDetailPage.js)) and are used by [`tests/tc02-movie-detail.spec.js`](./tests/tc02-movie-detail.spec.js).

The setup below was verified on a **virtual machine running Ubuntu 24.04.4 LTS**; equivalent steps for **Windows** and **macOS** are included.

## Requirements (all platforms)

- A local copy of this repository (clone it first with `git clone https://github.com/haciendotestingqa/Practical_Challenge_QA_ecoPortal.git`)
- **Node.js 18+** ([nodejs.org](https://nodejs.org/) or your OS package manager)
- **npm** (bundled with Node)
- Network access to [https://www.hoyts.co.nz](https://www.hoyts.co.nz/) (and to npm registry for install)
- A root **`.env` file** created by copying [`../.env.example`](../.env.example), then setting `TEST_MOVIE_TITLE`

### Ubuntu / Linux

- Build tools are rarely needed for this project; if `npm install` fails on native deps, install `build-essential` (Debian/Ubuntu).

### Windows

- **Windows 10/11** (64-bit) recommended
- Run terminals **as a normal user**; if browser install fails, retry from an elevated prompt only if Playwright docs suggest it
- Prefer **PowerShell** or **Command Prompt** from the repo folder

### macOS

- **macOS 12+** recommended (Intel or Apple Silicon)
- **Terminal** (zsh/bash): same commands as Linux for the snippets below

## Configuration

Variables are read from **`.env` at the repository root** (one level above `3-automation/`).

| Variable | Required | Description |
|----------|----------|-------------|
| `BASE_URL` | - | Defaults to `https://www.hoyts.co.nz` |
| `TEST_MOVIE_TITLE` | **Yes** | Exact title as shown on the homepage (e.g. `Project Hail Mary`). The movie must appear in the **Now Showing** carousel (or another `.movie-slide` on the home). |
| `PW_DETAIL_LOG` | No | Set to `1` to print a `console.table` with captured detail-page fields after the test passes (debugging). |
| `PW_DETAIL_ARRIVAL_MS` | No | After the browser is on `/movies/...`, **wait** this many milliseconds **before** the hero assertions (e.g. `1000` lets layout/API content settle). Unset/`0` = no extra wait. |
| `PW_DETAIL_PAUSE_MS` | No | After detail assertions pass, **wait** this many milliseconds on the movie page (e.g. `5000` = 5 seconds). Use with `--headed` to read the hero; unset/`0` = no pause (default for CI). |
| `PW_SLOW_MO` | No | **Slow motion** between Playwright actions in ms (e.g. `250`). Set in `.env` or the shell; unset = normal speed. |
| `PW_MAXIMIZED` | No | Set to `1` to launch **Chromium maximized** (`--start-maximized`) and `viewport: null`. Intended for **`--headed`** demos; omit in CI / headless. |

Example: copy [`.env.example`](../.env.example) to `.env` and set `TEST_MOVIE_TITLE`.

## Commands

### Ubuntu / Linux / macOS (bash or zsh)

```bash
cd Practical_Challenge_QA_ecoPortal/3-automation
npm install
npx playwright install
npm test
```

- HTML report: `npx playwright show-report`
- Debug: `npm run test:debug`
- Headed run with detail snapshot in the terminal:

  ```bash
  PW_DETAIL_LOG=1 npx playwright test --headed
  ```

- **Maximized** Chromium window (with `--headed`):

  ```bash
  PW_MAXIMIZED=1 npx playwright test --headed
  ```

- Maximized Chromium window + Detail snapshot in the terminal + Slower actions + Extra time **right after opening** the detail URL + **5 s** at the end (good with `--headed`):

  ```bash
   PW_MAXIMIZED=1 PW_DETAIL_LOG=1 PW_SLOW_MO=250 PW_DETAIL_ARRIVAL_MS=1000 PW_DETAIL_PAUSE_MS=5000 npx playwright test --headed
  ```

### Windows — PowerShell

```powershell
cd Practical_Challenge_QA_ecoPortal/3-automation
npm install
npx playwright install
npm test
```

- HTML report: `npx playwright show-report`
- Debug: `npm run test:debug`
- Headed run with `PW_DETAIL_LOG`:

  ```powershell
  $env:PW_DETAIL_LOG = "1"
  npx playwright test --headed
  ```

- Maximized window + slower run + pauses:

  ```powershell
  $env:PW_MAXIMIZED = "1"
  $env:PW_SLOW_MO = "250"
  $env:PW_DETAIL_ARRIVAL_MS = "1000"
  $env:PW_DETAIL_PAUSE_MS = "5000"
  npx playwright test --headed
  ```

### Windows — Command Prompt (cmd)

```bat
cd Practical_Challenge_QA_ecoPortal/3-automation
npm install
npx playwright install
npm test
```

- Headed run with `PW_DETAIL_LOG`:

  ```bat
  set PW_DETAIL_LOG=1 && npx playwright test --headed
  ```

- Maximized + slower + pauses:

  ```bat
  set PW_MAXIMIZED=1&& set PW_SLOW_MO=250&& set PW_DETAIL_ARRIVAL_MS=1000&& set PW_DETAIL_PAUSE_MS=5000&& npx playwright test --headed
  ```

`PW_DETAIL_LOG=1` prints a `console.table` of URL, title, status pill, rating, duration, release date, and a synopsis preview after assertions pass. Omit it for a quiet run.


## Notes

- If the movie is not listed on the home page, the test will fail: change `TEST_MOVIE_TITLE` or wait until the site shows it under **Now Showing**.
- Overlays (e.g. cinema selection) may block clicks; document manual steps or add modal dismissal in the spec if needed.
- Locators favour **roles and scoped containers** (`getByRole`, headings, `ul.actions`) with auto-retrying `expect`; timeouts are set in [`playwright.config.js`](./playwright.config.js) (`expect`, `actionTimeout`, `navigationTimeout`). For flaky runs locally: `npx playwright test --repeat-each=5`.
