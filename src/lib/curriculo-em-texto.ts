import type { Experiencia } from '../data/experiencia.ts';

interface Projeto {
  nome: string;
  ano: string;
  resumo: string;
  links: { nome: string; url: string }[];
}

interface Curriculo {
  perfil: {
    nomeCompleto: string;
    cargo: string;
    empresa: string;
    local: string;
    email: string;
    linkedin: { url: string };
    github: { url: string };
    sobre: readonly string[];
    formacao: { curso: string; descricao: string; periodo: string };
    idiomas: string;
  };
  experiencias: Experiencia[];
  projetos: Projeto[];
}

const LARGURA = 78;

/** Quebra o texto em linhas que cabem em um terminal de 80 colunas. */
export function quebrar(texto: string, recuo = ''): string {
  const linhas: string[] = [];
  let linha = '';
  for (const palavra of texto.split(/\s+/).filter(Boolean)) {
    const proxima = linha ? `${linha} ${palavra}` : palavra;
    if (linha && recuo.length + proxima.length > LARGURA) {
      linhas.push(recuo + linha);
      linha = palavra;
    } else {
      linha = proxima;
    }
  }
  if (linha) linhas.push(recuo + linha);
  return linhas.join('\n');
}

const secao = (titulo: string, blocos: string[]) => `${titulo}\n\n${blocos.join('\n\n')}`;

export function curriculoEmTexto({ perfil, experiencias, projetos }: Curriculo): string {
  const cabecalho = [
    perfil.nomeCompleto.toUpperCase(),
    `${perfil.cargo} na ${perfil.empresa}`,
    perfil.local,
    '',
    perfil.email,
    perfil.linkedin.url,
    perfil.github.url,
  ].join('\n');

  const experiencia = experiencias.map(({ empresa, periodo, cargos }) =>
    [
      `  ${empresa} (${periodo})`,
      ...cargos.map(
        (cargo) =>
          `\n    ${cargo.titulo}${cargo.periodo ? ` (${cargo.periodo})` : ''}\n${quebrar(cargo.texto, '    ')}`,
      ),
    ].join('\n'),
  );

  const projeto = projetos.map(({ nome, ano, resumo, links }) =>
    [`  ${nome} (${ano})`, quebrar(resumo, '  '), ...links.map(({ url }) => `  ${url}`)].join('\n'),
  );

  const { curso, descricao, periodo } = perfil.formacao;

  return `${[
    cabecalho,
    secao(
      'SOBRE',
      perfil.sobre.map((p) => quebrar(p, '  ')),
    ),
    secao('EXPERIÊNCIA', experiencia),
    secao('PROJETOS', projeto),
    secao('FORMAÇÃO', [`  ${curso} (${periodo})\n${quebrar(descricao, '  ')}`]),
    secao('IDIOMAS', [quebrar(perfil.idiomas, '  ')]),
  ].join('\n\n\n')}\n`;
}
