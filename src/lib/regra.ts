export interface Trecho {
  texto: string;
  destaque: boolean;
}

const semVazios = (trechos: Trecho[]) => trechos.filter(({ texto }) => texto !== '');

/** Separa os grupos de captura do restante da regra: "a/(.*)" vira "a/" e "(.*)". */
export function destacarGrupos(regra: string): Trecho[] {
  return semVazios(
    regra.split(/(\([^)]*\))/).map((texto, i) => ({ texto, destaque: i % 2 === 1 })),
  );
}

/** Separa os marcadores $1 a $9 do restante do destino. */
export function destacarMarcadores(destino: string): Trecho[] {
  return semVazios(destino.split(/(\$\d)/).map((texto, i) => ({ texto, destaque: i % 2 === 1 })));
}

/** Monta o destino com o que a regra capturou, ou devolve null quando ela não reconhece o endereço. */
export function aplicarRegra(endereco: string, regra: string, destino: string): Trecho[] | null {
  const captura = endereco.trim().match(new RegExp(regra));
  if (!captura) return null;
  return semVazios(
    destacarMarcadores(destino).map((trecho) =>
      trecho.destaque ? { ...trecho, texto: captura[Number(trecho.texto[1])] ?? '' } : trecho,
    ),
  );
}
