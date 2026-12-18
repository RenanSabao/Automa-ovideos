# R8: log

## 18/12/2026 (Produtor agendado, disparado 23:07 UTC)
- Roteiro "Inside X" (como o robotáxi enxerga), ~190 palavras, revisado. Experimento de abertura: palmas diante de um muro (eco = tempo de volta = distância), ligado ao lidar. "Fog" do radar removido (só fonte da Waymo); contagem de sensores e alcance de 500 m ficaram fora da narração. "About fifteen" metrópoles (RoboTaxi Report 14/12 e Fifth Level 21/10).
- pautas.csv tinha fim de linha CRLF; o commit do roteiro gravou LF por engano, restaurado para CRLF no commit da narração.
- Narração Todd/eleven_v4: 61,5 s, 503 créditos (faixa 60–85 s). Resultado **sem words** (de novo): mp3 baixado e transcrito com `transcrever.py ... en`.
- Claude in Chrome: 1 navegador conectado (Windows) no início da execução.
- Animação em cena única (9 fases: palmas e eco no muro, com o eco voltando mais tarde ao recuar; duas filas com cronômetros perto/longe; carro genérico com lidar girando e pulsos indo e voltando; nuvem de pontos 3D de pessoa, carro e meio-fio; câmeras com semáforo, placa STOP e pedestre na faixa; chuva e neve com ondas de radar e "35 mph"; mapa visto de cima com previsões e caminho escolhido; mapa dos EUA com 15 pinos e carro "NO DRIVER"; fechamento) + 4 reações (chocado, entendeu, mente explodiu, confuso).
- Vídeo pronto: saida/R8_final.mp4 (1080x1920, 61,5 s). Não vai pro git; refazer com `filmar_cena.py` + `legendas_alinhadas.py` + `montar_video.py`.
- Upload de `saida/R8_upload.mp4` (3,4 MB). Agendado para 19/12 14:00 GMT-3 (12:00 NY): https://youtube.com/shorts/A3nBEFirAUg. Confirmado como "Programado" na lista de Shorts. O campo de horário de novo só aceitou digitação depois de clicar no campo (o layout muda depois de abrir "Fuso horário").
- Fila: restam 2 pautas aprovadas (R9, R10), abaixo do mínimo de 3; R11–R17 aguardam aprovação.
