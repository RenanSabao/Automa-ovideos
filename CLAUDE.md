# Canal Sabão (@WebSabão): instruções para os agentes

Este repositório é a fonte da verdade do canal. Toda execução (manual ou agendada):
1. Trabalha dentro deste repositório e começa com `git pull`.
2. Lê `README.md` para saber quem faz o quê e `config/canal.json` para as configurações.
3. Segue as instruções do agente da tarefa em `agentes/<agente>.md`.
4. Depois de cada etapa: atualiza `automacao/pautas.csv`, faz commit e `git push`.
5. Nunca grava segredos (chaves, senhas) no repositório.
6. Termina sempre com um relatório curto ao usuário: o que andou, o que travou, o que precisa dele.

Ferramentas externas usadas:
- **Voz:** conector ElevenLabs (`creative_generate_speech`), voz e modelo em `config/canal.json`.
- **YouTube:** Claude in Chrome no navegador do usuário (YouTube Studio do canal Sabão).
- **Skills:** `roteirista-shorts` e `animador-cartoon` (cópias em `skills/`).
