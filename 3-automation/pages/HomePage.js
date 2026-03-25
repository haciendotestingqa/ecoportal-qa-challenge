// @ts-check
const { expect } = require('@playwright/test');

/**
 * Page object for https://www.hoyts.co.nz/ homepage (TC-02 entry).
 * Encapsulates the "Now Showing" widget and movie card interactions.
 */
class HomePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  /**
   * @param {string | undefined} baseURL from Playwright config / env
   */
  async gotoHome(baseURL) {
    await this.page.goto(baseURL || '/', { waitUntil: 'domcontentloaded' });
  }

  /** Block that contains the "Now Showing" section heading (HOYTS widget pattern). */
  get nowShowingWidget() {
    return this.page
      .locator('.widget')
      .filter({ has: this.page.getByRole('heading', { name: /now showing/i }) });
  }

  /**
   * Opens a movie detail page by clicking a card on the home.
   * Prefers the poster link; falls back to the title link (Gherkin: title or poster).
   * Uses exact link name to avoid matching the wrong film.
   *
   * @param {string} movieTitle
   */
  async openMovieFromFeaturedListing(movieTitle) {
    const slideInWidget = this.nowShowingWidget
      .locator('.movie-slide')
      .filter({
        has: this.page.getByRole('link', { name: movieTitle, exact: true }),
      });

    const slideFallback = this.page
      .locator('.movie-slide')
      .filter({
        has: this.page.getByRole('link', { name: movieTitle, exact: true }),
      });

    const slide =
      (await slideInWidget.count()) > 0
        ? slideInWidget.first()
        : slideFallback.first();

    await expect(slide).toBeVisible({ timeout: 25_000 });

    const posterLink = slide.locator('a.movie-slide__image-link');
    try {
      await expect(posterLink).toBeVisible({ timeout: 5_000 });
      await posterLink.click();
    } catch {
      await slide
        .getByRole('link', { name: movieTitle, exact: true })
        .click();
    }
  }
}

module.exports = { HomePage };
