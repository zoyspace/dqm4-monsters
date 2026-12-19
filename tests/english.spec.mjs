import { expect, test } from '@playwright/test'

test('English is a static, independently indexable site and Japanese stays the default', async ({ request }) => {
  for (const path of ['/', '/monsters', '/monsters/001', '/synthesis', '/reference/talents', '/sources']) {
    const ja = path
    const en = path === '/' ? '/en' : '/en' + path
    for (const [language, url] of [['en', en], ['ja', ja]]) {
      const response = await request.get(url)
      expect(response.ok()).toBe(true)
      const html = await response.text()
      expect(html).toContain(`<html lang="${language}"`)
      expect(html).toMatch(new RegExp(`<link[^>]*rel="canonical"[^>]*href="https?://[^/"]+${url}"`))
      for (const [lang, alternate] of [['en', en], ['ja', ja]]) {
        expect(html).toMatch(new RegExp(`<link[^>]*rel="alternate"[^>]*hreflang="${lang}"[^>]*href="https?://[^/"]+${alternate}"`))
      }
    }
  }
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap.match(/<loc>/g)).toHaveLength(1180)
})

test('catalog supports English and Japanese search and keeps active filters when switching', async ({ page }) => {
  await page.goto('/en')
  await expect(page.getByText('Dragon Quest Monsters: The Withered World', { exact: true })).toBeVisible()
  await page.getByRole('search').getByRole('textbox').fill('slime')
  await page.getByRole('button', { name: 'Search', exact: true }).click()
  await expect(page).toHaveURL(/\/en\/monsters\?q=slime$/)
  const query = page.getByRole('textbox', { name: 'Monster name or number' })
  await expect(query).toHaveValue('slime')
  await query.fill('スライム')
  await page.getByRole('combobox', { name: 'Rank' }).selectOption('G')
  await expect(page.getByRole('heading', { name: 'Slime', exact: true })).toBeVisible()
  const japanese = page.getByRole('link', { name: '日本語に切り替え' })
  await expect(japanese).toHaveAttribute('href', /^\/monsters\?q=.*&rank=G$/)
  await japanese.click()
  await expect(page.getByRole('textbox', { name: 'モンスター名・図鑑番号' })).toHaveValue('スライム')
  await expect(page.getByRole('combobox', { name: 'ランク' })).toHaveValue('G')
  await page.getByRole('link', { name: 'Switch to English' }).click()
  await expect(query).toHaveValue('スライム')
  await page.getByRole('heading', { name: 'Slime', exact: true }).click()
  await expect(page).toHaveURL(/\/en\/monsters\/001\?from=/)
  await expect(page.getByRole('heading', { name: 'Slime', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Back to monsters' })).toHaveAttribute('href', /^\/en\/monsters\?q=.*&rank=G$/)
  await page.locator('a[href="#locations"]').click()
  await expect(japanese).toHaveAttribute('href', /^\/monsters\/001\?from=.*#locations$/)
})

test('English synthesis uses English monster names with keyboard selection', async ({ page }) => {
  await page.goto('/en/synthesis')
  const picker = page.getByRole('combobox', { name: 'Target monster' })
  await picker.fill('Metal Slime Knight')
  await expect(page.getByRole('option', { name: /^Metal Slime Knight No\./ })).toBeVisible()
  await picker.press('Enter')
  await expect(picker).toHaveValue('Metal Slime Knight')
  await expect(page).toHaveURL(/\/en\/synthesis\?target=\d+$/)
  await expect(page.locator('.recipe-card').first()).toBeVisible()
  await expect(page.locator('.recipe-card a').first()).toHaveAttribute('href', /^\/en\/monsters\//)
})

test('English reference loads effects and preserves the language in related links', async ({ page }) => {
  await page.goto('/en/reference/skills')
  await page.getByRole('textbox', { name: 'Search skills' }).fill('Acceleratle')
  await page.getByText('Acceleratle', { exact: true }).click()
  await expect(page.getByText('Increases the agility of all allies for 4 to 7 turns.', { exact: true })).toBeVisible()
  await expect(page.locator('.reference-detail a[href^="/en/reference/talents"]').first()).toBeVisible()
})

test.describe('English on a narrow phone', () => {
  test.use({ viewport: { width: 320, height: 740 }, isMobile: true, hasTouch: true })
  test('navigation and filters stay within the viewport; clearing retains English', async ({ page }) => {
    await page.goto('/en/monsters?q=001&rank=G')
    await expect(page.getByRole('link', { name: '日本語に切り替え' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    await page.getByRole('button', { name: 'Clear all', exact: true }).tap()
    await expect(page).toHaveURL(/\/en\/monsters$/)
    await expect(page.getByRole('textbox', { name: 'Monster name or number' })).not.toBeFocused()
  })
})
