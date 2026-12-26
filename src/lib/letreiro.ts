const COLUNA = ['1', '1', '1', '1', '1', '1', '1'];

/** Cada letra é uma matriz de sete linhas; "2" marca o bloco na cor de destaque. */
const LETRAS: Record<string, string[]> = {
  w: ['00000', '00000', '10001', '10001', '10101', '10101', '01010'],
  e: ['00000', '00000', '01110', '10001', '11111', '10000', '01111'],
  s: ['00000', '00000', '01111', '10000', '01110', '00001', '11110'],
  l: COLUNA,
  i: ['2', '0', '1', '1', '1', '1', '1'],
};

const LADO = 0.9;

/** Desenha a palavra como dois caminhos SVG: um na cor do texto e outro na de destaque. */
export function letreiro(palavra: string) {
  const caminhos = { texto: '', destaque: '' };
  let x = 0;
  for (const letra of palavra) {
    const matriz = LETRAS[letra];
    if (!matriz) throw new Error(`Letra sem desenho no letreiro: "${letra}"`);
    matriz.forEach((linha, y) =>
      [...linha].forEach((bloco, coluna) => {
        if (bloco === '0') return;
        caminhos[bloco === '2' ? 'destaque' : 'texto'] +=
          `M${x + coluna} ${y}h${LADO}v${LADO}h-${LADO}z`;
      }),
    );
    x += (matriz[0]?.length ?? 0) + 1;
  }
  return { ...caminhos, largura: x - 1, altura: 7 };
}
