// R9: lights-out factories nos EUA. Cena única; tempos presos às palavras (palavras.js, alinhado ao roteiro).
// Fábricas, robôs e celular genéricos (sem logotipo, sem copiar robô ou aparelho real). Sem personagem desenhado: só ícones.
const T = {};
for (const [k, p, n] of [["lights", "lights"], ["off", "off"], ["nobodys", "nobodys"], ["machines", "machines"], ["cutting", "cutting"],
  ["so", "so"], ["america", "america"], ["people", "people"], ["mostly", "mostly"], ["myth", "myth"],
  ["heres", "heres"], ["shops", "shops"], ["workers", "workers"], ["load", "load"], ["ends", "ends"], ["then", "then"], ["everyone", "everyone"], ["home", "home"], ["keep", "keep"], ["night", "night"], ["dark", "dark"],
  ["its2", "its", 2], ["lightsout", "lightsout"], ["robots", "robots"], ["see", "see"],
  ["but", "but"], ["big", "big"], ["humans", "humans"], ["experts", "experts"], ["yet", "yet"],
  ["why", "why"], ["older", "older"], ["designed", "designed"], ["product", "product"], ["changes", "changes"], ["jams", "jams"], ["person", "person"], ["fix", "fix"],
  ["abroad", "abroad"], ["japan", "japan"], ["building", "building"], ["twenty", "twenty"], ["month", "month"], ["supervision", "supervision"],
  ["china", "china"], ["clock", "clock"], ["finishing", "finishing"], ["seconds", "seconds"], ["workers2", "workers", 2], ["floor", "floor"],
  ["so2", "so", 2], ["dark2", "dark", 2], ["gray", "gray"], ["robots4", "robots", 4], ["people3", "people", 3],
  ["would", "would"], ["shift2", "shift", 2]]) T[k] = cueW(p, n || 1);

const VERDE = "#2EC27E", AZUL = "#4FB3F6", ROXO = "#A98BFF", CINZA = "#8D97A8", GIZ = "#F4F1E8", NOITE = "#1C2340", LARANJA = C.laranja;
const vis = (t, a, b) => Math.min(prog(t, a - 0.15, a + 0.15), 1 - prog(t, b - 0.15, b + 0.15));
function pill(txt, x, y, esc, cor = C.amarelo, tam = 48) { if (esc <= 0) return ""; const w = txt.length * tam * 0.7 + 80;
  return `<g transform="translate(${x} ${y}) scale(${esc})"><rect x="${-w / 2}" y="${-tam * 0.94}" width="${w}" height="${tam * 1.88}" rx="${tam * 0.94}" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/><text y="${tam * 0.36}" text-anchor="middle" font-size="${tam}" fill="${C.contorno}">${txt}</text></g>`; }
const rotulo = (txt, x, y, e, cor) => pill(txt, x, y, e, cor, 34);
const titulo = (lista, t) => { let k = -1; for (let i = 0; i < lista.length; i++) if (t >= lista[i][0] - 0.05) k = i;
  if (k < 0) return ""; const [a, txt, cor] = lista[k]; return faixa(txt, pop(t, a), { y: 170, cor }); };
const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const chao = y => `<line x1="40" y1="${y}" x2="1040" y2="${y}" stroke="${GIZ}" stroke-width="6" opacity="0.7"/>`;
const cxa = (x, y, s, e) => `<g transform="translate(${x} ${y}) scale(${s * e})">`;

// ---------- peças deste vídeo ----------
function relogio(x, y, s, t, hora = 2) {
  if (s <= 0) return "";
  const ah = hora * 30 * Math.PI / 180, as = t * 6 * Math.PI / 180 * 6;
  let marcas = ""; for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; marcas += `<line x1="${92 * Math.sin(a)}" y1="${-92 * Math.cos(a)}" x2="${108 * Math.sin(a)}" y2="${-108 * Math.cos(a)}" stroke="${C.contorno}" stroke-width="7"/>`; }
  return `${cxa(x, y, s, 1)}<circle r="125" fill="#FFFFFF" stroke="${C.contorno}" stroke-width="9"/>${marcas}
    <line x1="0" y1="0" x2="${55 * Math.sin(ah)}" y2="${-55 * Math.cos(ah)}" stroke="${C.contorno}" stroke-width="14" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="0" y2="-88" stroke="${C.contorno}" stroke-width="9" stroke-linecap="round"/>
    <line x1="0" y1="0" x2="${95 * Math.sin(as)}" y2="${-95 * Math.cos(as)}" stroke="${C.vermelho}" stroke-width="4"/><circle r="10" fill="${C.contorno}"/></g>`;
}
function lua(x, y, s, e) { if (e <= 0) return ""; return `${cxa(x, y, s, e)}<circle r="60" fill="#FFF3B0" filter="url(#fGlow)"/><circle cx="28" cy="-18" r="52" fill="#101016"/></g>`; }
function sol(x, y, s, e, t) { if (e <= 0) return ""; let r = ""; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 + t * 0.4; r += `<line x1="${78 * Math.cos(a)}" y1="${78 * Math.sin(a)}" x2="${108 * Math.cos(a)}" y2="${108 * Math.sin(a)}" stroke="${C.amarelo}" stroke-width="10" stroke-linecap="round"/>`; }
  return `${cxa(x, y, s, e)}${r}<circle r="60" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="6"/></g>`; }
// fábrica de telhado em serra; luz 0..1 acende as janelas; brilho = clarão laranja das máquinas lá dentro
function fabrica(x, yb, s, luz, t, brilho = 0) {
  let jan = "";
  for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { const jx = -250 + c * 105, jy = -250 + r * 110, fl = brilho * (0.5 + 0.5 * Math.abs(Math.sin(t * 7 + c * 1.7 + r)));
    jan += `<rect x="${jx}" y="${jy}" width="80" height="80" rx="6" fill="${NOITE}" stroke="${C.contorno}" stroke-width="5"/>
      <rect x="${jx}" y="${jy}" width="80" height="80" rx="6" fill="${C.amarelo}" opacity="${luz}"/><rect x="${jx}" y="${jy}" width="80" height="80" rx="6" fill="${LARANJA}" opacity="${fl}"/>`; }
  return `<g transform="translate(${x} ${yb}) scale(${s})"><rect x="200" y="-470" width="60" height="150" fill="#7A6A5A" stroke="${C.contorno}" stroke-width="6"/>
    <path d="M-300,-300 L-300,-360 L-150,-420 L-150,-360 L0,-420 L0,-360 L150,-420 L150,-360 L300,-420 L300,-300 Z" fill="#6E7B8B" stroke="${C.contorno}" stroke-width="7" stroke-linejoin="round"/>
    <rect x="-300" y="-300" width="600" height="300" fill="#8E9AAB" stroke="${C.contorno}" stroke-width="7"/>${jan}</g>`;
}
// máquina CNC genérica: on = ferramenta girando e soltando faíscas
function cnc(x, yb, s, t, on = 1) {
  const a = t * 900 * on;
  let fa = "";
  if (on > 0) for (let k = 0; k < 9; k++) { const u = ((t * 2.2 + hash(k)) % 1), ang = -2.6 + 2.2 * hash(k + 9), r = 20 + 120 * u;
    fa += `<line x1="${r * Math.cos(ang)}" y1="${-150 + r * Math.sin(ang) + 40 * u * u}" x2="${(r + 22) * Math.cos(ang)}" y2="${-150 + (r + 22) * Math.sin(ang) + 40 * u * u}" stroke="${C.amarelo}" stroke-width="6" stroke-linecap="round" opacity="${on * (1 - u)}"/>`; }
  return `<g transform="translate(${x} ${yb}) scale(${s})"><rect x="-170" y="-330" width="340" height="330" rx="20" fill="#C9CED8" stroke="${C.contorno}" stroke-width="7"/>
    <rect x="-130" y="-290" width="260" height="190" rx="12" fill="#232A38" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="-14" y="-290" width="28" height="100" fill="#8D97A8" stroke="${C.contorno}" stroke-width="4"/>
    <g transform="translate(0 -180) rotate(${a})"><rect x="-6" y="-16" width="12" height="32" fill="${GIZ}"/></g>
    <rect x="-90" y="-140" width="180" height="24" fill="#6B7280" stroke="${C.contorno}" stroke-width="4"/>${fa}
    <circle cx="130" cy="-60" r="16" fill="${on > 0 && Math.sin(t * 6) > -0.3 ? VERDE : "#3A4252"}" stroke="${C.contorno}" stroke-width="4"/>
    <rect x="-150" y="-70" width="200" height="40" rx="8" fill="#9AA5B1" stroke="${C.contorno}" stroke-width="4"/></g>`;
}
// braço robótico genérico: base em (x, yb); a1, a2 em graus; olho = sensor verde
function braco(x, yb, s, a1, a2, cor = C.amarelo, olho = 0, peca = "") {
  return `<g transform="translate(${x} ${yb}) scale(${s})"><rect x="-80" y="-40" width="160" height="40" rx="10" fill="#6B7280" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="-45" y="-90" width="90" height="56" rx="14" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/>
    <g transform="translate(0 -80) rotate(${a1})"><rect x="-26" y="-220" width="52" height="230" rx="24" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/>
      <g transform="translate(0 -205) rotate(${a2})"><rect x="-22" y="-190" width="44" height="200" rx="20" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/>
        <circle r="30" fill="#6B7280" stroke="${C.contorno}" stroke-width="6"/>
        <g transform="translate(0 -190)"><rect x="-40" y="-26" width="80" height="26" rx="6" fill="#6B7280" stroke="${C.contorno}" stroke-width="5"/>
          <rect x="-40" y="-70" width="18" height="48" rx="5" fill="#6B7280" stroke="${C.contorno}" stroke-width="5"/><rect x="22" y="-70" width="18" height="48" rx="5" fill="#6B7280" stroke="${C.contorno}" stroke-width="5"/>${peca}
          ${olho > 0 ? `<circle cx="0" cy="-12" r="9" fill="${VERDE}" opacity="${olho}" filter="url(#fGlow)"/>` : ""}</g></g>
      <circle cy="-205" r="30" fill="#6B7280" stroke="${C.contorno}" stroke-width="6"/></g><circle cy="-80" r="30" fill="#6B7280" stroke="${C.contorno}" stroke-width="6"/></g>`;
}
function pessoa(x, yPes, s, t, passo = 0, cor = C.laranja) { // ícone genérico (silhueta), pés em yPes
  if (s <= 0) return "";
  const p = passo * 14 * onda(t, 1.6);
  return `<g transform="translate(${x} ${yPes}) scale(${s})"><circle cx="0" cy="-232" r="34" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="-34" y="-192" width="68" height="110" rx="26" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="-28" y="-96" width="22" height="96" rx="10" fill="${cor}" stroke="${C.contorno}" stroke-width="6" transform="rotate(${p} -17 -90)"/>
    <rect x="6" y="-96" width="22" height="96" rx="10" fill="${cor}" stroke="${C.contorno}" stroke-width="6" transform="rotate(${-p} 17 -90)"/></g>`;
}
function interruptor(x, y, s, ligado) {
  const a = ligado ? -1 : 1;
  return `${cxa(x, y, s, 1)}<rect x="-70" y="-110" width="140" height="220" rx="20" fill="#E8ECF4" stroke="${C.contorno}" stroke-width="7"/>
    <rect x="-30" y="-60" width="60" height="120" rx="10" fill="#B8C0CC" stroke="${C.contorno}" stroke-width="5"/>
    <rect x="-22" y="${a < 0 ? -55 : 5}" width="44" height="50" rx="8" fill="${ligado ? C.amarelo : "#6B7280"}" stroke="${C.contorno}" stroke-width="5"/>
    <text y="-75" text-anchor="middle" font-size="26" fill="${C.contorno}">${ligado ? "ON" : "OFF"}</text></g>`;
}
function celular(x, y, s, e = 1) { if (e <= 0) return "";
  return `${cxa(x, y, s, e)}<rect x="-34" y="-62" width="68" height="124" rx="12" fill="#2B2F3A" stroke="${C.contorno}" stroke-width="5"/><rect x="-26" y="-50" width="52" height="96" rx="6" fill="${AZUL}"/><circle cy="52" r="4" fill="#8D97A8"/></g>`; }
function nuvemFumaca(x, y, t, e) { if (e <= 0) return ""; let s = "";
  for (let k = 0; k < 5; k++) { const u = ((t * 0.8 + k / 5) % 1); s += `<circle cx="${x + 30 * Math.sin(k * 2 + t)}" cy="${y - 140 * u}" r="${20 + 30 * u}" fill="#B8C0CC" opacity="${e * 0.8 * (1 - u)}"/>`; }
  return s; }
function chave(x, y, s, ang) { return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><rect x="-10" y="-10" width="120" height="22" rx="10" fill="#B8C0CC" stroke="${C.contorno}" stroke-width="5"/>
  <path d="M110,-28 a32,32 0 1,1 0,62 l0,-18 l-14,-12 l14,-12 Z" fill="#B8C0CC" stroke="${C.contorno}" stroke-width="5"/></g>`; }
const EUA = [[-124.7, 48.4], [-123, 46], [-124, 42], [-122.4, 37.8], [-120.6, 34.5], [-117.1, 32.5], [-114.7, 32.7], [-111, 31.3], [-108.2, 31.3], [-106.5, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8],
  [-99.5, 27.5], [-97.4, 25.9], [-97.4, 27.8], [-94.7, 29.4], [-93.8, 29.7], [-90, 29.2], [-89.4, 30.2], [-85.4, 29.7], [-83.7, 29.9], [-82.6, 27.9], [-81.8, 26], [-80.4, 25.2], [-80.1, 26.7], [-80.6, 28.4],
  [-81.4, 30.7], [-79.2, 33.2], [-75.6, 35.2], [-76.3, 37], [-74, 40.5], [-70, 41.6], [-70.6, 42.7], [-70.2, 43.7], [-67, 44.8], [-68.8, 47.3], [-71, 45], [-75, 45], [-79, 43.3], [-83, 42], [-82.4, 43],
  [-84.6, 45.9], [-88, 48], [-95, 49], [-123, 49]];
const geo = ([lo, la]) => [140 + (lo + 125) / 58 * 800, 450 + (49 - la) / 24 * 470];
const contornoEUA = EUA.map(geo).map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + " Z";
const escuro = a => a > 0 ? `<rect width="1080" height="1920" fill="#05060C" opacity="${a}"/>` : "";

// ---------- fases ----------
function faseNoite(t, v) { // início → "So"
  if (v <= 0) return "";
  const luz = 1 - prog(t, T.lights, T.off + 0.2), zoom = suave(prog(t, T.machines - 0.2, T.machines + 0.4));
  const tit = titulo([[0.05, "2 A.M.", C.roxo], [T.lights, "LIGHTS OFF", C.azul], [T.nobodys, "NOBODY INSIDE", C.vermelho], [T.machines, "MACHINES STILL WORKING", LARANJA]], t);
  return `<g opacity="${v}">${tit}${relogio(540, 470, 1.0 * pop(t, 0.05) * (1 - zoom), t)}${lua(860, 400, 1, pop(t, T.off) * (1 - zoom))}
    <g opacity="${1 - zoom}">${chao(1180)}${fabrica(540, 1180, 1.25, luz, t, prog(t, T.machines - 0.6, T.machines))}
    ${rotulo("0 PEOPLE", 540, 1240, pop(t, T.nobodys), C.vermelho)}</g>
    <g opacity="${zoom}">${chao(1150)}${cnc(540, 1150, 2.0 * (0.6 + 0.4 * zoom), t, prog(t, T.cutting - 0.3, T.cutting))}${lua(860, 400, 1, zoom)}
    ${rotulo("CUTTING METAL", 540, 1235, pop(t, T.cutting), C.amarelo)}</g></g>`;
}
function faseMito(t, v) { // "So" → "Here's"
  if (v <= 0) return "";
  const e = pop(t, T.so);
  let fabs = ""; [[-118, 34], [-96, 33], [-87, 42], [-84, 35], [-75, 40.5], [-111, 40]].forEach((p, i) => { const [x, y] = geo(p), k = pop(t, T.so + 0.4 + i * 0.1);
    fabs += `<g transform="translate(${x} ${y + 6 * onda(t, 0.8, i)}) scale(${0.18 * k})">${fabrica(0, 150, 1, 0, t)}</g>`; });
  const flip = t < T.mostly ? (Math.floor((t - T.america) * 3) % 2 ? "FACT" : "MYTH") : "";
  return `<g opacity="${v}">${titulo([[T.so, "NO PEOPLE AT ALL?", C.roxo], [T.mostly, "MOSTLY MYTH", C.vermelho]], t)}
    <g transform="translate(540 680) scale(${e}) translate(-540 -680)"><path d="${contornoEUA}" fill="${NOITE}" stroke="${GIZ}" stroke-width="6" stroke-linejoin="round"/>${fabs}</g>
    ${t >= T.america && t < T.mostly ? carimbo(flip, 540, 1110, pop(t, T.america), { tam: 100, cor: flip === "MYTH" ? C.vermelho : VERDE, ang: -8 }) : ""}
    ${carimbo("MOSTLY MYTH", 540, 1110, pop(t, T.mostly), { tam: 96, cor: C.vermelho, ang: -10 })}
    ${t >= T.people && t < T.mostly ? pill("NO PEOPLE?", 540, 1000 - 40, pop(t, T.people), C.amarelo, 40) : ""}</g>`;
}
function faseTurno(t, v) { // "Here's" → "It's called"
  if (v <= 0) return "";
  const yb = 1160, noite = prog(t, T.home, T.dark);
  const wx = 470 - 340 * suave(prog(t, T.everyone, T.home + 0.6)), we = pop(t, T.workers - 0.1) * (1 - prog(t, T.home + 0.4, T.home + 0.8));
  let pecas = "";
  for (let k = 0; k < 4; k++) { const a = T.load + k * 0.4, u = prog(t, a, a + 0.5); if (u > 0 && u < 1) pecas += `<rect x="${260 + 400 * u - 22}" y="${880 - 220 * Math.sin(Math.PI * u) - 22}" width="44" height="44" rx="6" fill="#C9CED8" stroke="${C.contorno}" stroke-width="5"/>`; }
  const nCaixa = 4 - Math.floor(clamp((t - T.load) / 0.4, 0, 4));
  let caixa = `<rect x="190" y="${yb - 110}" width="150" height="110" fill="#B07A47" stroke="${C.contorno}" stroke-width="6"/>`;
  for (let k = 0; k < nCaixa; k++) caixa += `<rect x="${205 + (k % 2) * 62}" y="${yb - 160 - Math.floor(k / 2) * 46}" width="56" height="44" rx="6" fill="#C9CED8" stroke="${C.contorno}" stroke-width="5"/>`;
  const tit = titulo([[T.heres, "WHAT'S REAL", VERDE], [T.shops, "US MACHINE SHOPS", C.azul], [T.load, "LOAD UP...", LARANJA], [T.everyone, "...EVERYONE GOES HOME", C.roxo], [T.keep, "WORKING ALL NIGHT", VERDE]], t);
  return `<g opacity="${v}">${escuro(0.55 * noite)}${tit}
    <rect x="70" y="${yb - 330}" width="120" height="330" fill="#5A4636" stroke="${C.contorno}" stroke-width="6"/><circle cx="165" cy="${yb - 160}" r="9" fill="${C.amarelo}"/>
    <rect x="300" y="320" width="300" height="200" rx="10" fill="${t > T.home ? "#0B0E1A" : "#7FC8F8"}" stroke="${GIZ}" stroke-width="6"/>
    ${sol(450, 420, 0.6, 1 - prog(t, T.ends, T.home), t)}${lua(450, 420, 0.8, prog(t, T.home - 0.2, T.home + 0.3))}
    ${chao(yb)}${caixa}${pecas}${cnc(760, yb, 1.15, t, prog(t, T.ends - 0.5, T.ends))}
    ${pessoa(wx, yb, 1.0 * we, t, t > T.everyone ? 1 : 0)}
    ${rotulo("SHIFT ENDS", 450, 600, pop(t, T.ends) * some(t, T.home), C.amarelo)}${rotulo("ALL NIGHT", 760, 1235, pop(t, T.night - 0.1), VERDE)}</g>`;
}
function faseLuzes(t, v) { // "It's called" → "But"
  if (v <= 0) return "";
  const lig = t < T.its2 + 0.5, apag = prog(t, T.its2 + 0.5, T.its2 + 0.8);
  const a1 = -25 + 30 * onda(t, 0.45), a2 = 60 + 25 * onda(t, 0.45, 1.3);
  return `<g opacity="${v}">${escuro(0.3 * apag)}${titulo([[T.its2, "LIGHTS-OUT PRODUCTION", C.azul], [T.robots, "NO NEED TO SEE", VERDE]], t)}
    ${interruptor(210, 560, pop(t, T.its2 - 0.1), lig)}${lua(880, 420, 0.9, apag)}
    ${chao(1180)}${braco(600, 1180, 1.15 * pop(t, T.its2), a1, a2, C.amarelo, prog(t, T.robots - 0.2, T.robots + 0.2) * (0.6 + 0.4 * Math.abs(Math.sin(t * 3))))}
    <rect x="770" y="1080" width="230" height="100" fill="#B07A47" stroke="${C.contorno}" stroke-width="6"/>
    ${rotulo("NO LIGHTS NEEDED", 540, 1240, pop(t, T.see - 0.1), C.amarelo)}</g>`;
}
function faseNaoTem(t, v) { // "But" → "Why"
  if (v <= 0) return "";
  const e = pop(t, T.but);
  return `<g opacity="${v}">${titulo([[T.but, "A WHOLE FACTORY?", C.roxo], [T.experts, "IN THE US? NOT YET", C.vermelho]], t)}
    ${chao(1100)}${fabrica(540, 1100, 1.4 * e, 0, t, 0.5)}
    ${pill("0 HUMANS", 540, 470, pop(t, T.humans - 0.1) * some(t, T.experts), C.amarelo, 44)}
    <g transform="translate(540 470) scale(${0.32 * pop(t, T.experts)}) translate(-540 -680)" opacity="${Math.min(1, pop(t, T.experts))}"><path d="${contornoEUA}" fill="${NOITE}" stroke="${GIZ}" stroke-width="14" stroke-linejoin="round"/></g>
    ${carimbo("NOT YET", 540, 820, pop(t, T.yet - 0.1), { tam: 110, cor: C.vermelho, ang: -10 })}
    ${rotulo("EXPERTS SAY", 540, 1200, pop(t, T.experts), "#E8ECF4")}</g>`;
}
function fasePorque(t, v) { // "Why" → "Abroad"
  if (v <= 0) return "";
  const p1 = Math.min(pop(t, T.older - 0.2), some(t, T.product - 0.25)), p2 = pop(t, T.product - 0.1);
  let predio = "";
  if (p1 > 0) predio = `<g opacity="${Math.min(1, p1)}">${chao(1150)}<rect x="200" y="560" width="680" height="590" fill="#9B5A43" stroke="${C.contorno}" stroke-width="7"/>
    <path d="M180,560 L540,420 L900,560 Z" fill="#6E4A3A" stroke="${C.contorno}" stroke-width="7" stroke-linejoin="round"/>
    ${[0, 1, 2].map(i => `<rect x="${260 + i * 200}" y="640" width="110" height="140" fill="${NOITE}" stroke="${GIZ}" stroke-width="5"/>`).join("")}
    <rect x="470" y="930" width="140" height="220" fill="#5A4636" stroke="${C.contorno}" stroke-width="6"/>
    ${[0, 1, 2, 3].map(i => `<rect x="${650 + i * 50}" y="${1150 - (i + 1) * 45}" width="${230 - i * 50}" height="45" fill="#8D97A8" stroke="${C.contorno}" stroke-width="4"/>`).join("")}
    ${pessoa(330, 1150, 0.95 * pop(t, T.designed - 0.1), t)}${pessoa(760, 1150 - 160, 0.7 * pop(t, T.designed + 0.1), t, 1, C.azul)}
    ${rotulo("BUILT FOR PEOPLE", 540, 1235, pop(t, T.designed), C.amarelo)}</g>`;
  let maq = "";
  if (p2 > 0) {
    const mud = prog(t, T.changes - 0.1, T.changes + 0.3), jam = t > T.jams, px = 300 + (jam ? 0 : 60 * onda(t, 0.8));
    const peca = mud < 1 ? `<rect x="${px - 45}" y="${760 - 45}" width="90" height="90" rx="${45 * mud}" fill="#C9CED8" stroke="${C.contorno}" stroke-width="6"/>` : `<circle cx="${px}" cy="760" r="50" fill="${AZUL}" stroke="${C.contorno}" stroke-width="6"/>`;
    const hx = 1200 - 420 * suave(prog(t, T.person - 0.2, T.fix + 0.2));
    maq = `<g opacity="${Math.min(1, p2)}">${chao(1150)}<rect x="80" y="800" width="560" height="50" fill="#6B7280" stroke="${C.contorno}" stroke-width="6"/>${peca}
      ${carimbo("?", 300, 560, pop(t, T.changes) * some(t, T.jams), { tam: 120, cor: C.amarelo, ang: 6 })}
      ${cnc(470, 1150, 0.9, t, jam ? 0 : 1)}${nuvemFumaca(470, 900, t, prog(t, T.jams - 0.1, T.jams + 0.3))}
      ${jam ? carimbo("JAMMED", 470, 520, pop(t, T.jams), { tam: 80, cor: C.vermelho, ang: -8 }) : ""}
      ${pessoa(hx, 1150, 1.0, t, t < T.fix ? 1 : 0, VERDE)}${t > T.person ? chave(hx - 50, 1150 - 150, 0.9, -40 + 30 * onda(t, 1.5)) : ""}</g>`;
  }
  return `<g opacity="${v}">${titulo([[T.why, "WHY NOT?", C.vermelho], [T.older, "BUILT FOR PEOPLE", C.azul], [T.product, "PRODUCT CHANGES", LARANJA], [T.jams, "MACHINE JAMS", C.vermelho], [T.person, "CALL A PERSON", VERDE]], t)}
    ${t < T.older - 0.1 ? carimbo("?", 540, 700, pop(t, T.why), { tam: 220, cor: C.amarelo, ang: 6 }) : ""}${predio}${maq}</g>`;
}
function faseExterior(t, v) { // "Abroad" → "So" (2)
  if (v <= 0) return "";
  const j = pop(t, T.japan - 0.1), ch = pop(t, T.china - 0.1);
  // Japão: braço monta um braço pequeno (cresce em etapas)
  const etapa = clamp((t - T.building) / 1.2, 0, 1);
  const a1 = -20 + 25 * onda(t, 0.6), a2 = 70 + 20 * onda(t, 0.6, 1);
  const dia = Math.max(1, Math.min(30, Math.floor(1 + 29 * prog(t, T.month - 0.3, T.supervision + 0.6))));
  const japao = j > 0 ? `<g opacity="${Math.min(1, j)}">${pill("JAPAN", 190, 330, j, C.vermelho, 40)}
    ${chao(760)}${braco(330, 760, 0.85, a1, a2, C.amarelo, 1)}${braco(650, 760, 0.55 * etapa, -10 + 10 * onda(t, 0.5), 40, LARANJA, 0)}
    ${calendario(900, 560, "DAY", String(dia), 0.85 * pop(t, T.month - 0.2))}
    ${rotulo("NO SUPERVISION", 820, 740, pop(t, T.supervision - 0.1), C.amarelo)}</g>` : "";
  let fones = "";
  if (ch > 0) for (let k = 0; k < 7; k++) { const x = 60 + ((k * 160 + (t - T.china) * 140) % 1120); fones += celular(x, 1035, 0.9, 1); }
  const n = Math.max(0, Math.floor((t - T.finishing) / 0.25));
  const china = ch > 0 ? `<g opacity="${Math.min(1, ch)}">${pill("CHINA", 190, 860, ch, C.vermelho, 40)}${fones}
    <rect x="40" y="1100" width="1000" height="40" fill="#6B7280" stroke="${C.contorno}" stroke-width="6"/>
    ${[...Array(9)].map((_, k) => `<circle cx="${90 + k * 115}" cy="1120" r="14" fill="#3A4252" stroke="${C.contorno}" stroke-width="4"/>`).join("")}
    ${pill("24/7", 860, 860, pop(t, T.clock - 0.2), VERDE, 44)}${t > T.finishing ? rotulo(`PHONES: ${1000 + n * 7}`, 540, 1215, pop(t, T.finishing) * some(t, T.workers2 - 0.1), C.amarelo) : ""}
    ${pill("0 WORKERS ON THE FLOOR", 540, 1215, pop(t, T.workers2 - 0.1), C.vermelho, 34)}</g>` : "";
  return `<g opacity="${v}">${titulo([[T.abroad, "DIFFERENT STORY ABROAD", C.roxo], [T.japan, "ROBOTS BUILD ROBOTS", C.azul], [T.month, "UP TO A MONTH ALONE", LARANJA], [T.china, "PHONES, 24/7", VERDE]], t)}
    ${t < T.japan ? `<g transform="translate(540 700) rotate(${t * 40})"><circle r="${190 * pop(t, T.abroad)}" fill="${AZUL}" stroke="${C.contorno}" stroke-width="8"/>
      <path d="M-120,-60 q60,-50 120,0 t100,30 M-140,60 q80,40 160,0" fill="none" stroke="${VERDE}" stroke-width="26" stroke-linecap="round" opacity="${pop(t, T.abroad)}"/></g>` : ""}
    ${japao}${china}</g>`;
}
function faseCinza(t, v) { // "So" (2) → "Would"
  if (v <= 0) return "";
  const g = prog(t, T.gray - 0.1, T.gray + 0.4), a1 = -20 + 25 * onda(t, 0.6), a2 = 70 + 20 * onda(t, 0.6, 1);
  return `<g opacity="${v}">${titulo([[T.so2, "AMERICA ISN'T DARK...", C.azul], [T.gray, "...IT'S GRAY", "#7C8698"]], t)}
    <rect x="60" y="300" width="480" height="920" fill="#0B0E1A" stroke="${GIZ}" stroke-width="5"/>
    <rect x="540" y="300" width="480" height="920" fill="#FFF1C9" stroke="${GIZ}" stroke-width="5"/>
    <rect x="60" y="300" width="960" height="920" fill="#8D97A8" opacity="${0.35 * g}"/>
    ${lua(300, 430, 0.9, pop(t, T.so2))}${sol(780, 430, 0.8, pop(t, T.so2 + 0.2), t)}
    ${braco(300, 1180, 0.9, a1, a2, C.amarelo, 1)}${pessoa(780, 1180, 1.2 * pop(t, T.people3 - 0.2), t, 0, C.azul)}${cnc(930, 1180, 0.45, t, 0.6)}
    ${rotulo("ROBOTS AT NIGHT", 300, 1245, pop(t, T.robots4 - 0.1), VERDE)}${rotulo("PEOPLE BY DAY", 780, 1245, pop(t, T.people3 - 0.1), C.amarelo)}
    ${carimbo("GRAY", 540, 760, pop(t, T.gray) * some(t, T.robots4 - 0.1), { tam: 110, cor: "#C9CED8", ang: -8 })}</g>`;
}
function faseFim(t, v) {
  if (v <= 0) return "";
  const s = suave(prog(t, T.would - 0.1, T.shift2 + 0.6));
  return `<g opacity="${v}">${faixa("DAY SHIFT?", pop(t, T.would), { y: 170, cor: C.roxo })}
    ${sol(540, 1000 - 420 * s, 1.3, 1, t)}${chao(1150)}${fabrica(540, 1150, 1.05, 0.9 * s, t)}
    <text x="830" y="${560 + 10 * onda(t, 1.4)}" text-anchor="middle" font-size="${220 * pop(t, T.shift2 - 0.1)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="12" paint-order="stroke">?</text></g>`;
}
function lousaFundo() {
  const giz = 'stroke="#FFFFFF" fill="none" stroke-width="3" opacity="0.18"';
  const tx = (x, y, s, txt, r = 0) => `<text x="${x}" y="${y}" font-size="${s}" fill="#FFFFFF" opacity="0.18" transform="rotate(${r} ${x} ${y})" font-family="DejaVu Serif" font-style="italic" font-weight="400">${txt}</text>`;
  return `<rect width="1080" height="1920" fill="#101016"/>
  <g ${giz}>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${300 + i * 110}" x2="1080" y2="${300 + i * 110}" opacity="0.4"/>`).join("")}
  <circle cx="950" cy="1500" r="70"/><circle cx="950" cy="1500" r="26"/><path d="M60,1420 h120 v-60 h90 v60 h120"/><path d="M60,360 q60,-80 120,0 t120,0"/></g>
  ${tx(560, 1760, 46, "24 / 7 · CNC", -4)}${tx(70, 1780, 42, "lights-out", 3)}`;
}
function render(t) {
  desenhar(cena(lousaFundo() + faseNoite(t, 1 - prog(t, T.so - 0.15, T.so + 0.15)) + faseMito(t, vis(t, T.so, T.heres)) + faseTurno(t, vis(t, T.heres, T.its2)) +
    faseLuzes(t, vis(t, T.its2, T.but)) + faseNaoTem(t, vis(t, T.but, T.why)) + fasePorque(t, vis(t, T.why, T.abroad)) + faseExterior(t, vis(t, T.abroad, T.so2)) +
    faseCinza(t, vis(t, T.so2, T.would)) + faseFim(t, prog(t, T.would - 0.15, T.would + 0.15))));
}
