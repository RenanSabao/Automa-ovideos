#!/bin/bash
# Prepara uma sessão nova para produzir vídeos. Rode no início de cada execução agendada.
set -e
command -v ffmpeg >/dev/null || { echo "FALTA ffmpeg"; exit 1; }
[ -x /usr/bin/google-chrome ] || { echo "FALTA Google Chrome em /usr/bin/google-chrome (ajuste ferramentas/filmar_cena.py)"; exit 1; }
python3 -c "import playwright" 2>/dev/null || pip install -q --break-system-packages playwright
python3 -c "import PIL" 2>/dev/null || pip install -q --break-system-packages pillow
bash "$(dirname "$0")/instalar_transcricao.sh"
echo "ambiente pronto"
