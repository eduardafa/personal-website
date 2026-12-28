---
title: "E-drum Practice Coach"
summary: "Toque sua bateria eletrônica e descubra exatamente o que treinar, como “A caixa no tempo 3 atrasou 6 de 8 vezes”."
tagline: "Companhia de treino que ouve cada batida."
order: 2
stack: ["TypeScript", "React", "Web MIDI", "Web Audio", "Canvas", "Cloudflare Workers"]
image: ../../../assets/projects/e-drum-practice-coach.png
imageAlt: "A tela de prática: o desenho de uma bateria, com o andamento e os números da sessão ao lado."
repo: https://github.com/eduardafa/e-drum-practice-coach
live: https://e-drum-practice-coach.eduardafa.workers.dev/
---

Quando você pratica bateria sem companhia, é difícil saber se está mesmo no tempo. Este app ouve uma bateria eletrônica pelo navegador e diz, a cada batida, quantos milissegundos ela adiantou ou atrasou.

- **Encontra o padrão nos seus erros.** Depois da sessão, ele aponta a nota que mais falhou e dá uma dica para corrigir.
- **Se adapta a você.** O treino de andamento acelera quando você toca bem uma rodada e desacelera quando não.
- **Começa do zero.** Para quem nunca segurou baquetas, ele ensina o nome de cada peça e monta a primeira levada com um braço ou perna de cada vez.

## A parte difícil

Poucos milissegundos decidem se uma batida foi no tempo, mas cada computador e cada bateria tem seu próprio atraso. Então o app mede o seu: você toca junto com um clique, e ele continua ouvindo até conhecer o atraso bem o bastante para descontá-lo da nota.

Foi feito para a Alesis Nitro Max, mas dá para testar só com o teclado do computador.
