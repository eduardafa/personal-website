---
title: "TokenBar for Linux"
summary: "Limites do Claude e do Codex, horários de renovação e custo diário no painel do Linux, com um aviso quando o ritmo indicar que vai acabar."
tagline: "Limites do Claude e do Codex no painel, antes de acabarem."
order: 3
stack: ["Python", "Rust", "GTK 4", "libcosmic"]
image: ../../../assets/projects/tokenbar.png
imageAlt: "A janela do TokenBar com limites da sessão e da semana e um gráfico de custo diário, com dados de demonstração."
repo: https://github.com/eduardafa/tokenbar-linux
---

Planos de IA para programar têm limites, e é fácil descobrir isso no meio de uma tarefa. O TokenBar deixa os seus a um clique no painel do Linux: quanto já foi usado, quando renova e se vai durar no ritmo em que você está.

Se não for durar, ele avisa enquanto ainda dá para fazer algo, por exemplo que o limite pode acabar em 40 minutos, antes de renovar. Ele também estima quanto seu uso custaria a preço de tabela, por dia e por modelo.

## A parte difícil

Ficar em dia sem virar um problema. O TokenBar consulta mais vezes enquanto você programa e menos quando você se afasta. Ele aproveita os logins que já estão no seu computador, mas só lê e nunca altera nada.

No COSMIC, ele fica no painel. Outros desktops Linux têm um ícone na bandeja, uma janela com painel e uma ferramenta de linha de comando. A ideia vem do [CodexBar](https://codexbar.app) para macOS.
