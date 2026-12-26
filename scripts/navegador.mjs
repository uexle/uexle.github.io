import { chromium } from '@playwright/test';
import { preview } from 'astro';

/** Serve o site já gerado em dist/ e entrega uma página de navegador para a tarefa. */
export async function comNavegador(opcoes, tarefa) {
  const servidor = await preview({ logLevel: 'error', server: { port: 4330 } });
  const navegador = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
  });
  try {
    const pagina = await navegador.newPage(opcoes);
    await tarefa(pagina, `http://localhost:${servidor.port}`);
  } finally {
    await navegador.close();
    await servidor.stop();
  }
}
