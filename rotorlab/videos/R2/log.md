# R2: log

## 08/12/2026 (Produtor agendado)
- Roteiro "experimento primeiro" (motor homopolar com pilha AA; versão de 1821 com mercúrio só ilustrada), 204 palavras, revisado (sem nomes, segurança, gancho de problema).
- Narração Todd/eleven_v4: 70,2 s, 1.110 créditos. O conector não devolveu `words`; transcrição com faster-whisper (en).
- Animação em cena única (7 fases: experimento com pilha/ímã/fio girando e invertendo, campo + corrente + empurrão de lado a 90°, vista de cima formando o círculo, aviso de calor, 1821 com mercúrio, motores de hoje, "make it strong?") + 4 reações (chocado em "spinning", carregando em "remember", entendeu em "warning", mente_explodiu em "nonstop"); chocado e mente_explodiu com posição fixa para não cobrir o fio girando.
- Vídeo pronto: saida/R2_final.mp4 (1080x1920, 70,2 s). A transcrição bateu 100% com o roteiro.
- **Publicação travada (08/12):** o Chrome conectado (Claude in Chrome, "Browser 1", Windows) está logado numa conta Google que só tem o canal "Renan MD" (@RenanMD-e1p). O upload_url do Rotor Lab abre "Ops, você não tem permissão para acessar esta página". Nada foi enviado. Precisa: entrar no Chrome com a conta dona/gerente do Rotor Lab (ou dar acesso a essa conta no canal). A versão para upload sai de `bash ferramentas/versao_upload.sh rotorlab/videos/R2/saida/R2_final.mp4 /home/claude/R2_upload.mp4` (vídeo não vai pro git; a próxima execução refaz a animação se a sessão for outra: `filmar_cena.py` + `montar_video.py`).
- Horário-alvo: próximo livre de 12:00/19:00 (Nova York).
- **09/12/2026:** causa do travamento: o Chrome tem 3 contas Google; a padrão ("Renan MD") não acessa o Rotor Lab, que está na conta "Web Sabão" (authuser=2). Corrigido `config/rotorlab.json` e `agentes/publicador.md`. Vídeo refeito, enviado e programado para 09/12 14:00 (GMT-3): https://youtube.com/shorts/yQswKWX0tX0
