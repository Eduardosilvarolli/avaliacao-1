# Agenda de estudos

Um projeto simples para organizar a semana de estudos, acompanhar tarefas e lembrar metas. A página usa HTML, CSS e JavaScript sem bibliotecas ou dependências externas.

**Repositório:** [Eduardosilvarolli/avaliacao-1](https://github.com/Eduardosilvarolli/avaliacao-1)
**Workflow e padrão de commits:** [WORKFLOW.md](WORKFLOW.md)

## O que a página faz

- Mostra um calendário semanal de estudos.
- Permite marcar tarefas concluídas e atualizar o progresso.
- Mostra metas e uma sugestão de foco.
- Salva as tarefas marcadas no navegador.
- Se adapta a telas grandes e pequenas.

## Como abrir

Não precisa instalar nada. Abra `index.html` no navegador ou rode este comando na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois, acesse `http://localhost:8000`. As tarefas ficam salvas no navegador atual; limpar os dados do site reinicia as marcações.

## Arquivos

```text
.
├── .gitignore
├── index.html
├── style.css
├── script.js
├── img/
│   ├── estudo/
│   │   └── mesa-estudo.jpg
│   └── foco/
│       └── ritual-foco.jpg
├── README.md
└── WORKFLOW.md
```

## Créditos das fotos

As duas imagens do site são fotografias reais do Unsplash, não imagens geradas por IA. Foram redimensionadas para carregar mais rápido. A licença do Unsplash permite o uso gratuito; a atribuição abaixo é uma forma de dar crédito aos fotógrafos.

- Foto da mesa de estudo: [feey — “A laptop, book, and plants on a clean desk”](https://unsplash.com/photos/a-laptop-book-and-plants-on-a-clean-desk-i3_R7aUWMqY).
- Foto do estudo à noite: [Yen Vu — “Desk with laptop, books, and papers at night”](https://unsplash.com/photos/desk-with-laptop-books-and-papers-at-night-UlHSF20AHu0).
- [Licença do Unsplash](https://unsplash.com/license).

## Como revisar mudanças

Antes de integrar uma branch de trabalho, atualize e compare as mudanças com `main`:

```bash
git fetch origin
git diff --stat origin/main...HEAD
git diff --find-renames origin/main...HEAD
```

Leia o diff, confira se as imagens referenciadas existem, abra a página no computador e no celular e teste marcar e desmarcar uma tarefa. No fim, rode `git diff --check` para procurar erros simples de espaçamento.

Na comparação feita nesta atividade, `maintenance/organizar-imagens` foi comparada com `origin/main`. O diff mostrou um `.gitignore` novo, os tipos de commit atualizados em `WORKFLOW.md`, as duas fotos reconhecidas como renomes para subpastas e uma pequena mudança de texto no rodapé do `index.html`. Use `--find-renames` para conferir que as fotos foram movidas, e não apagadas e adicionadas de novo.
