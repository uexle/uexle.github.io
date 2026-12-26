---
ordem: 1
nome: Conectar
ano: '2026'
resumo: Do modelo de dados à API, sem escrever backend
ativo: true
captura:
  descricao: Tela do Conectar com as tabelas de um sistema de suporte e as relações entre elas
  escura: ../../assets/projetos/conectar-escura.png
  clara: ../../assets/projetos/conectar-clara.png
  escuraCelular: ../../assets/projetos/conectar-escura-celular.png
  claraCelular: ../../assets/projetos/conectar-clara-celular.png
comparacao:
  antes:
    - Escrever banco, rotas e controladores para cada cadastro
  depois:
    - Modelar as tabelas no navegador
    - Publicar e usar a API REST gerada
detalhes:
  - nome: isolamento
    texto: Cada organização tem o próprio banco SQLite, sem depender de um filtro em cada consulta.
  - nome: publicação
    texto: Acontece em uma única transação. Se uma etapa falha, nada muda, e o modelo anterior continua no ar.
  - nome: feito com
    texto: Ruby on Rails, Hotwire, SQLite e Tailwind
links:
  - nome: código
    url: https://github.com/uexle/conectar
  - nome: vídeo
    url: https://www.youtube.com/watch?v=oz745WHyguk
---

Meu trabalho de conclusão de curso. Uma organização modela as tabelas no navegador, publica, gerencia os registros em uma grade e recebe uma API REST.
