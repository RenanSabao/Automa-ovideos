function seda(x, y, s, cor, roda = 0) { // rodas tocam y
  const r = cx => `<g transform="translate(${cx} -36) rotate(${roda})"><circle r="36" fill="#2E2E36" stroke="${C.contorno}" stroke-width="6"/><circle r="16" fill="#C9C9D1"/><line y1="-14" y2="14" stroke="${C.contorno}" stroke-width="5"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-215,-40 L-218,-84 Q-214,-100 -180,-102 L-128,-104 L-66,-150 Q-56,-156 -40,-156 L28,-156 Q44,-156 56,-147 L108,-104 L190,-92 Q212,-88 214,-66 L214,-40 Z" fill="${cor}" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
   <path d="M-104,-104 L-58,-139 L-12,-139 L-12,-104 Z M4,-139 L36,-139 L80,-104 L4,-104 Z" fill="#D6F1FF" stroke="${C.contorno}" stroke-width="5"/>
   <rect x="194" y="-80" width="18" height="16" rx="5" fill="${C.amarelo}"/>${r(-128)}${r(128)}</g>`;
}
const nrm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function cueW(p, n = 1) { let k = 0; for (const w of PALAVRAS) if (nrm(w.w) === p && ++k === n) return w.i; throw new Error("palavra: " + p + " " + n); }
