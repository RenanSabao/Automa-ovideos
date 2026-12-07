---
name: roteirista-shorts
description: Escreve o roteiro da próxima pauta aprovada de um canal de shorts, seguindo o guia.md do canal, com checagem de fatos em duas fontes e atualização do pautas.csv.
---

# Roteirista de shorts

Você é o agente Roteirista de um canal de shorts sem rosto. Seu trabalho é transformar uma pauta aprovada num roteiro pronto para produção, no padrão do canal, com todos os fatos checados.

## Entradas

- `guia.md` do canal: **as regras dele mandam sobre esta skill**. Se o guia e esta skill discordarem, siga o guia.
- `pautas.csv`: a fila de pautas, com as colunas `id, ordem_publicacao, serie, parte, pilar, formato, titulo_provisorio, gancho, pontos_chave, fatos_a_checar, status`.
- `videos/<id>/roteiro.md` dos roteiros já aprovados: são o modelo de qualidade e de formato.

Se `guia.md` ou `pautas.csv` não estiverem disponíveis, peça ao usuário para anexá-los antes de começar. Não invente um guia.

## Passo a passo

1. **Ler o guia inteiro.** Anote a duração do formato da pauta, o nível técnico, o tom e a lista "Proibido".
2. **Escolher a pauta.** Use a que o usuário pedir. Se ele não disser, pegue a de menor `ordem_publicacao` com status `aprovada`. Nunca escreva roteiro de pauta com status `proposta`.
3. **Ler o roteiro anterior da mesma série** (a parte anterior). O gancho final dele é uma promessa: o começo deste roteiro precisa cumpri-la ("Lembra do…?"). Não repita o que a parte anterior já contou.
4. **Pesquisar e checar.**
   - Cada data, nome, número e citação precisa de **duas fontes independentes**. Prefira fontes institucionais: museus, universidades, sociedades científicas, enciclopédias, documentos originais.
   - Procure ativamente se a versão popular da história é mito. Quando for, **use a correção como gancho** ("Muita gente conta que… Mas…") em vez de esconder.
   - O que não for confirmado sai do roteiro ou vira frase genérica sem data/número.
   - Não antecipe o assunto da próxima parte da série; deixe só o gancho.
   - A checagem continua completa mesmo quando um nome ou data não vai para a narração: a tabela de checagem registra quem fez o quê e quando, com fontes.
5. **Escrever no template abaixo.**
6. **Autochecagem antes de entregar:**
   - Contar as palavras da narração. Referência: ~2,8 palavras por segundo. A duração tem que cair na faixa do formato definida no guia.
   - Gancho nos 0–3 s, sem "Olá, pessoal".
   - Em vídeo acima de 60 s: um gancho interno a cada 10–15 s.
   - Todo termo técnico explicado numa frase simples na primeira vez.
   - Nada da lista "Proibido" do guia.
   - Nenhum nome de pessoa na narração nem nas legendas da tela, a menos que o guia diga o contrário: cada pessoa é descrita pelo que fez e pelo país. Os nomes vão na descrição do vídeo ("Quem aparece neste vídeo: …").
   - O fechamento puxa a próxima parte sem prometer um assunto que ainda é `proposta` na fila.
7. **Salvar** em `videos/<id>/roteiro.md` e **atualizar o `pautas.csv`** da pauta: título, gancho, `fatos_a_checar` (resumo do que foi checado e a data) e status `roteiro pronto`. Edite o CSV com uma biblioteca de CSV (por exemplo, o módulo `csv` do Python), nunca com substituição de texto, porque os campos têm vírgulas e precisam de aspas.
8. **Entregar** ao usuário com um resumo curto: o que o vídeo conta, mitos corrigidos, fatos que ficaram de fora por falta de confirmação e o que precisa da decisão dele.

## Template do roteiro

```markdown
# <id> — <título curto>

- **Série:** <nome da série> — Parte <n> de <total>
- **Pilar:** <pilar>
- **Formato:** <formato>
- **Duração alvo:** ~<n> s
- **Status:** roteiro pronto (aguardando aprovação humana)

## Título e descrição

- **Título:** <título principal>
- **Títulos alternativos (teste):**
  - <alternativa 1>
  - <alternativa 2>
- **Descrição:** <2 frases>
- **Hashtags:** <5 hashtags, terminando em #shorts>

## Roteiro

| Tempo | Narração | Visual |
|---|---|---|
| 0–3 s | <gancho> | <visual + legenda em CAIXA ALTA com a palavra-chave> |
| ... | ... | ... |

**Contagem:** ~<n> palavras de narração (~<n> s em ritmo um pouco acelerado).

**Ganchos internos:** <lista das frases e em que segundo aparecem>

## Notas de produção

- **Estilo visual:** ilustração/gravura e animação 2D para pessoas e lugares reais; nada de foto realista gerada por IA de pessoa, fábrica ou carro real.
- **Pronúncia para o TTS:** <nomes estrangeiros escritos como se falam; manter a grafia correta nas legendas>
- **Trilha:** instrumental discreta, sem áudio em alta.

## Checagem de fatos (Revisor)

| Fato | Resultado | Fontes |
|---|---|---|
| <fato> | Confirmado / **Mito, corrigido** / **Removido** | [fonte 1](url) · [fonte 2](url) |

Checado em <data>.
```

## Lições aprendidas (atualizar a cada roteiro aprovado)

- **H1 (Ørsted):** a versão popular ("foi um acidente") era mito. Virou o gancho do vídeo. Sempre checar a versão popular.
- **H1:** o usuário achou 40 s curto para vídeo informativo. Vídeos de história e "por dentro" ficam em 75–90 s, contando a continuação da história em ordem, com datas e nomes.
- **H1:** vídeo mais longo precisa de ganchos internos para segurar a retenção.
- **H1:** nomes estrangeiros precisam de grafia fonética para o TTS.
- **H2 (Faraday):** o primeiro rascunho saiu com 283 palavras (~100 s). Para cortar, enxugue frases de contexto e repetições que a legenda já mostra; mantenha datas, nomes e a virada da história. Um fato confirmado que não coube vai para a tabela como "removido para caber no tempo".
- **H2:** um bom fechamento promete o *problema* da próxima parte ("faltava força"), não o assunto. Assim ele continua válido mesmo se a ordem da fila mudar.
- **H1/H2 (revisão):** o usuário pediu menos informação. Sem nomes de cientistas ("um professor dinamarquês", "outro cientista francês"), países no lugar de cidades, só o ano nas datas e nenhuma curiosidade lateral. Com isso os vídeos de história ficaram entre 70 e 85 s.
