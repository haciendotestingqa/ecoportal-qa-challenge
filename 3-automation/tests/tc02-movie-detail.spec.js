// @ts-check
const fs = require('fs');
const path = require('path');
/**
 * TC-02 — Automated for HOYTS NZ (Playwright Test, JavaScript).
 *
 * Why this file exists
 * - Mirrors the Gherkin scenario "Navigate from homepage movie card to movie detail page"
 *   in ../1-planning/HOYTS-NZ-test-planning.feature (TC-02).
 * - Proves the journey: home → click a real movie card → movie detail URL and key content.
 *
 * Why TC-02 was chosen for automation
 * - End-to-end path without login: home → movie card → detail page (stable for CI and reviewers).
 * - Rich assertions on the detail screen (metadata, actions, synopsis) while staying a single focused flow.
 *
 * Structure (POM)
 * - `pages/HomePage.js` — homepage navigation and opening a movie from the listing.
 * - `pages/MovieDetailPage.js` — detail URL/hero/actions/synopsis assertions + optional PW_DETAIL_LOG table.
 *
 * Configuration (.env)
 * - TEST_MOVIE_TITLE (required): must match the visible link text on the homepage for that movie.
 * - BASE_URL (required): test page address (default: https://www.hoyts.co.nz)
 * - PW_DETAIL_LOG=1: optional; prints a console.table of captured fields after the test passes (debugging).
 * - PW_DETAIL_ARRIVAL_MS: optional; wait after detail URL loads, before hero assertions (e.g. 1000).
 * - PW_DETAIL_PAUSE_MS: optional; e.g. 5000 to stay 5s on the detail page after checks (use with --headed).
 * - PW_SLOW_MO: optional; milliseconds between Playwright actions (see playwright.config.js).
 * - PW_MAXIMIZED=1: optional; Chromium launches maximized with --headed (playwright.config.js).
 */
const { test } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { MovieDetailPage } = require('../pages/MovieDetailPage');
const rootEnvPath = path.join(__dirname, '..', '..', '.env');

test.describe('TC-02 — Home movie card → detail', () => {
  test('clicks poster or title on a card and validates detail page', async ({
    page,
    baseURL,
  }) => {
    if (!fs.existsSync(rootEnvPath)) {
      throw new Error(
        'Missing required environment file: ../.env (repository root). ' +
          'Create it from .env.example before running this test.'
      );
    }

    const title = process.env.TEST_MOVIE_TITLE?.trim();
    if (!title) {
      throw new Error(
        'Missing TEST_MOVIE_TITLE in root .env. ' +
          'Set an exact movie title shown on the homepage (e.g. Project Hail Mary).'
      );
    }

    const home = new HomePage(page);
    const detail = new MovieDetailPage(page);

    // Given/When: land on home, then open the chosen movie.
    await home.gotoHome(baseURL);
    await home.openMovieFromFeaturedListing(title);

    // Then: detail route and hero content (see MovieDetailPage.assertTc02DetailContent).
    await detail.assertTc02DetailContent(title);
    await detail.pauseForVisualInspectionIfConfigured();
    await detail.printInspectionTableIfEnabled(title);
  });
});
