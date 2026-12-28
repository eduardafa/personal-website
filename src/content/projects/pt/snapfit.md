---
title: "Snapfit"
summary: "Encaixe janelas em metades, terços e cantos no desktop COSMIC."
order: 2
stack: ["Rust", "libcosmic", "Wayland"]
image: ../../../assets/projects/snapfit.png
imageAlt: "A aba Snap Areas do Snapfit, em que cada borda e canto da tela tem sua própria ação."
repo: https://github.com/eduardafa/snapfit
---

O Snapfit leva ao COSMIC, o desktop Linux, o encaixe de janelas no estilo do [Rectangle](https://rectangleapp.com) para macOS. Mova janelas com um atalho ou arraste até a borda da tela.

## O que ele faz

- Oferece 24 ações, como metades, terços, cantos, redimensionar e mudar de monitor.
- Alterna entre tamanhos quando você repete o atalho: ½, ⅔ e depois ⅓.
- Permite escolher o que cada borda e canto faz.
- Tem uma janela de configurações e um ícone no painel.

## Como funciona

No Wayland, só o compositor pode mover janelas. Por isso, o Snapfit inclui uma versão modificada do compositor do COSMIC, e o app edita as configurações que ele lê.

Está em fase inicial de desenvolvimento e roda no Pop!_OS 24.04. As janelas da página inicial deste site se encaixam de um jeito parecido.
