export interface Comando {
  nome: string;
  descricao: string;
}

export const comandos = [
  { nome: '/sobre', descricao: 'Quem sou' },
  { nome: '/experiencia', descricao: 'Onde trabalhei' },
  { nome: '/projetos', descricao: 'O que construí' },
  { nome: '/formacao', descricao: 'Curso e idiomas' },
  { nome: '/contato', descricao: 'Email, LinkedIn e GitHub' },
  { nome: '/curriculo', descricao: 'Baixar em PDF' },
  { nome: '/tema', descricao: 'Alternar claro e escuro' },
] as const satisfies Comando[];

export type NomeDeComando = (typeof comandos)[number]['nome'];

/** Ignora acentos, maiúsculas e espaços nas pontas: "/Experiência " vira "/experiencia". */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

/** Sugestões do menu: só aparecem quando o texto começa com barra. */
export function sugerir(texto: string): NomeDeComando[] {
  const busca = normalizar(texto);
  if (!busca.startsWith('/')) return [];
  return comandos.map(({ nome }) => nome).filter((nome) => nome.startsWith(busca));
}

/** Aceita o comando com ou sem a barra. */
export function encontrar(texto: string): NomeDeComando | undefined {
  const busca = normalizar(texto);
  return comandos.find(({ nome }) => nome === busca || nome.slice(1) === busca)?.nome;
}
