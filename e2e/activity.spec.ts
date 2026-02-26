import { test, expect } from '@playwright/test'

test.describe('Activity patterns', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/data')
  })

  test('selecting a product works across view switches', async ({ page }) => {
    // Select a product
    await page.getByRole('option', { name: /Wireless Headphones/ }).click()
    await expect(
      page.getByRole('option', { name: /Wireless Headphones/ })
    ).toHaveAttribute('aria-selected', 'true')

    // Switch views and back
    await page.getByRole('tab', { name: 'Table View' }).click()
    await page.getByRole('tab', { name: 'List View' }).click()

    // Selection preserved
    await expect(
      page.getByRole('option', { name: /Wireless Headphones/ })
    ).toHaveAttribute('aria-selected', 'true')
  })

  test('table sorting persists across route navigations', async ({ page }) => {
    await page.getByRole('tab', { name: 'Table View' }).click()

    // Sort by price
    await page.getByRole('button', { name: /Price/ }).click()
    await expect(
      page.getByRole('columnheader', { name: /Price/ })
    ).toHaveAttribute('aria-sort', 'ascending')

    // Navigate to another route and back
    await page.getByRole('link', { name: 'Forms' }).click()
    await page.getByRole('link', { name: 'Data' }).click()

    // Sort preserved by Cache Components
    await expect(page.getByRole('tab', { name: 'Table View' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    await expect(
      page.getByRole('columnheader', { name: /Price/ })
    ).toHaveAttribute('aria-sort', 'ascending')
  })

  test('form inputs preserve state across route navigations', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Forms' }).click()

    // Interact with form elements
    await page.getByText('Price Range').click()
    await page.getByPlaceholder('Search categories...').fill('electronics')
    await page.getByLabel('Electronics').uncheck()
    await page.getByLabel('Home').check()

    // Navigate to another route and back
    await page.getByRole('link', { name: 'Data' }).click()
    await page.getByRole('link', { name: 'Forms' }).click()

    // All state preserved by Cache Components
    await expect(page.getByText('Price Range').locator('..')).toHaveAttribute(
      'open',
      ''
    )
    await expect(page.getByPlaceholder('Search categories...')).toHaveValue(
      'electronics'
    )
    await expect(page.getByLabel('Electronics')).not.toBeChecked()
    await expect(page.getByLabel('Home')).toBeChecked()
  })

  test('timer pauses when hidden and resumes with preserved count', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Side Effects' }).click()

    // Let timer run
    await page.waitForTimeout(2000)

    // Navigate away and back
    await page.getByRole('link', { name: 'Data' }).click()
    await page.getByRole('link', { name: 'Side Effects' }).click()

    // Timer didn't reset - count preserved by Cache Components
    await expect(page.getByText(/Active for: \d+:\d[1-9]/)).toBeVisible()
  })

  test('newsletter form resets after submission when hidden', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'Forms' }).click()

    await page.getByPlaceholder('Enter your email').fill('test@example.com')
    await page.getByRole('button', { name: 'Subscribe' }).click()

    await expect(page.getByText('Thanks for signing up!')).toBeVisible()

    // Navigate away and back resets the form
    await page.getByRole('link', { name: 'Data' }).click()
    await page.getByRole('link', { name: 'Forms' }).click()

    await expect(page.getByRole('button', { name: 'Subscribe' })).toBeVisible()
    await expect(page.getByText('Thanks for signing up!')).not.toBeVisible()
  })

  /**
   * High-level selectors (getByRole, getByLabel, getByPlaceholder, etc.)
   * automatically filter by visibility - Activity requires no changes.
   *
   * But if your codebase uses low-level locators (class selectors, data-testid,
   * complex CSS queries), add .filter({ visible: true }) to exclude hidden
   * Activity content. This is the same pattern you'd use for any hidden content
   * (tabs, accordions, modals) - it's not Activity-specific.
   */
  test('low-level locators: use .filter({ visible: true })', async ({
    page,
  }) => {
    // With class selectors, filter by visibility
    const listItems = page.locator('.list-item').filter({ visible: true })
    await expect(listItems).toHaveCount(12)

    await page.getByRole('tab', { name: 'Table View' }).click()

    // Hidden items no longer match
    await expect(listItems).toHaveCount(0)

    // Same pattern for table rows
    const tableRows = page.locator('tbody tr').filter({ visible: true })
    await expect(tableRows).toHaveCount(12)
  })
})
