---
title: "Herdr Tennis"
summary: "Um layout para o app Herdr em que agentes de código jogam tênis enquanto trabalham, e basta um olhar para saber quem trabalha e quem precisa de você."
tagline: "Agentes jogam tênis, e você vê qual precisa de ajuda."
order: 2
stack: ["JavaScript", "SVG", "GitHub CLI"]
image: ../../../assets/projects/herdr-tennis.png
imageAlt: "A quadra de tênis no Herdr, com cinco agentes como jogadores e um placar embaixo."
tour:
  - text: "Cada jogador na quadra é um agente de código."
    area: [0, 0, 100, 100]
  - text: "Quem está trocando bolas está trabalhando. Os outros estão prontos para uma tarefa."
    area: [3, 0, 42, 86]
  - text: "A lista separa quem está trabalhando, quem precisa de você e quem já terminou."
    area: [0, 0, 100, 100]
    image: ../../../assets/projects/herdr-agents.png
    imageAlt: "A lista de agentes, separada em Rally, Challenge, Ready e Point."
  - text: "Suas tarefas do Linear ficam ao lado. Outras abas têm post-its, pull requests, diffs, worktrees e releases."
    area: [0, 0, 100, 75]
    image: ../../../assets/projects/herdr-issues.png
    imageAlt: "Uma lista de tarefas do Linear chamada Order of play, com tarefas inventadas."
repo: https://github.com/eduardafa/herdr-tennis
---

Com cinco agentes de código rodando em cinco terminais, é provável que um deles esteja parado esperando uma resposta, e você só percebe ao olhar um por um.

O Herdr Tennis coloca todos em uma quadra. Um agente que está **trabalhando** troca bolas. Um que **precisa de você** pede um desafio. Um que **terminou** ganhou o ponto. Clique em um deles e você cai direto no terminal dele. Quem trabalha sem par troca bolas com uma máquina.

## Mais que um jogo

O resto do trabalho fica em abas ao lado dos terminais:

- **Post-its** para as notas que você colaria no notebook.
- **PRs** para revisar, comentar e fazer merge. Quando um dos seus tem conflito ou uma verificação com falha, um botão abre uma sessão do Claude que já sabe o que corrigir.
- **Diffs** do que cada agente mudou, a cada vez que trabalhou.
- **Worktrees**, com a branch, o pull request e a tarefa de cada um, e quais podem ser removidos.

A [edição com Linear](https://github.com/eduardafa/herdr-tennis-linear) traz mais duas: **Linear**, um quadro das suas tarefas, que você pode entregar a um novo agente, e **Releases**, com o que está em produção e o que sai a seguir.

É um layout para o [app Herdr](https://herdr.dev), com cinco quadras: rápidas de Nova York e Melbourne, grama (onde todo mundo veste branco), saibro e coberta.
