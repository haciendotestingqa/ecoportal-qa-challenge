// @ts-check
const { expect } = require('@playwright/test');

/**
 * Page object for HOYTS movie detail URLs (/movies/...).
 * Holds locators and TC-02 assertions for the hero + primary actions.
 */
class MovieDetailPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  get hero() {
    return this.page.locator('.hero__wrapper');
  }

  actionsBar() {
    return this.page.locator('ul.actions').first();
  }

  /**
   * Full TC-02 "Then" checks after navigation from the homepage.
   *
   * @param {string} movieTitle
   */
  async assertTc02DetailContent(movieTitle) {
    await expect(this.page).toHaveURL(/\/movies\/.+/);

    // Optional buffer after the detail URL is active (hero/API may still painting). PW_DETAIL_ARRIVAL_MS in .env or shell.
    const arrivalMs = Number(process.env.PW_DETAIL_ARRIVAL_MS || 0);
    if (arrivalMs > 0) {
      await this.page.waitForTimeout(arrivalMs);
    }

    await expect(
      this.page.getByRole('heading', { level: 1, name: movieTitle })
    ).toBeVisible();
    await expect(
      this.page.locator('.hero__foreground').getByRole('img').first()
    ).toBeVisible();

    const statusPill = this.hero.locator('.attribute').first();
    await expect(statusPill).toBeVisible();
    await expect(statusPill).toHaveText(/\S/);

    await expect(this.hero.locator('svg.rating')).toBeVisible();
    await expect(this.hero.locator('.hero__duration')).toHaveText(/\d+\s*min/i);
    await expect(this.hero.locator('.hero__release-date')).toHaveText(
      /\d{1,2}\s+\w+\s+\d{4}/
    );

    const actions = this.actionsBar();
    await expect(actions.getByRole('link', { name: 'Trailer' })).toBeVisible();
    await expect(actions.getByRole('button', { name: 'Watchlist' })).toBeVisible();

    const synopsis = this.page.locator('.hero__description');
    await expect(synopsis).toBeVisible();
    await expect(synopsis).toHaveText(/.{20,}/s);
  }

  /**
   * After assertions pass, keep the detail page open for manual inspection (headed runs).
   * Set `PW_DETAIL_PAUSE_MS` to milliseconds (e.g. 5000). Omit or 0 for no wait (default / CI).
   */
  async pauseForVisualInspectionIfConfigured() {
    const ms = Number(process.env.PW_DETAIL_PAUSE_MS || 0);
    if (ms > 0) {
      await this.page.waitForTimeout(ms);
    }
  }

  /**
   * Optional stdout table when PW_DETAIL_LOG=1 (does not affect pass/fail).
   *
   * @param {string} expectedTitle
   */
  async printInspectionTableIfEnabled(expectedTitle) {
    if (process.env.PW_DETAIL_LOG !== '1') return;

    const hero = this.hero;
    const synopsisFull =
      (await this.page.locator('.hero__description').textContent())?.trim() || '';
    const synopsisPreview =
      synopsisFull.length > 120 ? `${synopsisFull.slice(0, 120)}…` : synopsisFull;

    const ratingTitle = await hero.locator('svg.rating').getAttribute('title');

    const rows = [
      { field: 'URL', value: this.page.url() },
      {
        field: 'Title (h1)',
        value: (
          await this.page
            .getByRole('heading', { level: 1, name: expectedTitle })
            .textContent()
        )?.trim(),
      },
      {
        field: 'Status pill',
        value: (await hero.locator('.attribute').first().textContent())?.trim(),
      },
      {
        field: 'Rating (svg title)',
        value: ratingTitle?.trim() || '(no title attribute)',
      },
      {
        field: 'Duration',
        value: (await hero.locator('.hero__duration').textContent())?.trim(),
      },
      {
        field: 'Release date',
        value: (await hero.locator('.hero__release-date').textContent())?.trim(),
      },
      {
        field: 'Synopsis (preview)',
        value: synopsisPreview,
      },
    ];

    console.log('\n[TC-02] Detail page snapshot (PW_DETAIL_LOG=1)\n');
    console.table(rows);
  }
}

module.exports = { MovieDetailPage };
