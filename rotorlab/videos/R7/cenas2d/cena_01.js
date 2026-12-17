// R7: bateria de estado sólido. Cena única; tempos presos às palavras (palavras.js, alinhado ao roteiro).
// Célula genérica (sem marca). Abrir a célula só no cartoon, com aviso.
const T = {};
for (const [k, p, n] of [["cut", "cut"], ["open", "open"], ["car", "car"], ["dont", "dont"], ["inside", "inside"], ["thin", "thin"], ["layers", "layers"], ["soaked", "soaked"], ["liquid", "liquid"],
  ["that", "that"], ["electrolyte", "electrolyte"], ["road", "road"], ["lithium", "lithium"], ["ions", "ions"], ["two", "two"], ["sides", "sides"], ["charge", "charge"], ["drive", "drive"],
  ["but", "but"], ["problems", "problems"], ["flammable", "flammable"], ["forces", "forces"], ["bulky", "bulky"], ["anode", "anode"], ["graphite", "graphite"],
  ["now", "now"], ["swap", "swap"], ["liquid3", "liquid", 3], ["thin2", "thin", 2], ["solid", "solid"], ["ceramic", "ceramic"], ["solidstate", "solidstate"],
  ["heres", "heres"], ["no", "no"], ["flammable2", "flammable", 2], ["lower", "lower"], ["fire", "fire"], ["solid2", "solid", 2], ["engineers", "engineers"], ["swap2", "swap", 2], ["graphite2", "graphite", 2],
  ["lithium2", "lithium", 2], ["metal", "metal"], ["which", "which"], ["ten", "ten"], ["weight", "weight"],
  ["on2", "on", 2], ["paper", "paper"], ["forty", "forty"], ["energy", "energy"], ["same", "same"], ["weight2", "weight", 2], ["so2", "so", 2], ["why", "why"], ["car2", "car", 2],
  ["solids", "solids"], ["stubborn", "stubborn"], ["keeping", "keeping"], ["contact", "contact"], ["cracks", "cracks"], ["spikes", "spikes"], ["dendrites", "dendrites"], ["grow", "grow"], ["through", "through"],
  ["so3", "so", 3], ["today", "today"], ["cars", "cars"], ["china", "china"], ["semisolid", "semisolid"], ["little", "little"], ["liquid5", "liquid", 5],
  ["fully", "fully"], ["pilot", "pilot"], ["production", "production"], ["y2026", "2026"], ["carmakers", "carmakers"], ["test", "test"], ["y2027", "2027"],
  ["would", "would"], ["wait", "wait"]]) T[k] = cueW(p, n || 1);

const VERDE = "#2EC27E", AZUL = "#4FB3F6", ROXO = "#A98BFF", CINZA = "#8D97A8", GRAF = "#4A4F5C", LITIO = "#D8DEE8", CERAM = "#E9D8B4";
const vis = (t, a, b) => Math.min(prog(t, a - 0.15, a + 0.15), 1 - prog(t, b - 0.15, b + 0.15));
function pill(txt, x, y, esc, cor = C.amarelo, tam = 48) { if (esc <= 0) return ""; const w = txt.length * tam * 0.7 + 80;
  return `<g transform="translate(${x} ${y}) scale(${esc})"><rect x="${-w / 2}" y="${-tam * 0.94}" width="${w}" height="${tam * 1.88}" rx="${tam * 0.94}" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/><text y="${tam * 0.36}" text-anchor="middle" font-size="${tam}" fill="${C.contorno}">${txt}</text></g>`; }
const X = (x, y, r, a) => a > 0 ? `<g opacity="${Math.min(1, a)}" transform="translate(${x} ${y})"><circle r="${r * a}" fill="none" stroke="${C.vermelho}" stroke-width="14"/><line x1="${-0.7 * r * a}" y1="${0.7 * r * a}" x2="${0.7 * r * a}" y2="${-0.7 * r * a}" stroke="${C.vermelho}" stroke-width="14"/></g>` : "";
const rotulo = (txt, x, y, e, cor) => pill(txt, x, y, e, cor, 34);
const titulo = (lista, t) => { // lista: [[inicio, texto, cor], ...] em ordem
  let k = -1; for (let i = 0; i < lista.length; i++) if (t >= lista[i][0] - 0.05) k = i;
  if (k < 0) return ""; const [a, txt, cor] = lista[k]; return faixa(txt, pop(t, a), { y: 170, cor });
};

// ---------- peças deste vídeo ----------
function chama(x, y, s, t, fase = 0) {
  if (s <= 0) return "";
  const f = 1 + 0.12 * onda(t, 3, fase), d = 6 * onda(t, 2.3, fase);
  return `<g transform="translate(${x} ${y}) scale(${s * 0.9} ${s * f})"><path d="M0,0 Q-48,-30 -30,-80 Q-22,-110 ${-4 + d},-150 Q10,-100 30,-90 Q52,-60 36,-20 Q26,0 0,0 Z" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M0,-6 Q-22,-26 -12,-56 Q${-2 + d},-80 4,-92 Q14,-60 20,-46 Q28,-24 0,-6 Z" fill="${C.amarelo}"/></g>`;
}
function tesoura(x, y, s, ang, abre) {
  const a = 14 * abre;
  const lamina = r => `<g transform="rotate(${r})"><path d="M0,-10 L190,-4 L190,4 L0,10 Z" fill="#E8ECF4" stroke="${C.contorno}" stroke-width="5"/><g transform="translate(-70 0)"><ellipse rx="48" ry="30" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="6"/><ellipse rx="24" ry="13" fill="#101016"/></g></g>`;
  return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})">${lamina(-a)}${lamina(a)}<circle r="10" fill="${CINZA}" stroke="${C.contorno}" stroke-width="4"/></g>`;
}
function bolsa(x, y, s, corte, tampa) { // célula tipo "pouch": corte = fração cortada; tampa = 0..1 tira de cima voando
  const w = 500, h = 600;
  const tira = `<g transform="translate(${-200 * tampa} ${-260 * tampa}) rotate(${-25 * tampa})" opacity="${1 - tampa}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="70" rx="18" fill="#C9D1DC" stroke="${C.contorno}" stroke-width="7"/>
    <rect x="-150" y="${-h / 2 - 70}" width="70" height="80" fill="#B0B7C3" stroke="${C.contorno}" stroke-width="6"/><rect x="80" y="${-h / 2 - 70}" width="70" height="80" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="6"/></g>`;
  let camadas = "";
  if (tampa > 0) for (let i = 0; i < 9; i++) camadas += `<rect x="${-w / 2 + 30}" y="${-h / 2 + 90 + i * 52}" width="${w - 60}" height="22" rx="6" fill="${[GRAF, AZUL, ROXO][i % 3]}" opacity="${Math.min(1, tampa * 2)}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="${-w / 2}" y="${-h / 2 + 70}" width="${w}" height="${h - 70}" rx="22" fill="#C9D1DC" stroke="${C.contorno}" stroke-width="7"/>${camadas}
    ${tira}${tampa < 0.05 ? `<text y="80" text-anchor="middle" font-size="64" fill="${C.contorno}">Li-ion CELL</text>` : ""}
    ${corte > 0 && tampa < 0.05 ? `<line x1="${-w / 2}" y1="${-h / 2 + 70}" x2="${-w / 2 + w * corte}" y2="${-h / 2 + 70}" stroke="${C.vermelho}" stroke-width="8" stroke-dasharray="18 12"/>` : ""}</g>`;
}
// pilha de camadas finas abertas em leque, com gotas de líquido
function leque(t, e, gotas) {
  if (e <= 0) return "";
  let s = "";
  for (let i = 0; i < 7; i++) {
    const y = 560 + i * 80 * e + 6 * onda(t, 0.6, i), cor = [GRAF, AZUL, ROXO, AZUL, GRAF, AZUL, ROXO][i];
    s += `<g transform="translate(540 ${y}) skewX(-18)"><rect x="-300" y="-20" width="600" height="40" rx="10" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/></g>`;
  }
  let g = "";
  if (gotas > 0) for (let i = 0; i < 8; i++) { const u = ((t * 0.7) + i / 8) % 1; g += `<g opacity="${gotas * (1 - u)}">${gotaAzul(260 + i * 80, 560 + 520 * u, 0.55)}</g>`; }
  return s + g;
}
function gotaAzul(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,-40 Q30,0 22,18 Q12,38 0,38 Q-12,38 -22,18 Q-30,0 0,-40 Z" fill="${AZUL}" stroke="${C.contorno}" stroke-width="5"/></g>`;
}
// ---------- corte da célula (diagrama principal) ----------
// o: liq (0..1 nível do líquido), solido (0..1), fino (0..1: grafite grosso → lítio fino), ions (0..1), chama, gap, racha, dendr, brilhoAnodo
function celula(t, o) {
  const top = 560, bot = 1040, h = bot - top;
  const xA1 = 440;                                   // borda direita do ânodo (fixa)
  const wA = 260 - 200 * (o.fino || 0);              // grafite 260 → lítio 60
  const sol = o.solido || 0, gap = (o.gap || 0) * (44 + 6 * onda(t, 2));
  const xP2 = xA1 + 140;                             // placa sólida 440..580
  const xC1 = 720 - 140 * sol + gap;                 // cátodo encosta na placa
  const ga = -gap;
  let s = `<rect x="140" y="${top - 30}" width="800" height="${h + 60}" rx="26" fill="#1C2340" stroke="#fff" stroke-opacity="0.5" stroke-width="5" stroke-dasharray="14 10"/>`;
  // espaço liberado pelo ânodo fino
  if ((o.fino || 0) > 0.05) s += `<rect x="${xA1 - 260 + 8}" y="${top + 8}" width="${200 * o.fino - 16}" height="${h - 16}" rx="14" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="12 10" opacity="${0.5 * o.fino}"/>`;
  // ânodo
  const fA = (o.fino || 0) > 0.5 ? LITIO : GRAF, br = o.brilhoAnodo || 0;
  s += `<g transform="translate(${ga} 0)"><rect x="${xA1 - wA}" y="${top}" width="${wA}" height="${h}" rx="12" fill="${fA}" stroke="${br > 0 ? C.amarelo : C.contorno}" stroke-width="${7 + 6 * br * (0.5 + 0.5 * onda(t, 2))}"/>`;
  if ((o.fino || 0) < 0.5) for (let i = 0; i < 6; i++) s += `<line x1="${xA1 - wA + 14}" y1="${top + 40 + i * 78}" x2="${xA1 - 14}" y2="${top + 40 + i * 78}" stroke="#2E323C" stroke-width="10" opacity="0.8"/>`;
  s += `</g>`;
  // eletrólito líquido
  const liq = o.liq || 0;
  if (liq > 0) {
    const yl = bot - h * liq, ond = 10 * onda(t, 0.9);
    s += `<path d="M${xA1},${yl} Q${(xA1 + xC1) / 2},${yl - 16 + ond} ${xC1},${yl} L${xC1},${bot} L${xA1},${bot} Z" fill="${AZUL}" opacity="0.75"/>`;
    for (let i = 0; i < 5; i++) { const u = ((t * 0.5) + i / 5) % 1; s += `<circle cx="${xA1 + 30 + (i * 53) % (xC1 - xA1 - 50)}" cy="${bot - 20 - (h * liq - 40) * u}" r="7" fill="#fff" opacity="${0.5 * (1 - u) * Math.min(1, liq * 3)}"/>`; }
  }
  // placa sólida (cerâmica) descendo
  if (sol > 0) {
    const dy = -(1 - suave(Math.min(1, sol))) * 700;
    let pont = ""; for (let i = 0; i < 18; i++) pont += `<circle cx="${xA1 + 20 + (i % 3) * 50}" cy="${top + 25 + Math.floor(i / 3) * 80}" r="7" fill="#B89B6A"/>`;
    let rach = "";
    if ((o.racha || 0) > 0) { const r = o.racha; rach = `<path d="M${xA1 + 30},${top + 60} l40,50 l-25,45 l45,60 l-20,${60 * r}" fill="none" stroke="${C.contorno}" stroke-width="7" opacity="${Math.min(1, r * 2)}"/>
      <path d="M${xA1 + 110},${top + 260} l-35,40 l30,50 l-40,${55 * r}" fill="none" stroke="${C.contorno}" stroke-width="7" opacity="${Math.min(1, r * 2)}"/>`; }
    s += `<g transform="translate(0 ${dy})" opacity="${Math.min(1, sol * 2)}"><rect x="${xA1}" y="${top}" width="140" height="${h}" rx="8" fill="${CERAM}" stroke="${C.contorno}" stroke-width="7"/>${pont}${rach}</g>`;
  }
  // dendritos: espinhos saindo do ânodo e atravessando a placa
  if ((o.dendr || 0) > 0) for (let i = 0; i < 3; i++) {
    const y0 = top + 110 + i * 140, L = Math.min(1, o.dendr * (1 - i * 0.12)) * 200;
    s += `<path d="M${xA1 + ga},${y0} l${L * 0.45},-14 l${L * 0.3},18 l${L * 0.25},-10" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>
      <path d="M${xA1 + ga + L * 0.45},${y0 - 14} l20,-26" stroke="${LITIO}" stroke-width="6" stroke-linecap="round"/>`;
  }
  // folgas de contato
  if ((o.gap || 0) > 0.2) for (const x of [xA1 - gap / 2, xP2 + gap / 2]) s += `<text x="${x}" y="${top - 50}" text-anchor="middle" font-size="64" fill="${C.vermelho}" opacity="${o.gap}">!</text>`;
  // cátodo
  s += `<rect x="${xC1}" y="${top}" width="220" height="${h}" rx="12" fill="${ROXO}" stroke="${C.contorno}" stroke-width="7"/>`;
  for (let i = 0; i < 5; i++) s += `<line x1="${xC1 + 30 + i * 40}" y1="${top + 20}" x2="${xC1 + 30 + i * 40}" y2="${bot - 20}" stroke="#7E68C8" stroke-width="10"/>`;
  // íons Li+
  if ((o.ions || 0) > 0) for (let i = 0; i < 4; i++) {
    const u = 0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.7), x = xA1 - 20 + (xC1 - xA1 + 40) * u, y = top + 90 + i * 110;
    s += `<g opacity="${o.ions}" transform="translate(${x} ${y})"><circle r="34" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5"/><text y="12" text-anchor="middle" font-size="30" fill="${C.contorno}">Li+</text></g>`;
  }
  // chamas sobre o líquido
  if ((o.chama || 0) > 0) for (let i = 0; i < 3; i++) s += chama(xA1 + 50 + i * 95, top - 20, 0.9 * o.chama, t, i * 2);
  return { svg: s, xA: xA1 - wA / 2 + ga, xE: (xA1 + xC1) / 2, xC: xC1 + 110 };
}
function fabrica(x, y, s, t) {
  let fum = ""; for (let i = 0; i < 3; i++) { const u = ((t * 0.5) + i / 3) % 1; fum += `<circle cx="${70 + 20 * u}" cy="${-160 - 120 * u}" r="${18 + 20 * u}" fill="#fff" opacity="${0.35 * (1 - u)}"/>`; }
  return `<g transform="translate(${x} ${y}) scale(${s})">${fum}<rect x="50" y="-170" width="40" height="110" fill="${CINZA}" stroke="${C.contorno}" stroke-width="6"/>
    <path d="M-120,40 L-120,-60 L-60,-110 L-60,-60 L0,-110 L0,-60 L60,-110 L60,-60 L120,-60 L120,40 Z" fill="${C.azul}" stroke="${C.contorno}" stroke-width="7" stroke-linejoin="round"/>
    <rect x="-90" y="-20" width="40" height="34" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5"/><rect x="-20" y="-20" width="40" height="34" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5"/><rect x="50" y="-20" width="40" height="34" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5"/></g>`;
}
function celulaIcone(x, y, s, cor, gotaTam = 0, t = 0) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-100" width="140" height="200" rx="20" fill="${cor}" stroke="${C.contorno}" stroke-width="7"/>
    <rect x="-40" y="-130" width="26" height="34" fill="#B0B7C3" stroke="${C.contorno}" stroke-width="5"/><rect x="14" y="-130" width="26" height="34" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="5"/>
    ${gotaTam > 0 ? gotaAzul(0, 20 + 4 * onda(t, 1), 0.7 * gotaTam) : ""}</g>`;
}

// ---------- fases ----------
function faseAbre(t, v) { // 0 → "That"
  if (v <= 0) return "";
  const corte = suave(prog(t, T.cut, T.car + 0.3)), tampa = suave(prog(t, T.inside - 0.2, T.inside + 0.6));
  const bv = 1 - prog(t, T.thin - 0.1, T.thin + 0.3);
  const tx = 290 + 500 * corte, abre = Math.abs(onda(t, 2.5));
  const tit = titulo([[0.05, "INSIDE AN EV BATTERY", C.azul], [T.dont, "DON'T TRY THIS AT HOME", C.vermelho], [T.inside, "THIN LAYERS...", C.roxo], [T.soaked, "SOAKED IN LIQUID", C.azul]], t);
  return `<g opacity="${v}">${tit}
    ${bv > 0 ? `<g opacity="${bv}">${bolsa(540, 760 + 4 * onda(t, 0.5), pop(t, 0.05), corte, tampa)}</g>` : ""}
    ${t < T.inside + 0.3 ? `<g opacity="${1 - prog(t, T.inside, T.inside + 0.3)}">${tesoura(tx, 530, 0.9 * pop(t, 0.1), 0, abre)}</g>` : ""}
    ${carimbo("DON'T TRY THIS AT HOME", 540, 1190, pop(t, T.dont - 0.05) * some(t, T.inside - 0.2), { tam: 50, ang: -6 })}
    ${leque(t, suave(prog(t, T.thin - 0.1, T.layers + 0.3)), prog(t, T.soaked - 0.1, T.soaked + 0.3))}</g>`;
}
function faseEletrolito(t, v) { // "That" → "But"
  if (v <= 0) return "";
  const e = pop(t, T.that - 0.1), c = celula(t, { liq: 0.92, ions: prog(t, T.lithium - 0.1, T.lithium + 0.3) });
  const tit = titulo([[T.that, "THE ELECTROLYTE", C.roxo], [T.road, "THE ION ROAD", VERDE], [T.charge, "CHARGE OR DRIVE", C.azul]], t);
  return `<g opacity="${v}">${tit}<g opacity="${Math.min(1, e)}">${c.svg}</g>
    ${rotulo("ANODE", c.xA, 1110, pop(t, T.two - 0.1), "#C9D1DC")}${rotulo("ELECTROLYTE", c.xE, 1185, pop(t, T.electrolyte - 0.1), AZUL)}${rotulo("CATHODE", c.xC, 1110, pop(t, T.sides - 0.1), ROXO)}
    ${pill("⇄", 540, 430, pop(t, T.charge - 0.1), C.amarelo, 56)}</g>`;
}
function faseProblemas(t, v) { // "But" → "Now"
  if (v <= 0) return "";
  const ch = pop(t, T.flammable - 0.15), br = prog(t, T.bulky - 0.1, T.bulky + 0.3);
  const c = celula(t, { liq: 0.92, ions: 1 - prog(t, T.but, T.but + 0.4), chama: ch, brilhoAnodo: br });
  const tit = titulo([[T.but, "TWO PROBLEMS", C.laranja], [T.flammable, "1. FLAMMABLE", C.vermelho], [T.bulky, "2. BULKY GRAPHITE", C.azul]], t);
  return `<g opacity="${v}">${tit}${c.svg}
    ${rotulo("ANODE", c.xA, 1110, 1, "#C9D1DC")}${rotulo("ELECTROLYTE", c.xE, 1185, 1, AZUL)}${rotulo("CATHODE", c.xC, 1110, 1, ROXO)}
    ${pill("GRAPHITE", 290, 430, pop(t, T.graphite - 0.1), "#C9D1DC", 40)}</g>`;
}
function faseTroca(t, v) { // "Now" → "Here's"
  if (v <= 0) return "";
  const dr = suave(prog(t, T.liquid3 - 0.2, T.thin2 + 0.2)), so = prog(t, T.thin2 - 0.1, T.solid + 0.6);
  const c = celula(t, { liq: 0.92 * (1 - dr), solido: so });
  let esc = ""; for (let i = 0; i < 4; i++) { const u = ((t * 0.9) + i / 4) % 1; if (dr > 0 && dr < 1) esc += `<g opacity="${1 - u}">${gotaAzul(470 + i * 70, 1060 + 180 * u, 0.5)}</g>`; }
  const tit = titulo([[T.now, "SWAP THE LIQUID...", C.roxo], [T.solid, "...FOR A THIN SOLID", C.laranja], [T.solidstate, "SOLID-STATE", VERDE]], t);
  return `<g opacity="${v}">${tit}${c.svg}${esc}
    ${rotulo("ANODE", c.xA, 1110, 1, "#C9D1DC")}${rotulo("CATHODE", c.xC, 1110, 1, ROXO)}
    ${rotulo("SOLID ELECTROLYTE", 510, 1195, pop(t, T.solid + 0.3), CERAM)}
    ${pill("LIKE CERAMIC", 540, 430, pop(t, T.ceramic - 0.1) * some(t, T.solidstate - 0.2), CERAM, 44)}
    ${carimbo("SOLID-STATE", 540, 430, pop(t, T.solidstate - 0.05), { tam: 70, ang: -6, cor: VERDE })}</g>`;
}
function faseMuda(t, v) { // "Here's" → "On paper"
  if (v <= 0) return "";
  const fino = suave(prog(t, T.graphite2 - 0.1, T.metal + 0.3));
  const c = celula(t, { solido: 1, fino, ions: prog(t, T.which - 0.2, T.which + 0.3) });
  const tit = titulo([[T.heres, "WHAT CHANGES", C.roxo], [T.lower, "LOWER FIRE RISK", VERDE], [T.engineers, "GOODBYE GRAPHITE", C.azul], [T.lithium2, "LITHIUM METAL ANODE", C.azul], [T.ten, "~10× MORE CHARGE", C.laranja]], t);
  const fogo = pop(t, T.no - 0.1) * some(t, T.engineers - 0.3);
  return `<g opacity="${v}">${tit}${c.svg}
    ${fogo > 0 ? `<g opacity="${Math.min(1, fogo)}">${chama(290, 470, 0.7, t)}${X(290, 400, 80, prog(t, T.flammable2, T.flammable2 + 0.3))}</g>` : ""}
    ${rotulo(fino > 0.5 ? "LITHIUM METAL" : "ANODE", fino > 0.5 ? 300 : c.xA, 1110, 1, fino > 0.5 ? LITIO : "#C9D1DC")}${rotulo("CATHODE", c.xC, 1110, 1, ROXO)}
    ${rotulo("SOLID ELECTROLYTE", 510, 1195, 1, CERAM)}
    ${pill("~10× CHARGE PER POUND", 540, 430, pop(t, T.ten - 0.1), C.amarelo, 40)}</g>`;
}
function fasePapel(t, v) { // "On paper" → "Solids"
  if (v <= 0) return "";
  const b = pop(t, T.on2 - 0.1), f = suave(prog(t, T.forty - 0.1, T.energy + 0.4)), q = prog(t, T.so2 - 0.1, T.so2 + 0.3);
  const bat = (x, nivel, cor, txt, e) => e > 0 ? `<g transform="translate(${x} 800) scale(${e})"><rect x="-120" y="-230" width="240" height="460" rx="26" fill="#1C2340" stroke="#fff" stroke-width="6"/>
      <rect x="-50" y="-262" width="100" height="34" rx="8" fill="#fff"/><rect x="-104" y="${214 - 428 * nivel}" width="208" height="${428 * nivel}" rx="16" fill="${cor}"/>
      <text y="${300}" text-anchor="middle" font-size="40" fill="#fff">${txt}</text></g>` : "";
  const tit = titulo([[T.on2, "ON PAPER...", C.roxo], [T.forty, "~40% MORE ENERGY", VERDE], [T.same, "SAME WEIGHT", C.azul], [T.so2, "SO WHY NOT YET?", C.laranja]], t);
  return `<g opacity="${v}">${tit}
    <g opacity="${1 - q}">${bat(310, 0.55, AZUL, "TODAY", b)}${bat(770, 0.55 * (1 + 0.4 * f), VERDE, "SOLID", pop(t, T.paper))}
    ${pill("+40%", 770, 470, pop(t, T.forty), C.amarelo, 56)}
    ${t > T.same - 0.2 ? `<g opacity="${prog(t, T.same - 0.2, T.same + 0.2)}"><path d="M540,1160 L500,1230 L580,1230 Z" fill="${CINZA}" stroke="${C.contorno}" stroke-width="6"/><rect x="200" y="1140" width="680" height="22" rx="10" fill="${CINZA}" stroke="${C.contorno}" stroke-width="6" transform="rotate(${2 * onda(t, 0.7)} 540 1150)"/></g>` : ""}</g>
    ${q > 0 ? `<g opacity="${q}">${seda(540, 880 + 4 * onda(t, 1), 1.7 * pop(t, T.why - 0.1), "#2F5B4A", 0)}
      <text x="540" y="${600 + 10 * onda(t, 1.4)}" text-anchor="middle" font-size="${240 * pop(t, T.car2 - 0.2)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="12" paint-order="stroke">?</text></g>` : ""}</g>`;
}
function faseTeimoso(t, v) { // "Solids" → "So today"
  if (v <= 0) return "";
  const gap = suave(prog(t, T.keeping, T.contact + 0.3)), r = suave(prog(t, T.cracks - 0.1, T.cracks + 0.5)), d = suave(prog(t, T.spikes - 0.2, T.through + 0.2));
  const treme = t > T.stubborn && t < T.stubborn + 0.8 ? 6 * onda(t, 9) : 0;
  const c = celula(t, { solido: 1, fino: 1, gap, racha: r, dendr: d });
  const tit = titulo([[T.solids, "SOLIDS ARE STUBBORN", C.laranja], [T.contact, "CONTACT IS HARD", C.vermelho], [T.cracks, "CRACKS FORM", C.vermelho], [T.dendrites, "DENDRITES", C.roxo]], t);
  return `<g opacity="${v}">${tit}<g transform="translate(${treme} 0)">${c.svg}</g>
    ${rotulo("LITHIUM SPIKES", 510, 1195, pop(t, T.spikes), LITIO)}${rotulo("GAP", 440, 1110, pop(t, T.contact) * some(t, T.cracks), C.vermelho)}</g>`;
}
function faseHoje(t, v) { // "So today" → "Would"
  if (v <= 0) return "";
  const a = pop(t, T.today - 0.1), sm = pop(t, T.semisolid - 0.15), fu = prog(t, T.fully - 0.15, T.fully + 0.3), f26 = pop(t, T.pilot - 0.15), f27 = pop(t, T.test - 0.15);
  const tit = titulo([[T.so3, "SEMI-SOLID TODAY", C.azul], [T.fully, "FULLY SOLID: NEXT", VERDE]], t);
  const topo = 1 - 0.35 * fu;
  return `<g opacity="${v}">${tit}
    <g opacity="${topo}">${a > 0 ? seda(330, 640 + 3 * onda(t, 1), 1.0 * a, "#3A4664", 0) : ""}${rotulo("CHINA", 330, 700, pop(t, T.china - 0.1), C.vermelho)}
    ${sm > 0 ? celulaIcone(780, 520, 0.9 * sm, AZUL, pop(t, T.little - 0.1), t) : ""}${rotulo("SEMI-SOLID", 780, 690, sm, AZUL)}
    ${pill("A LITTLE LIQUID", 780, 770, pop(t, T.liquid5 - 0.1), "#E8ECF4", 34)}</g>
    ${fu > 0 ? `<g opacity="${fu}"><line x1="140" y1="1080" x2="940" y2="1080" stroke="#fff" stroke-width="8" stroke-dasharray="26 16"/>
      <circle cx="330" cy="1080" r="20" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5"/><circle cx="750" cy="1080" r="20" fill="${VERDE}" stroke="${C.contorno}" stroke-width="5"/></g>` : ""}
    ${f26 > 0 ? `${fabrica(330, 1000, 0.9 * f26, t)}${pill("2026", 330, 1160, pop(t, T.y2026 - 0.1), C.amarelo, 42)}${rotulo("PILOT CELLS", 330, 1240, pop(t, T.production - 0.1), "#E8ECF4")}` : ""}
    ${f27 > 0 ? `${seda(750, 1030 + 3 * onda(t, 1.2), 0.75 * f27, "#2F5B4A", 0)}${pill("~2027?", 750, 1160, pop(t, T.y2027 - 0.1), VERDE, 42)}${rotulo("TEST CARS", 750, 1240, f27, "#E8ECF4")}` : ""}</g>`;
}
function faseFim(t, v) {
  if (v <= 0) return "";
  const e = pop(t, T.would - 0.1), g = 0.5 + 0.5 * onda(t, 1.3);
  return `<g opacity="${v}">${faixa("WOULD YOU WAIT?", pop(t, T.would), { y: 170, cor: C.roxo })}
    ${e > 0 ? `${seda(540, 900 + 4 * onda(t, 1), 1.9 * e, "#2F5B4A", 0)}<g opacity="${0.6 + 0.4 * g}">${celulaIcone(540, 1090, 0.8 * e, CERAM)}</g>${rotulo("SOLID-STATE", 540, 1240, e, VERDE)}` : ""}
    <text x="540" y="${600 + 10 * onda(t, 1.4)}" text-anchor="middle" font-size="${240 * pop(t, T.wait - 0.1)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="12" paint-order="stroke">?</text></g>`;
}
function lousaFundo() {
  const giz = 'stroke="#FFFFFF" fill="none" stroke-width="3" opacity="0.18"';
  const tx = (x, y, s, txt, r = 0) => `<text x="${x}" y="${y}" font-size="${s}" fill="#FFFFFF" opacity="0.18" transform="rotate(${r} ${x} ${y})" font-family="DejaVu Serif" font-style="italic" font-weight="400">${txt}</text>`;
  return `<rect width="1080" height="1920" fill="#101016"/>
  <g ${giz}>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${300 + i * 110}" x2="1080" y2="${300 + i * 110}" opacity="0.4"/>`).join("")}
  <circle cx="950" cy="1500" r="70"/><circle cx="950" cy="1500" r="26"/><path d="M60,1420 h120 v-60 h90 v60 h120"/><path d="M60,360 q60,-80 120,0 t120,0"/></g>
  ${tx(560, 1760, 46, "Li⁺ → anode | cathode", -4)}${tx(70, 1780, 42, "Wh/kg", 3)}`;
}
function render(t) {
  desenhar(cena(lousaFundo() + faseAbre(t, 1 - prog(t, T.that - 0.15, T.that + 0.15)) + faseEletrolito(t, vis(t, T.that, T.but)) + faseProblemas(t, vis(t, T.but, T.now)) +
    faseTroca(t, vis(t, T.now, T.heres)) + faseMuda(t, vis(t, T.heres, T.on2)) + fasePapel(t, vis(t, T.on2, T.solids)) + faseTeimoso(t, vis(t, T.solids, T.so3)) +
    faseHoje(t, vis(t, T.so3, T.would)) + faseFim(t, prog(t, T.would - 0.15, T.would + 0.15))));
}
