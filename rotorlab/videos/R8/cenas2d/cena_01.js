// R8: como o robotáxi enxerga. Cena única; tempos presos às palavras (palavras.js, alinhado ao roteiro).
// Carro genérico (sem logotipo nem modelo real). Sem personagem desenhado: só mãos, ícones e diagramas.
const T = {};
for (const [k, p, n] of [["stand", "stand"], ["wall", "wall"], ["clap", "clap"], ["hear", "hear"], ["echo", "echo"], ["walk", "walk"], ["clap2", "clap", 2], ["echo2", "echo", 2], ["later", "later"],
  ["farther", "farther"], ["longer", "longer"], ["sound", "sound"], ["time", "time"], ["distance", "distance"],
  ["robotaxi", "robotaxi"], ["light", "light"], ["spinning", "spinning"], ["roof", "roof"], ["lidar", "lidar"], ["fires", "fires"], ["pulses", "pulses"], ["times", "times"], ["bounce3", "bounce", 3],
  ["each", "each"], ["dot", "dot"], ["together", "together"], ["d3", "3d"], ["picture", "picture"], ["car3", "car", 3], ["curb", "curb"], ["person", "person"],
  ["but", "but"], ["signs", "signs"], ["cameras", "cameras"], ["spot", "spot"], ["tlight", "trafficlight"], ["colors", "colors"], ["stop", "stop"], ["people", "people"], ["crossing", "crossing"],
  ["and_", "and", 7], ["heavy", "heavy"], ["rain", "rain"], ["snow", "snow"], ["radar", "radar"], ["radio", "radio"], ["cut", "cut"], ["measure", "measure"], ["fast", "fast"],
  ["then", "then"], ["checks", "checks"], ["map", "map"], ["made", "made"], ["new", "new"], ["tracks", "tracks"], ["everyone", "everyone"], ["headed", "headed"], ["picks", "picks"], ["path", "path"],
  ["today", "today"], ["waymos", "waymos"], ["riders", "riders"], ["nobody", "nobody"], ["about", "about"], ["fifteen", "fifteen"], ["areas", "areas"],
  ["would", "would"], ["ride", "ride"]]) T[k] = cueW(p, n || 1);

const VERDE = "#2EC27E", AZUL = "#4FB3F6", ROXO = "#A98BFF", CINZA = "#8D97A8", GIZ = "#F4F1E8", TIJOLO = "#B5523B";
const vis = (t, a, b) => Math.min(prog(t, a - 0.15, a + 0.15), 1 - prog(t, b - 0.15, b + 0.15));
function pill(txt, x, y, esc, cor = C.amarelo, tam = 48) { if (esc <= 0) return ""; const w = txt.length * tam * 0.7 + 80;
  return `<g transform="translate(${x} ${y}) scale(${esc})"><rect x="${-w / 2}" y="${-tam * 0.94}" width="${w}" height="${tam * 1.88}" rx="${tam * 0.94}" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/><text y="${tam * 0.36}" text-anchor="middle" font-size="${tam}" fill="${C.contorno}">${txt}</text></g>`; }
const rotulo = (txt, x, y, e, cor) => pill(txt, x, y, e, cor, 34);
const titulo = (lista, t) => { let k = -1; for (let i = 0; i < lista.length; i++) if (t >= lista[i][0] - 0.05) k = i;
  if (k < 0) return ""; const [a, txt, cor] = lista[k]; return faixa(txt, pop(t, a), { y: 170, cor }); };
const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------- peças deste vídeo ----------
function muro(x, top, bot, e = 1) { // face do muro em x (lado esquerdo)
  if (e <= 0) return "";
  let s = `<rect x="${x}" y="${top}" width="150" height="${bot - top}" fill="${TIJOLO}" stroke="${C.contorno}" stroke-width="7"/>`;
  for (let y = top + 50, r = 0; y < bot; y += 50, r++) {
    s += `<line x1="${x}" y1="${y}" x2="${x + 150}" y2="${y}" stroke="${GIZ}" stroke-width="4" opacity="0.6"/>`;
    for (let xx = x + (r % 2 ? 40 : 85); xx < x + 150; xx += 90) s += `<line x1="${xx}" y1="${y - 50}" x2="${xx}" y2="${y}" stroke="${GIZ}" stroke-width="4" opacity="0.6"/>`;
  }
  return `<g opacity="${Math.min(1, e)}">${s}</g>`;
}
function mao(lado, x, y, s) { // lado = -1 esquerda, 1 direita; palma virada para o centro
  return `<g transform="translate(${x} ${y}) scale(${lado * s} ${s})">
    <rect x="-34" y="-70" width="62" height="140" rx="30" fill="${C.pele}" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="-58" y="-10" width="34" height="70" rx="17" fill="${C.pele}" stroke="${C.contorno}" stroke-width="6" transform="rotate(-25 -40 30)"/>
    <rect x="-40" y="60" width="74" height="40" rx="10" fill="${C.azul}" stroke="${C.contorno}" stroke-width="6"/></g>`;
}
function maos(x, y, s, t, palmas) { // palmas: lista de instantes de palma
  let g = 70; for (const tc of palmas) g = Math.min(g, 70 * Math.min(1, Math.abs(t - tc) / 0.18));
  let est = ""; for (const tc of palmas) { const u = (t - tc) / 0.5; if (u > 0 && u < 1) for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.45, r1 = 90 + 60 * u, r2 = 130 + 80 * u;
    est += `<line x1="${x + r1 * Math.cos(a) * s}" y1="${y + r1 * Math.sin(a) * s}" x2="${x + r2 * Math.cos(a) * s}" y2="${y + r2 * Math.sin(a) * s}" stroke="${C.amarelo}" stroke-width="8" stroke-linecap="round" opacity="${1 - u}"/>`; } }
  return est + mao(-1, x - (g / 2 + 30) * s, y, s) + mao(1, x + (g / 2 + 30) * s, y, s);
}
// arcos de som: saem em tc das mãos (xh) até o muro (xw) e voltam (amarelos)
function ondasSom(t, tc, xh, xw, y, v = 600) {
  const u = t - tc, d = xw - xh, ida = d / v; let s = "";
  if (u < 0 || u > 2 * ida + 0.4) return "";
  for (let k = 0; k < 3; k++) { const uk = u - k * 0.1; if (uk < 0) continue;
    if (uk < ida) { const xx = xh + v * uk; s += `<path d="M${xx},${y - 70} Q${xx + 40},${y} ${xx},${y + 70}" fill="none" stroke="${GIZ}" stroke-width="8" stroke-linecap="round" opacity="${0.9 - k * 0.25}"/>`; }
    else if (uk < 2 * ida) { const xx = xw - v * (uk - ida); s += `<path d="M${xx},${y - 70} Q${xx - 40},${y} ${xx},${y + 70}" fill="none" stroke="${C.amarelo}" stroke-width="8" stroke-linecap="round" opacity="${0.9 - k * 0.25}"/>`; } }
  return s;
}
function cronometro(x, y, s, frac, cor) {
  const a = frac * 2 * Math.PI, r = 70, ex = x + r * Math.sin(a), ey = y - r * Math.cos(a);
  const arco = frac > 0.001 ? `<path d="M${x},${y} L${x},${y - r} A${r},${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${ex},${ey} Z" fill="${cor}" opacity="0.85"/>` : "";
  return `<g transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})"><rect x="${x - 14}" y="${y - 112}" width="28" height="24" rx="6" fill="${CINZA}" stroke="${C.contorno}" stroke-width="5"/>
    <circle cx="${x}" cy="${y}" r="86" fill="#FFFFFF" stroke="${C.contorno}" stroke-width="7"/>${arco}
    <line x1="${x}" y1="${y}" x2="${ex}" y2="${ey}" stroke="${C.contorno}" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="9" fill="${C.contorno}"/></g>`;
}
// sensor giratório no teto do carro (seda): base em (x, y)
function sensor(x, y, s, t) {
  const fx = 14 * Math.sin(t * 9);
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-46" width="60" height="46" rx="10" fill="#E8ECF4" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="${-8 + fx}" y="-38" width="16" height="30" rx="4" fill="${VERDE}"/><rect x="-36" y="-54" width="72" height="14" rx="6" fill="${CINZA}" stroke="${C.contorno}" stroke-width="5"/></g>`;
}
function pessoa(x, yPes, s, t, passo = 0) { // ícone genérico (silhueta), pés em yPes
  const p = passo * 14 * onda(t, 1.6);
  return `<g transform="translate(${x} ${yPes}) scale(${s})"><circle cx="0" cy="-232" r="34" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="-34" y="-192" width="68" height="110" rx="26" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="-28" y="-96" width="22" height="96" rx="10" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="6" transform="rotate(${p} -17 -90)"/>
    <rect x="6" y="-96" width="22" height="96" rx="10" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="6" transform="rotate(${-p} 17 -90)"/></g>`;
}
function semaforo(x, y, s, verde) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="120" width="20" height="230" fill="${CINZA}" stroke="${C.contorno}" stroke-width="5"/>
    <rect x="-55" y="-140" width="110" height="270" rx="22" fill="#2B2F3A" stroke="${C.contorno}" stroke-width="7"/>
    <circle cy="-85" r="34" fill="${C.vermelho}" opacity="${verde ? 0.25 : 1}" ${verde ? "" : 'filter="url(#fGlow)"'}/><circle cy="-5" r="34" fill="${C.amarelo}" opacity="0.25"/>
    <circle cy="75" r="34" fill="${VERDE}" opacity="${verde ? 1 : 0.25}" ${verde ? 'filter="url(#fGlow)"' : ""}/></g>`;
}
function placaStop(x, y, s) {
  let pts = ""; for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + k * Math.PI / 4; pts += `${95 * Math.cos(a)},${95 * Math.sin(a)} `; }
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-9" y="90" width="18" height="260" fill="${CINZA}" stroke="${C.contorno}" stroke-width="5"/>
    <polygon points="${pts}" fill="${C.vermelho}" stroke="#FFFFFF" stroke-width="8"/><text y="17" text-anchor="middle" font-size="50" fill="#FFFFFF">STOP</text></g>`;
}
function camera(x, y, s, e) {
  if (e <= 0) return "";
  return `<g transform="translate(${x} ${y}) scale(${s * e})"><rect x="-34" y="-24" width="68" height="48" rx="10" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5"/>
    <circle r="15" fill="#2B2F3A" stroke="${C.contorno}" stroke-width="4"/><circle r="6" fill="${AZUL}"/></g>`;
}
function chao(y) { return `<line x1="40" y1="${y}" x2="1040" y2="${y}" stroke="${GIZ}" stroke-width="6" opacity="0.7"/>`; }

// ---------- fases ----------
function faseEco(t, v) { // início → "The farther"
  if (v <= 0) return "";
  const y = 760, xw = 840;
  const xh = 560 - 390 * suave(prog(t, T.walk, T.clap2 - 0.25));
  const tit = titulo([[0.05, "CLAP AT A WALL", C.azul], [T.hear, "HEAR THE ECHO?", C.roxo], [T.walk, "STEP BACK...", C.laranja], [T.echo2, "...ECHO COMES LATER", C.vermelho]], t);
  const eco1 = T.clap + 2 * (xw - 560) / 600, eco2 = T.clap2 + 2 * (xw - 170) / 600;
  const ecoPill = (te) => pop(t, te) * some(t, te + 1.1);
  return `<g opacity="${v}">${tit}${chao(1000)}${muro(xw, 430, 1000, pop(t, T.wall - 0.1))}
    ${maos(xh, y + 4 * onda(t, 0.7), 1.0 * pop(t, 0.1), t, [T.clap, T.clap2])}
    ${ondasSom(t, T.clap, xh + 80, xw, y)}${ondasSom(t, T.clap2, xh + 80, xw, y)}
    ${pill("ECHO!", 700, 560, ecoPill(eco1), C.amarelo, 50)}${pill("ECHO!", 520, 560, ecoPill(eco2), C.amarelo, 50)}
    <g opacity="${Math.min(1, pop(t, T.walk))}"><line x1="${xh}" y1="1090" x2="${xw}" y2="1090" stroke="${GIZ}" stroke-width="6" stroke-dasharray="20 14"/>
      <path d="M${xh + 30},1070 L${xh},1090 L${xh + 30},1110 M${xw - 30},1070 L${xw},1090 L${xw - 30},1110" fill="none" stroke="${GIZ}" stroke-width="6"/></g>
    ${rotulo("FARTHER", (xh + xw) / 2, 1170, pop(t, T.clap2 - 0.3), "#E8ECF4")}</g>`;
}
function faseTempo(t, v) { // "The farther" → "A robotaxi"
  if (v <= 0) return "";
  const xw = 840, fila = (y, xh, e, cor, dt) => {
    if (e <= 0) return "";
    const ida = (xw - xh - 60) / 500, per = 2 * ida + 0.6, u = ((t - T.farther) % per + per) % per;
    let pulso = ""; if (u < 2 * ida) { const xx = u < ida ? xh + 60 + 500 * u : xw - 500 * (u - ida); pulso = `<circle cx="${xx}" cy="${y}" r="16" fill="${u < ida ? GIZ : C.amarelo}"/>`; }
    const frac = Math.min(u, 2 * ida) / 3.2;
    return `<g opacity="${Math.min(1, e)}">${muro(xw, y - 130, y + 130)}${maos(xh, y, 0.65, t, [])}${pulso}${cronometro(150, y, 0.75, frac, cor)}
      ${rotulo(dt, 150, y + 120, pop(t, T.time - 0.1), "#E8ECF4")}</g>`;
  };
  const tit = titulo([[T.farther, "FARTHER WALL...", C.laranja], [T.longer, "...LONGER WAIT", C.vermelho], [T.time, "TIME = DISTANCE", VERDE]], t);
  return `<g opacity="${v}">${tit}${fila(560, 640, pop(t, T.farther - 0.1), VERDE, "SHORT")}${fila(980, 330, pop(t, T.longer - 0.1), C.vermelho, "LONG")}
    ${pill("NEAR", 740, 400, pop(t, T.distance - 0.1), VERDE, 38)}${pill("FAR", 585, 820, pop(t, T.distance), C.vermelho, 38)}</g>`;
}
// cenário de rua usado por lidar e pontos: nosso carro no meio, pessoa à esquerda, carro à direita, meio-fio
const RUA = { y: 1080, carro: 540, sx: 540, sy: 1080 - 156 * 1.05 - 4 };
function alvos(t, e) {
  return `<g opacity="${e}">${pessoa(170, RUA.y, 1.0, t)}${seda(900, RUA.y, 0.55, "#3A4664", 0)}
    <rect x="40" y="${RUA.y + 6}" width="1000" height="26" fill="#6B7280" stroke="${C.contorno}" stroke-width="5"/></g>`;
}
function faseLidar(t, v) { // "A robotaxi" → "Each"
  if (v <= 0) return "";
  const e = pop(t, T.robotaxi - 0.1), sen = pop(t, T.spinning - 0.1), lid = prog(t, T.fires - 0.2, T.fires + 0.2);
  // feixe girando
  const ang = t * 260, L = 520;
  const fx = RUA.sx + L * Math.cos(ang * Math.PI / 180), fy = RUA.sy - 40 + L * Math.sin(ang * Math.PI / 180);
  let pulsos = "";
  if (lid > 0) {
    const pts = [[170, RUA.y - 150], [900, RUA.y - 60], [540, 380], [300, 420], [800, 420], [120, 700], [960, 760], [300, RUA.y + 20], [780, RUA.y + 20]];
    pts.forEach(([px, py], i) => {
      const per = 1.1, u = (((t - T.fires) + i * 0.37) % per) / per, ox = RUA.sx, oy = RUA.sy - 40;
      const k = u < 0.5 ? u * 2 : 2 - u * 2, x = ox + (px - ox) * k, y = oy + (py - oy) * k;
      pulsos += `<line x1="${ox}" y1="${oy}" x2="${px}" y2="${py}" stroke="${VERDE}" stroke-width="3" opacity="${0.35 * lid}"/>
        <circle cx="${x}" cy="${y}" r="11" fill="${u < 0.5 ? VERDE : C.amarelo}" opacity="${lid}"/>`;
    });
  }
  const tit = titulo([[T.robotaxi, "SAME TRICK...", C.azul], [T.light, "...WITH LIGHT", C.amarelo], [T.lidar, "LIDAR = LASER ECHO", VERDE], [T.times, "TIMES EVERY BOUNCE", C.roxo]], t);
  return `<g opacity="${v}">${tit}${alvos(t, Math.min(1, e))}
    ${sen > 0 ? `<line x1="${RUA.sx}" y1="${RUA.sy - 40}" x2="${fx}" y2="${fy}" stroke="${VERDE}" stroke-width="10" stroke-linecap="round" opacity="${0.5 * sen * (1 - 0.5 * lid)}" filter="url(#fGlow)"/>` : ""}${pulsos}
    ${seda(RUA.carro, RUA.y, 1.05 * e, "#2F5B4A", 0)}${sen > 0 ? sensor(RUA.sx, RUA.sy, 1.1 * sen, t) : ""}
    ${rotulo("LIDAR", RUA.sx, RUA.sy - 140, pop(t, T.lidar - 0.1), VERDE)}
    ${cronometro(540, 620, 0.7 * pop(t, T.times - 0.1), ((t - T.times) * 0.8) % 1, C.amarelo)}</g>`;
}
// nuvem de pontos: contornos amostrados (pessoa, carro da direita, meio-fio, nosso carro)
const NUVEM = (() => {
  const p = [];
  for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * Math.PI; p.push([170 + 34 * Math.cos(a), RUA.y - 232 + 34 * Math.sin(a), 0.3]); }
  for (let i = 0; i < 70; i++) { const u = hash(i + 3), w = hash(i + 91); p.push([136 + 68 * u, RUA.y - 192 + 192 * w, 0.3]); }
  for (let i = 0; i < 120; i++) { const u = hash(i + 200), w = hash(i + 400); const x = 900 + (-215 + 430 * u) * 0.55, top = u > 0.33 && u < 0.78 ? -150 : -100; p.push([x, RUA.y + (top + (-40 - top) * w) * 0.55, 0.9]); }
  for (let i = 0; i < 80; i++) p.push([40 + 1000 * hash(i + 600), RUA.y + 6 + 26 * hash(i + 700), 0.6]);
  for (let i = 0; i < 60; i++) { const u = hash(i + 800), w = hash(i + 900); p.push([540 + 900 * (u - 0.5) * 0.9, 300 + 100 * w, 1]); }
  return p;
})();
function fasePontos(t, v) { // "Each" → "But"
  if (v <= 0) return "";
  const r = prog(t, T.each, T.picture + 0.2), solidez = 1 - prog(t, T.together, T.d3 + 0.3);
  const giro = Math.cos(0.5 * onda(t, 0.25)) * (t > T.d3 ? 1 : 1), dx = 40 * onda(t, 0.25);
  let s = "";
  NUVEM.forEach(([x, y, prof], i) => { if (hash(i * 7 + 1) > r) return;
    const xx = 540 + (x - 540) * giro + dx * (1 - prof), cor = prof < 0.5 ? C.amarelo : prof < 0.8 ? VERDE : AZUL;
    s += `<circle cx="${xx}" cy="${y}" r="7" fill="${cor}"/>`; });
  const tit = titulo([[T.each, "EACH BOUNCE = A DOT", VERDE], [T.d3, "A 3D PICTURE", C.azul]], t);
  return `<g opacity="${v}">${tit}${alvos(t, 0.9 * solidez)}${s}
    ${seda(RUA.carro, RUA.y, 1.05, "#2F5B4A", 0)}${sensor(RUA.sx, RUA.sy, 1.1, t)}
    ${rotulo("CAR", 900, 900, pop(t, T.car3 - 0.1), AZUL)}${rotulo("CURB", 540, 1190, pop(t, T.curb - 0.1), VERDE)}${rotulo("PERSON", 170, 770, pop(t, T.person - 0.1), C.amarelo)}
    ${pill("NEAR", 230, 480, pop(t, T.d3), C.amarelo, 34)}${pill("FAR", 840, 480, pop(t, T.d3 + 0.15), AZUL, 34)}</g>`;
}
function faseCameras(t, v) { // "But" → "And when"
  if (v <= 0) return "";
  const cy = 1080, cs = 1.1;
  const cams = [[540 - 200 * cs, cy - 70 * cs], [540 + 205 * cs, cy - 60 * cs], [540, cy - 166 * cs], [540 - 20 * cs, cy - 105 * cs]];
  const ec = pop(t, T.cameras - 0.1), cone = prog(t, T.spot - 0.1, T.spot + 0.3);
  const cn = (x1, y1, x2, y2) => `<path d="M${x1},${y1} L${x2 - 70},${y2} L${x2 + 70},${y2} Z" fill="${C.amarelo}" opacity="${0.16 * cone}"/>`;
  const tit = titulo([[T.but, "DOTS DON'T READ SIGNS", C.vermelho], [T.cameras, "CAMERAS DO", C.azul], [T.colors, "LIGHT COLORS", VERDE], [T.stop, "STOP SIGNS", C.vermelho], [T.people, "PEOPLE CROSSING", C.laranja]], t);
  let faixaPed = ""; for (let i = 0; i < 6; i++) faixaPed += `<rect x="${850 + i * 34}" y="${cy + 30}" width="20" height="110" fill="${GIZ}" opacity="0.8"/>`;
  return `<g opacity="${v}">${tit}${chao(cy + 6)}
    ${cn(cams[2][0], cams[2][1], 220, 560)}${cn(cams[2][0], cams[2][1], 820, 600)}
    ${semaforo(220, 560, 0.9 * pop(t, T.tlight - 0.2), t > T.colors + 0.2)}${placaStop(820, 560, 0.9 * pop(t, T.stop - 0.1))}
    ${t > T.people - 0.2 ? `${faixaPed}${pessoa(880 + 60 * prog(t, T.people, T.people + 2.5), cy + 120, 0.75 * pop(t, T.people - 0.2), t, 1)}` : ""}
    ${seda(540, cy, cs, "#2F5B4A", 0)}${sensor(540 - 10 * cs, cy - 156 * cs - 4, 1.0, t)}
    ${cams.map(([x, y], i) => camera(x, y, 0.9, pop(t, T.cameras - 0.1 + i * 0.12))).join("")}
    ${rotulo("CAMERAS ALL AROUND", 540, 1220, ec, C.amarelo)}
    ${t < T.cameras ? carimbo("?", 540, 520, pop(t, T.signs - 0.1), { tam: 160, cor: C.amarelo, ang: 8 }) : ""}</g>`;
}
function faseRadar(t, v) { // "And when" → "Then"
  if (v <= 0) return "";
  const ch = prog(t, T.rain - 0.2, T.rain + 0.3), nv = prog(t, T.snow - 0.2, T.snow + 0.3), ra = prog(t, T.radar - 0.1, T.radar + 0.2);
  let tempo = "";
  for (let i = 0; i < 46; i++) { const x = 40 + 1000 * hash(i + 11), y = 260 + ((hash(i + 51) * 1000 + t * 700) % 1000);
    tempo += `<line x1="${x}" y1="${y}" x2="${x - 12}" y2="${y + 40}" stroke="${AZUL}" stroke-width="5" stroke-linecap="round" opacity="${0.8 * ch}"/>`; }
  for (let i = 0; i < 40; i++) { const x = 40 + 1000 * hash(i + 131) + 20 * onda(t, 0.5, i), y = 260 + ((hash(i + 171) * 1000 + t * 160) % 1000);
    tempo += `<circle cx="${x}" cy="${y}" r="8" fill="#FFFFFF" opacity="${0.85 * nv}"/>`; }
  let ondas = "";
  if (ra > 0) for (let k = 0; k < 5; k++) { const u = ((t - T.radar) * 0.9 + k / 5) % 1, r = 60 + 560 * u;
    ondas += `<path d="M${470 + r * 0.25},${1000 - r * 0.6} Q${470 + r},${1000} ${470 + r * 0.25},${1000 + r * 0.25}" fill="none" stroke="${C.amarelo}" stroke-width="10" stroke-linecap="round" opacity="${ra * (1 - u)}"/>`; }
  const vel = pop(t, T.fast - 0.1), xa = 880 + 30 * onda(t, 0.4);
  let linhas = ""; if (vel > 0) for (let k = 0; k < 3; k++) linhas += `<line x1="${xa - 200 - k * 20}" y1="${950 + k * 25}" x2="${xa - 150 - k * 20}" y2="${950 + k * 25}" stroke="${GIZ}" stroke-width="6" stroke-linecap="round" opacity="${vel}"/>`;
  const tit = titulo([[T.and_, "HEAVY RAIN OR SNOW?", C.azul], [T.radar, "RADAR", C.amarelo], [T.radio, "RADIO WAVES", C.laranja], [T.measure, "MEASURES SPEED", VERDE]], t);
  return `<g opacity="${v}">${tit}${chao(1086)}${ondas}
    ${seda(270, 1080, 0.9, "#2F5B4A", 0)}${sensor(270 - 9, 1080 - 156 * 0.9 - 4, 0.9, t)}${linhas}${seda(xa, 1080, 0.6, "#3A4664", 0)}
    ${pill("35 mph", xa, 820, vel, C.amarelo, 44)}${tempo}
    ${rotulo("CUTS THROUGH", 270, 1200, pop(t, T.cut - 0.1), C.amarelo)}</g>`;
}
function faseMapa(t, v) { // "Then" → "Today"
  if (v <= 0) return "";
  const m = prog(t, T.map - 0.3, T.map + 0.5), tr = prog(t, T.tracks - 0.1, T.headed + 0.2), pk = suave(prog(t, T.picks - 0.1, T.path + 0.6));
  const ruas = [380, 700, 1020], cols = [240, 540, 840];
  let s = "";
  for (const y of ruas) s += `<rect x="60" y="${y - 55}" width="960" height="110" fill="#2B3242"/>`;
  for (const x of cols) s += `<rect x="${x - 55}" y="270" width="110" height="900" fill="#2B3242"/>`;
  let det = "";
  for (const y of ruas) det += `<line x1="60" y1="${y}" x2="1020" y2="${y}" stroke="${C.amarelo}" stroke-width="5" stroke-dasharray="26 22"/>`;
  for (const x of cols) det += `<line x1="${x}" y1="270" x2="${x}" y2="1170" stroke="${C.amarelo}" stroke-width="5" stroke-dasharray="26 22"/>`;
  for (const x of cols) for (const y of ruas) for (let k = 0; k < 4; k++) det += `<rect x="${x - 50 + k * 28}" y="${y - 82}" width="14" height="22" fill="${GIZ}"/>`;
  const topo = (x, y, ang, cor) => `<g transform="translate(${x} ${y}) rotate(${ang})"><rect x="-44" y="-24" width="88" height="48" rx="14" fill="${cor}" stroke="${C.contorno}" stroke-width="5"/><rect x="6" y="-18" width="22" height="36" rx="5" fill="#D6F1FF"/></g>`;
  const outros = [[540 + 80 * tr, 700 - 25, 0, "#3A4664", 160, 0], [840, 1020 - 120 * tr, -90, "#7A4B2A", 0, -160], [240 + 60 * tr, 380 + 25, 0, "#5A3E7A", 160, 0]];
  let ag = "";
  outros.forEach(([x, y, a, cor, dx, dy]) => { ag += topo(x, y, a, cor) + (tr > 0 ? `<line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + dy}" stroke="${C.vermelho}" stroke-width="7" stroke-dasharray="14 12" opacity="${tr}"/><circle cx="${x + dx}" cy="${y + dy}" r="12" fill="${C.vermelho}" opacity="${tr}"/>` : ""); });
  const px = 660 + 15 * onda(t, 0.6) * tr, py = 1020 - 55;
  ag += `<circle cx="${px}" cy="${py}" r="20" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="5"/>` + (tr > 0 ? `<line x1="${px}" y1="${py}" x2="${px}" y2="${py + 110}" stroke="${C.vermelho}" stroke-width="7" stroke-dasharray="14 12" opacity="${tr}"/>` : "");
  // caminho escolhido: do nosso carro (240, 1045) sobe a coluna 240 e vira em 700
  const cam = `M240,1045 L240,725 L560,725`;
  const tit = titulo([[T.then, "CHECK THE MAP", C.azul], [T.made, "MAPPED FIRST", C.roxo], [T.tracks, "TRACK EVERYONE", C.vermelho], [T.picks, "PICK A PATH", VERDE]], t);
  return `<g opacity="${v}">${tit}<g opacity="${Math.min(1, pop(t, T.then))}">${s}</g><g opacity="${m}">${det}</g>
    ${pk > 0 ? `<path d="${cam}" fill="none" stroke="${VERDE}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${800 * pk} 2000" filter="url(#fGlow)"/>` : ""}
    ${ag}${topo(240, 1045 + 3 * onda(t, 1), -90, "#2F5B4A")}
    ${pill("MAPPED BEFORE", 780, 1230, pop(t, T.made - 0.1) * some(t, T.tracks - 0.2), C.amarelo, 36)}${pill("PREDICTED", 780, 1230, pop(t, T.everyone - 0.1) * some(t, T.picks - 0.2), C.vermelho, 36)}</g>`;
}
const EUA = [[-124.7, 48.4], [-123, 46], [-124, 42], [-122.4, 37.8], [-120.6, 34.5], [-117.1, 32.5], [-114.7, 32.7], [-111, 31.3], [-108.2, 31.3], [-106.5, 31.8], [-104.5, 29.6], [-103, 29], [-101.4, 29.8],
  [-99.5, 27.5], [-97.4, 25.9], [-97.4, 27.8], [-94.7, 29.4], [-93.8, 29.7], [-90, 29.2], [-89.4, 30.2], [-85.4, 29.7], [-83.7, 29.9], [-82.6, 27.9], [-81.8, 26], [-80.4, 25.2], [-80.1, 26.7], [-80.6, 28.4],
  [-81.4, 30.7], [-79.2, 33.2], [-75.6, 35.2], [-76.3, 37], [-74, 40.5], [-70, 41.6], [-70.6, 42.7], [-70.2, 43.7], [-67, 44.8], [-68.8, 47.3], [-71, 45], [-75, 45], [-79, 43.3], [-83, 42], [-82.4, 43],
  [-84.6, 45.9], [-88, 48], [-95, 49], [-123, 49]];
const METROS = [[-112.1, 33.4], [-122.3, 37.6], [-118.2, 34.05], [-117.2, 32.7], [-115.1, 36.2], [-97.7, 30.3], [-98.5, 29.4], [-96.8, 32.8], [-95.4, 29.8], [-84.4, 33.7], [-80.2, 25.8], [-81.4, 28.5], [-82.5, 27.95], [-86.8, 36.2], [-104.99, 39.7]];
const geo = ([lo, la]) => [140 + (lo + 125) / 58 * 800, 450 + (49 - la) / 24 * 470];
function faseHoje(t, v) { // "Today" → "Would"
  if (v <= 0) return "";
  const e = pop(t, T.today - 0.1);
  const contorno = EUA.map(geo).map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ") + " Z";
  let pins = "";
  METROS.forEach((p, i) => { const [x, y] = geo(p), a = T.riders + (T.areas - T.riders) * i / 15, k = pop(t, a);
    if (k > 0) pins += `<circle cx="${x}" cy="${y}" r="${15 * k}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${(15 + 14 * Math.abs(onda(t, 0.8, i))) * k}" fill="none" stroke="${C.amarelo}" stroke-width="3" opacity="0.5"/>`; });
  const cx = 540 + 10 * onda(t, 0.5);
  const tit = titulo([[T.today, "ROBOTAXIS TODAY", C.azul], [T.nobody, "NOBODY AT THE WHEEL", C.roxo], [T.fifteen, "~15 US METROS", C.laranja]], t);
  return `<g opacity="${v}">${tit}<g transform="translate(540 680) scale(${e}) translate(-540 -680)"><path d="${contorno}" fill="#1C2340" stroke="${GIZ}" stroke-width="6" stroke-linejoin="round"/>${pins}</g>
    ${chao(1236)}${seda(cx, 1230, 0.85 * pop(t, T.waymos - 0.1), "#2F5B4A", 0)}
    ${pill("NO DRIVER", cx - 20, 1000, pop(t, T.nobody - 0.1), C.amarelo, 38)}${pill("~15", 860, 1000, pop(t, T.fifteen - 0.1), C.laranja, 50)}</g>`;
}
function faseFim(t, v) {
  if (v <= 0) return "";
  const ch = suave(prog(t, T.would - 0.1, T.ride + 0.3)), x = 1300 - 760 * ch;
  return `<g opacity="${v}">${faixa("WOULD YOU RIDE?", pop(t, T.would), { y: 170, cor: C.roxo })}${chao(1086)}
    <rect x="40" y="1092" width="1000" height="26" fill="#6B7280" stroke="${C.contorno}" stroke-width="5"/>
    ${seda(x, 1080, 1.5, "#2F5B4A", -ch * 500)}${sensor(x - 15, 1080 - 156 * 1.5 - 4, 1.4, t)}
    <text x="540" y="${640 + 10 * onda(t, 1.4)}" text-anchor="middle" font-size="${240 * pop(t, T.ride - 0.1)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="12" paint-order="stroke">?</text></g>`;
}
function lousaFundo() {
  const giz = 'stroke="#FFFFFF" fill="none" stroke-width="3" opacity="0.18"';
  const tx = (x, y, s, txt, r = 0) => `<text x="${x}" y="${y}" font-size="${s}" fill="#FFFFFF" opacity="0.18" transform="rotate(${r} ${x} ${y})" font-family="DejaVu Serif" font-style="italic" font-weight="400">${txt}</text>`;
  return `<rect width="1080" height="1920" fill="#101016"/>
  <g ${giz}>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${300 + i * 110}" x2="1080" y2="${300 + i * 110}" opacity="0.4"/>`).join("")}
  <circle cx="950" cy="1500" r="70"/><circle cx="950" cy="1500" r="26"/><path d="M60,1420 h120 v-60 h90 v60 h120"/><path d="M60,360 q60,-80 120,0 t120,0"/></g>
  ${tx(560, 1760, 46, "d = c · t / 2", -4)}${tx(70, 1780, 42, "lidar", 3)}`;
}
function render(t) {
  desenhar(cena(lousaFundo() + faseEco(t, 1 - prog(t, T.farther - 0.15, T.farther + 0.15)) + faseTempo(t, vis(t, T.farther, T.robotaxi)) + faseLidar(t, vis(t, T.robotaxi, T.each)) +
    fasePontos(t, vis(t, T.each, T.but)) + faseCameras(t, vis(t, T.but, T.and_)) + faseRadar(t, vis(t, T.and_, T.then)) + faseMapa(t, vis(t, T.then, T.today)) +
    faseHoje(t, vis(t, T.today, T.would)) + faseFim(t, prog(t, T.would - 0.15, T.would + 0.15))));
}
