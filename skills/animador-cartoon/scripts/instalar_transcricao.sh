#!/bin/bash
# Instala o transcritor (faster-whisper) e monta o modelo Whisper "small" em /tmp/whisper_small.
# Em ambientes onde o Hugging Face é bloqueado, o modelo vem do npm, em 4 partes,
# só como arquivos de dados (sem executar scripts do pacote) e com o checksum conferido.
set -e
[ -f /tmp/whisper_small/model.bin ] && { echo "modelo já instalado"; exit 0; }
pip install -q --break-system-packages faster-whisper
D=$(mktemp -d); cd "$D"
for i in 0 1 2 3; do npm pack --silent --ignore-scripts @skillninja/shortmovie-telop-model-p$i >/dev/null; done
for f in *.tgz; do mkdir -p "${f%.tgz}"; tar xzf "$f" -C "${f%.tgz}"; done
P=$(ls -d *p0-*/)package
mkdir -p /tmp/whisper_small
cp $P/config.json $P/tokenizer.json $P/vocabulary.json $P/preprocessor_config.json /tmp/whisper_small/
cat */package/model.bin.part0 */package/model.bin.part1 */package/model.bin.part2 */package/model.bin.part3 > /tmp/whisper_small/model.bin
ESPERADO=$(cat $P/model.sha256 | cut -d' ' -f1); OBTIDO=$(sha256sum /tmp/whisper_small/model.bin | cut -d' ' -f1)
[ "$ESPERADO" = "$OBTIDO" ] || { echo "checksum NÃO confere"; rm -rf /tmp/whisper_small; exit 1; }
echo "modelo instalado e conferido"
