# R6: log

## 14/12/2026 (Produtor agendado)
- Roteiro "X vs Y" (híbrido vs 100% elétrico), ~173 palavras, revisado: sem nomes de pessoas, sem "qual é o melhor", sem conselho de compra. Revisor trocou "swimming pool" por "bathtub" (proporção garrafa/banheira mais perto dos 50–100× reais). Autonomia de EV (150–400 mi) removida para caber no tempo.
- Narração Todd/eleven_v4: 56,6 s, 486,5 créditos (faixa 45–75 s). Resultado **sem words**: mp3 baixado e transcrito com `transcrever.py ... en`.
- Animação em cena única (7 fases: dois carros com motor, híbrido sem tomada com bateria ~1 kWh e garrafinha, EV com bateria 60–100 kWh e banheira + motor/tanque riscados, gasolina faz o trabalho e motor ajuda em baixa velocidade, frenagem regenerativa nos dois, plug-in no meio com barra 20–40 milhas, fechamento com os três) + 4 reações (confuso, mente explodiu, carregando, entendeu).
- "hundred" saiu como "100" na transcrição: reação "mente explodiu" presa por tempo (20,75 s). `extras.js` enxugado (só `seda` e `cueW`) porque o do R5 redeclarava `vis`.
- Vídeo pronto: saida/R6_final.mp4 (1080x1920, 56,6 s). Não vai pro git; refazer com `filmar_cena.py` + `legendas_alinhadas.py` + `montar_video.py`.
- **Publicação travada (14/12/2026, ~13:35 UTC):** Claude in Chrome não conectado ("Browser extension is not connected"): computador do usuário desligado/dormindo, Chrome fechado ou extensão desconectada. Mesmo problema da coleta do Analista hoje cedo. Status continua `vídeo pronto`; a próxima execução refaz o vídeo (mp4 não vai pro git) e publica no próximo horário livre (12:00 ou 19:00 de Nova York).

## 15/12/2026 (Produtor agendado)
- Chrome conectado. Vídeo refeito nesta sessão (`filmar_cena.py` + `legendas_alinhadas.py` + `montar_video.py` de `ferramentas/`, que aplica as reações; saída `rascunho.mp4` copiada para `R6_final.mp4`), 56,6 s, quadros conferidos.
- O `file_upload` recusou `/home/claude/R6_upload.mp4` (fora da pasta da sessão); funcionou com o arquivo em `rotorlab/videos/R6/saida/R6_upload.mp4` (ignorado pelo git).
- Agendado para 15/12 14:00 GMT-3 (12:00 NY): https://youtube.com/shorts/vOyjjjSWbbg. Confirmado como "Programado" na lista de Shorts.
