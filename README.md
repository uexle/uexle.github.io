# pages.uexle.me

Página pessoal de Weslei de Carvalho, em formato de sessão de terminal. Feita com [Astro](https://astro.build), gera HTML estático e é publicada no GitHub Pages.

## Rodar

Requer Node 22.23.4 ou mais novo.

```bash
npm install
npm run dev
```

| Comando             | O que faz                                                  |
| ------------------- | ---------------------------------------------------------- |
| `npm run build`     | Gera o site em `dist/`                                     |
| `npm run pdf`       | Gera o currículo em PDF dentro de `dist/`, depois do build |
| `npm run imagens`   | Refaz a imagem de compartilhamento e o ícone em `public/`  |
| `npm run format`    | Formata o código                                           |
| `npm run verificar` | Formatação, tipos, build, PDF e todos os testes            |

O PDF e os testes de navegador usam o Chromium: instale com `npx playwright install chromium` ou aponte um já instalado em `CHROMIUM_PATH`.

## Mudar o conteúdo

- **Projetos:** um arquivo por projeto em `src/content/projetos/`. Para incluir outro, crie um `.md` com o próximo número em `ordem`.
- **Experiência:** `src/data/experiencia.ts`
- **Nome, contatos, sobre e formação:** `src/data/perfil.ts`

A página, o PDF e o `cv.txt` saem desses mesmos arquivos.

Um projeto precisa só do básico:

```md
---
ordem: 3
nome: Nome do projeto
ano: '2027'
resumo: Uma linha que diz o que ele faz
---

Um parágrafo sobre o projeto.
```

São opcionais `ativo`, `captura`, `comparacao`, `regra`, `detalhes` e `links`. Os campos são validados no build por `src/content.config.ts`.

## Organização

- `src/lib/`: lógica sem navegador, coberta pelos testes de unidade
- `src/scripts/`: comportamento do prompt e do tema no navegador
- `src/components/`: partes da página, cada uma com o próprio estilo
- `src/styles/global.css`: cores dos dois temas e base tipográfica
- `tests/`: testes de unidade e de navegador

A política de segurança de conteúdo fica em `astro.config.mjs`. Evite atributos `style` no HTML, porque ela os bloqueia.

## Publicar

Cada envio para `main` passa pelo `npm run verificar` e só então vai ao ar. Em **Settings → Pages → Source**, a opção precisa ser **GitHub Actions**.

O currículo também abre no terminal:

```bash
curl https://pages.uexle.me/cv.txt
```
