import { test, expect } from '@playwright/test'

for (const route of ['productos/', 'servicios/']) {
  test('catálogos, páginas de producto y consultas en ' + route, async ({ page }) => {
    const downloads: string[] = []
    page.on('request', r => { if (r.url().includes('.pdf')) downloads.push(r.url()) })
    await page.goto(route)
    const section = page.locator('#catalogos-palfinger')
    await expect(section.locator('article')).toHaveCount(6)
    await expect(section.locator('a[download]')).toHaveCount(2)
    await expect(section.locator('a[href="https://www.palfinger.com"]')).toHaveCount(2)
    await expect(section.locator('article .actions a[href*="#page="]')).toHaveCount(6)
    expect(downloads).toEqual([])
    await section.getByRole('link', {name:'Consultar por Barreno hidráulico'}).click()
    await expect(page.locator('#quote-equipment')).toHaveValue('Barreno hidráulico')
    await expect(page.locator('#quote-brand')).toHaveValue('Palfinger')
  })
}
