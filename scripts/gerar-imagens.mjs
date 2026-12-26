import sharp from 'sharp';
import { comNavegador } from './navegador.mjs';

await comNavegador(
  { viewport: { width: 800, height: 420 }, deviceScaleFactor: 1.5 },
  async (pagina, endereco) => {
    await pagina.goto(endereco);
    await pagina.evaluate(() => document.fonts.ready);
    const captura = await pagina.screenshot();
    await sharp(captura).png({ palette: true }).toFile('public/og.png');
  },
);

await sharp('public/favicon.svg', { density: 600 })
  .resize(180, 180)
  .flatten({ background: '#15171a' })
  .png()
  .toFile('public/apple-touch-icon.png');

console.log('Imagens geradas em public/');
