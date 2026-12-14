// R6: híbrido vs 100% elétrico. Cena única; tempos presos às palavras (palavras.js, alinhado ao roteiro).
// Carros genéricos (seda() de extras.js, sem logotipo nem modelo reconhecível).
const T = {};
for (const [k, p, n] of [["park", "park"], ["hybrid", "hybrid"], ["electric", "electric"], ["car", "car"], ["both", "both"], ["motor", "motor"], ["many", "many"], ["creep", "creep"], ["parking", "parking"], ["without", "without"], ["drop", "drop"], ["gas", "gas"],
  ["so", "so"], ["different", "different"],
  ["look", "look"], ["plug", "plug"], ["hybrid2", "hybrid", 2], ["doesnt", "doesnt"], ["battery", "battery"], ["tiny", "tiny"], ["one", "one", 2], ["kwh", "kilowatthour"], ["think", "think"], ["water", "water"], ["bottle", "bottle"],
  ["electric3", "electric", 3], ["battery2", "battery", 2], ["sixty", "sixty"], ["hundred", "hundred"], ["kwhs", "kilowatthours"], ["bathtub", "bathtub"], ["no", "no"], ["engine", "engine"], ["no2", "no", 2], ["gas2", "gas", 2], ["tank", "tank"],
  ["so2", "so", 2], ["where", "where"], ["energy", "energy"], ["gasoline", "gasoline"], ["engine2", "engine", 2], ["work", "work"], ["motor3", "motor", 2], ["helps", "helps"], ["low", "low"], ["speeds", "speeds"], ["speed", "speed"], ["wastes", "wastes"], ["fuel", "fuel"],
  ["heres", "heres"], ["trick", "trick"], ["share", "share"], ["hit", "hit"], ["brakes", "brakes"], ["motor4", "motor", 3], ["generator", "generator"], ["turning", "turning"], ["electricity", "electricity"], ["regenerative", "regenerative"], ["braking", "braking"],
  ["plugin", "plugin"], ["middle", "middle"], ["bigger", "bigger"], ["charge", "charge"], ["home", "home"], ["twenty", "twenty"], ["forty", "forty"], ["miles", "miles"], ["then", "then"], ["engine4", "engine", 4], ["takes", "takes"],
  ["same", "same"], ["different2", "different", 2], ["which", "which"], ["driveway", "driveway"]]) T[k] = cueW(p, n || 1);
T.and = T.plugin - 0.3;

const VERDE = "#2EC27E", AZUL = "#4FB3F6", ROXO = "#A98BFF", CINZA = "#8D97A8";
const vis = (t, a, b) => Math.min(prog(t, a - 0.15, a + 0.15), 1 - prog(t, b - 0.15, b + 0.15));
function pill(txt, x, y, esc, cor = C.amarelo, tam = 48) { if (esc <= 0) return ""; const w = txt.length * tam * 0.7 + 80;
  return `<g transform="translate(${x} ${y}) scale(${esc})"><rect x="${-w / 2}" y="${-tam * 0.94}" width="${w}" height="${tam * 1.88}" rx="${tam * 0.94}" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/><text y="${tam * 0.36}" text-anchor="middle" font-size="${tam}" fill="${C.contorno}">${txt}</text></g>`; }
const X = (x, y, r, a) => a > 0 ? `<g opacity="${Math.min(1, a)}" transform="translate(${x} ${y})"><circle r="${r * a}" fill="none" stroke="${C.vermelho}" stroke-width="14"/><line x1="${-0.7 * r * a}" y1="${0.7 * r * a}" x2="${0.7 * r * a}" y2="${-0.7 * r * a}" stroke="${C.vermelho}" stroke-width="14"/></g>` : "";

// ---------- peças deste vídeo ----------
function bateria(x, y, w, h, cor, nivel = 1, txt = "") {
  return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${Math.min(14, h / 4)}" fill="#1C2340" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="${-w / 2 + 6}" y="${-h / 2 + 6}" width="${(w - 12) * nivel}" height="${h - 12}" rx="${Math.min(10, h / 5)}" fill="${cor}"/>
    <rect x="${w / 2}" y="${-h / 4}" width="${Math.max(8, h * 0.18)}" height="${h / 2}" fill="${C.contorno}"/>
    ${txt ? `<text y="${Math.min(h * 0.3, 16)}" text-anchor="middle" font-size="${Math.min(46, h * 0.7)}" fill="${C.contorno}">${txt}</text>` : ""}</g>`;
}
function blocoMotor(x, y, s, t) { // motor a gasolina
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-85" y="-60" width="170" height="120" rx="14" fill="${CINZA}" stroke="${C.contorno}" stroke-width="7"/>
    <rect x="-60" y="-90" width="30" height="34" fill="#5B6480" stroke="${C.contorno}" stroke-width="5" transform="translate(0 ${4 * onda(t, 4)})"/>
    <rect x="-10" y="-90" width="30" height="34" fill="#5B6480" stroke="${C.contorno}" stroke-width="5" transform="translate(0 ${-4 * onda(t, 4)})"/>
    <rect x="40" y="-90" width="30" height="34" fill="#5B6480" stroke="${C.contorno}" stroke-width="5" transform="translate(0 ${4 * onda(t, 4)})"/>
    <text y="18" text-anchor="middle" font-size="46" fill="${C.contorno}">GAS</text></g>`;
}
function tanque(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-80" y="-50" width="160" height="100" rx="30" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="7"/>
    <rect x="50" y="-78" width="26" height="34" rx="6" fill="#5B6480" stroke="${C.contorno}" stroke-width="5"/><text y="14" text-anchor="middle" font-size="36" fill="#fff">TANK</text></g>`;
}
function garrafa(x, y, s, t) {
  if (s <= 0) return "";
  const nivel = 8 * onda(t, 0.8);
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="-128" width="32" height="22" rx="5" fill="${AZUL}" stroke="${C.contorno}" stroke-width="5"/>
    <path d="M-14,-106 L14,-106 L30,-76 L30,100 Q30,114 16,114 L-16,114 Q-30,114 -30,100 L-30,-76 Z" fill="#D6F1FF" fill-opacity="0.35" stroke="${C.contorno}" stroke-width="6"/>
    <path d="M-25,${-40 + nivel} Q0,${-48 - nivel} 25,${-40 + nivel} L25,100 Q25,108 14,108 L-14,108 Q-25,108 -25,100 Z" fill="${AZUL}" opacity="0.85"/></g>`;
}
function banheira(x, y, s, t) {
  if (s <= 0) return "";
  let ondas = "";
  for (let i = 0; i < 5; i++) ondas += `<path d="M${-210 + i * 84},-58 q21,${-12 + 6 * onda(t, 1, i)} 42,0 t42,0" fill="none" stroke="#fff" stroke-width="5" opacity="0.7"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-250,-70 L250,-70 L230,60 Q220,110 160,110 L-160,110 Q-220,110 -230,60 Z" fill="#E8ECF4" stroke="${C.contorno}" stroke-width="8"/>
    <path d="M-234,-56 L234,-56 L218,50 Q210,92 160,92 L-160,92 Q-210,92 -218,50 Z" fill="${AZUL}" opacity="0.9"/>${ondas}
    <rect x="-180" y="108" width="24" height="40" rx="8" fill="${CINZA}" stroke="${C.contorno}" stroke-width="5"/><rect x="156" y="108" width="24" height="40" rx="8" fill="${CINZA}" stroke="${C.contorno}" stroke-width="5"/>
    <path d="M200,-70 L200,-150 Q200,-180 170,-180 L140,-180" fill="none" stroke="${CINZA}" stroke-width="16" stroke-linecap="round"/></g>`;
}
function bomba(x, y, s, cor = C.vermelho) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-110" width="120" height="200" rx="16" fill="${cor}" stroke="${C.contorno}" stroke-width="8"/>
    <rect x="-38" y="-86" width="76" height="56" rx="8" fill="#D6F1FF" stroke="${C.contorno}" stroke-width="6"/><rect x="-80" y="90" width="160" height="22" rx="8" fill="#5B6480" stroke="${C.contorno}" stroke-width="6"/>
    <path d="M60,-60 Q110,-60 105,0 L100,60" fill="none" stroke="${C.contorno}" stroke-width="10"/><rect x="88" y="52" width="26" height="40" rx="6" fill="#2E2E36"/></g>`;
}
function tomada(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-55" y="-50" width="110" height="90" rx="20" fill="#E8ECF4" stroke="${C.contorno}" stroke-width="8"/>
    <rect x="-32" y="-90" width="16" height="44" fill="${CINZA}" stroke="${C.contorno}" stroke-width="5"/><rect x="16" y="-90" width="16" height="44" fill="${CINZA}" stroke="${C.contorno}" stroke-width="5"/>
    <path d="M0,40 Q0,90 60,100" fill="none" stroke="${C.contorno}" stroke-width="12"/></g>`;
}
function raio(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M20,-120 L-60,15 L-5,15 L-30,120 L60,-25 L5,-25 L35,-120 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="9" stroke-linejoin="round"/></g>`;
}
function gota(x, y, s, cor = C.laranja) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,-40 Q30,0 22,18 Q12,38 0,38 Q-12,38 -22,18 Q-30,0 0,-40 Z" fill="${cor}" stroke="${C.contorno}" stroke-width="5"/></g>`;
}
function velocimetro(x, y, s, frac) {
  const a = -180 + 180 * frac, r = 110;
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M${-r},0 A${r},${r} 0 0 1 ${r},0 Z" fill="#1C2340" stroke="${C.contorno}" stroke-width="8"/>
    <path d="M${-r + 18},0 A${r - 18},${r - 18} 0 0 1 ${-(r - 18) * Math.cos(Math.PI / 3)},${-(r - 18) * Math.sin(Math.PI / 3)}" fill="none" stroke="${VERDE}" stroke-width="12"/>
    <line x1="0" y1="0" x2="${(r - 22) * Math.cos(a * Math.PI / 180)}" y2="${(r - 22) * Math.sin(a * Math.PI / 180)}" stroke="${C.amarelo}" stroke-width="9" stroke-linecap="round"/><circle r="14" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5"/></g>`;
}
function pedal(x, y, s, aperto) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><line x1="0" y1="-150" x2="0" y2="${-30 + 30 * aperto}" stroke="#5B6480" stroke-width="22" stroke-linecap="round"/>
    <g transform="translate(0 ${30 * aperto}) rotate(${-10 + 14 * aperto})"><rect x="-80" y="-40" width="160" height="80" rx="18" fill="#2E2E36" stroke="${C.contorno}" stroke-width="7"/>
    ${[-50, -25, 0, 25, 50].map(v => `<line x1="${v}" y1="-26" x2="${v}" y2="26" stroke="#5B6480" stroke-width="7"/>`).join("")}</g></g>`;
}
function casinha(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110,-10 L0,-110 L110,-10 Z" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
    <rect x="-85" y="-12" width="170" height="120" fill="#FFE3B3" stroke="${C.contorno}" stroke-width="8"/><rect x="-25" y="40" width="50" height="68" fill="#8A4E2B" stroke="${C.contorno}" stroke-width="6"/></g>`;
}
// setas de energia tracejadas andando de (x1,y1) para (x2,y2)
function fluxo(x1, y1, x2, y2, t, a, cor = C.amarelo) {
  if (a <= 0) return "";
  return `<path d="M${x1},${y1} Q${(x1 + x2) / 2},${Math.min(y1, y2) - 70} ${x2},${y2}" fill="none" stroke="${cor}" stroke-width="12" stroke-linecap="round" stroke-dasharray="22 22" stroke-dashoffset="${-t * 120}" opacity="${Math.min(1, a)}"/>`;
}
const rotulo = (txt, x, y, e, cor) => pill(txt, x, y, e, cor, 38);

// ---------- fases ----------
function faseDois(t, v) { // 0 → "Look"
  if (v <= 0) return "";
  const anda = suave(prog(t, T.creep, T.creep + 2.2)), dx = 120 * anda, roda = (t - T.creep) * 160 * (t > T.creep && t < T.creep + 2.2 ? 1 : 0);
  const ha = pop(t, T.hybrid - 0.15), ea = pop(t, T.electric - 0.15), q = t > T.so;
  const tit = t < T.both ? faixa("HYBRID VS ELECTRIC", pop(t, 0.05), { y: 170, cor: C.azul }) : t < T.many ? faixa("BOTH HAVE A MOTOR", pop(t, T.both), { y: 170, cor: C.roxo })
    : !q ? faixa("NO GAS BURNED", pop(t, T.without), { y: 170, cor: C.verde }) : faixa("SO WHAT'S DIFFERENT?", pop(t, T.so), { y: 170, cor: C.laranja });
  const apaga = q ? 1 - 0.45 * prog(t, T.so, T.so + 0.3) : 1;
  const carro = (y, cor, e, txt, ct) => e > 0 ? `<g opacity="${apaga}"><g transform="translate(${-60 + dx} 0)">${seda(540, y + 2 * onda(t, 2), 1.6 * e, cor, roda)}
      ${motorIcone(540, y - 130, 0.33 * pop(t, T.motor - 0.15) , t * (t > T.creep ? 400 : 120))}</g>${rotulo(txt, 480 + dx, y + 60, e, ct)}</g>` : "";
  return `<g opacity="${v}">${tit}
    <line x1="60" y1="680" x2="1020" y2="680" stroke="#fff" stroke-width="5" stroke-dasharray="40 30" opacity="0.35"/>
    ${carro(600, "#3A4664", ha, "HYBRID", AZUL)}${carro(1020, "#2F5B4A", ea, "ELECTRIC", VERDE)}
    ${t > T.drop - 0.2 ? `<g opacity="${apaga}">${bomba(930, 860, 0.6 * pop(t, T.drop - 0.2))}${pill("0", 930, 770, pop(t, T.gas - 0.1), C.amarelo, 48)}</g>` : ""}
    ${q ? `<text x="540" y="${930 + 10 * onda(t, 1.4)}" text-anchor="middle" font-size="${300 * pop(t, T.so + 0.1)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="12" paint-order="stroke">?</text>` : ""}</g>`;
}
function fasePlug(t, v) { // "Look" → "The electric car's"
  if (v <= 0) return "";
  const e = pop(t, T.look - 0.1), b = pop(t, T.battery - 0.15), w = pop(t, T.water - 0.15);
  const tit = t < T.hybrid2 ? faixa("LOOK FOR THE PLUG", pop(t, T.look), { y: 170, cor: C.azul }) : t < T.battery ? faixa("HYBRID: NO PLUG", pop(t, T.hybrid2), { y: 170, cor: C.vermelho })
    : faixa("TINY BATTERY", pop(t, T.battery), { y: 170, cor: C.azul });
  return `<g opacity="${v}">${tit}
    ${e > 0 ? seda(540 + 4 * onda(t, 0.5), 760, 2.1 * e, "#3A4664", 0) : ""}${rotulo("HYBRID", 540, 830, e, AZUL)}
    ${t > T.plug - 0.2 ? `<g transform="translate(0 ${5 * onda(t, 1)})">${tomada(860, 380, 0.8 * pop(t, T.plug - 0.2))}${X(860, 370, 95, prog(t, T.doesnt, T.doesnt + 0.3))}</g>` : ""}
    ${b > 0 ? `<g transform="translate(700 700) scale(${b * (1 + 0.06 * onda(t, 1.5))})">${bateria(0, 0, 70, 40, VERDE, 0.9)}</g>
      <circle cx="700" cy="700" r="${60 * b}" fill="none" stroke="${C.amarelo}" stroke-width="7" opacity="${0.8 * prog(t, T.tiny, T.tiny + 0.2)}"/>` : ""}
    ${pill("~1 kWh", 700, 1000, pop(t, T.one - 0.1), C.amarelo, 54)}
    ${garrafa(300, 1060, 1.0 * w, t)}${rotulo("WATER BOTTLE", 300, 1230, pop(t, T.bottle - 0.1), "#E8ECF4")}</g>`;
}
function faseEV(t, v) { // "The electric car's" → "So where"
  if (v <= 0) return "";
  const e = pop(t, T.electric3 - 0.15), b = suave(prog(t, T.battery2 - 0.1, T.battery2 + 0.6)), bt = pop(t, T.bathtub - 0.2) * some(t, T.no - 0.35);
  const tit = t < T.no ? faixa("EV: HUGE BATTERY", pop(t, T.electric3), { y: 170, cor: C.verde }) : faixa("NO ENGINE, NO GAS TANK", pop(t, T.no), { y: 170, cor: C.vermelho });
  const ency = 760;
  return `<g opacity="${v}">${tit}
    ${e > 0 ? `${seda(540 + 4 * onda(t, 0.5), ency, 2.1 * e, "#2F5B4A", 0)}` : ""}
    ${b > 0 ? bateria(535, ency - 108, 470 * b, 44, VERDE, 0.85 + 0.1 * onda(t, 0.7)) : ""}
    ${rotulo("ELECTRIC", 540, ency + 62, e, VERDE)}
    ${pill("60–100 kWh", 540, 360, pop(t, T.sixty - 0.1), C.amarelo, 54)}
    ${garrafa(170, 1020, 0.6 * bt, t)}${banheira(620, 1050, 1.15 * bt, t)}
    ${rotulo("~1 kWh", 170, 1210, bt, "#E8ECF4")}${rotulo("60–100 kWh", 620, 1210, bt, VERDE)}
    ${t > T.no - 0.2 ? `<g>${blocoMotor(290, 1030, 1.35 * pop(t, T.engine - 0.25), t)}${X(290, 1020, 165, prog(t, T.engine + 0.1, T.engine + 0.4))}
      ${tanque(790, 1030, 1.35 * pop(t, T.tank - 0.25))}${X(790, 1030, 165, prog(t, T.tank + 0.1, T.tank + 0.4))}</g>` : ""}</g>`;
}
function faseGas(t, v) { // "So where" → "Here's"
  if (v <= 0) return "";
  const g = pop(t, T.gasoline - 0.15), m = pop(t, T.motor3 - 0.15), sp = pop(t, T.low - 0.15), up = prog(t, T.speed, T.speed + 0.6), w = pop(t, T.wastes - 0.1);
  const tit = t < T.gasoline ? faixa("WHERE'S THE ENERGY?", pop(t, T.so2), { y: 170, cor: C.roxo }) : t < T.helps ? faixa("GAS DOES THE WORK", pop(t, T.gasoline), { y: 170, cor: C.laranja })
    : faixa("THE MOTOR HELPS", pop(t, T.helps), { y: 170, cor: C.azul });
  let gotas = "";
  for (let i = 0; i < 4; i++) { const u = ((t - T.gasoline) * 0.9 + i / 4) % 1; if (t > T.gasoline) gotas += gota(250 + 160 * u, 520 + 60 * Math.sin(u * Math.PI) * -1 + 40 * u, 0.6, C.laranja); }
  const q = t < T.gasoline ? `<text x="540" y="${720 + 10 * onda(t, 1.4)}" text-anchor="middle" font-size="${260 * pop(t, T.where)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="12" paint-order="stroke">?</text>` : "";
  let desperdicio = "";
  if (t > T.wastes) for (let i = 0; i < 3; i++) { const u = ((t - T.wastes) * 0.8 + i / 3) % 1; desperdicio += `<g opacity="${1 - u}">${gota(250 + 40 * i - 40, 1060 + 160 * u, 0.55, C.laranja)}</g>`; }
  return `<g opacity="${v}">${tit}${q}
    ${g > 0 ? bomba(180, 560, 0.85 * g) : ""}${gotas}
    ${g > 0 ? blocoMotor(540, 600, 1.7 * g, t) : ""}${rotulo("GAS ENGINE", 540, 790, g, C.laranja)}
    ${m > 0 ? motorIcone(860 + 6 * onda(t, 2), 600, 0.55 * m, t * 400) : ""}${rotulo("MOTOR", 860, 730, m, AZUL)}
    ${m > 0 ? `<path d="M${770 - 10 * onda(t, 2)},600 L700,600" stroke="${C.amarelo}" stroke-width="16" stroke-linecap="round" opacity="${m}"/><path d="M700,575 L668,600 L700,625 Z" fill="${C.amarelo}" opacity="${Math.min(1, m)}"/>` : ""}
    ${sp > 0 ? `${velocimetro(540, 1020, 1.1 * sp, 0.12 + 0.55 * suave(up))}` : ""}${rotulo(t < T.speed ? "LOW SPEED" : "SPEEDING UP", 540, 1120, sp, "#E8ECF4")}
    ${desperdicio}${pill("ENGINES WASTE MOST HERE", 540, 1230, w, C.vermelho, 34)}</g>`;
}
function faseRegen(t, v) { // "Here's" → "And a plug-in"
  if (v <= 0) return "";
  const p = pop(t, T.hit - 0.15), ap = suave(prog(t, T.brakes - 0.1, T.brakes + 0.25)), gen = pop(t, T.generator - 0.15), fl = prog(t, T.turning - 0.1, T.turning + 0.3);
  const tit = t < T.hit ? faixa("THE TRICK THEY SHARE", pop(t, T.heres), { y: 170, cor: C.roxo }) : t < T.regenerative ? faixa(t < T.generator ? "HIT THE BRAKES" : "MOTOR → GENERATOR", t < T.generator ? pop(t, T.hit) : pop(t, T.generator), { y: 170, cor: t < T.generator ? C.vermelho : C.azul })
    : faixa("REGENERATIVE BRAKING", pop(t, T.regenerative), { y: 170, cor: C.verde });
  const roda = (t - T.heres) * 260 * (1 - ap * 0.85);
  const c = (x, cor, txt, ct) => `${seda(x, 520, 0.95, cor, roda)}${rotulo(txt, x, 575, 1, ct)}
     ${bateria(x - 10, 470, 120 * (txt === "HYBRID" ? 0.45 : 1), 30, VERDE, 0.4 + 0.5 * prog(t, T.turning, T.braking + 0.8))}
     ${fluxo(x - 122, 486, x - 10, 470, t, fl)}${fluxo(x + 122, 486, x - 10, 470, t, fl)}`;
  const ent = pop(t, T.heres - 0.1);
  return `<g opacity="${v}">${tit}
    ${ent > 0 ? `<g transform="translate(0 ${30 * (1 - ent)})" opacity="${Math.min(1, ent)}">${c(280, "#3A4664", "HYBRID", AZUL)}${c(800, "#2F5B4A", "ELECTRIC", VERDE)}</g>` : ""}
    ${p > 0 ? pedal(250, 1000, 1.1 * p, ap) : ""}${rotulo("BRAKE", 250, 1170, p, C.vermelho)}
    ${gen > 0 ? `${motorIcone(760, 960, 0.6 * gen, -(t - T.generator) * 300)}${raio(900, 900, 0.45 * gen)}` : ""}${rotulo("GENERATOR", 760, 1170, gen, C.amarelo)}
    ${fluxo(320, 980, 640, 960, t, prog(t, T.turning, T.turning + 0.3))}
    ${pill("SPEED → ELECTRICITY", 540, 780, pop(t, T.turning + 0.4), "#E8ECF4", 40)}</g>`;
}
function fasePHEV(t, v) { // "And a plug-in" → "Same"
  if (v <= 0) return "";
  const m = pop(t, T.plugin - 0.15), mid = prog(t, T.middle - 0.1, T.middle + 0.3), bb = pop(t, T.bigger - 0.15), h = pop(t, T.home - 0.2), r = pop(t, T.twenty - 0.2);
  const tit = t < T.middle ? faixa("PLUG-IN HYBRID?", pop(t, T.plugin), { y: 170, cor: C.roxo }) : t < T.twenty ? faixa("RIGHT IN THE MIDDLE", pop(t, T.middle), { y: 170, cor: C.roxo })
    : faixa("20–40 ELECTRIC MILES", pop(t, T.twenty), { y: 170, cor: C.verde });
  const lado = 1 - 0.6 * mid;
  // estrada: elétrico até 40 mi, depois motor
  const ex = 140 + 560 * suave(prog(t, T.twenty, T.miles + 0.4)), gx = 700 + 240 * suave(prog(t, T.engine4 - 0.1, T.takes + 0.6));
  const carX = t < T.engine4 ? ex : gx;
  return `<g opacity="${v}">${tit}
    <g opacity="${lado}">${seda(150 - 30 * mid, 470, 0.55 * m, "#3A4664", 0)}${rotulo("HYBRID", 150 - 30 * mid, 520, m * 0.8, AZUL)}${seda(930 + 30 * mid, 470, 0.55 * m, "#2F5B4A", 0)}${rotulo("ELECTRIC", 930 + 30 * mid, 520, m * 0.8, VERDE)}</g>
    ${seda(540, 520 + 4 * onda(t, 1), 0.85 * pop(t, T.plugin + 0.1) * (1 + 0.15 * mid), "#4B3C78", 0)}${rotulo("PLUG-IN HYBRID", 540, 590, pop(t, T.plugin + 0.1), ROXO)}
    ${bb > 0 ? `<g transform="translate(600 700) scale(${bb})">${bateria(0, 0, 200, 56, VERDE, 0.7 + 0.25 * prog(t, T.charge, T.home + 0.8), "")}</g>` : ""}${rotulo("BIGGER BATTERY", 600, 820, bb, "#E8ECF4")}
    ${h > 0 ? `${casinha(150, 740, 0.8 * h)}${tomada(300, 730, 0.5 * h)}<path d="M330,760 Q420,770 495,705" fill="none" stroke="${C.contorno}" stroke-width="10" opacity="${Math.min(1, h)}"/>` : ""}
    ${r > 0 ? `<g opacity="${Math.min(1, r)}"><rect x="100" y="1030" width="880" height="90" rx="20" fill="#2E2E36" stroke="${C.contorno}" stroke-width="6"/>
      <rect x="112" y="1042" width="${588 * suave(prog(t, T.twenty, T.miles + 0.4))}" height="66" rx="14" fill="${VERDE}" opacity="0.75"/>
      <rect x="700" y="1042" width="${268 * suave(prog(t, T.engine4 - 0.1, T.takes + 0.6))}" height="66" rx="14" fill="${C.laranja}" opacity="0.75"/>
      <line x1="700" y1="1020" x2="700" y2="1130" stroke="#fff" stroke-width="6" stroke-dasharray="12 10"/>
      ${seda(carX, 1035, 0.42, "#4B3C78", (t - T.twenty) * 300)}
      <text x="400" y="1190" text-anchor="middle" font-size="40" fill="#fff">⚡ ELECTRIC</text>
      ${t > T.engine4 - 0.1 ? `<text x="840" y="1190" text-anchor="middle" font-size="40" fill="#fff" opacity="${prog(t, T.engine4 - 0.1, T.engine4 + 0.2)}">GAS ENGINE</text>` : ""}</g>` : ""}
    ${pill("20–40 MI", 700, 960, pop(t, T.forty - 0.1), C.amarelo, 42)}</g>`;
}
function faseFim(t, v) {
  if (v <= 0) return "";
  const y = 760, b = i => 6 * onda(t, 1.2, i), d = pop(t, T.different2 - 0.2);
  return `<g opacity="${v}">${faixa(t < T.different2 ? "SAME MOTOR..." : "...DIFFERENT ENERGY", t < T.different2 ? pop(t, T.same) : pop(t, T.different2), { y: 170, cor: C.roxo })}
    ${motorIcone(540, 420 + b(3), 0.6 * pop(t, T.same), t * 300)}
    ${seda(200, y + b(0), 0.7, "#3A4664", 0)}${seda(540, y + b(1), 0.7, "#4B3C78", 0)}${seda(880, y + b(2), 0.7, "#2F5B4A", 0)}
    ${bomba(200, 930, 0.6 * d)}${`<g>${bomba(470, 930, 0.45 * d, C.azul)}${tomada(610, 930, 0.5 * d)}</g>`}${tomada(880, 930, 0.7 * d)}
    ${rotulo("HYBRID", 200, 1080, pop(t, T.same + 0.1), AZUL)}${rotulo("PLUG-IN", 540, 1080, pop(t, T.same + 0.25), ROXO)}${rotulo("ELECTRIC", 880, 1080, pop(t, T.same + 0.4), VERDE)}
    <text x="540" y="${1240 + 8 * onda(t, 1.5)}" text-anchor="middle" font-size="${150 * pop(t, T.which)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="9" paint-order="stroke">?</text></g>`;
}
function lousaFundo() {
  const giz = 'stroke="#FFFFFF" fill="none" stroke-width="3" opacity="0.18"';
  const tx = (x, y, s, txt, r = 0) => `<text x="${x}" y="${y}" font-size="${s}" fill="#FFFFFF" opacity="0.18" transform="rotate(${r} ${x} ${y})" font-family="DejaVu Serif" font-style="italic" font-weight="400">${txt}</text>`;
  return `<rect width="1080" height="1920" fill="#101016"/>
  <g ${giz}>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${300 + i * 110}" x2="1080" y2="${300 + i * 110}" opacity="0.4"/>`).join("")}
  <circle cx="950" cy="1500" r="70"/><circle cx="950" cy="1500" r="26"/><path d="M60,1420 h120 v-60 h90 v60 h120"/><path d="M60,360 q60,-80 120,0 t120,0"/></g>
  ${tx(560, 1760, 46, "1 kWh vs 60–100 kWh", -4)}${tx(70, 1780, 42, "P = V × I", 3)}`;
}
function render(t) {
  desenhar(cena(lousaFundo() + faseDois(t, 1 - prog(t, T.look - 0.15, T.look + 0.15)) + fasePlug(t, vis(t, T.look, T.electric3 - 0.1)) + faseEV(t, vis(t, T.electric3 - 0.1, T.so2)) +
    faseGas(t, vis(t, T.so2, T.heres)) + faseRegen(t, vis(t, T.heres, T.and)) + fasePHEV(t, vis(t, T.and, T.same)) + faseFim(t, prog(t, T.same - 0.15, T.same + 0.15))));
}
