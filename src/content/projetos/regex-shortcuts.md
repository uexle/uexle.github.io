---
ordem: 2
nome: Regex Shortcuts
ano: '2025'
resumo: Extensão do Chrome que leva de uma página a outra por uma regra
ativo: true
regra:
  endereco: https://app.example.com/pedidos/1042
  regra: https://app\.example\.com/(.*)
  destino: https://staging.example.com/$1
detalhes:
  - nome: atalhos
    texto: Rodam com um clique ou sozinhos ao abrir a página, e podem ser exportados para outra pessoa.
  - nome: feito com
    texto: JavaScript puro, sem dependências
links:
  - nome: código
    url: https://github.com/uexle/regex-shortcuts
---

Faz parte do meu dia a dia no trabalho, e alguns colegas também usam. Cada atalho lê o endereço atual com uma expressão regular e monta o destino.
