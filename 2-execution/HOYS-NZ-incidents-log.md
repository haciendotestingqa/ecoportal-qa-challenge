# Incidents Log (INC) - HOYTS Homepage Challenge

Each item is numbered as **INC-###** (incident). Within each record, **Type** classifies the nature of the finding:

| Type | Usage |
|------|-----|
| **Defect** | Behavior that does not meet expected functionality (validation, data, or functional logic). |
| **Error** | Technical failure, system error message, or unexpected blocking condition. |
| **Enhancement** | Proposed UX, accessibility, or product improvement. |

## Environment (used across all incidents below)

- **URL**: `https://www.hoyts.co.nz/`
- **Browser**: Chrome (desktop)

Shared evidence repository (videos/screenshots):  
[Google Drive - QA Evidence Folder](https://drive.google.com/drive/folders/1JLXWuCx5b4f5HY3dStTqC05sW0dGMjdD?usp=drive_link)

------------------------------------------------------------------------------------------------------------------------------------


## INC-001 - Search returns unrelated result for exact movie query

- **Type**: Defect
- **Module**: Homepage search
- **Related test case**: `TC-06`
- **Severity**: Major
- **Severity Rationale**: Search relevance is a core discovery function; incorrect top results materially affect user trust and booking funnel efficiency.
- **Priority**: High
- **Status**: QA - PENDING
- **Jira Issue Key**: `TO_BE_CREATED`

### Preconditions
- User is on HOYTS homepage.
- Search input is available in header area.

### Steps to Reproduce
1. Open `https://www.hoyts.co.nz/`.
2. Click/focus the search input.
3. Search for exact title: `project hail mary`.
4. Review returned search results.

### Actual Result
- Search results include `Dasara`, which does not appear to be related to the query `project hail mary` by title/visible metadata.

### Expected Result
- Exact query `project hail mary` should prioritize exact/close matches.
- Unrelated titles should not be shown in the first results for this specific query (or should be clearly separated as recommendations, not direct matches).

### Business Impact
- Users may lose trust in search quality and fail to discover the intended movie quickly.
- Increases friction in the booking funnel from homepage discovery.

### Evidence
- Video (Drive): `https://drive.google.com/file/d/1DWZRw9AMsVnGWnzXMD_bMfaapX-waobX/view?usp=drive_link`

------------------------------------------------------------------------------------------------------------------------------------

## INC-002 - Registration form accepts numeric values in First Name and Last Name

- **Type**: Defect
- **Module**: HOYTS Rewards registration form
- **Related test case**: `TC-11`
- **Severity**: Major
- **Severity Rationale**: Invalid name data can propagate to customer records and downstream systems, creating data quality and communication issues.
- **Priority**: High
- **Status**: QA - PENDING
- **Jira Issue Key**: `TO_BE_CREATED`

### Preconditions
- User opens the HOYTS Rewards registration form.

### Steps to Reproduce
1. Open the HOYTS Rewards registration form.
2. Enter numeric values in `First name` and/or `Last name` (example: `12345`).
3. Complete remaining required fields with valid data.
4. Attempt to continue.

### Actual Result
- The form accepts numeric values in name fields and does not display validation errors.

### Expected Result
- Name fields should reject numeric-only values and enforce alphabetic/valid-name format.

### Business Impact
- Low data quality in customer profiles and potential downstream CRM/communication issues.

### Evidence
- Video (Drive): `https://drive.google.com/file/d/1Sfln7tjmDn0CYE7tS8TnLyRSR3elCmYn/view?usp=drive_link`

------------------------------------------------------------------------------------------------------------------------------------

## INC-003 - Registration form does not enforce password maximum length boundary

- **Type**: Defect
- **Module**: HOYTS Rewards registration form
- **Related test case**: `TC-11`
- **Severity**: Minor
- **Severity Rationale**: This is a validation policy gap with lower immediate user impact because a minimum password rule is already present.
- **Priority**: Medium
- **Status**: QA - PENDING
- **Jira Issue Key**: `TO_BE_CREATED`

### Preconditions
- User opens the HOYTS Rewards registration form.

### Steps to Reproduce
1. Open the registration form.
2. Enter a password that exceeds expected secure length limit (example: >64 chars).
3. Complete remaining required fields.
4. Attempt to continue.

### Actual Result
- No maximum length validation feedback is shown for password input.

### Expected Result
- Password field should enforce and communicate a supported maximum length (if defined by policy).

### Business Impact
- Inconsistent validation rules and potential usability/security ambiguity.

### Evidence
- Video (Drive): `https://drive.google.com/file/d/1Sfln7tjmDn0CYE7tS8TnLyRSR3elCmYn/view?usp=drive_link`

------------------------------------------------------------------------------------------------------------------------------------

## INC-004 - Mobile/phone field accepts alphabetic characters

- **Type**: Defect
- **Module**: HOYTS Rewards registration form
- **Related test case**: `TC-11`
- **Severity**: Major
- **Severity Rationale**: Invalid phone values affect contact integrity and may break OTP/notification-related business flows.
- **Priority**: High
- **Status**: QA - PENDING
- **Jira Issue Key**: `TO_BE_CREATED`

### Preconditions
- User opens the HOYTS Rewards registration form.

### Steps to Reproduce
1. Open the registration form.
2. Enter letters in the `Mobile` field (example: `abcde123` or `abcdef`).
3. Complete remaining required fields.
4. Attempt to continue.

### Actual Result
- The mobile number field accepts non-numeric characters without validation error.

### Expected Result
- Mobile field should only allow valid phone-number characters and reject alphabetic input.

### Business Impact
- Invalid contact data stored; impacts OTP/contact flows and customer notifications.

### Evidence
- Video (Drive): `https://drive.google.com/file/d/1Sfln7tjmDn0CYE7tS8TnLyRSR3elCmYn/view?usp=drive_link`

------------------------------------------------------------------------------------------------------------------------------------

## INC-005 - Identity "Other" option does not provide custom gender input field

- **Type**: Enhancement
- **Module**: HOYTS Rewards registration form
- **Related test case**: `TC-11`
- **Severity**: Minor (Enhancement)
- **Severity Rationale**: This does not block registration, but it affects inclusivity and UX completeness for users selecting `Other`.
- **Priority**: Low
- **Status**: QA - PENDING
- **Jira Issue Key**: `TO_BE_CREATED`

### Preconditions
- User opens the HOYTS Rewards registration form.
- Identity options are visible (`Female`, `Male`, `Other`).

### Steps to Reproduce
1. Open the registration form.
2. Navigate to the `How do you identify?` section.
3. Select the `Other` option.
4. Observe whether an additional free-text field is displayed.

### Actual Result
- Selecting `Other` does not display any additional input field to define a custom identity term.

### Expected Result
- When `Other` is selected, the form should display an optional/required text field so the user can provide a custom gender identity value.

### Business Impact
- Limited inclusivity and reduced UX clarity for users who do not identify with predefined options.

### Evidence
- Video (Drive): `https://drive.google.com/file/d/1Sfln7tjmDn0CYE7tS8TnLyRSR3elCmYn/view?usp=drive_link`

------------------------------------------------------------------------------------------------------------------------------------

## INC-006 - Rewards benefits are not reflected in profile after eligible registration/update

- **Type**: Error
- **Module**: HOYTS Rewards profile and benefits
- **Related test case**: `TC-12`
- **Severity**: Major
- **Severity Rationale**: Missing eligible rewards impacts core business value, customer expectation, and retention risk for the loyalty program.
- **Priority**: High
- **Status**: QA - PENDING
- **Jira Issue Key**: `TO_BE_CREATED`

### Preconditions
- User registers as HOYTS Rewards Member FREE.
- User profile is updated with date of birth indicating age 60+.

### Steps to Reproduce
1. Complete FREE membership registration.
2. Open user profile.
3. Set/confirm date of birth for 60+ eligibility.
4. Review profile/rewards benefits section.

### Actual Result
- Expected benefits are not visible in profile (e.g., 5% discount on cinema tickets and $13 movie tickets for members over 60).

### Expected Result
- Eligible member benefits should be displayed clearly in profile/rewards area after registration and profile update.

### Business Impact
- Perceived value loss for membership program and risk of customer dissatisfaction/churn.

### Evidence
- Video (Drive): `https://drive.google.com/file/d/19LQuIg7lJvf8c2UHAMBhB19YFCl01Yj9/view?usp=drive_link`
