import { test, expect } from '@playwright/test'

for (const route of ['productos/', 'servicios/']) {
  test('catálogos, páginas de producto y consultas en ' + route, async ({ page }) => {
    const downloads: string[] = []
    page.on('request', r => { if (r.url().includes('.pdf')) downloads.push(r.url()) })
    await page.goto(route)
    const section = page.locator('#catalogos-palfinger')
    await expect(section.locator('article')).toHaveCount(6)
    await expect(section.locator('a[download],a[href*=".pdf"]')).toHaveCount(0)
    await expect(section.locator('a[href="https://www.palfinger.com"]')).toHaveCount(2)
    await expect(section.locator('article .actions a[data-catalog]')).toHaveCount(6)
    expect(downloads).toEqual([])
    await section.getByRole('link', {name:'Consultar por Barreno hidráulico'}).click()
    await expect(page.locator('#quote-equipment')).toHaveValue('Barreno hidráulico')
    await expect(page.locator('#quote-brand')).toHaveValue('Palfinger')
  })
}

test('pedido de catálogo con teléfono, correo, consentimiento y reintento', async ({page}) => {
  const requests: string[] = []
  await page.route('https://formspree.io/**', async route => {
    requests.push(route.request().postDataBuffer()?.toString() ?? '')
    await route.fulfill({status: requests.length === 1 ? 503 : 200, json: {ok: requests.length > 1}})
  })
  await page.goto('productos/')
  const form = page.locator('#catalog-request')
  const choice = form.locator('select')
  await page.locator('#palfinger-herramientas .open').click()
  await expect(choice).toHaveValue('Herramientas para grúas')
  await page.locator('#palfinger-montaje .open').click()
  await expect(choice).toHaveValue('Accesorios de montaje')
  await choice.selectOption('Ambos catálogos')
  const send = form.locator('button')
  await form.locator('[name=email]').fill('prueba@example.com')
  await form.locator('[type=checkbox]').check()
  const phone = form.locator('[name=telefono]')
  await phone.fill('123')
  await send.click()
  await expect(phone).toBeFocused()
  expect(requests).toHaveLength(0)
  await phone.fill('+54 9 2302 123456')
  await send.click()
  await expect(form.getByRole('status')).toContainText('No pudimos')
  await expect(phone).toHaveValue('+54 9 2302 123456')
  await send.click()
  await expect(form.getByRole('status')).toContainText('Solicitud recibida')
  expect(requests).toHaveLength(2)
  expect(requests[1]).toContain('Ambos catálogos')
  expect(requests[1]).toContain('prueba@example.com')
  expect(requests[1]).toContain('+54 9 2302 123456')
  await expect(phone).toHaveValue('')
})
