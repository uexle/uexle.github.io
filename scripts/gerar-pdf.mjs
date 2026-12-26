import { ARQUIVO_PDF } from '../src/data/perfil.ts';
import { comNavegador } from './navegador.mjs';

const destino = `dist${ARQUIVO_PDF}`;

await comNavegador({}, async (pagina, endereco) => {
  await pagina.goto(`${endereco}/curriculo`);
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.pdf({
    path: destino,
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
  });
});

console.log(`Currículo gerado em ${destino}`);
