import { test, expect } from '@playwright/test';

for (const [width, height] of [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1366, 845],
]) {
  test('navegação e planos em ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('main section')).toHaveCount(9);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const menu = page.getByRole('button', { name: 'Abrir menu' });
    if (width < 941) await menu.click();
    await page.getByRole('navigation').getByText('Planos').click();
    await expect(page).toHaveURL(/#preco$/);
    for (const [name, price, renewal] of [
      ['Essencial', '49,90', '129,90'],
      ['Ilimitado', '79,90', '199,90'],
    ]) {
      const button = page.getByRole('button', { name: 'Solicitar ' + name });
      await button.click();
      const modal = page.getByRole('dialog');
      await expect(modal).toHaveAccessibleName('Plano ' + name);
      await expect(modal).toContainText(price);
      await expect(modal).toContainText(renewal);
      await expect(modal.getByRole('button', { name: 'Fechar' })).toBeInViewport({ ratio: 1 });
      const mail = new URL(await modal.getByRole('link').getAttribute('href'));
      expect(mail.searchParams.get('body')).toContain(name);
      await page.keyboard.press('Escape');
      await expect(button).toBeFocused();
    }
    await page.getByRole('button', { name: 'Privacidade', exact: true }).last().click();
    await expect(page.getByRole('dialog')).toContainText('Privacidade nesta página');
    await page.getByRole('button', { name: 'Fechar' }).click();
  });
}

test('alertas, perguntas, sistema e simulador', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: '7 dias' }).click();
  await expect(page.locator('.revenue')).toContainText('9.640');
  await page.getByText('12 clientes ausentes', { exact: false }).click();
  await expect(page.locator('.answer')).toContainText('Beatriz');
  const questions = page.locator('.questions button');
  for (const [i, word] of ['camisetas', 'Beatriz', 'descontos', '14.820', '2.940', '11.550'].entries()) {
    await questions.nth(i).click();
    await expect(page.locator('.answer')).toContainText(word);
  }
  for (const button of await page.locator('.tabs button').all()) {
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.stats dd')).toHaveCount(4);
  }
  await page.locator('.results').getByText('Ilimitado').click();
  await expect(page.locator('.balance')).toContainText('125,10');
  await page.getByRole('slider').last().press('Home');
  await expect(page.locator('.negative')).toContainText('199,90');
  expect(
    await page.evaluate(() =>
      Array.from(document.links)
        .filter((a) => a.hash && !document.getElementById(a.hash.slice(1)))
        .map((a) => a.href),
    ),
  ).toEqual([]);
});

test('venda simulada respeita estoque, desconto e carrinho vazio', async ({ page }) => {
  await page.goto('/#frente-de-caixa');
  await page.getByRole('searchbox').fill('bone');
  const add = page.getByRole('button', { name: 'Adicionar Boné Classic' });
  for (let i = 0; i < 3; i++) await add.click();
  await expect(add).toBeDisabled();
  await page.getByRole('checkbox').check();
  await expect(page.locator('.total')).toContainText('371,90');
  await page.getByText('Cartão', { exact: true }).click();
  await page.getByText('Simular venda').click();
  await expect(page.locator('.success')).toContainText('Cartão');
  await page.getByText('Nova simulação').click();
  await expect(page.getByText('Simular venda')).toBeDisabled();
});
