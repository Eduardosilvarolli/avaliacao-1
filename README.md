# Agenda de estudos

Página simples para organizar calendário, tarefas e metas de estudo. Feita com HTML e CSS.

**Repositório:** [Eduardosilvarolli/avaliacao-1](https://github.com/Eduardosilvarolli/avaliacao-1)
**Workflow:** [WORKFLOW.md](WORKFLOW.md)

## A página

- Calendário de segunda a sexta.
- Lista de tarefas com caixas de seleção.
- Uma meta semanal.
- Duas fotos de estudo.

## Como abrir

Abra `index.html` no navegador. Também é possível iniciar um servidor na pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

## Arquivos

```text
.
├── .gitignore
├── index.html
├── style.css
├── img/
│   ├── estudo/
│   │   └── mesa-estudo.jpg
│   └── foco/
│       └── ritual-foco.jpg
├── README.md
└── WORKFLOW.md
```

## Créditos das fotos

As duas imagens são fotos reais do Unsplash, não imagens geradas por IA. Foram redimensionadas para o projeto.

- Mesa de estudo: [feey](https://unsplash.com/photos/a-laptop-book-and-plants-on-a-clean-desk-i3_R7aUWMqY).
- Estudo à noite: [Yen Vu](https://unsplash.com/photos/desk-with-laptop-books-and-papers-at-night-UlHSF20AHu0).
- [Licença do Unsplash](https://unsplash.com/license).

## Como revisar mudanças

Antes de integrar uma branch, atualize e compare com `main`:

```bash
git fetch origin
git diff --stat --find-renames origin/main...HEAD
git diff --find-renames origin/main...HEAD
```

Leia as mudanças, confira os caminhos das imagens e abra a página no computador e no celular. Rode `git diff --check` para procurar erros simples de espaçamento.

Nesta atividade, a branch `maintenance/organizar-imagens` foi comparada com `origin/main`. O diff mostrou o `.gitignore`, as duas fotos movidas para subpastas e uma pequena mudança de texto. O comando com `--find-renames` confirmou que as fotos foram movidas, não apagadas e adicionadas de novo.
