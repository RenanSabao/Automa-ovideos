# Canais de shorts automatizados

Canais de shorts produzidos por agentes de IA. Canal ativo e lista de canais em `config/canais.json`:
- **Rotor Lab** (`rotorlab/`, inglês, @RotorLab-min): motores, carros elétricos e automação. **Ativo.**
- **Sabão** (`automacao/`, português, @WebSabão): pausado; vai ganhar assunto novo.

## Como funciona

| Agente | Quando roda | O que faz | Onde estão as instruções |
|---|---|---|---|
| Analista | segunda, de manhã | Lê as métricas no YouTube Studio e atualiza `aprendizados.md` | `agentes/analista.md` |
| Pesquisador | segunda, depois do Analista | Propõe as pautas da semana (status `proposta`) e pede aprovação | `agentes/pesquisador.md` |
| Produtor | todo dia | Pega a próxima pauta aprovada: roteiro → revisão → voz → animação → publicação | `agentes/produtor.md` |
| Roteirista | chamado pelo Produtor | Escreve e checa o roteiro | skill `roteirista-shorts` |
| Animador | chamado pelo Produtor | Transforma roteiro + narração em vídeo cartoon | skill `animador-cartoon` |
| Publicador | chamado pelo Produtor | Sobe e agenda no YouTube Studio pelo Chrome | `agentes/publicador.md` |

**Única aprovação humana:** pautas novas (`proposta` → `aprovada`). O resto segue sozinho.

## Pastas
- `config/canal.json`: voz, horários de publicação, aprovação e ritmo. **Nenhum segredo aqui.**
- `automacao/`: guia do canal, fila de pautas (`pautas.csv`), pronúncia, aprendizados e um diretório por vídeo.
- `agentes/`: instruções de cada agente.
- `ferramentas/`: scripts (narração, transcrição, animação, montagem).
- `skills/`: cópias das skills do Roteirista e do Animador.

## Status de uma pauta
`proposta` → `aprovada` → `roteiro pronto` → `narração pronta` → `vídeo pronto` → `agendado`
(ou `recusada`)
