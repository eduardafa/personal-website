---
title: "TokenBar for Linux"
summary: "Limites do Claude e do Codex, horários de renovação e custo diário no painel do Linux."
order: 3
stack: ["Python", "Rust", "GTK 4", "libcosmic"]
image: ../../../assets/projects/tokenbar.png
imageAlt: "A janela do TokenBar com limites da sessão e da semana e um gráfico de custo diário, com dados de demonstração."
repo: https://github.com/eduardafa/tokenbar-linux
---

O TokenBar mostra quanto do seu plano de IA para programação já foi usado, direto no painel do Linux. É inspirado no [CodexBar](https://codexbar.app) para macOS.

## O que ele faz

- Mostra os limites do Claude e do Codex, com contagem regressiva até cada renovação.
- Estima o gasto de hoje e dos últimos 30 dias, com custo diário por modelo.
- Avisa quando você se aproxima de um limite ou pode ficar sem uso antes da renovação.

## Como funciona

Um backend em Python lê os logins e logs que já estão na sua máquina e nunca altera suas credenciais. Um applet em Rust mostra o resultado no painel do COSMIC. Outros desktops têm um ícone na bandeja, uma janela com painel e uma ferramenta de linha de comando.
