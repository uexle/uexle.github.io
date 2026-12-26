export interface Cargo {
  titulo: string;
  periodo?: string;
  texto: string;
}

export interface Experiencia {
  empresa: string;
  periodo: string;
  atual?: boolean;
  cargos: Cargo[];
}

/** Da mais recente para a mais antiga. */
export const experiencias: Experiencia[] = [
  {
    empresa: 'V360',
    periodo: '2025 até hoje',
    atual: true,
    cargos: [
      {
        titulo: 'Desenvolvedor Full Stack Júnior',
        periodo: '2026',
        texto:
          'Referência técnica em integrações com ERPs corporativos: conduzo análises, correções e melhorias. Também apoio a entrada de novos integrantes, a distribuição de demandas da squad e a conversa técnica com clientes e parceiros.',
      },
      {
        titulo: 'Desenvolvedor Full Stack Estagiário',
        periodo: '2025',
        texto:
          'Analisei e corrigi problemas complexos em integrações com SAP e Oracle para clientes de grande porte. Atuei em incidentes críticos, revisei regras de negócio e escrevi documentação técnica para o time.',
      },
    ],
  },
  {
    empresa: 'UFRRJ',
    periodo: '2023 a 2024',
    cargos: [
      {
        titulo: 'Bolsista de Iniciação Tecnológica',
        periodo: '2024',
        texto:
          'Integrei a API da aplicação a algoritmos de mineração de texto e agrupamento de documentos, e levei o projeto a uma versão estável.',
      },
      {
        titulo: 'Desenvolvedor voluntário',
        periodo: '2023',
        texto:
          'Criei ferramentas de análise e visualização dos dados do ELDAF, estudo sobre os determinantes da atividade física.',
      },
    ],
  },
  {
    empresa: 'Signal Jr.',
    periodo: '2022 a 2023',
    cargos: [
      {
        titulo: 'Assessor de projetos',
        texto:
          'Desenvolvi sites responsivos para diferentes clientes e participei da criação de identidades visuais.',
      },
    ],
  },
];
