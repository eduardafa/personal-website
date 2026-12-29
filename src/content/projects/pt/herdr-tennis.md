---
title: "Herdr Tennis"
summary: "Como eu trabalho: meus agentes de código, pull requests, tarefas do Linear e notas em uma só janela, para manter o foco sem trocar de ferramenta."
tagline: "Como eu trabalho: agentes, PRs e tarefas em um só lugar."
order: 2
stack: ["JavaScript", "SVG", "GitHub CLI"]
image: ../../../assets/projects/herdr-tennis.png
imageAlt: "O Herdr com o layout de tênis: cinco agentes na quadra e abas para terminais, post-its, pull requests, diffs, worktrees, Linear e releases."
tour:
  - name: "Quadra"
    text: "Cada jogador é um dos meus agentes de código. Com um olhar eu sei quem trabalha e quem precisa de mim."
    area: [0, 0, 100, 30]
  - name: "Terminals"
    text: "É aqui que passo o dia: o agente com quem estou trabalhando e minhas próximas tarefas ao lado."
    area: [0, 33, 100, 67]
  - name: "Post-its"
    text: "Minhas notas, para não irem parar em outro app."
    area: [0, 33, 100, 67]
    image: ../../../assets/projects/herdr-post-its.png
    imageAlt: "A aba Post-its: notas coloridas separadas por dia."
  - name: "PRs"
    text: "Meus pull requests e revisões, sem abrir o GitHub."
    area: [0, 33, 100, 67]
    image: ../../../assets/projects/herdr-prs.png
    imageAlt: "A aba PRs: quatro pull requests com seus testes e revisões."
  - name: "Diffs"
    text: "O que cada agente mudou, para eu ler antes de todo mundo."
    area: [0, 33, 100, 67]
    image: ../../../assets/projects/herdr-diffs.png
    imageAlt: "A aba Diffs: os agentes à esquerda e as linhas que um deles mudou."
  - name: "Worktrees"
    text: "Trabalho em várias coisas ao mesmo tempo. Aqui vejo onde cada uma está."
    area: [0, 33, 100, 67]
    image: ../../../assets/projects/herdr-worktrees.png
    imageAlt: "A aba Worktrees: uma lista de cópias, cada uma com branch, pull request e tarefa."
  - name: "Linear"
    text: "Meu quadro do Linear. Daqui eu coloco um agente para começar uma tarefa."
    area: [0, 33, 100, 67]
    image: ../../../assets/projects/herdr-linear.png
    imageAlt: "A aba Linear: um quadro com tarefas de Triage até In Review."
  - name: "Releases"
    text: "O que está no ar e o que sai em seguida."
    area: [0, 33, 100, 67]
    image: ../../../assets/projects/herdr-releases.png
    imageAlt: "A aba Releases: dois apps, cada um com a versão atual e a próxima."
repo: https://github.com/eduardafa/herdr-tennis
---

Eu perdia o foco trocando de aba: o terminal, depois o GitHub, depois o Linear, depois minhas notas, e de volta ao terminal para descobrir que um agente estava me esperando. Então coloquei tudo o que uso para trabalhar em uma só janela.

É um layout simples, feito com vibe coding, para o [app Herdr](https://herdr.dev). O que eu gosto nele não é o código, é que quase nunca preciso sair dali.

## O que fica ali

- **Terminals**, onde meus agentes de código rodam. A quadra de tênis em cima mostra quem está trabalhando, quem precisa de mim e quem terminou.
- **Post-its** para as minhas notas.
- **PRs**, para revisar, comentar e fazer merge sem abrir o GitHub.
- **Diffs**, para ler o que cada agente mudou.
- **Worktrees**, porque trabalho em várias coisas ao mesmo tempo.
- **Linear**, meu quadro, onde posso colocar um agente para começar uma tarefa.
- **Releases**, com o que está no ar e o que sai em seguida.

Linear e Releases ficam na [edição com Linear](https://github.com/eduardafa/herdr-tennis-linear).

## Por que tênis?

Porque é divertido. E é mais difícil ignorar um jogador acenando do que uma linha de texto.
