// R5: só ~6 em 100 carros novos nos EUA são elétricos. Cena única; tempos presos às palavras (palavras.js).
// Carros genéricos (sem logotipo, sem modelo reconhecível). Peças comuns em extras.js (vindas do R4).
const T = {};
for (const [k, p, n] of [["walk", "walk"], ["newcar", "newcar"], ["america", "america"], ["hundred", "hundred"], ["cars", "cars"], ["only", "only"], ["six", "six"], ["fully", "fully"], ["electric", "electric"],
  ["year", "year"], ["earlier", "earlier"], ["ten", "ten"], ["so", "so"], ["happened", "happened"],
  ["in2", "in", 2], ["y2025", "2025"], ["federal", "federal"], ["tax", "tax"], ["credit", "credit"], ["seventy", "seventyfive"], ["dollars", "dollars"], ["ended", "ended"],
  ["buyers", "buyers"], ["rushed", "rushed"], ["first", "first"], ["then", "then"], ["sales", "sales"], ["dropped", "dropped"],
  ["now", "now"], ["leveled", "leveled"], ["six2", "six", 2], ["percent", "percent"],
  ["but", "but"], ["twist", "twist"], ["electric2", "electric", 2], ["motor", "motor"], ["lose", "lose"], ["hybrids", "hybrids"], ["record", "record"], ["one", "one"], ["six3", "six", 3], ["cars2", "cars", 2],
  ["hybrid", "hybrid"], ["pairs", "pairs"], ["gas", "gas"], ["engine", "engine"], ["electric3", "electric", 3], ["motor2", "motor", 2], ["small", "small"], ["battery", "battery"], ["no", "no"], ["plug", "plug"], ["needed", "needed"],
  ["count", "count"], ["every", "every"], ["electric4", "electric", 4], ["motor3", "motor", 3], ["nearly", "nearly"], ["four", "four"],
  ["so2", "so", 2], ["would", "would"], ["next", "next"], ["gas2", "gas", 2], ["hybrid2", "hybrid", 2], ["fully2", "fully", 2], ["electric5", "electric", 5]]) T[k] = cueW(p, n || 1);
T.aHyb = T.hybrid - 0.2;   // "A hybrid pairs..."

// ---------- peças deste vídeo ----------
const CINZA = "#8D97A8", VERDE = "#2EC27E", AZUL = "#4FB3F6", ROXO = "#A98BFF";
function miniCarro(x, y, s, cor, raio = false, a = 1) {
  if (s <= 0) return "";
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${a}"><path d="M-36,8 L-36,-6 Q-34,-12 -26,-13 L-16,-14 L-6,-26 Q-3,-28 2,-28 L14,-28 Q19,-28 22,-25 L30,-13 Q36,-12 36,-4 L36,8 Z" fill="${cor}" stroke="${C.contorno}" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="-20" cy="9" r="8" fill="#2E2E36" stroke="${C.contorno}" stroke-width="3"/><circle cx="20" cy="9" r="8" fill="#2E2E36" stroke="${C.contorno}" stroke-width="3"/>
    ${raio ? `<path d="M3,-25 L-6,-8 L1,-8 L-4,5 L9,-12 L2,-12 L7,-25 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="2"/>` : ""}</g>`;
}
// ordem fixa e espalhada das 100 vagas (mesma em todo o vídeo)
const ORDEM = Array.from({ length: 100 }, (_, i) => i).sort((a, b) => ((a * 37 + 11) % 101) - ((b * 37 + 11) % 101));
const VERDES = ORDEM.slice(0, 6), VERDES10 = ORDEM.slice(6, 11), AZUIS = ORDEM.slice(11, 27), ROXOS = ORDEM.slice(27, 28);
const GX = i => 108 + (i % 10) * 96, GY = i => 520 + Math.floor(i / 10) * 66;
// cor de cada vaga: {i: [cor, tempo em que pinta, raio]}
function grade(t, pinta, { entra = -1, apaga = 0 } = {}) {
  let s = "";
  for (let i = 0; i < 100; i++) {
    const esc = entra < 0 ? 1 : pop(t, entra + i * 0.024, 0.35);
    if (esc <= 0) continue;
    const p = pinta[i], on = p && t > p[1], b = on ? 1 + 0.25 * Math.max(0, 1 - (t - p[1]) / 0.35) : 1;
    const y = GY(i) + 3 * onda(t, 0.6, i * 0.7);
    s += miniCarro(GX(i), y, 0.95 * esc * b, on ? p[0] : CINZA, on && p[2], on ? 1 : 1 - apaga);
  }
  return s;
}
function etiqueta(x, y, s, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M-260,-120 L200,-120 L290,0 L200,120 L-260,120 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="10" stroke-linejoin="round"/>
    <circle cx="205" cy="0" r="22" fill="#101016" stroke="${C.contorno}" stroke-width="6"/>
    <text x="-30" y="10" text-anchor="middle" font-size="120" fill="${C.contorno}">$7,500</text><text x="-30" y="80" text-anchor="middle" font-size="44" fill="${C.contorno}">TAX CREDIT</text></g>`;
}
function bomba(x, y, s, cor = C.vermelho) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-110" width="120" height="200" rx="16" fill="${cor}" stroke="${C.contorno}" stroke-width="8"/>
    <rect x="-38" y="-86" width="76" height="56" rx="8" fill="#D6F1FF" stroke="${C.contorno}" stroke-width="6"/><rect x="-80" y="90" width="160" height="22" rx="8" fill="#5B6480" stroke="${C.contorno}" stroke-width="6"/>
    <path d="M60,-60 Q110,-60 105,0 L100,60" fill="none" stroke="${C.contorno}" stroke-width="10"/><rect x="88" y="52" width="26" height="40" rx="6" fill="#2E2E36"/></g>`;
}
function raio(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M20,-120 L-60,15 L-5,15 L-30,120 L60,-25 L5,-25 L35,-120 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="9" stroke-linejoin="round"/></g>`;
}
function tomada(x, y, s, x_) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-55" y="-50" width="110" height="90" rx="20" fill="#E8ECF4" stroke="${C.contorno}" stroke-width="8"/>
    <rect x="-32" y="-90" width="16" height="44" fill="${CINZA}" stroke="${C.contorno}" stroke-width="5"/><rect x="16" y="-90" width="16" height="44" fill="${CINZA}" stroke="${C.contorno}" stroke-width="5"/>
    <path d="M0,40 Q0,90 60,100" fill="none" stroke="${C.contorno}" stroke-width="12"/>
    ${x_ > 0 ? `<g opacity="${Math.min(1, x_)}"><circle r="${110 * x_}" fill="none" stroke="${C.vermelho}" stroke-width="16"/><line x1="${-78 * x_}" y1="${78 * x_}" x2="${78 * x_}" y2="${-78 * x_}" stroke="${C.vermelho}" stroke-width="16"/></g>` : ""}</g>`;
}

// ---------- fases ----------
function faseLote(t, v) {
  if (v <= 0) return "";
  const pinta = {};
  VERDES.forEach((i, k) => pinta[i] = [VERDE, T.six - 0.1 + k * 0.08, true]);
  VERDES10.forEach((i, k) => pinta[i] = [VERDE, T.ten - 0.5 + k * 0.08, true]);
  const tit = t < T.only ? faixa("NEW CARS IN AMERICA", pop(t, 0.05), { y: 170, cor: C.azul }) : t < T.year ? faixa("6 IN 100", pop(t, T.only), { y: 170, cor: C.verde })
    : t < T.so ? faixa("A YEAR EARLIER: 10+", pop(t, T.year), { y: 170, cor: C.laranja }) : faixa("SO WHAT HAPPENED?", pop(t, T.so), { y: 170, cor: C.roxo });
  const q = t > T.so ? `<text x="540" y="${930 + 10 * onda(t, 1.4)}" text-anchor="middle" font-size="${300 * pop(t, T.happened - 0.2)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="12" paint-order="stroke">?</text>` : "";
  const cont = t < T.only ? pill("100 CARS", 540, 1215, pop(t, T.hundred), "#E8ECF4", 44) : t < T.year ? pill("FULLY ELECTRIC", 540, 1215, pop(t, T.electric - 0.2), VERDE, 44) : pill("2025: 10+ IN 100", 540, 1215, pop(t, T.earlier), C.laranja, 44);
  return `<g opacity="${v}">${tit}${grade(t, pinta, { entra: T.walk + 0.2, apaga: t > T.so ? 0.5 * prog(t, T.so, T.so + 0.3) : 0 })}${q}${cont}</g>`;
}
function faseCredito(t, v) {
  if (v <= 0) return "";
  const r = suave(prog(t, T.ended - 0.05, T.ended + 0.35)), e = pop(t, T.federal - 0.2);
  const clip = `<clipPath id="cE"><rect x="0" y="0" width="520" height="1920"/></clipPath><clipPath id="cD"><rect x="520" y="0" width="560" height="1920"/></clipPath>`;
  const tag = e <= 0 ? "" : r <= 0 ? etiqueta(540, 760, e) :
    `<g transform="translate(${-170 * r} ${50 * r}) rotate(${-8 * r} 520 760)"><g clip-path="url(#cE)">${etiqueta(540, 760, 1)}</g></g>
     <g transform="translate(${170 * r} ${80 * r}) rotate(${9 * r} 520 760)"><g clip-path="url(#cD)">${etiqueta(540, 760, 1)}</g></g>`;
  return `<g opacity="${v}"><defs>${clip}</defs>${faixa(t < T.ended ? "FEDERAL TAX CREDIT" : "CREDIT ENDED", t < T.ended ? pop(t, T.federal - 0.2) : pop(t, T.ended), { y: 170, cor: t < T.ended ? C.azul : C.vermelho })}
    ${calendario(820, 430, "2025", "SEP 30", pop(t, T.in2) * 0.85)}
    ${tag}${carimbo("ENDED", 540, 1060, pop(t, T.ended + 0.1), { cor: C.vermelho, tam: 110, ang: -10 })}
    ${pill("UP TO", 250, 560, pop(t, T.seventy - 0.25), "#E8ECF4", 40)}</g>`;
}
function faseGrafico(t, v) {
  if (v <= 0) return "";
  const B = [["Q3 '25", 10.6, T.rushed], ["Q4", 5.8, T.dropped - 0.15], ["Q1 '26", 5.8, T.dropped], ["Q2", 5.8, T.dropped + 0.15], ["Q3", 6.4, T.leveled]];
  const base = 1080, k = 60;
  let barras = "";
  B.forEach(([lab, val, t0], i) => {
    const x = 220 + i * 160, h = val * k * suave(prog(t, t0 - 0.2, t0 + 0.35)), cor = i === 0 ? VERDE : "#3FA37A";
    if (t < t0 - 0.2) return;
    barras += `<rect x="${x - 55}" y="${base - h}" width="110" height="${h}" rx="10" fill="${cor}" stroke="${C.contorno}" stroke-width="7"/>
      <text x="${x}" y="${base + 52}" text-anchor="middle" font-size="36" fill="#fff">${lab}</text>`;
  });
  const pico = t > T.rushed + 0.2 ? `<text x="220" y="${base - 10.6 * k - 22}" text-anchor="middle" font-size="52" fill="${C.amarelo}" opacity="${prog(t, T.rushed + 0.2, T.rushed + 0.5)}">10.6%</text>` : "";
  let corrida = "";
  if (t > T.rushed - 0.3 && t < T.then + 0.3) for (let i = 0; i < 4; i++) { const u = prog(t, T.rushed - 0.3 + i * 0.25, T.rushed + 0.6 + i * 0.25); if (u > 0 && u < 1) corrida += miniCarro(-60 + 280 * suave(u), 1000 - i * 70, 1.3, VERDE, true, 1 - u * 0.5); }
  const nivel = t > T.leveled ? `<line x1="${380 - 70}" y1="${base - 6 * k}" x2="${380 + 3 * 160 + 70 * prog(t, T.leveled, T.leveled + 0.5)}" y2="${base - 6 * k}" stroke="${C.amarelo}" stroke-width="8" stroke-dasharray="26 16" opacity="${prog(t, T.leveled, T.leveled + 0.3)}"/>` : "";
  const tit = t < T.then ? faixa("BUYERS RUSHED IN", pop(t, T.buyers - 0.1), { y: 170, cor: C.verde }) : t < T.now ? faixa("THEN SALES DROPPED", pop(t, T.then), { y: 170, cor: C.vermelho }) : faixa("LEVELED OFF", pop(t, T.now), { y: 170, cor: C.azul });
  return `<g opacity="${v}">${tit}
    <text x="540" y="330" text-anchor="middle" font-size="44" fill="#fff" opacity="${0.85 * prog(t, T.buyers, T.buyers + 0.3)}">EV SHARE OF NEW CAR SALES</text>
    <line x1="120" y1="${base}" x2="980" y2="${base}" stroke="#fff" stroke-width="6" opacity="0.6"/>${barras}${pico}${nivel}${corrida}
    ${t > T.dropped - 0.3 ? `<g transform="translate(${560 + 6 * onda(t, 1)} 560)" opacity="${prog(t, T.dropped - 0.3, T.dropped)}"><path d="M-70,-60 L70,-60 L70,10 L110,10 L0,100 L-110,10 L-70,10 Z" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="8"/></g>` : ""}
    ${pill("~6%", 820, 620, pop(t, T.six2 - 0.2), C.amarelo, 60)}
    <text x="540" y="1215" text-anchor="middle" font-size="30" fill="#fff" opacity="${0.6 * prog(t, T.buyers, T.buyers + 0.3)}">Data: Cox Automotive / Kelley Blue Book</text></g>`;
}
function faseVirada(t, v) {
  if (v <= 0) return "";
  if (t < T.hybrids - 0.2) {
    const m = pop(t, T.twist - 0.1);
    return `<g opacity="${v}">${faixa("HERE'S THE TWIST", pop(t, T.but), { y: 170, cor: C.roxo })}
      ${m > 0 ? motorIcone(540, 720, 1.5 * m, t * 260) : ""}${pill("ELECTRIC MOTOR", 540, 1060, pop(t, T.motor - 0.1), AZUL, 48)}
      ${emblema("✓", 800, 520, pop(t, T.lose - 0.1), { r: 70, tam: 90, cor: VERDE })}</g>`;
  }
  const pinta = {};
  VERDES.forEach(i => pinta[i] = [VERDE, -1, true]);
  AZUIS.forEach((i, k) => pinta[i] = [AZUL, T.hybrids + k * 0.07, false]);
  return `<g opacity="${prog(t, T.hybrids - 0.2, T.hybrids + 0.1)}">${faixa(t < T.record ? "HYBRIDS" : "HYBRIDS: RECORD HIGH", t < T.record ? pop(t, T.hybrids - 0.2) : pop(t, T.record), { y: 170, cor: C.azul })}
    ${grade(t, pinta)}${pill("1 IN 6 NEW CARS", 540, 1215, pop(t, T.one - 0.1), AZUL, 48)}</g>`;
}
function faseHibrido(t, v) {
  if (v <= 0) return "";
  const cx = 540, cy = 1000, a = pop(t, T.aHyb), g = pop(t, T.gas - 0.1), m = pop(t, T.electric3 - 0.1), b = pop(t, T.small - 0.1);
  const lig = (x1, y1, x2, y2, o) => o > 0 ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="5" stroke-dasharray="10 10" opacity="${0.7 * Math.min(1, o)}"/>` : "";
  return `<g opacity="${v}">${t < T.no ? faixa("WHAT'S A HYBRID?", pop(t, T.aHyb), { y: 170, cor: C.azul }) : faixa("NO PLUG NEEDED", pop(t, T.no), { y: 170, cor: C.verde })}
    ${a > 0 ? `<g opacity="${Math.min(1, a)}">${seda(cx + 4 * onda(t, 0.5), cy, 2.2, "#3A4664", t * 30)}</g>` : ""}
    ${lig(300, 600, 330, 800, g)}${lig(540, 500, 540, 780, m)}${lig(780, 600, 770, 820, b)}
    ${g > 0 ? `<g transform="translate(320 860) scale(${g})"><rect x="-85" y="-60" width="170" height="120" rx="14" fill="${CINZA}" stroke="${C.contorno}" stroke-width="7"/><rect x="-60" y="-90" width="30" height="34" fill="#5B6480" stroke="${C.contorno}" stroke-width="5" transform="translate(0 ${4 * onda(t, 4)})"/><rect x="-10" y="-90" width="30" height="34" fill="#5B6480" stroke="${C.contorno}" stroke-width="5" transform="translate(0 ${-4 * onda(t, 4)})"/><text y="18" text-anchor="middle" font-size="50" fill="${C.contorno}">GAS</text></g>` : ""}
    ${m > 0 ? motorIcone(545, 860, 0.5 * m, t * 300) : ""}
    ${b > 0 ? `<g transform="translate(770 875) scale(${b})"><rect x="-70" y="-40" width="140" height="80" rx="12" fill="${VERDE}" stroke="${C.contorno}" stroke-width="7"/><rect x="70" y="-14" width="14" height="28" fill="${C.contorno}"/><text y="18" text-anchor="middle" font-size="46" fill="${C.contorno}">⚡</text></g>` : ""}
    ${pill("GAS ENGINE", 300, 570, g, C.laranja, 40)}${pill("ELECTRIC MOTOR", 540, 465, m, AZUL, 40)}${pill("SMALL BATTERY", 790, 570, b, VERDE, 40)}
    ${t > T.no - 0.2 ? tomada(540, 1185 + 5 * onda(t, 1), 0.75 * pop(t, T.no - 0.2), prog(t, T.plug, T.plug + 0.3)) : ""}</g>`;
}
function faseConta(t, v) {
  if (v <= 0) return "";
  const pinta = {};
  VERDES.forEach(i => pinta[i] = [VERDE, -1, true]);
  AZUIS.forEach(i => pinta[i] = [AZUL, -1, false]);
  ROXOS.forEach(i => pinta[i] = [ROXO, T.motor3, true]);
  return `<g opacity="${v}">${t < T.nearly ? faixa("EVERYTHING WITH A MOTOR", pop(t, T.count), { y: 170, cor: C.roxo }) : faixa("NEARLY 1 IN 4", pop(t, T.nearly), { y: 170, cor: C.verde })}
    ${grade(t, pinta, { apaga: 0.65 * prog(t, T.every, T.electric4) })}
    ${pill("ELECTRIC", 230, 1215, pop(t, T.electric4 - 0.2), VERDE, 34)}${pill("HYBRID", 540, 1215, pop(t, T.electric4), AZUL, 34)}${pill("PLUG-IN", 850, 1215, pop(t, T.motor3), ROXO, 34)}</g>`;
}
function faseFim(t, v) {
  if (v <= 0) return "";
  const y = 760, b = i => 8 * onda(t, 1.2, i);
  return `<g opacity="${v}">${faixa("YOUR NEXT CAR?", pop(t, T.so2), { y: 170, cor: C.roxo })}
    ${pop(t, T.gas2 - 0.15) > 0 ? bomba(220, y + b(0), pop(t, T.gas2 - 0.15)) : ""}
    ${pop(t, T.hybrid2 - 0.15) > 0 ? `${bomba(500, y + b(1), 0.85 * pop(t, T.hybrid2 - 0.15), C.azul)}${raio(620, y - 20 + b(1), 0.6 * pop(t, T.hybrid2 - 0.15))}` : ""}
    ${pop(t, T.fully2 - 0.15) > 0 ? raio(870, y + b(2), pop(t, T.fully2 - 0.15)) : ""}
    ${pill("GAS", 220, 980, pop(t, T.gas2 - 0.15), C.vermelho, 40)}${pill("HYBRID", 540, 980, pop(t, T.hybrid2 - 0.15), AZUL, 40)}${pill("ELECTRIC", 870, 980, pop(t, T.fully2 - 0.15), VERDE, 40)}
    <text x="540" y="${1200 + 8 * onda(t, 1.5)}" text-anchor="middle" font-size="${170 * pop(t, T.would)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="9" paint-order="stroke">?</text></g>`;
}
function render(t) {
  desenhar(cena(lousaFundo() + faseLote(t, 1 - prog(t, T.in2 - 0.15, T.in2 + 0.15)) + faseCredito(t, vis(t, T.in2, T.buyers)) + faseGrafico(t, vis(t, T.buyers, T.but)) +
    faseVirada(t, vis(t, T.but, T.aHyb)) + faseHibrido(t, vis(t, T.aHyb, T.count)) + faseConta(t, vis(t, T.count, T.so2)) + faseFim(t, prog(t, T.so2 - 0.15, T.so2 + 0.15))));
}
