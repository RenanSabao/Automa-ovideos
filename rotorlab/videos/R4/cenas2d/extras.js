function lousaFundo() {
  const giz = 'stroke="#FFFFFF" fill="none" stroke-width="3" opacity="0.18"';
  const tx = (x, y, s, txt, r = 0) => `<text x="${x}" y="${y}" font-size="${s}" fill="#FFFFFF" opacity="0.18" transform="rotate(${r} ${x} ${y})" font-family="DejaVu Serif" font-style="italic" font-weight="400">${txt}</text>`;
  return `<rect width="1080" height="1920" fill="#101016"/>
  <g ${giz}>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${300 + i * 110}" x2="1080" y2="${300 + i * 110}" opacity="0.4"/>`).join("")}
  <circle cx="950" cy="1500" r="70"/><circle cx="950" cy="1500" r="26"/><path d="M60,1420 h120 v-60 h90 v60 h120"/><path d="M60,360 q60,-80 120,0 t120,0"/></g>
  ${tx(560, 1760, 46, "units / week", -4)}${tx(70, 1780, 42, "τ = r × F", 3)}`;
}
function pill(txt, x, y, esc, cor = C.amarelo, tam = 48) { if (esc <= 0) return ""; const w = txt.length * tam * 0.7 + 80;
  return `<g transform="translate(${x} ${y}) scale(${esc})"><rect x="${-w / 2}" y="${-tam * 0.94}" width="${w}" height="${tam * 1.88}" rx="${tam * 0.94}" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/><text y="${tam * 0.36}" text-anchor="middle" font-size="${tam}" fill="${C.contorno}">${txt}</text></g>`; }
const vis = (t, a, b) => Math.min(prog(t, a - 0.15, a + 0.15), 1 - prog(t, b - 0.15, b + 0.15));

// ---------- peças deste vídeo ----------
function esteira(y, off, cor = "#3A4058") {
  let rol = "", m = "";
  for (let i = -1; i < 12; i++) rol += `<g transform="translate(${40 + i * 100} ${y + 42}) rotate(${off * 1.4})"><circle r="30" fill="#8D97A8" stroke="${C.contorno}" stroke-width="6"/><line x1="-18" x2="18" stroke="${C.contorno}" stroke-width="6"/></g>`;
  for (let i = -1; i < 10; i++) m += `<rect x="${((off % 130) + 130) % 130 + i * 130}" y="${y - 14}" width="70" height="10" fill="#FFFFFF" opacity="0.35"/>`;
  return `<rect x="-60" y="${y - 22}" width="1200" height="128" rx="50" fill="${cor}" stroke="${C.contorno}" stroke-width="8"/>${m}${rol}`;
}
function seda(x, y, s, cor, roda = 0) { // rodas tocam y
  const r = cx => `<g transform="translate(${cx} -36) rotate(${roda})"><circle r="36" fill="#2E2E36" stroke="${C.contorno}" stroke-width="6"/><circle r="16" fill="#C9C9D1"/><line y1="-14" y2="14" stroke="${C.contorno}" stroke-width="5"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-215,-40 L-218,-84 Q-214,-100 -180,-102 L-128,-104 L-66,-150 Q-56,-156 -40,-156 L28,-156 Q44,-156 56,-147 L108,-104 L190,-92 Q212,-88 214,-66 L214,-40 Z" fill="${cor}" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
   <path d="M-104,-104 L-58,-139 L-12,-139 L-12,-104 Z M4,-139 L36,-139 L80,-104 L4,-104 Z" fill="#D6F1FF" stroke="${C.contorno}" stroke-width="5"/>
   <rect x="194" y="-80" width="18" height="16" rx="5" fill="${C.amarelo}"/>${r(-128)}${r(128)}</g>`;
}
// Robô genérico: origem entre os pés. braços em graus (0 = caído, 180 = para cima); raioX 0..1 mostra motores
function robo({ x, y, s = 1, bE = 8, bD = 8, aE = 0, aD = 0, raio = 0, acesos = 0, olhar = 0, pisc = false, feliz = true, pernas = true, maoD = null, t = 0 }) {
  const cp = `stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"`, op = 1 - 0.72 * raio;
  if (maoD) { const L1 = 122, L2 = 140, vx = maoD[0] - 98, vy = maoD[1] + 395, d = clamp(Math.hypot(vx, vy), 30, L1 + L2 - 2), g = Math.atan2(vx, vy), q = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), k = Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
    bD = (g + q) * 180 / Math.PI; aD = -(Math.PI - k) * 180 / Math.PI; }
  const corpo = "#E8ECF4", det = C.laranja, junta = "#5B6480";
  const braco = (l, a, f) => `<g transform="translate(${l * 98} -395) rotate(${-l * a})">
     <rect x="-24" y="0" width="48" height="120" rx="22" fill="${corpo}" fill-opacity="${op}" ${cp}/>
     <g transform="translate(0 122) rotate(${-l * f})"><rect x="-20" y="0" width="40" height="105" rx="18" fill="${det}" fill-opacity="${op}" ${cp}/>
       <g transform="translate(0 118)"><circle r="23" fill="${junta}" ${cp}/><path d="M-14,12 v24 M0,16 v26 M14,12 v24" stroke="${C.contorno}" stroke-width="15" stroke-linecap="round"/><path d="M-14,12 v24 M0,16 v26 M14,12 v24" stroke="${corpo}" stroke-width="7" stroke-linecap="round"/></g>
       ${mot(0, 0, l < 0 ? 4 : 5, 22)}${mot(0, 112, l < 0 ? 10 : 11, 15)}</g>${mot(0, 8, l < 0 ? 2 : 3, 26)}</g>`;
  function mot(mx, my, i, r) { if (raio <= 0) return ""; const e = clamp(acesos - i); if (e <= 0) return "";
    return `<g transform="translate(${mx} ${my}) scale(${backOut(e)})"><circle r="${r * 1.9}" fill="url(#gBrilho)" opacity="${0.6 + 0.3 * onda(t, 1.5, i)}"/><circle r="${r}" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="5"/><g transform="rotate(${t * 260 + i * 40})"><path d="M${-r * 0.6},0 H${r * 0.6} M0,${-r * 0.6} V${r * 0.6}" stroke="${C.contorno}" stroke-width="5"/></g></g>`; }
  const perna = l => `<rect x="${l * 42 - 27}" y="-205" width="54" height="100" rx="20" fill="${corpo}" fill-opacity="${op}" ${cp}/><rect x="${l * 42 - 23}" y="-110" width="46" height="88" rx="16" fill="${det}" fill-opacity="${op}" ${cp}/>
     <path d="M${l * 42 - 36},0 Q${l * 42 - 36},-34 ${l * 42},-34 Q${l * 42 + 36},-34 ${l * 42 + 36},0 Z" fill="${junta}" ${cp}/>${mot(l * 42, -205, l < 0 ? 6 : 7, 24)}${mot(l * 42, -108, l < 0 ? 8 : 9, 22)}`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${pernas ? perna(-1) + perna(1) : ""}
    <path d="M-84,-420 Q0,-446 84,-420 L62,-200 Q0,-184 -62,-200 Z" fill="${corpo}" fill-opacity="${op}" ${cp}/>
    <rect x="-34" y="-370" width="68" height="46" rx="12" fill="${det}" fill-opacity="${op}" stroke="${C.contorno}" stroke-width="6"/><circle cx="-12" cy="-347" r="7" fill="#fff"/><circle cx="12" cy="-347" r="7" fill="${C.amarelo}"/>
    ${mot(0, -215, 1, 24)}<rect x="-18" y="-462" width="36" height="34" fill="${junta}" stroke="${C.contorno}" stroke-width="6"/>${mot(0, -444, 0, 17)}
    <line x1="0" y1="-600" x2="0" y2="-640" stroke="${C.contorno}" stroke-width="9"/><line x1="0" y1="-600" x2="0" y2="-640" stroke="#8D97A8" stroke-width="4"/><circle cx="0" cy="-648" r="15" fill="${Math.sin(t * 6) > 0 ? C.vermelho : "#8A2030"}" stroke="${C.contorno}" stroke-width="5"/>
    <rect x="-88" y="-602" width="176" height="142" rx="48" fill="${corpo}" ${cp}/><rect x="-66" y="-572" width="132" height="84" rx="30" fill="#1C2340" stroke="${C.contorno}" stroke-width="5"/>
    <ellipse cx="${-28 + olhar}" cy="-538" rx="13" ry="${pisc ? 2 : 17}" fill="#7CF5E6"/><ellipse cx="${28 + olhar}" cy="-538" rx="13" ry="${pisc ? 2 : 17}" fill="#7CF5E6"/>
    ${feliz ? `<path d="M-16,-510 Q0,-498 16,-510" stroke="#7CF5E6" stroke-width="5" fill="none" stroke-linecap="round"/>` : `<line x1="-14" y1="-506" x2="14" y2="-506" stroke="#7CF5E6" stroke-width="5" stroke-linecap="round"/>`}
    ${braco(-1, bE, aE)}${braco(1, bD, aD)}</g>`;
}
// braço industrial gigante: base no chão em (x,y), ponta em direção a (px,py)
function bracoGigante(x, y, px, py, l) {
  const ox = x, oy = y - 150, dx = px - ox, dy = py - oy, d = Math.min(Math.hypot(dx, dy), 670), a = Math.atan2(dy, dx), L1 = 340;
  const b = Math.acos(clamp(d / (2 * L1), -1, 1)), ex = ox + L1 * Math.cos(a + l * b), ey = oy + L1 * Math.sin(a + l * b);
  const seg = (x1, y1, x2, y2, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.contorno}" stroke-width="${w + 16}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.amarelo}" stroke-width="${w}" stroke-linecap="round"/>`;
  const j = (a1, b1, r) => `<circle cx="${a1}" cy="${b1}" r="${r}" fill="#5B6480" stroke="${C.contorno}" stroke-width="8"/>`;
  return `<path d="M${x - 85},${y} L${x - 55},${y - 150} L${x + 55},${y - 150} L${x + 85},${y} Z" fill="#5B6480" stroke="${C.contorno}" stroke-width="8"/>${seg(ox, oy, ex, ey, 56)}${seg(ex, ey, px, py, 40)}${j(ox, oy, 50)}${j(ex, ey, 40)}${j(px, py, 22)}`;
}
function peca(tipo, x, y, r, rot, cor) {
  const e = `stroke="${C.contorno}" stroke-width="5"`; let g = "";
  if (tipo === 0) { for (let k = 0; k < 8; k++) g += `<rect x="-7" y="${-r * 1.25}" width="14" height="${r * 0.5}" fill="${cor}" ${e} transform="rotate(${k * 45})"/>`; g += `<circle r="${r}" fill="${cor}" ${e}/><circle r="${r * 0.4}" fill="#101016" ${e}/>`; }
  if (tipo === 1) g = `<rect x="${-r * 0.35}" y="${-r * 0.6}" width="${r * 0.7}" height="${r * 1.8}" fill="${cor}" ${e}/><rect x="${-r * 0.8}" y="${-r * 1.1}" width="${r * 1.6}" height="${r * 0.6}" rx="6" fill="${cor}" ${e}/>`;
  if (tipo === 2) g = `<rect x="${-r}" y="${-r * 0.7}" width="${r * 2}" height="${r * 1.4}" rx="8" fill="${cor}" ${e}/><circle r="${r * 0.35}" fill="${C.amarelo}" ${e}/>`;
  if (tipo === 3) g = `<circle r="${r}" fill="none" stroke="${C.contorno}" stroke-width="22"/><circle r="${r}" fill="none" stroke="${cor}" stroke-width="12"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot})">${g}</g>`;
}
const CORES = [C.cobre, C.azulClaro, C.verde, C.cinza, C.laranja, C.roxo];
const nrm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function cueW(p, n = 1) { let k = 0; for (const w of PALAVRAS) if (nrm(w.w) === p && ++k === n) return w.i; throw new Error("palavra: " + p + " " + n); }
