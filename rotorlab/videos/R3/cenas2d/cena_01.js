// R3: linha de carros vira linha de robôs. Cena única; tempos presos às palavras (palavras.js).
// Robô e carros são genéricos (sem logotipo e sem copiar o desenho de produtos reais).
const nrm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function cueW(p, n = 1) { let k = 0; for (const w of PALAVRAS) if (nrm(w.w) === p && ++k === n) return w.i; throw new Error("palavra: " + p + " " + n); }
const T = {};
for (const [k, p, n] of [["lux", "luxury"], ["rip", "rip"], ["out", "out"], ["now", "now"], ["robots", "robots"], ["thats", "thats"], ["calif", "california"],
  ["out2", "out", 2], ["ms", "s"], ["mx", "x"], ["in", "in", 2], ["opt", "optimus"], ["hum", "humanoid"], ["but", "but"], ["reuse", "reuse"],
  ["acar", "car", 2], ["moves", "moves"], ["big", "big"], ["giant", "giant"], ["ahum", "humanoid", 2], ["opp", "opposite"], ["small", "small"], ["every", "every"], ["joint", "joint"],
  ["tricky", "tricky"], ["tesla2", "tesla", 2], ["ten", "ten"], ["parts", "parts"], ["just", "just"], ["late", "late"], ["whole", "whole"], ["waits", "waits"],
  ["so", "so"], ["started", "started"], ["slowly", "slowly"], ["goal", "goal"], ["twenty", "twenty"], ["week", "week"], ["least", "least"], ["year", "year", 2],
  ["first", "first"], ["yet", "yet"], ["they", "they"], ["school", "school"], ["pract", "practicing"], ["tasks", "tasks"], ["train", "train"], ["ai", "ai"], ["would", "would"], ["one", "one", 3]]) T[k] = cueW(p, n || 1);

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

// ---------- fases ----------
const YB = 1090;
function faseLinha(t, v) {
  if (v <= 0) return "";
  const r = prog(t, T.rip, T.now), q = r * r, novo = suave(prog(t, T.now - 0.25, T.now + 0.3));
  let velha = "";
  if (t < T.now + 0.1) {
    let carros = ""; for (let i = 0; i < 4; i++) { const x = ((t * 190 + i * 480) % 1920) - 380;
      carros += seda(x + (i % 2 ? 1 : -1) * 300 * q, YB - 22 - 520 * Math.sin(Math.min(1, r) * 2.4) * (r > 0 ? 1 : 0) * 0.5 + 1300 * q, 1.12, [C.vermelho, C.azulClaro, "#E8ECF4", C.roxo][i], t * 200); }
    const treme = r > 0 && r < 0.35 ? 10 * onda(t, 14) : 0;
    const meia = (id, x0, ang) => `<g clip-path="url(#${id})" transform="translate(${treme} ${1150 * q}) rotate(${ang * q} ${x0} ${YB})">${esteira(YB, t < T.rip ? t * 190 : T.rip * 190)}</g>`;
    velha = `<clipPath id="ce"><path d="M-80,900 H520 L570,1060 L510,1110 L560,1300 H-80 Z"/></clipPath><clipPath id="cd"><path d="M1160,900 H520 L570,1060 L510,1110 L560,1300 H1160 Z"/></clipPath>
      ${meia("ce", 0, 32)}${meia("cd", 1080, -32)}${carros}${faisca(540, YB, prog(t, T.rip, T.rip + 0.5))}`;
  }
  let nova = "";
  if (novo > 0) { const yy = YB + (1 - novo) * 700;
    nova = esteira(yy, t * 130, "#1F5F58"); for (let i = 0; i < 3; i++) { const e = prog(t, T.robots - 0.3 + i * 0.22, T.robots + 0.15 + i * 0.22);
      nova += e > 0 ? `<g opacity="${Math.min(1, e * 3)}">${robo({ x: 210 + i * 320 + (t - T.robots) * 26, y: YB - 22 - 500 * (1 - e) * (1 - e), s: 0.72, t, bE: 10 + 8 * onda(t, 1, i), bD: 10 - 8 * onda(t, 1, i), pisc: pisca(t, [5.3 + i * 0.1]) })}</g>` : ""; } }
  const tit = t < T.rip ? faixa("LUXURY CAR LINE", pop(t, 0.1), { y: 170, cor: C.azul }) : t < T.now ? faixa("RIP IT OUT!", pop(t, T.rip), { y: 170 }) : faixa("NOW BUILD ROBOTS", pop(t, T.now), { y: 170, cor: C.verde });
  // abertura: teto da fábrica com luminárias
  let teto = ""; for (let i = 0; i < 3; i++) { const x = 200 + i * 340, b = 3 * onda(t, 0.4, i); teto += `<g transform="rotate(${b} ${x} 260)"><line x1="${x}" y1="260" x2="${x}" y2="400" stroke="#8D97A8" stroke-width="6"/><path d="M${x - 70},450 Q${x},360 ${x + 70},450 Z" fill="${C.verde}" stroke="${C.contorno}" stroke-width="7"/><path d="M${x - 62},454 L${x - 170},1060 H${x + 170} L${x + 62},454 Z" fill="#FFF3A0" opacity="0.07"/><ellipse cx="${x}" cy="452" rx="40" ry="12" fill="#FFF3A0"/></g>`; }
  return `<g opacity="${v}">${teto}${velha}${nova}${tit}</g>`;
}
function faseTroca(t, v) {
  if (v <= 0) return "";
  const chao = `<rect x="60" y="1150" width="960" height="14" rx="7" fill="#FFFFFF" opacity="0.5"/>`;
  const sai = (a) => 900 * Math.pow(prog(t, a, a + 0.9), 2);
  const cS = pop(t, T.thats), cX = pop(t, T.thats + 0.25);
  const s1 = sai(T.ms + 0.15), s2 = sai(T.mx + 0.1);
  const pl = (txt, x, y) => `<g transform="translate(${x} ${y})"><rect x="-135" y="-38" width="270" height="76" rx="12" fill="#fff" stroke="${C.contorno}" stroke-width="6"/><text y="17" text-anchor="middle" font-size="46" fill="${C.contorno}">${txt}</text></g>`;
  const e = prog(t, T.in, T.opt + 0.2), rx = 540 - 700 * (1 - suave(e));
  return `<g opacity="${v}">${faixa(t < T.in ? "CALIFORNIA, 2026" : "IN: OPTIMUS", pop(t, t < T.in ? T.calif - 0.5 : T.opt), { y: 170, cor: t < T.in ? C.azul : C.verde })}
    ${chao}
    ${t < T.in + 0.6 ? `<g transform="translate(${s1} 0)">${seda(540, 680 + 3 * onda(t, 2), 1.35 * cS, C.vermelho, s1)}${cS > 0 ? pl("MODEL S", 540, 420) : ""}${s1 === 0 ? `<rect x="250" y="680" width="580" height="12" rx="6" fill="#fff" opacity="0.4"/>` : ""}</g>
      <g transform="translate(${-s2} 0)">${seda(540, 1150 + 3 * onda(t, 2, 1), 1.35 * cX, C.azulClaro, -s2)}${cX > 0 ? pl("MODEL X", 540, 890) : ""}</g>` : ""}
    ${t > T.out2 && t < T.in ? carimbo("OUT", 860, 330, pop(t, T.out2), { tam: 80 }) : ""}
    ${e > 0 ? robo({ x: rx, y: 1150 - 12 * Math.abs(onda(t, 2)) * (e < 1 ? 1 : 0), s: 1.25, t, bE: 12 + 20 * onda(t, 2) * (1 - e), bD: t > T.hum ? 150 + 14 * onda(t, 2.2) : 12, pisc: pisca(t, [12.1, 12.9]) }) : ""}
    ${pill("HUMANOID ROBOT", 540, 1235, pop(t, T.hum), C.amarelo)}</g>`;
}
function faseCarro(t, v) {
  if (v <= 0) return "";
  const u = t - T.but, bx = t < T.acar ? -260 + 560 * suave(prog(t, T.reuse, T.acar)) : 300 + (t - T.acar) * 165, solda = t > T.giant - 0.5;
  const p1 = [bx - 60 + 26 * onda(t, 1.3), 815 + 14 * onda(t, 2)], p2 = [bx + 130 + 26 * onda(t, 1.1, 1), 830 + 14 * onda(t, 1.8, 2)];
  const casco = `<g transform="translate(${bx} ${YB - 30}) scale(1.75)"><path d="M-205,-20 L-208,-74 Q-204,-92 -172,-94 L-124,-96 L-64,-146 Q-54,-152 -40,-152 L26,-152 Q42,-152 54,-143 L104,-96 L184,-84 Q204,-80 206,-58 L206,-20 L164,-20 A40,40 0 0 0 84,-20 L-84,-20 A40,40 0 0 0 -164,-20 Z" fill="#AEB9CC" stroke="${C.contorno}" stroke-width="6" stroke-linejoin="round"/><path d="M-100,-96 L-56,-134 L-12,-134 L-12,-96 Z M4,-134 L34,-134 L76,-96 L4,-96 Z" fill="#101016" stroke="${C.contorno}" stroke-width="5"/></g>`;
  const f = k => faisca(...k, (t * 2.3) % 1);
  return `<g opacity="${v}">${faixa(t < T.acar ? "WHY NOT REUSE IT?" : "THE CAR LINE", pop(t, t < T.acar ? T.but : T.acar), { y: 170, cor: t < T.acar ? C.roxo : C.azul })}
    ${t > T.acar - 0.2 ? `<g opacity="${prog(t, T.acar - 0.2, T.acar + 0.1)}">${bracoGigante(150, YB - 20, Math.min(p1[0], 620), p1[1], -1)}${bracoGigante(940, YB - 20, Math.max(p2[0], 470), p2[1], 1)}</g>` : ""}
    ${esteira(YB, bx)}${casco}${solda ? f([Math.min(p1[0], 620), p1[1] + 20]) + f([Math.max(p2[0], 470), p2[1] + 20]) : ""}
    ${t < T.giant ? pill("ONE BIG BODY", 540, 1250, pop(t, T.big)) : pill("GIANT MACHINES", 540, 1250, pop(t, T.giant), C.laranja)}</g>`;
}
function maoZoom(x, y, s, t) {
  const d = (dx, a, c) => { const f = 14 * onda(t, 1.2, dx / 40); return `<g transform="translate(${dx} 0) rotate(${a})"><rect x="-17" y="-80" width="34" height="84" rx="14" fill="#E8ECF4" stroke="${C.contorno}" stroke-width="6"/><g transform="translate(0 -82) rotate(${f})"><rect x="-15" y="-${c}" width="30" height="${c + 6}" rx="13" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="6"/><circle r="13" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="5"/></g><circle r="14" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="5"/></g>`; };
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="205" fill="#1C2340" stroke="${C.amarelo}" stroke-width="12"/><g transform="translate(0 62)">${d(-62, -14, 58)}${d(-22, -4, 70)}${d(20, 4, 66)}${d(58, 14, 50)}
    <path d="M-82,-8 Q0,-34 78,-8 L58,100 H-56 Z" fill="#E8ECF4" stroke="${C.contorno}" stroke-width="7"/><g transform="translate(78 48) rotate(62)"><rect x="-16" y="-70" width="32" height="74" rx="14" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="6"/><circle r="14" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="5"/></g></g></g>`;
}
function faseHumanoide(t, v) {
  if (v <= 0) return "";
  const r = suave(prog(t, T.opp, T.small)), ac = 12 * prog(t, T.small, T.joint + 0.3), z = pop(t, T.tricky), dx = -170 * suave(prog(t, T.tricky - 0.2, T.tricky + 0.3));
  return `<g opacity="${v}">${faixa(t < T.small ? "THE OPPOSITE" : t < T.tricky ? "SMALL MOTORS" : "TRICKY HANDS", pop(t, t < T.small ? T.opp : t < T.tricky ? T.small : T.tricky), { y: 170, cor: t < T.tricky ? C.verde : C.laranja })}
    <g stroke="#4FB3F6" stroke-width="3" opacity="${0.35 * r}">${Array.from({ length: 8 }, (_, i) => `<line x1="${100 + i * 125}" y1="260" x2="${100 + i * 125}" y2="1200"/>`).join("")}</g>
    ${robo({ x: 540 + dx, y: 1200, s: 1.36 * Math.min(1, 0.6 + 0.4 * pop(t, T.ahum - 0.1)), t, raio: r, acesos: ac, bE: 28 + 5 * onda(t, 0.7), bD: 28 - 5 * onda(t, 0.7), olhar: 4 * onda(t, 0.5) })}
    ${z > 0 ? `<line x1="${540 + dx + 285}" y1="970" x2="800" y2="700" stroke="${C.amarelo}" stroke-width="8" stroke-dasharray="16 14" opacity="${z}"/>${maoZoom(820, 560, z, t)}` : ""}</g>`;
}
function fasePecas(t, v) {
  if (v <= 0) return "";
  const n = Math.round(10000 * suave(prog(t, T.ten - 0.5, T.parts))), par = suave(prog(t, T.just - 0.1, T.just + 0.3)), w = T.whole;
  let chuva = "";
  for (let i = 0; i < 64; i++) { const a = T.tesla2 + 0.1 + i * 0.036, e = prog(t, a, a + 0.5); if (e <= 0) continue;
    const col = i % 12, lin = Math.floor(i / 12), fx = 80 + col * 84 + (lin % 2) * 38, fy = 1190 - lin * 82;
    chuva += peca((i * 7) % 4, fx, fy - 1000 * (1 - e * e), 30, i * 47 + 120 * (1 - e) + 4 * onda(t, 1, i), CORES[(i * 5) % 6]); }
  const off = t < T.late ? t * 160 : T.late * 160 + 40 * suave(prog(t, T.late, T.late + 0.4)), parado = t > T.late + 0.2;
  let linha = esteira(YB, off); const base = off - T.just * 160;
  for (let i = 0; i < 3; i++) { const x = 130 + i * 300 + base, falta = i === 1;
    linha += falta ? `${robo({ x, y: YB - 22, s: 0.78, t, feliz: !parado, bE: 10, bD: 10, olhar: 0 })}<g transform="translate(${x} ${YB - 22 - 0.78 * 347})"><rect x="-50" y="-42" width="100" height="84" rx="14" fill="#101016" stroke="${C.vermelho}" stroke-width="8" stroke-dasharray="14 10" stroke-dashoffset="${t * 30}"/><text y="22" text-anchor="middle" font-size="60" fill="${C.vermelho}">?</text></g>`
      : robo({ x, y: YB - 22, s: 0.78, t, bE: 10 + (parado ? 0 : 6 * onda(t, 1, i)), bD: 10, feliz: !parado, olhar: parado ? (i ? -10 : 10) : 0, pisc: pisca(t, [29.0 + i * 0.1]) }); }
  return `<g opacity="${v}">
    ${par < 1 ? `<g opacity="${1 - par}">${chuva}<text x="540" y="500" text-anchor="middle" font-size="170" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="14" paint-order="stroke">~${n.toLocaleString("en-US")}</text></g>` : ""}
    ${par > 0 ? `<g opacity="${par}">${linha}${pill("EVERYTHING WAITS", 540, 1250, pop(t, T.whole), C.laranja)}</g>` : ""}
    ${faixa(par < 0.5 ? "UNIQUE PARTS" : parado ? "LINE STOPPED" : "ONE PART LATE", pop(t, par < 0.5 ? T.tesla2 : parado ? T.late + 0.2 : T.just), { y: 170, cor: par < 0.5 ? C.roxo : C.vermelho })}</g>`;
}
function faseRampa(t, v) {
  if (v <= 0) return "";
  const x0 = 170, y0 = 1130, x1 = 960, y1 = 470, f = u => { const k = 9, s = z => 1 / (1 + Math.exp(-k * (z - 0.62))); return (s(u) - s(0)) / (s(1) - s(0)); };
  const pts = (a, b) => Array.from({ length: 50 }, (_, i) => { const u = a + (b - a) * i / 49; return `${i ? "L" : "M"}${x0 + (x1 - x0) * u},${y0 - (y0 - y1) * f(u)}`; }).join(" ");
  const ini = 0.2 * suave(prog(t, T.started - 0.3, T.slowly + 0.6)), fut = suave(prog(t, T.goal, T.week));
  const px = x0 + (x1 - x0) * ini, py = y0 - (y0 - y1) * f(ini);
  return `<g opacity="${v}">${faixa(t < T.goal ? "STARTED... SLOWLY" : "THE GOAL", pop(t, t < T.goal ? T.so : T.goal), { y: 170, cor: t < T.goal ? C.azul : C.verde })}
    <path d="M${x0},${y1 - 80} V${y0} H${x1 + 40}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity="${prog(t, T.so, T.so + 0.3)}"/>
    <text x="120" y="800" text-anchor="middle" font-size="40" fill="#fff" transform="rotate(-90 120 800)">ROBOTS PER WEEK</text><text x="900" y="1190" text-anchor="middle" font-size="40" fill="#fff">TIME</text>
    ${fut > 0 ? `<path d="${pts(0.2, 0.2 + 0.8 * fut)}" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="6 24" stroke-linecap="round" opacity="0.85"/>` : ""}
    ${ini > 0 ? `<path d="${pts(0, ini)}" fill="none" stroke="${C.amarelo}" stroke-width="18" stroke-linecap="round"/>` : ""}
    <g transform="translate(${px} ${py - 18}) scale(${pop(t, T.started - 0.3)})">${robo({ x: 0, y: 0, s: 0.36, t, bE: 20 + 25 * onda(t, 2), bD: 20 - 25 * onda(t, 2) })}</g>
    ${pill("EARLY PRODUCTION", 440, 1235, pop(t, T.slowly), C.amarelo, 42)}
    ${t > T.twenty - 0.1 ? `<g transform="translate(${x1} ${y1}) scale(${pop(t, T.twenty)})"><line y2="-150" stroke="#8D97A8" stroke-width="12" stroke-linecap="round"/><path d="M-4,-150 H-420 L-390,-85 L-420,-20 H-4 Z" fill="${C.verde}" stroke="${C.contorno}" stroke-width="8" transform="translate(0 ${4 * onda(t, 1)})"/><text x="-205" y="-82" text-anchor="middle" font-size="66" fill="#fff">20,000</text><text x="-205" y="-38" text-anchor="middle" font-size="36" fill="#fff">A WEEK</text></g>` : ""}
    ${calendario(390, 710, "AT LEAST", "1 YEAR", pop(t, T.least) * 1.1)}</g>`;
}
function faseEscola(t, v) {
  if (v <= 0) return "";
  const esc = t > T.they, ym = 1080;
  const cic = Math.max(0, (t - T.pract) / 0.62), n = Math.min(3, Math.floor(cic)), fc = n >= 3 ? 0 : cic - Math.floor(cic), fr = Math.min(1, fc / 0.75), volta = suave(clamp((fc - 0.75) / 0.25)), XA = 500;
  const alvoY = k => ym - 34 - k * 66, bl = (x, y, i) => `<rect x="${x - 34}" y="${y - 32}" width="68" height="64" rx="10" fill="${[C.vermelho, C.amarelo, C.azulClaro][i]}" stroke="${C.contorno}" stroke-width="6"/><text x="${x}" y="${y + 15}" text-anchor="middle" font-size="42" fill="${C.contorno}">${"ABC"[i]}</text>`;
  const yb = (i, u) => alvoY(0) + (alvoY(i) - alvoY(0)) * u - 70 * Math.sin(Math.PI * u);
  let blocos = ""; for (let i = 0; i < 3; i++) { if (i < n) blocos += bl(770, alvoY(i), i); else if (i === n && fr > 0 && t > T.pract) { const u = suave(fr); blocos += bl(XA + (770 - XA) * u, yb(i, u), i); } else blocos += bl(XA - (i - n) * 80, alvoY(0), i); }
  const ens = esc && t > T.they && n < 3 ? 1 : 0, u = t > T.pract ? suave(fr) : 0, mx = XA + (770 - XA) * (u - volta), my = yb(n, u) * (1 - volta) + alvoY(0) * volta - 46;
  return `<g opacity="${v}">${faixa(!esc ? "NOT ON THE JOB YET" : t < T.train ? "ROBOT SCHOOL" : "TRAINING THE AI", pop(t, !esc ? T.yet - 0.6 : t < T.train ? T.school - 0.3 : T.train), { y: 170, cor: !esc ? C.roxo : C.verde })}
    ${esc ? `<g opacity="${prog(t, T.they, T.they + 0.3)}"><rect x="90" y="280" width="900" height="330" rx="20" fill="#2F7A5A" stroke="#9C5F30" stroke-width="18"/><text x="150" y="375" font-size="50" fill="#fff" opacity="0.9">1. PICK UP</text><text x="150" y="460" font-size="50" fill="#fff" opacity="0.9">2. STACK</text><text x="150" y="545" font-size="50" fill="#fff" opacity="0.9">3. REPEAT</text>
       <text x="700" y="545" font-size="50" fill="${C.amarelo}" opacity="${n >= 3 ? 1 : 0}">✓ ✓ ✓</text></g>` : ""}
    ${robo({ x: 540, y: esc ? 1250 : 1200, s: esc ? 0.98 : 1.25, t, maoD: ens ? [(mx - 540) / 0.98, (my - 1250) / 0.98] : null, bE: esc ? 30 : 10, bD: n >= 3 ? 150 + 12 * onda(t, 2.5) : esc ? 30 : 10, olhar: ens ? -14 + 28 * u : 5 * onda(t, 0.6), pisc: pisca(t, [38.4, 40.9, 42.9]) })}
    ${esc ? `<g opacity="${prog(t, T.they, T.they + 0.3)}">${mesa(130, ym, 820)}${blocos}</g>` : pill("NOT REPLACING WORKERS", 540, 1262, pop(t, T.yet - 0.4), C.amarelo, 42)}
    ${t > T.ai - 0.3 ? emblema("AI", 880, 400, pop(t, T.ai - 0.2), { tam: 56, r: 62 }) : ""}</g>`;
}
function faseFim(t, v) {
  if (v <= 0) return "";
  return `<g opacity="${v}">${faixa("WORK NEXT TO ONE?", pop(t, T.would), { y: 170, cor: C.laranja })}
    <rect x="120" y="1190" width="840" height="14" rx="7" fill="#fff" opacity="0.5"/>
    ${robo({ x: 380, y: 1190, s: 1.12, t, bE: 12, bD: 148 + 16 * onda(t, 2.4), pisc: pisca(t, [44.2]) })}
    <g opacity="${pop(t, T.would + 0.2)}"><path d="M690,1185 V780 Q690,690 780,690 Q870,690 870,780 V1185 Z" fill="none" stroke="#fff" stroke-width="9" stroke-dasharray="22 16"/><text x="780" y="1010" text-anchor="middle" font-size="62" fill="#fff">YOU</text></g>
    <text x="780" y="${660 + 8 * onda(t, 1.5)}" text-anchor="middle" font-size="${190 * pop(t, T.one)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="9" paint-order="stroke">?</text></g>`;
}
function render(t) {
  desenhar(cena(lousaFundo() + faseLinha(t, 1 - prog(t, T.thats - 0.15, T.thats + 0.15)) + faseTroca(t, vis(t, T.thats, T.but)) + faseCarro(t, vis(t, T.but, T.ahum - 0.1)) +
    faseHumanoide(t, vis(t, T.ahum - 0.1, T.tesla2)) + fasePecas(t, vis(t, T.tesla2, T.so)) + faseRampa(t, vis(t, T.so, T.first - 0.2)) + faseEscola(t, vis(t, T.first - 0.2, T.would)) + faseFim(t, prog(t, T.would - 0.15, T.would + 0.15))));
}
