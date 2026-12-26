import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('carrega sem erros e com pouco peso', async ({ page }) => {
  const erros: string[] = [];
  let peso = 0;
  page.on('console', (mensagem) => mensagem.type() === 'error' && erros.push(mensagem.text()));
  page.on('pageerror', (erro) => erros.push(erro.message));
  page.on('response', async (resposta) => {
    if (resposta.status() >= 400) erros.push(`${resposta.status()} ${resposta.url()}`);
    else peso += (await resposta.body()).length;
  });

  await page.goto('/');
  await page.locator('footer, #formacao').first().scrollIntoViewIfNeeded();
  await page.waitForLoadState('networkidle');

  expect(erros).toEqual([]);
  expect(peso).toBeLessThan(150_000);
});

test('mostra cada seção uma vez, na ordem combinada', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Weslei de Carvalho');
  const secoes = page.locator('main section');
  expect(await secoes.evaluateAll((lista) => lista.map(({ id }) => id))).toEqual([
    'sobre',
    'experiencia',
    'projetos',
    'formacao',
  ]);
});

for (const tema of ['escuro', 'claro']) {
  test(`atende às regras de acessibilidade no tema ${tema}`, async ({ page }) => {
    await page.addInitScript((valor) => localStorage.setItem('tema', valor), tema);
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-tema', tema);
    await page.getByRole('combobox').fill('/');
    await expect(page.getByRole('option').first()).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => [id, nodes.map(({ html }) => html)])).toEqual([]);
  });

  test(`baixa só a imagem do tema ${tema}`, async ({ page }) => {
    const imagens: string[] = [];
    page.on('request', (pedido) => {
      if (pedido.resourceType() === 'image') imagens.push(pedido.url());
    });
    await page.addInitScript((valor) => localStorage.setItem('tema', valor), tema);
    await page.goto('/');
    await page.locator(`[data-versao=${tema}]`).scrollIntoViewIfNeeded();
    await page.waitForLoadState('networkidle');
    const capturas = imagens.filter((url) => url.includes('conectar-'));
    expect(capturas).toHaveLength(1);
    expect(capturas[0]).toContain(tema === 'claro' ? 'clara' : 'escura');
    const largura = await page
      .locator(`[data-versao=${tema}] img`)
      .evaluate((imagem: HTMLImageElement) => imagem.decode().then(() => imagem.naturalWidth));
    expect(largura).toBeGreaterThan(0);
  });
}

for (const largura of [320, 390, 750, 1280]) {
  test(`não cria rolagem horizontal em ${largura} px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 });
    for (const caminho of ['/', '/curriculo', '/nao-existe']) {
      await page.goto(caminho);
      const sobra = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(sobra, caminho).toBe(0);
    }
  });
}

test('pode ser lida por inteiro sem JavaScript', async ({ browser, baseURL }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await contexto.newPage();
  await page.goto('/');
  await expect(page.getByText('Desenvolvedor Full Stack Estagiário')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Regex Shortcuts' })).toBeVisible();
  await expect(page.locator('#prompt')).toBeHidden();
  await contexto.close();
});

test('oferece o currículo em PDF e em texto', async ({ page, request }) => {
  await page.goto('/');
  const pdf = await request.get((await page.locator('#baixar-pdf').getAttribute('href'))!);
  expect(pdf.ok()).toBe(true);
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
  const texto = await request.get('/cv.txt');
  expect(await texto.text()).toContain('WESLEI DE CARVALHO VIANNA');
});

test('responde a um endereço errado com a página de erro', async ({ page }) => {
  const resposta = await page.goto('/pagina-errada');
  expect(resposta?.status()).toBe(404);
  await expect(page.locator('#caminho')).toHaveText('/pagina-errada');
  await page.getByRole('link', { name: 'voltar ao início' }).click();
  await expect(page).toHaveURL('/');
});
