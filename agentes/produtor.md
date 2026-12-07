# Agente Produtor (coordenador diário)

> **Canal:** leia `config/canais.json`. Trabalhe no canal de `"ativo"`: `<pasta>` e `<config>` abaixo são a pasta e o arquivo de configuração dele (Rotor Lab: `rotorlab/` e `config/rotorlab.json`). Canais pausados não recebem vídeos.

Leva a próxima pauta aprovada até o vídeo publicado, chamando os outros agentes na ordem. Roda todo dia.

## Antes de começar
1. `git pull`. Leia `<config>`, `<pasta>/guia.md` e `<pasta>/pautas.csv`.
2. Prepare o ambiente: `bash ferramentas/preparar_ambiente.sh` (instala o transcritor, confere ffmpeg, Chrome sem janela e Playwright).
3. Escolha a pauta: a de menor `ordem_publicacao` com status `aprovada` ou já em andamento (`roteiro pronto`, `narração pronta`, `vídeo pronto`). Se não houver nenhuma, avise o usuário que a fila acabou e pare.

## Etapas (cada uma retoma de onde a anterior parou, pelo status)

| Status atual | Etapa | Resultado |
|---|---|---|
| `aprovada` | **Roteirista** (skill `roteirista-shorts`): escreve `videos/<id>/roteiro.md` com a checagem de fatos | `roteiro pronto` |
| `roteiro pronto` | **Revisor**: releia o roteiro como um checador desconfiado (abaixo) | continua `roteiro pronto` ou volta ao Roteirista |
| `roteiro pronto` | **Narração** (veja abaixo) | `narração pronta` |
| `narração pronta` | **Animador** (skill `animador-cartoon`): transcreve, marca, anima, filma, monta e confere | `vídeo pronto` |
| `vídeo pronto` | **Publicador** (`agentes/publicador.md`), só se o computador do usuário estiver disponível | `publicado` (ou `agendado`) |

Depois de cada etapa: atualize o status no `pautas.csv`, faça commit e push (`produtor: <id> <etapa>`). Se algo falhar, pare nessa etapa, registre o erro em `<pasta>/videos/<id>/log.md` e avise o usuário; a próxima execução retoma dali.

## Narração (conector da ElevenLabs)
1. `python3 ferramentas/pacote_producao.py <pasta>/videos/<id> <pasta>/pronuncia.csv` → gera `narracao_tts.txt`.
2. Gere a fala com a ferramenta `creative_generate_speech` do conector ElevenLabs: `prompt` = o conteúdo de `narracao_tts.txt`, `voice_id` e `model_id` de `<config>`, **`generations_count: 1`**. Não repita a chamada para tentar de novo: cada chamada cobra créditos.
3. Leia o resultado com `creative_get_flow_run_status` (flow_id e session_ids da chamada), esperando alguns segundos entre leituras, até `all_completed`.
4. Grave o primeiro item de `media` (com `url` e `words`) em `<pasta>/videos/<id>/elevenlabs_resultado.json` e rode `python3 ferramentas/narracao_conector.py <pasta>/videos/<id>`.
5. Isso já cria `transcricao.json` com o tempo exato de cada palavra: o Animador **pula a etapa de transcrição**.
6. Se o resultado vier **sem `words`**, baixe o mp3 da `url` para `midia/narracao.mp3` e transcreva: `python3 ferramentas/transcrever.py <pasta>/videos/<id> "" en` (use `pt` no Sabão). Os tempos de cada palavra do roteiro saem de `alinhar()` em `ferramentas/legendas_alinhadas.py`.

## Rotor Lab (inglês): o que muda
- Tudo o que vai ao ar é em **inglês americano** (roteiro, narração, legenda, título, descrição). As instruções e os registros continuam em português.
- **Roteirista:** estrutura "experimento primeiro" do guia (o experimento, o que muda, o porquê, país e ano numa frase, onde está hoje).
- **Animador:** fundo de quadro-negro escuro; o cartoon faz só as ilustrações da explicação (sem personagem desenhado). Exemplo completo em `rotorlab/videos/R1demo/cenas2d/cena_01.js`.
- **Reações:** grave `videos/<id>/reacoes.json` com 2 a 4 reações do acervo (`rotorlab/reacoes/catalogo.csv`), presas a palavras da fala (ver `ferramentas/reacoes.py`). O `montar_video.py` coloca os GIFs soltos, sem moldura, em posições sorteadas.
- **Narração:** voz e modelo de `config/rotorlab.json`. Pronúncia em `rotorlab/pronuncia.csv`.

## Revisor (checagem antes de gastar com voz)
- Toda data, número e afirmação tem duas fontes na tabela de checagem?
- Algum nome de pessoa na narração ou na tela? (proibido pelo guia)
- Algo da lista "Proibido" do guia?
- A duração estimada cabe na faixa do formato?
- O gancho final promete o problema da próxima parte, não um assunto ainda `proposta`?
Se falhar em qualquer item, corrija (ou peça ao Roteirista para corrigir) antes da narração.

## Ritmo
- No máximo `ritmo.videos_por_dia` vídeos por execução.
- Se a fila de aprovadas estiver abaixo de `ritmo.minimo_pautas_aprovadas_na_fila`, lembre o usuário de aprovar pautas.

## Relatório final (sempre)
Mande ao usuário: o que andou hoje (pauta, etapa, link ou arquivo do vídeo), o que travou e o que precisa dele.
