# ==============================================================================
# HOYTS NZ — Homepage test planning (Gherkin)
# ------------------------------------------------------------------------------
# Site under test : https://www.hoyts.co.nz/
# Test cases      : TC-01 … TC-14 (desktop TC-01–12 · mobile/responsive TC-13–14)
# Traceability    : 2-execution/HOYS-NZ-test-execution-report.md
# ==============================================================================

Feature: HOYTS NZ homepage user journeys
  As a cinema customer
  I want to browse and navigate the HOYTS homepage
  So that I can discover movies, promotions, and session entry points

  Background:
    Given the user opens "https://www.hoyts.co.nz/"


  # ============================================================================
  # Desktop — Smoke & core navigation (TC-01 … TC-05)
  # ============================================================================

  @desktop @smoke
  Scenario: TC-01 Homepage loads core sections correctly
    When the homepage finishes loading
    Then the user should see the HOYTS branding in the header
    And the user should see at least one movie card in a featured section
    And the user should see at least one CTA such as "Book Now" or "Find out more"

  @desktop @navigation
  Scenario Outline: TC-02 Navigate from homepage movie card to movie detail page validating status label
    Given a movie card is visible in a homepage section
    When the user clicks the movie title or poster
    Then the user should be redirected to that movie detail page
    And the movie detail page should display the movie poster thumbnail image
    And the movie detail page should display the selected movie title
    And the movie detail page should display a status label (for example ""<statusLabel>"" for "<releaseState>" movies")
    And the movie detail page should display the movie rating/classification (for example "M")
    And the movie detail page should display the movie duration (for example "156 min")
    And the movie detail page should display the release date (for example "19 Mar 2026")
    And the movie detail page should display the "Trailer" and "Watchlist" actions
    And the movie detail page should display a visible movie synopsis/description text

    Examples:
      | releaseState | statusLabel        |
      | released     | NOW SHOWING        |
      | upcoming     | ADVANCE SCREENINGS |

  @desktop @navigation
  Scenario: TC-03 Navigate from Contact Us to support request form
    Given the user can access the "Contact Us" link in the homepage footer
    When the user clicks "Contact Us"
    Then the user should be redirected to the support request page "https://support.hoyts.com.au/hc/en-us/requests/new"
    And the support request form should be visible and ready for user input

  @desktop @navigation
  Scenario: TC-04 Open Session Times from header navigation
    When the user clicks "Session Times" from the homepage
    Then the user should be redirected to the session times page
    And the page should include content for searching and viewing sessions times

  @desktop @navigation
  Scenario: TC-05 Open Cinemas page from header navigation
    When the user clicks "Cinemas" from the main navigation
    Then the user should be redirected to the cinemas page
    And the page should list cinema locations


  # ============================================================================
  # Desktop — Search, promotion & regression (TC-06 … TC-08)
  # ============================================================================

  @desktop @search
  Scenario: TC-06 Use search input with valid movie term
    Given the user can access a search input from the homepage header area
    When the user searches for a currently visible movie title
    Then the user should see relevant results related to that title
    And the top results should contain the searched movie title or a close textual match
    And unrelated titles with no meaningful keyword match should not be display in the results
    And the user should be able to open the matching movie result

  @desktop @promotion
  Scenario: TC-07 Open homepage promotion and verify destination context
    Given a promotion banner is visible on the homepage
    When the user clicks the promotion CTA
    Then the user should be redirected to the promotion destination page
    And the destination should show content matching the promotion topic

  @desktop @regression
  Scenario: TC-08 Homepage logo returns user to homepage from inner page
    Given the user is in an inner page reached from the homepage
    When the user clicks the HOYTS logo in the header
    Then the user should return to the homepage
    And the main homepage hero and featured sections should be visible


  # ============================================================================
  # Desktop — Negative cases & resilience (TC-09 … TC-10)
  # ============================================================================

  @desktop @negative
  Scenario: TC-09 Invalid session search shows graceful no-results behavior
    Given the user navigates to the Session Times page from homepage flow
    When the user searches with "zzzzz"
    Then the system should display a no-results or empty-results state
    And the page should not show a technical error message
    And the user should remain able to perform another search

  @desktop @negative
  Scenario: TC-10 Broken media or slow-loading component fallback is handled
    Given the user opens the homepage in a constrained network condition
    When a promotional image or movie media fails to load
    Then the page layout should remain usable and readable
    And critical CTAs should still be clickable
    And no blocking UI crash should appear


  # ============================================================================
  # Desktop — Authentication & rewards (TC-11 … TC-12)
  # ============================================================================

  @desktop @auth @form-validation
  Scenario: TC-11 Validate user registration form required fields and format rules
    Given the user opens the HOYTS Rewards registration form from homepage flow
    When the user attempts to continue with empty or invalid required fields
    Then the form should validate required inputs for Email, Password, First name, Last name, Mobile, Date of birth, Post code, Identity selection, Preferred Cinema, and Terms & Conditions consent
    And the Password field should enforce the minimum length rule
    And the form should prevent submission while validation errors are present
    And validation feedback should be visible and understandable to the user

  @desktop @auth
  Scenario: TC-12 Login with valid credentials redirects to authenticated session
    Given the user opens the login form from homepage flow
    When the user enters valid registered credentials and submits the form
    Then the user should be authenticated successfully
    And the UI should reflect logged-in state (for example account/rewards access)
    And the user should be able to continue to protected actions without being asked to log in again


  # ============================================================================
  # Mobile / responsive (TC-13 … TC-14)
  # ============================================================================

  @mobile @responsive
  Scenario Outline: TC-13 Mobile header navigation exposes main sections
    Given the user opens the homepage on a mobile viewport
    When the user opens the mobile navigation menu
    Then the mobile side menu should display access for "<menuOption>"
    And the mobile side menu should display a visible search bar
    And the mobile side menu should include an option to talk to the bot assistant
    And the mobile side menu should include a visible button to close the menu
    And selecting one option should navigate to the corresponding page

    Examples:
      | menuOption           |
      | Movies               |
      | Session Times        |
      | Cinemas              |
      | Events & Festivals   |
      | Hoyts Rewards        |
      | Offers & Promotions  |
      | Experiences          |
      | Food & Drink         |
      | Gift Shop            |
      | Functions & Parties  |
      | Accessibility        |

  @mobile @responsive
  Scenario: TC-14 Mobile movie card and CTA are visible and tappable
    Given the user opens the homepage on a mobile viewport
    When the user scrolls to a movie card in a featured section
    Then the movie title should be readable without overlap
    And the "Book Now" CTA should be visible
    And tapping the CTA should open a booking-related page
