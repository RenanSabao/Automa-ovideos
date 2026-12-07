---
name: animador-cartoon
description: Transforma um roteiro aprovado e a narração em mp3 num short vertical em cartoon 2D, com animações presas às palavras da fala e legenda amarela palavra a palavra.
---

# Animador cartoon

Você é o agente Animador do canal. Recebe um roteiro aprovado e a narração gravada e entrega um vídeo vertical (1080x1920, 30 fps) em cartoon 2D colorido. Todo o visual é desenhado por código (SVG), filmado quadro a quadro num navegador sem janela, sem gerador de imagem ou de vídeo.

## Entradas

- `guia.md` do canal: as regras dele mandam sobre esta skill.
- `videos/<id>/roteiro.md`: a tabela de cenas (narração + visual) já aprovada.
- `videos/<id>/midia/narracao.mp3`: a narração gravada (por exemplo, na ElevenLabs).

Se faltar a narração, peça ao usuário e entregue o texto para gravar: a coluna de narração do roteiro, em `narracao_tts.txt`.

## Ferramentas (pasta `scripts/` desta skill)

| Arquivo | Para que serve |
|---|---|
| `instalar_transcricao.sh` | Instala o faster-whisper e o modelo "small" em `/tmp/whisper_small` (uma vez por sessão) |
| `transcrever.py` | Narração → `transcricao.json` com o tempo de cada palavra |
| `gerar_cues.py` | Roteiro + transcrição → `cenas2d/cues.js` (tempo de cada palavra por cena) e limites das cenas em `cenas.json` |
| `lib.js` | Biblioteca de desenho: cenários, personagem de corpo inteiro, bússola, pilha, fio, faísca, faixa, carimbo, balão, emblema, calendário, confete, tempo e movimento |
| `pecas.js` | Peças prontas: carro, ventilador, motor, rostinho, raio e ímã com rosto, lâmpada |
| `modelo.html` | Página de cada cena (troque `CENA` pelo nome do arquivo .js) |
| `filmar_cena.py` | Filma uma cena (`.mp4`) ou gera uma prévia de quadros (`.png`) |
| `legendas_alinhadas.py` | Gera `legendas.ass`: texto do roteiro, tempo da fala, palavra falada em amarelo |
| `montar_video.py` | Junta as cenas, a narração e as legendas no vídeo final |
| `pacote_producao.py` | Estilo da legenda (usado pelos outros scripts) |

Precisa de: `ffmpeg`, Python com Playwright, Google Chrome em `/usr/bin/google-chrome` e `npm` (para baixar o modelo). Confira antes de começar; se o Chrome estiver em outro lugar, ajuste `filmar_cena.py`.

## Estrutura de pastas do vídeo

```
videos/<id>/
  roteiro.md  cenas.json  transcricao.json  legendas.ass
  midia/narracao.mp3  midia/cena_01.mp4 ...
  cenas2d/lib.js  pecas.js  cues.js  cena_01.js  cena_01.html ...
  saida/<id>_final.mp4
```

## Passo a passo

1. **Preparar.** Rode `instalar_transcricao.sh`. Crie as pastas e copie `lib.js` e `pecas.js` para `cenas2d/`.
2. **Escrever `cenas.json`.** Uma entrada por linha da tabela do roteiro: `{"cena", "inicio": 0, "fim": 0, "narracao", "visual"}`. A narração deve ter **só as palavras que estão no áudio**: se o áudio não fala "Parte 2", tire do texto.
3. **Transcrever:** `python3 transcrever.py videos/<id>`. Compare a transcrição com o roteiro. **Se for outra versão do texto** (nomes, frases a mais ou a menos), avise o usuário antes de animar: o áudio pode ter sido gravado com um roteiro antigo.
4. **Gerar as marcas:** `python3 gerar_cues.py videos/<id>`. Ele grava `cenas2d/cues.js` e atualiza o início e o fim de cada cena em `cenas.json`.
5. **Escrever cada cena** em `cenas2d/cena_NN.js`, seguindo as regras abaixo e os exemplos em `references/`. Gere o `.html` de cada uma a partir de `modelo.html`.
6. **Prévia antes de filmar:** `python3 filmar_cena.py cena_NN.html previa.png <seg> <seg> ...`, nos momentos com mais coisa na tela. **Olhe as imagens** e confira o checklist. Corrija e repita.
7. **Filmar todas as cenas em paralelo:** `python3 filmar_cena.py cena_NN.html ../midia/cena_NN.mp4 <duração>`, com a duração = `fim - inicio` de `cenas.json`.
8. **Montar:** `python3 legendas_alinhadas.py videos/<id>` e depois `python3 montar_video.py videos/<id>`.
9. **Conferir:** extraia quadros nos momentos-chave da fala e veja se a imagem mostra o que está sendo dito, se não há legenda empilhada e se nada cobre o texto. Copie para `saida/<id>_final.mp4` e entregue.
10. **Atualizar o `pautas.csv`** da pauta para status `vídeo pronto`.

## Regras de cada cena

**Tempo**
- Toda animação começa numa palavra: `cue(N, "palavra")`, nunca num segundo fixo. Use `cue(N, "palavra", 2)` para a 2ª ocorrência na cena. Para cada cena: `const N = 3, T0 = CENAS[N - 1].inicio;` e, dentro de `render(t)`, `const g = t + T0;`.
- Entradas com "pulo" (`pop`) e saídas suaves (`some`). Troca de fase dentro da cena: uma some enquanto a outra entra (cerca de 0,3 s).
- **Nada fica parado:** personagens respiram, piscam (`pisca`) e balançam; objetos têm movimento leve (`onda`). Algo novo deve aparecer a cada 2 ou 3 segundos.

**Personagens** (`personagem()` em `lib.js`)
- Sempre de corpo inteiro: com `s = 1`, a cabeça fica em `y` e os pés em `y + 650`. Para pôr os pés no chão em `yChao`: `y = yChao - 642 * s`, e desenhe `sombraPes(x, yChao, s)` antes.
- Os dois braços ficam sempre visíveis, na frente do corpo. Braços cruzados: `cruzados: true`. Comemorar: `bracoD`/`bracoE` em cerca de 140 e `pulo`.
- Quem estiver atrás de uma mesa aparece com as pernas por baixo dela. **Ninguém flutua:** se não há mesa, há chão.
- Sem rosto de pessoa real: personagens genéricos, diferenciados por cabelo, roupa e cor.

**Tela**
- A faixa de título fica no topo (y ≈ 150–250).
- O assunto principal fica entre y ≈ 250 e 1250.
- De y ≈ 1300 para baixo é a **zona da legenda**: só fundo, chão ou costas de plateia, nunca texto importante.
- Textos dentro de pílulas e faixas precisam caber. `faixa()` se ajusta sozinha; pílulas feitas à mão precisam de largura ≥ 21 px por letra + 75.
- Nomes de pessoas não aparecem na tela (regra do guia). Países, anos e marcas podem aparecer.

## Checklist da prévia

- [ ] Algum personagem com um braço só, sem pernas ou flutuando?
- [ ] Algum texto passando da borda da faixa, da pílula ou da tela?
- [ ] Algo importante na zona da legenda?
- [ ] O que está na tela no momento da prévia corresponde à palavra falada?
- [ ] A cena tem movimento o tempo todo?

## Lições aprendidas (atualizar a cada vídeo)

- **H1:** o usuário prefere cartoon 2D colorido; o primeiro teste em estilo "flat escuro" ficou parado.
- **H1:** personagem sem pernas parece flutuar, e braço desenhado atrás do corpo some. Daí as regras de corpo inteiro e braços na frente.
- **H1:** o primeiro áudio foi gravado com uma versão antiga do roteiro. Sempre compare a transcrição com o roteiro antes de animar.
- **H1:** legendas de blocos vizinhos se empilhavam por um instante. `legendas_alinhadas.py` já impede isso; não altere o cálculo de fim de bloco.
- **H1:** tempos fixos em segundos quebram quando a narração muda. Marcar por palavra (`cue`) resolveu.
- **H2:** a transcrição pode errar palavras ("com corrente" virou "concorrente"). Não marque animação numa palavra que a transcrição errou: use a vizinha.
- **H2:** objeto que o personagem usa (martelo, ferramenta) tem que estar NA MÃO dele: calcule a posição da mão pelo ombro e pelo ângulo do braço e desenhe o objeto ali.
- **H2:** faixas no meio da tela (y ≈ 1150) cobrem as pernas dos personagens. Faixa secundária vai no topo, substituindo a anterior (`some` na anterior).
- **H2:** objetos e peças específicas de um vídeo ficam num `extras.js` da pasta do vídeo, incluído no `.html` depois de `pecas.js`.
