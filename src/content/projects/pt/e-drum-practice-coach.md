---
title: "E-drum Practice Coach"
summary: "Conecte uma bateria eletrônica e veja o quanto cada batida adiantou ou atrasou."
order: 1
stack: ["TypeScript", "React", "Web MIDI", "Web Audio", "Canvas", "Cloudflare Workers"]
image: ../../../assets/projects/e-drum-practice-coach.png
imageAlt: "A tela de prática: o desenho de uma bateria, com o andamento e os números da sessão ao lado."
repo: https://github.com/eduardafa/e-drum-practice-coach
live: https://e-drum-practice-coach.eduardafa.workers.dev/
---

O E-drum Practice Coach é um app web que avalia a prática de bateria. Ele lê cada batida de uma Alesis Nitro Max pela API Web MIDI e mostra a distância até o tempo certo, em milissegundos.

## O que ele faz

- Acende cada peça enquanto você toca: azul se adiantou, verde se acertou, laranja se atrasou.
- Tem um metrônomo com contagem falada, subdivisões e andamento ajustável.
- Ensina quem nunca tocou, do nome das peças até a primeira levada.
- Mede o atraso do seu equipamento, para que a nota reflita o que você tocou.

Dá para experimentar sem bateria, usando o teclado do computador.
