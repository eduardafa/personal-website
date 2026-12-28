---
title: "Snapfit"
summary: "Encaixe janelas em metades, terços e cantos no desktop COSMIC com um só atalho, como o Rectangle no Mac."
tagline: "Encaixe janelas no COSMIC com um só atalho."
order: 1
stack: ["Rust", "libcosmic", "Wayland"]
image: ../../../assets/projects/snapfit.png
imageAlt: "A aba Snap Areas do Snapfit, em que cada borda e canto da tela tem sua própria ação."
repo: https://github.com/eduardafa/snapfit
---

Ler a documentação ao lado do código exige arrastar e redimensionar duas janelas até caberem. Com o Snapfit, você aperta `Ctrl Alt ←` em uma, `Ctrl Alt →` na outra, e pronto.

Repita o atalho e a janela passa de metade da tela para dois terços e depois um terço. São 24 ações assim, para cantos, terços, centralizar e mudar de monitor. Se preferir o mouse, arraste a janela até uma borda, e você escolhe o que cada borda faz.

## A parte difícil

Nos desktops Linux modernos, um app não pode mover as janelas de outro. Só o compositor, o programa que desenha a tela inteira, consegue. Por isso o Snapfit vai até lá: ele traz uma versão modificada do compositor do próprio COSMIC, além de um app em que você muda os atalhos e vê o efeito na hora.

Está em fase inicial de desenvolvimento e roda no Pop!_OS 24.04. A página inicial deste site tem uma versão pequena para você testar.
