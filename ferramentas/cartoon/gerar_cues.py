"""Gera cues.js: o tempo de cada palavra do roteiro, por cena, para as animações.

Uso: python3 gerar_cues.py <pasta_do_video>
Lê cenas.json + transcricao.json e grava <pasta>/cenas2d/cues.js com:
  CENAS = [{cena, inicio, fim}]           limites de cada cena (pela fala real)
  cue(cena, "palavra", n=1)               início da n-ésima ocorrência da palavra na cena
  fimCue(cena, "palavra", n=1)            fim dessa palavra
Uma palavra que não existe na cena faz a renderização falhar, de propósito.
"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from legendas_alinhadas import alinhar, norm  # noqa: E402

pasta = Path(sys.argv[1])
roteiro, tempos, duracao = alinhar(pasta)
cenas = json.loads((pasta / "cenas.json").read_text(encoding="utf-8"))
palavras = [{"w": norm(w), "c": c, "i": round(t[0], 3), "f": round(t[1], 3)} for (w, c), t in zip(roteiro, tempos)]
limites = []
for c in cenas:
    n = c["cena"]
    ini = 0.0 if n == 1 else next(p["i"] for p in palavras if p["c"] == n) - 0.12
    limites.append({"cena": n, "inicio": round(max(0, ini), 3)})
for i, l in enumerate(limites):
    l["fim"] = limites[i + 1]["inicio"] if i + 1 < len(limites) else round(duracao, 3)
js = f"""const PALAVRAS = {json.dumps(palavras, ensure_ascii=False)};
const CENAS = {json.dumps(limites)};
function _norm(p) {{ return p.normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, ""); }}
function _acha(cena, palavra, n) {{
  const alvo = _norm(palavra); let k = 0;
  for (const p of PALAVRAS) if (p.c === cena && p.w === alvo && ++k === n) return p;
  throw new Error(`palavra "${{palavra}}" (${{n}}ª) não existe na cena ${{cena}}`);
}}
function cue(cena, palavra, n = 1) {{ return _acha(cena, palavra, n).i; }}
function fimCue(cena, palavra, n = 1) {{ return _acha(cena, palavra, n).f; }}
"""
(pasta / "cenas2d" / "cues.js").write_text(js, encoding="utf-8")
for c, l in zip(cenas, limites):
    c["inicio"], c["fim"] = l["inicio"], l["fim"]
(pasta / "cenas.json").write_text(json.dumps(cenas, ensure_ascii=False, indent=2), encoding="utf-8")
print("cenas:", [(l["cena"], l["inicio"], l["fim"]) for l in limites])
