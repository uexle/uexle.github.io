import { expect, test, type Page } from '@playwright/test';

const campo = (page: Page) => page.getByRole('combobox', { name: 'Ir para uma seção' });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('a barra abre o menu e Enter leva à seção', async ({ page }) => {
  await page.keyboard.press('/');
  await expect(campo(page)).toBeFocused();
  await expect(page.getByRole('option')).toHaveCount(7);
  await page.keyboard.type('pro');
  await expect(page.getByRole('option')).toHaveCount(1);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/#projetos');
  await expect(page.locator('#projetos')).toBeInViewport();
  await expect(page.locator('#lugar')).toHaveText('~/weslei/projetos');
  await expect(page.getByRole('listbox')).toBeHidden();
});

test('as setas percorrem as opções e Escape fecha o menu', async ({ page }) => {
  await campo(page).fill('/');
  await page.keyboard.press('ArrowUp');
  await expect(campo(page)).toHaveAttribute('aria-activedescendant', 'comando-tema');
  await page.keyboard.press('ArrowDown');
  await expect(page.locator('#comando-sobre')).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('listbox')).toBeHidden();
  await expect(campo(page)).toHaveValue('');
});

test('o menu também funciona com clique', async ({ page }) => {
  await campo(page).fill('/');
  await page.getByRole('option', { name: '/formacao' }).click();
  await expect(page).toHaveURL('/#formacao');
});

test('avisa quando o comando não existe', async ({ page }) => {
  await campo(page).fill('abc');
  await page.keyboard.press('Enter');
  await expect(page.locator('#aviso')).toContainText('Comando não encontrado');
});

test('o tema escolhido continua na próxima visita', async ({ page }) => {
  await campo(page).fill('/tema');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'claro');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'claro');
  await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content', '#fcfcfb');
});

test('o comando de currículo baixa o PDF', async ({ page }) => {
  const baixado = page.waitForEvent('download');
  await campo(page).fill('/curriculo');
  await page.keyboard.press('Enter');
  expect((await baixado).suggestedFilename()).toBe('curriculo-weslei-de-carvalho.pdf');
});

test('o exemplo do Regex Shortcuts responde ao que a pessoa digita', async ({ page }) => {
  const exemplo = page.locator('exemplo-de-regra');
  const endereco = exemplo.getByRole('textbox');
  await endereco.fill('https://app.example.com/clientes/<b>7</b>');
  await expect(exemplo.locator('output')).toHaveText(
    'https://staging.example.com/clientes/<b>7</b>',
  );
  await endereco.fill('https://outro.example.com');
  await expect(exemplo.locator('output')).toHaveText('a regra não reconhece este endereço');
});
