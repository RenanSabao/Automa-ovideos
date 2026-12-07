# H1 — Imagens a gerar

Cenas 2, 7 e 8 são diagramas já feitos por código (`midia/cena_02.png`, `cena_07.png`, `cena_08.png`). As outras 6 precisam de uma ferramenta de imagem.

**Como usar:** cole o **estilo fixo** + o **prompt da cena** na ferramenta de imagem. Gere em formato vertical 9:16 (1080x1920). Salve como `midia/cena_XX.png` e rode `montar_video.py` de novo.

**Regra da faixa de legenda:** o assunto principal da imagem fica na metade de cima (até ~60% da altura). A parte de baixo pode ser fundo, porque ali entram as legendas.

## Estilo fixo (igual em todas as imagens do canal)

```
19th-century engraving style illustration, hand-colored, fine ink linework, sepia and dark teal palette with copper accents, dramatic warm lighting, dark background, vertical 9:16 composition, main subject in the upper half of the frame, lower third mostly empty dark background, no text, no letters, no watermark, not photorealistic
```

## Prompts por cena

| Cena | Prompt da cena |
|---|---|
| 01 | Close-up of an antique brass compass on a wooden lab table, the needle slightly deflected, a thin copper wire passing just above it, candlelight glow |
| 03 | A 19th-century university lecture room in Copenhagen, a professor in a dark coat at a demonstration table with a voltaic pile of zinc and copper plates, a wire and a small compass, students seated on wooden benches in the background |
| 04 | A compass needle spinning strongly beside a large voltaic battery apparatus on a laboratory bench, motion lines around the needle, sense of discovery |
| 05 | Antique map of Europe in 1820 style, glowing copper lines radiating from Copenhagen to Paris, London and Berlin, sealed letters with wax seals flying along the lines |
| 06 | A grand 19th-century academy hall in Paris, a group of scientists in formal coats leaning over a table to look closely at a compass and a wire, candles and tall windows |
| 09 | Silhouette of London rooftops at night in the 1820s, one basement laboratory window glowing with warm candlelight, fog in the streets |

## Observações

- Nenhum prompt pede o rosto de uma pessoa real específica (Ørsted, Arago, Ampère). As figuras são genéricas e em estilo de gravura, então o vídeo não precisa ser marcado como conteúdo sintético realista.
- Se a ferramenta escrever letras na imagem, gere de novo; o texto do vídeo vem das legendas.
