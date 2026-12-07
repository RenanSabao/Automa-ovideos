# Acervo de reações do Rotor Lab

GIFs ou clipes curtos de gatinhos que entram por cima da animação, presos a uma palavra da narração. O gatinho não é desenhado: as reações vêm daqui; o cartoon faz só as ilustrações da explicação.

## Como adicionar
1. Salve o arquivo nesta pasta com o nome `<reacao>_NN.gif` (ou `.mp4`), por exemplo `confuso_01.gif`. Pode enviar pelo GitHub (Add file → Upload files) ou mandar no chat para o Claude subir.
2. Preencha a linha da reação em `catalogo.csv`: coluna `arquivo` com o nome, e `fonte` com o link de onde veio. Para ter mais de uma opção, repita a linha com outro arquivo.

## Como escolher
- **Curto:** de 1 a 3 segundos. Só o trecho da reação.
- **Sem marca d'água e, de preferência, sem texto** (texto em outra língua ou fora de contexto atrapalha).
- **Leve:** até uns 5 MB por arquivo. Formato vertical ou quadrado fica melhor.
- **Fonte anotada sempre.** Se um vídeo levar reclamação de direitos autorais, dá para achar e trocar o arquivo.
- Prefira fontes com licença de uso (bancos de vídeo gratuitos, criadores que liberam o uso, clipes comprados) a memes sem dono conhecido.

## Como o vídeo usa
O Animador grava `videos/<id>/reacoes.json`, por exemplo:
`[{"reacao": "confuso", "palavra": "jumps", "duracao": 2.0}]`
e `ferramentas/montar_video.py` coloca o GIF numa moldura branca no centro da tela (fora da zona da legenda) por até 3 segundos.
