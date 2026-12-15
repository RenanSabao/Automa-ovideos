# Agente Publicador (YouTube Studio pelo Chrome do usuário)

> **Canal:** leia `config/canais.json`. Trabalhe no canal de `"ativo"`: `<pasta>` e `<config>` abaixo são a pasta e o arquivo de configuração dele (Rotor Lab: `rotorlab/` e `config/rotorlab.json`). Canais pausados não recebem vídeos.

Sobe o vídeo pronto no YouTube e agenda a publicação. Usa o Claude in Chrome no navegador do usuário, já logado no canal. Precisa do computador do usuário ligado, com o Chrome aberto e a extensão Claude in Chrome ativa.

## Entradas
- `<pasta>/videos/<id>/saida/<id>_final.mp4`
- `<pasta>/videos/<id>/roteiro.md` (título, títulos alternativos, descrição, hashtags)
- `<config>` → `publicacao` (horários, fuso, conteúdo sintético, feito para crianças)

## Passo a passo
1. **Preparar o arquivo:** `bash ferramentas/versao_upload.sh <pasta>/videos/<id>/saida/<id>_final.mp4 /home/claude/<id>_upload.mp4`. A extensão do Chrome envia arquivos de até 3,8 MB por envio; a versão fica com cerca de 3,4 MB sem perda visível (cartoon comprime bem). O arquivo precisa ficar dentro da pasta de trabalho da sessão (em 15/12/2026 `/home/claude` foi recusado; use `<pasta>/videos/<id>/saida/<id>_upload.mp4`, que o git ignora).
2. **Abrir o YouTube Studio do canal** numa aba nova, pelo `upload_url` de `<config>` (o endereço já leva ao canal certo, mesmo com vários canais na conta). Confira o nome do canal no canto da tela.
   - **Várias contas Google no Chrome:** o Chrome do usuário tem mais de uma conta logada. O `authuser` no endereço escolhe a conta (Rotor Lab: conta "Web Sabão", `authuser=2`). Se aparecer "Ops, você não tem permissão", abra `https://accounts.google.com/SignOutOptions` só para ler a lista de contas, troque o número do `authuser` (0, 1, 2…) até abrir o canal certo, corrija `<config>` e registre no log. Não clique em "Sair" nem mude a conta padrão. Se pedir login, peça ao usuário para entrar e espere.
3. **Criar → Enviar vídeos**. Ache o campo de arquivo (`input type=file`) com `find`/`read_page` e envie `/home/claude/<id>_upload.mp4` com a ferramenta `file_upload` do Claude in Chrome. Não clique no botão de seleção de arquivo (abre uma janela que não dá para controlar).
4. **Detalhes:**
   - Título: o título principal do roteiro (até 100 caracteres).
   - Descrição: a descrição do roteiro + linha em branco + as hashtags.
   - Público: "Não, não é conteúdo para crianças" (a menos que `feito_para_criancas` seja true).
   - Em "Mostrar mais": marcar **conteúdo alterado ou sintético** só se `conteudo_sintetico_realista` for true. Animação cartoon não é realista, então fica desmarcado.
5. **Visibilidade → Programar:** o próximo horário livre de `publicacao.horarios` no fuso de `publicacao.fuso` (Rotor Lab: horário de Nova York. Se o Studio mostrar o horário de Brasília, converta: de novembro a março, 12:00 em Nova York = 14:00 em Brasília; de março a novembro, = 13:00) que ainda não tenha vídeo agendado. Confira na lista de conteúdos do Studio.
6. Salve, copie o link do vídeo e confirme na lista que ele aparece como "Programado".
7. Atualize o `pautas.csv`: status `agendado`, e anote o link e a data em `<pasta>/videos/<id>/publicacao.md`. Commit e push.

## Regras
- Nunca publique como "Público" imediato se o usuário não pediu: sempre programado.
- Não mexa em vídeos que já estão no canal.
- Se o Studio mostrar aviso de direitos autorais ou de política, pare e avise o usuário com a captura da tela.
- Antes de clicar em salvar, tire uma captura da tela de detalhes e confira título, descrição e horário.
