# Workflow oficial — Ritmo

Este documento define como o time mantém a agenda de estudos e como cada alteração chega à branch principal.

## Modelo adotado

Usamos um **GitHub Flow simplificado**: `main` contém sempre a versão integrada; cada alteração de conteúdo ou código nasce em uma branch curta; a integração acontece por Pull Request (PR) para `main`. Não mantemos uma branch de desenvolvimento permanente nem branches de release, pois este projeto estático é pequeno e pode ser integrado em incrementos curtos.

## Branches

- `main` é a branch principal e o destino de todos os PRs. Deve permanecer executável e revisada.
- `feature/<assunto>` parte da versão mais recente de `main` e volta para `main` por PR quando entrega uma capacidade nova.
- `fix/<assunto>` parte de `main` e volta para `main` por PR quando corrige um defeito.
- `docs/<assunto>` parte de `main` e volta para `main` quando altera documentação sem mudar o produto.
- `maintenance/<assunto>` parte de `main` e volta para `main` para organização interna, configuração ou manutenção sem uma nova capacidade do usuário.

Use nomes curtos em *kebab-case*, sem espaços ou acentos. Cada branch deve tratar de um objetivo coeso. Atualize a branch de trabalho integrando nela `origin/main` antes de pedir a revisão final; não reescreva histórico já publicado.

## Mensagens de commit

Adotamos **Conventional Commits** no formato:

```text
<tipo>(<escopo opcional>): <descrição>
```

A descrição deve ser curta, específica e em português ou inglês de forma consistente dentro do mesmo conjunto de commits. Comece com verbo no infinitivo ou ação clara, use minúsculas quando natural, não termine com ponto e não agrupe mudanças sem relação. Exemplos: `feat(tasks): salvar tarefas concluídas no navegador` e `docs: explicar como revisar mudanças`.

Tipos comuns do projeto:

- `feat`: capacidade nova visível para quem usa a agenda.
- `fix`: correção de comportamento ou apresentação incorreta.
- `docs`: documentação, instruções ou comentários editoriais.
- `style`: formatação do código sem mudar comportamento.
- `refactor`: reorganização interna sem alterar a experiência.
- `test`: inclusão ou ajuste de verificações automatizadas.
- `chore`: manutenção geral que não cabe melhor em outro tipo.

Tipos adicionais definidos pelo time — não são usados como sinônimos dos tipos comuns acima:

- `ui`: alteração de layout, componentes visuais ou comportamento responsivo; use quando o foco principal for a interface, não para uma funcionalidade de dados.
- `asset`: inclusão, substituição ou reorganização de imagens e outros recursos visuais versionados.
- `a11y`: melhoria específica de acessibilidade, como nomes acessíveis, foco visível ou navegação por teclado.
- `content`: pequena alteração de texto que aparece na página; use quando muda a mensagem, sem criar uma funcionalidade nova.
- `merge`: resolução documentada de uma integração entre branches, especialmente quando há conflito; não use para esconder mudanças de produto que deveriam ter commits próprios.

## Revisão e integração

1. Crie a branch a partir de `main` atualizado e faça commits pequenos, cada um com uma intenção verificável.
2. Publique a branch e abra um PR cujo destino seja `main`. Explique objetivo, arquivos relevantes, validação executada e eventuais limitações. Inclua imagens ou capturas apenas quando ajudarem a avaliar uma mudança visual.
3. Em trabalho colaborativo, solicite uma revisão de outra pessoa antes de integrar. Em trabalho individual, faça uma autorrevisão explícita do diff e verifique os fluxos afetados. Em ambos os casos, confira `git diff --check`, caminhos e carregamento de imagens, responsividade e interação das tarefas quando aplicável.
4. Corrija observações na própria branch do PR. Integre com **merge commit** para preservar os commits incrementais no histórico. Apague a branch remota depois da integração quando ela não for mais necessária.
5. Evite commits diretos em `main`, exceto o commit inicial que estabelece este workflow e o README. Se regras de proteção estiverem disponíveis no GitHub, mantenha `main` protegida e exija PR.

## Conflitos e reversões

Para resolver conflito, atualize a branch de trabalho com `origin/main`, leia as duas versões conflitantes e preserve/combine a intenção de cada mudança. Não escolha `ours` ou `theirs` sem revisar o conteúdo. Remova todos os marcadores de conflito, rode `git diff --check`, revise o arquivo resultante e registre a integração com um commit `merge:` que explique a resolução. Comunique a decisão no PR.

Para desfazer uma alteração já integrada, use `git revert <sha>` em uma nova branch e envie um PR. O `revert` cria um novo commit e mantém o histórico. Não use `reset --hard` nem force-push em `main` ou em branches publicadas.

## Atualizações do workflow

Mudanças nesta política devem ser propostas por uma branch `docs/` ou `maintenance/`, explicadas em PR e registradas com commit `docs:`. A política só muda após a integração em `main`.
