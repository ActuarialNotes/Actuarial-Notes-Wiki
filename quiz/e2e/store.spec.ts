import { test, expect } from './test'
import { studying } from './fixtures/visitor'
import { account } from './fixtures/account'

// The Store (docs/store.md): real products, each bought on its seller's own
// page. Nothing here is bought in the app, so the smoke checks the shelf
// renders, narrows by exam and aisle, and that a product's sheet sends the
// reader to the seller in a new tab.
test.describe('store', () => {
  test('shelves the aisles and narrows them by exam', async ({ page }) => {
    await page.goto('/store')

    await expect(page.getByRole('heading', { name: 'Store', exact: true })).toBeVisible()
    for (const aisle of ['Registration', 'Study materials', 'Calculators', 'Textbooks']) {
      await expect(page.getByRole('heading', { name: aisle, exact: true })).toBeVisible()
    }

    // An address that names an exam opens its kit: registration as a status,
    // then what the reader will use; All exams is one tap away.
    await page.goto('/store?exam=FM')
    await expect(page.getByRole('radiogroup', { name: 'Exams shown' }).getByRole('radio', { name: 'Exam FM' })).toBeChecked()
    const kit = page.getByTestId('store-kit')
    await expect(kit.getByTestId('store-kit-registration')).toBeVisible()
    await expect(page.getByTestId('store-item-register-FM')).toBeVisible()
    await expect(page.getByTestId('store-item-register-P')).toHaveCount(0)
    // FM is an SOA exam: the calculators on the SOA's list are its calculator step.
    await kit.getByTestId('store-kit-step-calculator').click()
    const chooser = page.getByTestId('store-kit-chooser')
    await expect(chooser.getByTestId('store-item-ba-ii-plus')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(chooser).toHaveCount(0)

    // The kit lists the aisles as rows: one leaves it for that aisle's shelf,
    // and the aisles' first pill comes back to the kit.
    await kit.getByRole('button', { name: /^Calculators/ }).click()
    await expect(page).toHaveURL(/aisle=calculators/)
    await expect(page.getByTestId('store-kit')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Registration', exact: true })).toHaveCount(0)
    await page.getByRole('button', { name: 'Your kit' }).click()
    await expect(page.getByTestId('store-kit')).toBeVisible()

    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('opens on the exam in focus, shows every exam, and searches the shelf', async ({ page }) => {
    await studying(page)
    await page.goto('/store')
    const shown = page.getByRole('radiogroup', { name: 'Exams shown' })
    await expect(shown.getByRole('radio', { name: 'Exam P' })).toBeChecked()
    await expect(page.getByTestId('store-kit')).toBeVisible()
    await expect(page.getByTestId('store-item-register-P')).toBeVisible()

    await shown.getByRole('radio', { name: 'All exams' }).click()
    await expect(page).toHaveURL(/exam=all/)
    await expect(page.getByTestId('store-kit')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Registration', exact: true })).toBeVisible()

    // The search bar narrows every aisle at once, on either body's exams, and rides the URL.
    await page.getByRole('textbox', { name: 'Search the Store' }).fill('Exam 9')
    await expect(page).toHaveURL(/q=Exam/)
    await expect(page.getByTestId('store-item-register-CAS-9')).toBeVisible()
    await expect(page.getByTestId('store-item-register-CAS-5')).toHaveCount(0)
  })

  test('opens Exam 6 on the region the reader is studying', async ({ page }) => {
    await studying(page, [{ exam_id: 'CAS-6', variant: 'CA' }])
    await page.goto('/store')
    await expect(page.getByRole('radiogroup', { name: 'Exams shown' }).getByRole('radio', { name: 'Exam 6' })).toBeChecked()
    await expect(page.getByTestId('store-item-register-CAS-6')).toBeVisible()
    // An address can still name a region.
    await page.goto('/store?exam=CAS-6&region=6U')
    await expect(page.getByTestId('store-kit')).toBeVisible()
  })

  test('opens a product sheet whose button goes to the seller', async ({ page }) => {
    await page.goto('/store?aisle=calculators')

    await page.getByTestId('store-item-ti-30xs-multiview').click()
    const sheet = page.getByTestId('store-sheet')
    await expect(sheet).toBeVisible()
    await expect(sheet.getByRole('heading', { name: 'TI-30XS MultiView' })).toBeVisible()
    await expect(sheet.getByText('On the SOA’s list')).toBeVisible()

    const buy = sheet.getByRole('link', { name: /^Buy at / })
    await expect(buy).toHaveAttribute('target', '_blank')
    await expect(buy).toHaveAttribute('rel', /noopener/)
    await expect(buy).toHaveAttribute('href', /^https:\/\//)

    // Every listing carries the legal notice, naming its seller.
    await expect(sheet.getByTestId('store-disclaimer')).toContainText('not affiliated with')

    await page.keyboard.press('Escape')
    await expect(sheet).toHaveCount(0)
  })

  test('filters to what is free, and back', async ({ page }) => {
    await page.goto('/store?exam=FM&aisle=study')
    // The filter row is the one every list carries: Free is the Price filter's first option.
    await page.getByTestId('store-filters').getByRole('button', { name: /^Price/ }).click()
    await page.getByTestId('store-filters').getByRole('button', { name: /^Free/ }).click()
    await expect(page).toHaveURL(/free=1/)
    // TIA's FM course is free; ACTEX's manual is not.
    await expect(page.getByTestId('store-item-tia-fm-video')).toBeVisible()
    await expect(page.getByTestId('store-item-actex-fm-manual')).toHaveCount(0)

    await page.getByTestId('store-filters').getByRole('button', { name: /^Free/ }).click()
    await expect(page).not.toHaveURL(/free=1/)
    await expect(page.getByTestId('store-item-actex-fm-manual')).toBeVisible()
  })

  test('chooses what the kit holds and adds up what it costs', async ({ page }) => {
    await page.goto('/store?exam=P')
    const cost = page.getByTestId('store-kit-cost')
    // The fee counts before anything is chosen.
    await expect(cost).toContainText('Registration')

    const registration = page.getByTestId('store-kit-registration')
    await registration.getByRole('button', { name: 'I’ve registered' }).click()
    await expect(registration).toContainText('Registered')

    // The calculator step asks which one; nothing changes until it is confirmed.
    await page.getByTestId('store-kit-step-calculator').click()
    const chooser = page.getByTestId('store-kit-chooser')
    await chooser.getByRole('radio', { name: 'BA II Plus', exact: true }).click()
    await chooser.getByTestId('store-kit-choose').click()
    await expect(chooser).toHaveCount(0)
    await expect(page.getByTestId('store-kit-step-calculator')).toContainText('You have the BA II Plus')
    await expect(cost).toContainText('BA II Plus')
    await expect(page.getByTestId('store-kit-next')).toContainText('Choose a study guide')

    // The choices outlive the visit.
    await page.reload()
    await expect(page.getByTestId('store-kit-step-calculator')).toContainText('You have the BA II Plus')
    await expect(page.getByTestId('store-kit-registration')).toContainText('Registered')

    // A choice is cleared from its chooser.
    await page.getByTestId('store-kit-step-calculator').click()
    await page.getByTestId('store-kit-chooser').getByRole('button', { name: 'Clear choice' }).click()
    await expect(page.getByTestId('store-kit-step-calculator')).not.toContainText('BA II Plus')
  })

  test('compares a step’s study materials, question by question', async ({ page }) => {
    await page.goto('/store?exam=MAS-I')
    await page.getByTestId('store-kit-step-learn').click()
    await page.getByTestId('store-compare').click()
    const sheet = page.getByTestId('store-compare-sheet')
    await expect(sheet).toBeVisible()
    await expect(sheet).toContainText('Exam MAS-I')
    await expect(sheet.getByRole('region', { name: 'Price', exact: true })).toBeVisible()
    await expect(sheet.getByRole('button', { name: /^ASM Study Manual Program for CAS Exam MAS-I/ })).toBeVisible()

    // Every answer is headed by its product's name, not a number to look up;
    // taking a product out of the comparison takes its lines out too.
    const price = sheet.getByRole('region', { name: 'Price', exact: true })
    await expect(price.getByText('ASM Study Manual Program for CAS Exam MAS-I')).toBeVisible()
    await sheet.getByRole('checkbox', { name: 'Compare ASM Study Manual Program for CAS Exam MAS-I' }).click()
    await expect(price.getByText('ASM Study Manual Program for CAS Exam MAS-I')).toHaveCount(0)

    // Another exam from the sheet's own strip.
    await sheet.getByRole('radio', { name: 'Exam FM' }).click()
    await expect(sheet).toContainText('Exam FM')

    await page.keyboard.press('Escape')
    await expect(sheet).toHaveCount(0)
  })

  test('the comparison reads on a phone without scrolling sideways', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/store?exam=MAS-I')
    await page.getByTestId('store-kit-step-learn').click()
    await page.getByTestId('store-compare').click()
    const body = page.getByTestId('store-compare-body')
    await expect(body).toBeVisible()
    const overflow = await body.evaluate(el => el.scrollWidth - el.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
    const box = await page.getByTestId('store-compare-sheet').boundingBox()
    expect(box!.x).toBeGreaterThanOrEqual(0)
    expect(box!.x + box!.width).toBeLessThanOrEqual(390 + 1)
  })
})

// The gem shop is a corner of the Store. A full purchase needs auth + a gem
// balance (Supabase), so this smoke verifies the catalog surface renders and
// is navigable — the shell every cosmetic purchase starts from.
test.describe('gem shop', () => {
  test('renders the cosmetics catalog and switches tabs', async ({ page }) => {
    await page.goto('/store/gems')

    await expect(page.getByRole('heading', { name: 'Gem Shop', exact: true })).toBeVisible()

    // Default tab shows the characters catalog.
    await expect(page.getByRole('heading', { name: 'Characters' })).toBeVisible()

    // Tabs are interactive: switch to Skins.
    await page.getByRole('button', { name: 'Skins', exact: true }).click()
    await expect(page.getByText(/skin/i).first()).toBeVisible()

    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  // The profile is the way to both until Phase F (docs/redesign-spec.md §7b):
  // its Store row, and its gems tile for an account.
  test('You leads to the Store, and its gems to the Gem Shop', async ({ page }) => {
    await page.goto('/you')
    await page.getByTestId('you-store').click()
    await expect(page).toHaveURL(/\/store$/)

    await account(page)
    await page.goto('/you')
    await page.getByTestId('you-gems').click({ timeout: 30_000 })
    await expect(page).toHaveURL(/\/store\/gems$/)
    await expect(page.getByRole('heading', { name: 'Gem Shop', exact: true })).toBeVisible()
  })

  test('the old store links land in the gem shop', async ({ page }) => {
    await page.goto('/store?tab=skins')
    await expect(page).toHaveURL(/\/store\/gems\?tab=skins/)
    await expect(page.getByRole('heading', { name: 'Gem Shop', exact: true })).toBeVisible()
  })
})
