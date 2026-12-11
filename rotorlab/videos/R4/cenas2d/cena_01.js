// R4: humanoides nas fábricas? Meio verdade. Cena única; tempos presos às palavras (palavras.js).
// Robôs, carros e braços genéricos (sem logotipo, sem copiar o Figure 02 nem o AEON). Peças comuns em extras.js (vindas do R3).
const T = {};
for (const [k, p, n] of [["robot", "robot"], ["clocked", "clocked"], ["ten", "10"], ["five", "5"], ["so", "so"], ["hum", "humanoid"], ["already", "already"], ["half", "half"],
  ["in", "in", 3], ["south", "south"], ["bmw", "bmw"], ["put", "put"], ["assembly", "assembly"], ["its", "its"], ["job", "job"], ["grab", "grab"], ["sheet", "sheet"], ["fixture", "fixture"], ["welding", "welding"],
  ["for", "for"], ["year", "year"], ["n90", "90"], ["parts2", "parts", 2], ["n30", "30"], ["cars", "cars"],
  ["but", "but"], ["catch", "catch"], ["thats", "thats"], ["narrow", "narrow"], ["and", "and", 2], ["bmw2", "bmw", 2], ["slower", "slower"], ["human", "human"],
  ["this", "this"], ["started", "started"], ["pilot", "pilot"], ["germany", "germany"], ["hum2", "humanoid", 2], ["wheels", "wheels"], ["battery", "battery"],
  ["why", "why"], ["robot2", "robot", 2], ["arm", "arm"], ["job2", "job", 2], ["hum3", "humanoid", 3], ["balance", "balance"], ["see", "see"], ["grip", "grip"], ["experts", "experts"], ["simpler", "simpler"], ["less", "less"],
  ["so3", "so", 3], ["real3", "real", 3], ["but2", "but", 2], ["pilots", "pilots"], ["not", "not"], ["yet", "yet"], ["which", "which"], ["first", "first"]]) T[k] = cueW(p, n || 1);

const CHAO = 1150;
const chao = (a = 1) => `<rect x="60" y="${CHAO}" width="960" height="14" rx="7" fill="#FFFFFF" opacity="${0.5 * a}"/>`;
function chapa(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-55,-26 L50,-30 L60,24 L-48,28 Z" fill="#B8C2D3" stroke="${C.contorno}" stroke-width="6" stroke-linejoin="round"/><circle cx="-28" cy="0" r="7" fill="#101016"/><circle cx="30" cy="-2" r="7" fill="#101016"/></g>`;
}
function relogioPonto(x, y, t) {
  const a = t * 40;
  return `<g transform="translate(${x} ${y})"><rect x="-110" y="-150" width="220" height="300" rx="20" fill="#5B6480" stroke="${C.contorno}" stroke-width="8"/>
    <circle cy="-60" r="70" fill="#FFF6E0" stroke="${C.contorno}" stroke-width="7"/><line y2="-50" transform="translate(0 -60) rotate(${a})" stroke="${C.contorno}" stroke-width="8" stroke-linecap="round"/><line y2="-35" transform="translate(0 -60) rotate(${a / 12 + 90})" stroke="${C.vermelho}" stroke-width="8" stroke-linecap="round"/>
    <rect x="-60" y="40" width="120" height="70" rx="8" fill="#101016" stroke="${C.contorno}" stroke-width="6"/></g>`;
}
// robô sobre rodas (base em vez de pernas): origem no chão
function roboRodas(x, y, s, t, o = {}) {
  const r = (dx) => `<g transform="translate(${dx} -32) rotate(${t * 300})"><circle r="32" fill="#2E2E36" stroke="${C.contorno}" stroke-width="6"/><line x1="-20" x2="20" stroke="#C9C9D1" stroke-width="6"/></g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-30" y="-215" width="60" height="140" fill="#5B6480" stroke="${C.contorno}" stroke-width="8"/>
    <rect x="-120" y="-90" width="240" height="56" rx="20" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="8"/>${r(-80)}${r(80)}
    ${robo({ x: 0, y: 0, s: 1, t, pernas: false, ...o })}</g>`;
}

// ---------- fases ----------
function faseRelogio(t, v) {
  if (v <= 0) return "";
  const ent = suave(prog(t, 0, T.clocked - 0.1)), x = -150 + 520 * ent, bate = prog(t, T.clocked - 0.2, T.clocked + 0.2);
  const cart = t > T.clocked - 0.2 ? `<g transform="translate(${790 - 40 * Math.sin(Math.PI * bate)} ${800})"><rect x="-26" y="-60" width="52" height="96" rx="6" fill="#fff" stroke="${C.contorno}" stroke-width="5"/><text y="0" text-anchor="middle" font-size="22" fill="${C.contorno}">IN</text></g>` : "";
  const andando = t < T.clocked - 0.1;
  return `<g opacity="${v}">${t < T.ten ? faixa("CLOCKING IN", pop(t, 0.05), { y: 170, cor: C.azul }) : faixa("10-HOUR SHIFT", pop(t, T.ten), { y: 170, cor: C.verde })}
    ${chao()}${relogioPonto(790, 790, t)}${cart}
    ${robo({ x, y: CHAO - (andando ? 10 * Math.abs(onda(t, 2)) : 0), s: 1.05, t, bE: 12 + (andando ? 15 * onda(t, 2) : 0), maoD: t > T.clocked - 0.5 ? [(800 - 40 * Math.sin(Math.PI * bate) - x) / 1.05, (790 - CHAO) / 1.05] : null, bD: andando ? 12 - 15 * onda(t, 2) : 12, olhar: 8, pisc: pisca(t, [2.9, 4.4]) })}
    ${pill("5 DAYS A WEEK", 540, 1250, pop(t, T.five), C.amarelo, 46)}</g>`;
}
function faseMito(t, v) {
  if (v <= 0) return "";
  const giro = t < T.half ? Math.floor((t - T.so) / 0.45) % 2 : -1;
  return `<g opacity="${v}">${faixa("MYTH OR FACT?", pop(t, T.so), { y: 170, cor: C.roxo })}
    ${chao()}${robo({ x: 240, y: CHAO, s: 0.82, t, bE: 14, bD: 14 + 6 * onda(t, 1), olhar: 12, pisc: pisca(t, [8.2]) })}
    ${giro === 0 ? carimbo("MYTH", 700, 820, pop(t, T.hum), { cor: C.vermelho, tam: 100 }) : giro === 1 ? carimbo("FACT", 700, 820, 1, { cor: C.verde, ang: 10, tam: 100 }) : ""}
    ${giro === -1 ? carimbo("HALF TRUE", 680, 800, pop(t, T.half), { cor: C.amarelo, tam: 96, ang: -8 }) : ""}
    ${giro === -1 ? `<g opacity="${prog(t, T.half + 0.2, T.half + 0.5)}"><rect x="420" y="960" width="200" height="40" rx="10" fill="${C.verde}"/><rect x="620" y="960" width="200" height="40" rx="10" fill="#555"/></g>` : ""}</g>`;
}
function faseLinha(t, v) {
  if (v <= 0) return "";
  const RX = 300, RS = 1, bin = [520, 905], fix = [610, 690];
  // ciclo de carga: bin -> fixture, a chapa fica, solda, sai para a direita
  const c0 = T.grab, cic = 1.7, k = t > c0 ? (t - c0) / cic : -1, f = k - Math.floor(k);
  let mao = null, naMao = false, noGab = 0;
  if (k >= 0) {
    if (f < 0.25) { const u = suave(f / 0.25); mao = [fix[0] + (bin[0] - fix[0]) * u, fix[1] + 10 + (bin[1] - fix[1] - 10) * u]; }
    else if (f < 0.6) { const u = suave((f - 0.25) / 0.35); mao = [bin[0] + (fix[0] - bin[0]) * u, bin[1] + (fix[1] + 10 - bin[1]) * u - 60 * Math.sin(Math.PI * u)]; naMao = true; }
    else { mao = [fix[0] - 20 * suave((f - 0.6) / 0.4), fix[1] + 30 + 20 * suave((f - 0.6) / 0.4)]; noGab = f; }
  }
  const sold = t > T.welding - 0.3;
  const tipBraco = [fix[0] + 60 + 30 * onda(t, 1.2), fix[1] - 40 + 15 * onda(t, 2)];
  let carros = ""; for (let i = 0; i < 3; i++) carros += seda(((t * 150 + i * 420) % 1260) - 180, 380, 0.62, [C.vermelho, C.azulClaro, "#E8ECF4"][i], t * 200);
  const tit = t < T.assembly ? faixa("SOUTH CAROLINA", pop(t, T.south - 0.2), { y: 170, cor: C.azul }) : t < T.its ? faixa("REAL ASSEMBLY LINE", pop(t, T.assembly), { y: 170, cor: C.verde }) : faixa("ONE JOB", pop(t, T.its), { y: 170, cor: C.laranja });
  return `<g opacity="${v}">${tit}
    <g opacity="${prog(t, T.put, T.assembly)}">${esteira(420, t * 150, "#3A4058")}${carros}</g>
    ${chao()}
    <rect x="${fix[0] - 80}" y="${fix[1] + 40}" width="170" height="26" rx="6" fill="#8D97A8" stroke="${C.contorno}" stroke-width="6"/><rect x="${fix[0] - 10}" y="${fix[1] + 66}" width="30" height="${CHAO - fix[1] - 66}" fill="#5B6480" stroke="${C.contorno}" stroke-width="6"/>
    <path d="M${fix[0] - 80},${fix[1] + 40} v-26 M${fix[0] + 90},${fix[1] + 40} v-26" stroke="${C.contorno}" stroke-width="10"/>
    ${noGab ? chapa(fix[0] + (noGab > 0.85 ? 400 * (noGab - 0.85) / 0.15 : 0), fix[1] + 18, 0.9) : ""}
    ${sold ? `<g opacity="${prog(t, T.welding - 0.3, T.welding)}">${bracoGigante(960, CHAO, tipBraco[0], tipBraco[1], 1)}${noGab && noGab < 0.85 ? faisca(fix[0] + 40, fix[1] + 10, (noGab - 0.6) / 0.25) : ""}</g>` : ""}
    <path d="M440,905 h170 l-14,105 h-142 Z" fill="#2F6F8F" stroke="${C.contorno}" stroke-width="7"/><path d="M465,1010 V${CHAO} M585,1010 V${CHAO}" stroke="#5B6480" stroke-width="14"/>
    ${chapa(500, 900, 0.8, -6)}${chapa(540, 892, 0.8, 4)}
    ${robo({ x: RX, y: CHAO, s: RS, t, maoD: mao ? [(mao[0] - RX) / RS, (mao[1] - CHAO) / RS] : null, bE: 14 + 4 * onda(t, 0.7), bD: 14, olhar: mao ? 12 : 4 * onda(t, 0.5), pisc: pisca(t, [12.5, 14.4]) })}
    ${naMao ? chapa(mao[0], mao[1] - 8, 0.85, 8 * onda(t, 2)) : ""}
    ${t < T.welding ? pill("SHEET METAL", 540, 1250, pop(t, T.sheet)) : pill("WELDING ROBOTS", 540, 1250, pop(t, T.welding), C.laranja)}</g>`;
}
function faseContador(t, v) {
  if (v <= 0) return "";
  const n1 = Math.round(90000 * suave(prog(t, T.n90 - 0.4, T.parts2))), n2 = Math.round(30000 * suave(prog(t, T.n30 - 0.3, T.cars)));
  const fl = Math.floor(Math.max(0, t - T.year) / 0.35), meses = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV"];
  const num = (txt, y, a) => `<text x="540" y="${y}" text-anchor="middle" font-size="150" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="14" paint-order="stroke" opacity="${a}">${txt}</text>`;
  return `<g opacity="${v}">${faixa("MOST OF A YEAR", pop(t, T.for), { y: 170, cor: C.azul })}
    ${calendario(840, 430, "2025", meses[Math.min(10, fl)], pop(t, T.year - 0.2) * 0.9)}
    ${t > T.n90 - 0.4 ? num(n1.toLocaleString("en-US") + (n1 >= 90000 ? "+" : ""), 820, pop(t, T.n90 - 0.4)) : ""}
    ${t > T.n90 - 0.4 ? `<g transform="translate(540 900)">${chapa(-150, 0, 0.8 * pop(t, T.parts2 - 0.3), -8)}<text x="40" y="20" text-anchor="middle" font-size="56" fill="#fff" opacity="${pop(t, T.parts2 - 0.3)}">PARTS</text></g>` : ""}
    ${t > T.n30 - 0.3 ? num(n2.toLocaleString("en-US") + (n2 >= 30000 ? "+" : ""), 1090, pop(t, T.n30 - 0.3)) : ""}
    ${t > T.cars - 0.3 ? `<g opacity="${prog(t, T.cars - 0.3, T.cars)}">${seda(420 + 8 * onda(t, 1), 1225, 0.45, C.vermelho, t * 200)}<text x="640" y="1205" text-anchor="middle" font-size="56" fill="#fff">CARS</text></g>` : ""}</g>`;
}
function faseCatch(t, v) {
  if (v <= 0) return "";
  const corrida = t > T.and - 0.1;
  const tit = t < T.thats ? faixa("HERE'S THE CATCH", pop(t, T.but), { y: 170, cor: C.vermelho }) : t < T.and ? faixa("ONE NARROW TASK", pop(t, T.thats), { y: 170, cor: C.laranja }) : t < T.slower ? faixa("ROBOT VS HUMAN", pop(t, T.and), { y: 170, cor: C.azul }) : faixa("STILL SLOWER", pop(t, T.slower), { y: 170, cor: C.vermelho });
  if (!corrida) {
    const linhas = [["LOAD PARTS", true], ["WELD", false], ["INSPECT", false], ["FIX THINGS", false]];
    const lista = linhas.map(([txt, ok], i) => `<g opacity="${pop(t, T.thats + i * 0.18)}"><text x="210" y="${370 + i * 78}" font-size="52" fill="${ok ? "#fff" : "#888"}">${txt}</text><text x="830" y="${370 + i * 78}" font-size="56" fill="${ok ? C.verde : C.vermelho}">${ok ? "✓" : "✗"}</text></g>`).join("");
    return `<g opacity="${v}">${tit}<rect x="150" y="290" width="780" height="360" rx="20" fill="#2F7A5A" stroke="#9C5F30" stroke-width="16" opacity="${prog(t, T.catch - 0.2, T.catch + 0.1)}"/>${lista}
      ${chao()}${robo({ x: 540, y: CHAO, s: 0.78, t, bE: 14, bD: 14, olhar: 6 * onda(t, 0.6), feliz: t < T.thats, pisc: pisca(t, [27.0]) })}</g>`;
  }
  const u = Math.max(0, t - T.and), hx = Math.min(940, 150 + 210 * u), rx = Math.min(940, 150 + 120 * u), yh = 830, yr = 1210;
  const pista = y => `<line x1="80" y1="${y + 8}" x2="1000" y2="${y + 8}" stroke="#fff" stroke-width="6" stroke-dasharray="30 20" opacity="0.5"/>`;
  return `<g opacity="${v * prog(t, T.and - 0.1, T.and + 0.2)}">${tit}
    ${pista(yh)}${pista(yr)}<line x1="960" y1="420" x2="960" y2="1230" stroke="#fff" stroke-width="10" stroke-dasharray="20 14"/>
    <path d="M960,420 h90 v60 h-90 Z" fill="#fff" opacity="0.9"/>
    ${sombraPes(hx, yh, 0.44)}${personagem({ x: hx, y: yh - 642 * 0.44, s: 0.44, casaco: "#2A9D8F", cabelo: "#3B2A20", passo: hx < 940 ? 22 * onda(t, 2.6) : 0, bracoD: hx < 940 ? 20 + 15 * onda(t, 2.6) : 140, bracoE: hx < 940 ? 20 - 15 * onda(t, 2.6) : 140, boca: hx < 940 ? "sorriso" : "feliz" })}
    ${robo({ x: rx, y: yr - 6 * Math.abs(onda(t, 1.6)), s: 0.55, t, bE: 10 + 10 * onda(t, 1.6), bD: 10 - 10 * onda(t, 1.6), olhar: 10 })}
    ${pill("HUMAN", 170, 470, pop(t, T.human), C.verde, 40)}${pill("ROBOT", 170, 860, pop(t, T.and + 0.2), C.amarelo, 40)}</g>`;
}
function faseAlemanha(t, v) {
  if (v <= 0) return "";
  const fab = 1 - prog(t, T.hum2 - 0.3, T.hum2);
  const e = suave(prog(t, T.hum2 - 0.2, T.wheels + 0.2)), rx = -200 + 520 * e, bat = prog(t, T.battery - 0.1, T.battery + 0.6);
  let cel = ""; for (let i = 0; i < 12; i++) { const c = i % 6, l = Math.floor(i / 6), on = bat * 12 > i;
    cel += `<rect x="${645 + c * 56}" y="${960 + l * 80}" width="46" height="66" rx="8" fill="${on ? C.verde : "#3A4058"}" stroke="${C.contorno}" stroke-width="5"/>`; }
  return `<g opacity="${v}">${faixa("GERMANY, 2026", pop(t, T.this), { y: 170, cor: C.azul })}
    ${carimbo("PILOT", 800, 420, pop(t, T.pilot), { cor: C.amarelo, tam: 90, ang: -10 })}
    ${fab > 0 ? `<g opacity="${fab}" stroke="#fff" stroke-width="8" fill="none" stroke-linejoin="round"><path d="M160,${CHAO} V760 L300,660 V760 L440,660 V760 L580,660 V760 L720,660 V${CHAO}"/><rect x="380" y="920" width="140" height="230"/><path d="M800,${CHAO} V560 h70 V${CHAO}"/></g>` : ""}
    ${chao()}
    ${t > T.hum2 - 0.3 ? `<rect x="620" y="930" width="380" height="220" rx="18" fill="#1C2340" stroke="${C.contorno}" stroke-width="8" opacity="${prog(t, T.hum2 - 0.3, T.hum2)}"/>${t > T.hum2 ? cel : ""}
      ${roboRodas(rx, CHAO, 0.82, t, { bE: 18, bD: 18, olhar: 10, pisc: pisca(t, [37.4]) })}
      <rect x="${rx - 70}" y="${CHAO - 0.82 * 330}" width="140" height="80" rx="10" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="6"/><text x="${rx}" y="${CHAO - 0.82 * 330 + 55}" text-anchor="middle" font-size="40" fill="${C.contorno}">⚡</text>` : ""}
    ${pill(t < T.battery ? "ROLLS ON WHEELS" : "BATTERY PRODUCTION", 540, 1250, t < T.battery ? pop(t, T.wheels) : pop(t, T.battery), t < T.battery ? C.amarelo : C.verde, 44)}</g>`;
}
function faseCuidado(t, v) {
  if (v <= 0) return "";
  const a = prog(t, T.robot2 - 0.2, T.robot2 + 0.2), h = prog(t, T.hum3 - 0.2, T.hum3 + 0.2);
  const tip = [420 + 60 * onda(t, 0.8), 700 + 40 * onda(t, 1.6)];
  const balanca = t > T.balance ? 5 * onda(t, 1.3) : 0;
  const tit = t < T.experts ? faixa("WHY SO CAREFUL?", pop(t, T.why), { y: 170, cor: C.roxo }) : faixa("EXPERTS SAY", pop(t, T.experts), { y: 170, cor: C.azul });
  return `<g opacity="${v}">${tit}${chao()}
    ${a > 0 ? `<g opacity="${a}">${bracoGigante(230, CHAO, tip[0], tip[1], 1)}${chapa(tip[0], tip[1] + 34, 0.7)}</g>${pill(t < T.job2 ? "ROBOT ARM" : "ONE JOB", 260, 1250, t < T.job2 ? pop(t, T.arm) : pop(t, T.job2), C.amarelo, 40)}` : ""}
    ${h > 0 ? `<g opacity="${h}" transform="rotate(${balanca} 790 ${CHAO})">${robo({ x: 790, y: CHAO, s: 0.82, t, bE: 40 + 20 * onda(t, 1.3), bD: 40 - 20 * onda(t, 1.3), olhar: 14 * onda(t, 0.8), pisc: pisca(t, [44.6, 47.5]) })}</g>` : ""}
    ${pill("BALANCE", 800, 330, pop(t, T.balance), C.verde, 40)}${pill("SEE", 800, 420, pop(t, T.see), C.azulClaro, 40)}${pill("GRIP", 800, 510, pop(t, T.grip), C.laranja, 40)}
    ${t > T.simpler - 0.1 ? `${emblema("$", 400, 1000, pop(t, T.simpler), { r: 56, tam: 64, cor: C.verde })}${pill("$$$", 790, 1250, pop(t, T.less - 0.3), C.vermelho, 40)}` : ""}</g>`;
}
function faseFim(t, v) {
  if (v <= 0) return "";
  const frota = t > T.but2 - 0.2, x = pop(t, T.not);
  let fila = ""; if (frota) for (let i = 0; i < 5; i++) fila += robo({ x: 140 + i * 200, y: 900, s: 0.4, t, bE: 10, bD: 10 });
  const tit = t < T.real3 ? faixa("REAL ROBOTS", pop(t, T.so3), { y: 170, cor: C.verde }) : t < T.but2 ? faixa("REAL SHIFTS", pop(t, T.real3), { y: 170, cor: C.verde }) : t < T.which ? faixa("PILOTS, NOT FLEETS", pop(t, T.but2), { y: 170, cor: C.laranja }) : faixa("WHICH JOB FIRST?", pop(t, T.which), { y: 170, cor: C.roxo });
  return `<g opacity="${v}">${tit}
    ${frota ? `<g opacity="${0.35 * prog(t, T.but2 - 0.2, T.but2 + 0.2)}">${fila}</g>${x > 0 ? `<g opacity="${Math.min(1, x)}" stroke="${C.vermelho}" stroke-width="18" stroke-linecap="round"><line x1="${540 - 420 * x}" y1="${560}" x2="${540 + 420 * x}" y2="${900}"/><line x1="${540 + 420 * x}" y1="560" x2="${540 - 420 * x}" y2="900"/></g>` : ""}` : ""}
    ${t < T.but2 - 0.2 ? relogioPonto(820, 760, t) : ""}
    ${chao()}${robo({ x: t < T.but2 - 0.2 ? 400 : 540, y: CHAO, s: 0.72, t, bE: 12, bD: t > T.which ? 148 + 16 * onda(t, 2.4) : 12 + 4 * onda(t, 1), pisc: pisca(t, [51.8, 56.2]) })}
    ${t > T.yet - 0.3 && t < T.which ? pill("NOT YET", 540, 1250, pop(t, T.yet - 0.2), C.amarelo, 46) : ""}
    ${t > T.which ? `<text x="840" y="${800 + 8 * onda(t, 1.5)}" text-anchor="middle" font-size="${190 * pop(t, T.which + 0.3)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="9" paint-order="stroke">?</text>` : ""}</g>`;
}
function render(t) {
  desenhar(cena(lousaFundo() + faseRelogio(t, 1 - prog(t, T.so - 0.15, T.so + 0.15)) + faseMito(t, vis(t, T.so, T.in)) + faseLinha(t, vis(t, T.in, T.for)) +
    faseContador(t, vis(t, T.for, T.but)) + faseCatch(t, vis(t, T.but, T.this)) + faseAlemanha(t, vis(t, T.this, T.why)) + faseCuidado(t, vis(t, T.why, T.so3)) + faseFim(t, prog(t, T.so3 - 0.15, T.so3 + 0.15))));
}
