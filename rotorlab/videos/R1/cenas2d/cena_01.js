// R1: experimento da bússola (versão completa). Cena única; tempos presos às palavras (palavras.js).
const nrm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function cueW(p, n = 1) { let k = 0; for (const w of PALAVRAS) if (nrm(w.w) === p && ++k === n) return w.i; throw new Error("palavra: " + p + " " + n); }
const T = {}; for (const [k, p, n] of [["nada","nothing"],["con","connect"],["pula","jumps"],["flip","flip"],["outro","other"],["desl","disconnect"],["norte","north"],
  ["so","so"],["cur","current"],["campo","field"],["circ","circles"],["ima","tiny"],["alinha","line"],["rev","reverse"],["flipped","flipped"],
  ["crazy","crazy"],["sep","separate"],["dk","denmark"],["ano","1820"],["conn","connected"],["changed","changed"],["inside","inside"],["push","pushed"],
  ["spin","spin"],["motor","motor"],["car","car"],["fan","fan"],["phone","phones"],["started","started"],["next","next",2],["machine","machine"]]) T[k] = cueW(p, n || 1);
T.thats2 = cueW("thats", 2);
const FIM = PALAVRAS[PALAVRAS.length - 1].f;

function lousaFundo() {
  const giz = 'stroke="#FFFFFF" fill="none" stroke-width="3" opacity="0.18"';
  const tx = (x, y, s, txt, r = 0) => `<text x="${x}" y="${y}" font-size="${s}" fill="#FFFFFF" opacity="0.18" transform="rotate(${r} ${x} ${y})" font-family="DejaVu Serif" font-style="italic" font-weight="400">${txt}</text>`;
  return `<rect width="1080" height="1920" fill="#101016"/>
  <g ${giz}>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${300 + i * 110}" x2="1080" y2="${300 + i * 110}" opacity="0.4"/>`).join("")}
  <circle cx="160" cy="430" r="100"/><circle cx="160" cy="430" r="55"/><path d="M780,330 q60,-80 120,0 t120,0"/><path d="M60,1290 l80,-50 l80,50 l80,-50 l80,50"/></g>
  ${tx(560, 440, 50, "B = μ₀ I / 2πr", -4)}${tx(70, 720, 42, "F = I L × B", 3)}${tx(80, 1790, 40, "∮ B · dl = μ₀ I")}`;
}
function seta(x, y, ang, cor, s = 1) { return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><path d="M-22,-16 L14,0 L-22,16 Z" fill="${cor}" stroke="${C.contorno}" stroke-width="4"/></g>`; }
function pill(txt, x, y, esc, cor = C.amarelo) { if (esc <= 0) return ""; const w = txt.length * 30 + 80;
  return `<g transform="translate(${x} ${y}) scale(${esc})"><rect x="${-w / 2}" y="-45" width="${w}" height="90" rx="45" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/><text y="17" text-anchor="middle" font-size="48" fill="${C.contorno}">${txt}</text></g>`; }
const vis = (t, a, b) => Math.min(prog(t, a - 0.15, a + 0.15), 1 - prog(t, b - 0.15, b + 0.15));

function experimento(t, v) {
  if (v <= 0) return "";
  const yM = 1180, bx = 840, cx = 420, cy = 1010;
  let ang = 3 * onda(t, 0.6);
  if (t > T.pula - 0.1) ang = 70 * backOut(prog(t, T.pula - 0.1, T.pula + 0.45)) + 2 * onda(t, 1.5);
  if (t > T.outro - 0.25) ang = 70 - 140 * backOut(prog(t, T.outro - 0.25, T.outro + 0.35)) + 2 * onda(t, 1.5);
  if (t > T.desl) ang = -70 * (1 - backOut(prog(t, T.desl, T.desl + 0.6))) + 2 * onda(t, 0.6);
  const liga = suave(prog(t, T.con, T.con + 0.5)) * (1 - suave(prog(t, T.desl - 0.1, T.desl + 0.3)));
  const giro = 180 * suave(prog(t, T.flip, T.flip + 0.6));
  const corrente = t > T.con + 0.5 && t < T.desl ? 1 : 0, sentido = t > T.flip + 0.6 ? -1 : 1;
  const yP = 905 + (1 - liga) * 60, xP = bx - 30 * (1 - liga);
  const d = `M120,${cy} L${bx - 60},${cy} Q${bx},${cy} ${xP},${yP}`;
  const pil = `<g transform="translate(${bx} 1030) rotate(${giro})"><rect x="-45" y="-90" width="90" height="180" rx="16" fill="#2B2F55" stroke="${C.contorno}" stroke-width="7"/>
     <rect x="-45" y="-90" width="90" height="62" rx="16" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7"/><rect x="-16" y="-110" width="32" height="22" rx="5" fill="${C.cinza}" stroke="${C.contorno}" stroke-width="5"/>
     <text y="45" text-anchor="middle" font-size="56" fill="#fff">+</text></g>`;
  const setas = corrente ? [200, 300, 640].map((x, i) => seta(x, cy - 45, sentido > 0 ? 0 : 180, C.amarelo, 0.9 + 0.1 * onda(t, 2, i))).join("") : "";
  let rotulo = "";
  if (t > T.nada && t < T.con) rotulo = pill("NOTHING...", 540, 790, pop(t, T.nada));
  else if (t > T.pula && t < T.flip) rotulo = pill("IT MOVES!", 540, 790, pop(t, T.pula));
  else if (t > T.flip && t < T.desl) rotulo = pill("FLIP IT!", 540, 790, pop(t, T.flip), C.azulClaro);
  else if (t > T.norte) rotulo = pill("BACK TO NORTH", 540, 790, pop(t, T.norte), C.verde);
  return `<g opacity="${v}">${faixa("EXPERIMENT #1", pop(t, 0.1), { y: 170 })}
   <rect x="40" y="${yM}" width="1000" height="40" rx="12" fill="#B9773F" stroke="${C.contorno}" stroke-width="7"/>
   <rect x="90" y="${yM + 40}" width="34" height="200" fill="#8B5428" stroke="${C.contorno}" stroke-width="6"/><rect x="956" y="${yM + 40}" width="34" height="200" fill="#8B5428" stroke="${C.contorno}" stroke-width="6"/>
   ${bussola(cx, cy, 150, ang)}${fio(d, t, corrente)}${pil}${setas}
   ${faisca(xP, yP, prog(t, T.con + 0.45, T.con + 0.95))}${faisca(cx, cy - 170, prog(t, T.pula, T.pula + 0.6))}${rotulo}</g>`;
}

function porque(t, v) {
  if (v <= 0) return "";
  const x = 540, y = 820, a = pop(t, T.so);
  const s = t > T.rev + 0.3 ? -1 : 1, giroAnel = s * t * 50;
  const aneis = [150, 240, 330].map((r, i) => { const e = suave(prog(t, T.circ - 0.4 + i * 0.2, T.circ + 0.1 + i * 0.2)) || suave(prog(t, T.campo, T.campo + 0.5)) * (i === 0 ? 1 : 0);
    return e > 0 ? `<circle cx="${x}" cy="${y}" r="${r * e}" fill="none" stroke="#4FB3F6" stroke-width="10" stroke-dasharray="40 26" stroke-dashoffset="${-giroAnel * 1.2}" opacity="0.9"/>` +
      [0, 120, 240].map(g => { const an = (g + giroAnel) * Math.PI / 180; return seta(x + r * Math.cos(an), y + r * Math.sin(an), g + giroAnel + (s > 0 ? 90 : -90), "#4FB3F6", 1.1 * e); }).join("") : ""; }).join("");
  const al = suave(prog(t, T.alinha, T.alinha + 0.6)), inv = suave(prog(t, T.rev + 0.3, T.rev + 0.9));
  const mini = [35, 145, 215, 325].map(g => { const r = 420, an = g * Math.PI / 180;
    return bussola(x + r * Math.cos(an), y + r * Math.sin(an), 62, al * (g + 180) + inv * 180 + 3 * onda(t, 1, g)); }).join("");
  return `<g opacity="${v}">${faixa("WHAT'S GOING ON?", a, { y: 170, cor: C.roxo })}${aneis}
   <g transform="translate(${x} ${y}) scale(${a})"><circle r="70" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="8"/><circle r="22" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5" filter="url(#fGlow)"/></g>
   ${t > T.ima - 0.2 ? `<g opacity="${pop(t, T.ima)}">${mini}</g>` : ""}
   ${pill(t < T.rev ? "CURRENT" : "REVERSE IT", x, 290, pop(t, t < T.rev ? T.cur : T.rev), t < T.rev ? C.amarelo : C.laranja)}
   ${pill("MAGNETIC FIELD", x, 1250, pop(t, T.campo), "#4FB3F6")}</g>`;
}

function raioG(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M30,-150 L-80,15 L-5,15 L-40,150 L85,-30 L10,-30 L60,-150 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="9" stroke-linejoin="round"/></g>`; }
function imaG(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110,120 L-110,-10 A110,110 0 0 1 110,-10 L110,120 L45,120 L45,-10 A45,45 0 0 0 -45,-10 L-45,120 Z" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="9" stroke-linejoin="round"/>
  <rect x="-110" y="70" width="65" height="50" fill="#EDEDED" stroke="${C.contorno}" stroke-width="7"/><rect x="45" y="70" width="65" height="50" fill="#EDEDED" stroke="${C.contorno}" stroke-width="7"/></g>`; }
function historia(t, v) {
  if (v <= 0) return "";
  const junta = suave(prog(t, T.conn, T.conn + 0.6)), dx = 230 * (1 - junta) + 110;
  const sinal = t < T.conn ? "≠" : "=";
  return `<g opacity="${v}">${faixa(t < T.dk ? "BACK THEN..." : "DENMARK · 1820", pop(t, t < T.dk ? T.crazy : T.dk), { y: 170, cor: t < T.dk ? C.cinza : C.verde })}
   ${raioG(540 - dx, 560 + 8 * onda(t, 1), pop(t, T.crazy + 0.4))}${imaG(540 + dx, 580 + 8 * onda(t, 1, 1), pop(t, T.crazy + 0.7))}
   ${pill("ELECTRICITY", 540 - dx, 790, pop(t, T.crazy + 0.4) * (1 - junta))}${pill("MAGNETISM", 540 + dx, 790, pop(t, T.crazy + 0.7) * (1 - junta), "#F4A3A3")}
   <text x="540" y="610" text-anchor="middle" font-size="${160 * pop(t, t < T.conn ? T.crazy + 1.0 : T.conn)}" fill="#fff" stroke="${C.contorno}" stroke-width="8" paint-order="stroke">${sinal}</text>
   ${t > T.dk ? calendario(540, 1080, "DENMARK", "1820", pop(t, T.dk)) : ""}
   ${pill("ELECTROMAGNETISM", 540, 790, pop(t, T.conn + 0.3), C.amarelo)}
   ${confete(t, T.conn + 0.3, 540, 600)}</g>`;
}

function empurra(t, v) {
  if (v <= 0) return "";
  const desloc = t > T.push ? 60 * backOut(prog(t, T.push, T.push + 0.4)) : 0;
  const giro = t > T.spin ? (t - T.spin) * 360 : 0, mostraGiro = t > T.spin - 0.2;
  const ima = `<rect x="140" y="520" width="200" height="520" rx="20" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="8"/><text x="240" y="800" text-anchor="middle" font-size="110" fill="#fff">N</text>
     <rect x="740" y="520" width="200" height="520" rx="20" fill="${C.azul}" stroke="${C.contorno}" stroke-width="8"/><text x="840" y="800" text-anchor="middle" font-size="110" fill="#fff">S</text>`;
  const fioReto = mostraGiro ? "" : `<g transform="translate(0 ${-desloc})">${fio("M540,480 L540,1080", t, 1, 16)}<circle cx="540" cy="780" r="26" fill="${C.amarelo}" filter="url(#fGlow)"/></g>
     ${t > T.push ? seta(540, 420 - desloc, -90, C.amarelo, 2.2 * pop(t, T.push)) : ""}`;
  const espira = mostraGiro ? `<g transform="translate(540 780)"><g transform="scale(${Math.cos(giro * Math.PI / 180).toFixed(3)} 1)">${fio("M-150,-260 L150,-260 L150,260 L-150,260 Z", t, 1, 16)}</g>
     <circle r="22" fill="${C.cinza}" stroke="${C.contorno}" stroke-width="5"/><path d="M0,-330 A330,330 0 0 1 300,-140" fill="none" stroke="${C.amarelo}" stroke-width="10" opacity="${pop(t, T.spin)}"/>${seta(300, -140, 115, C.amarelo, 1.6 * pop(t, T.spin))}</g>` : "";
  return `<g opacity="${v}">${faixa(mostraGiro ? "PUSH, PUSH... SPIN!" : "WIRE + MAGNET", pop(t, mostraGiro ? T.spin : T.changed + 0.1), { y: 170, cor: C.laranja })}
   <g opacity="${Math.min(1, pop(t, T.changed + 0.2))}">${ima}</g>${t > T.inside ? fioReto : ""}${espira}
   ${t > T.push && !mostraGiro ? pill("PUSHED!", 540, 1250, pop(t, T.push)) : ""}</g>`;
}

function hoje(t, v) {
  if (v <= 0) return "";
  const giro = t * 300, vib = t > T.phone ? 6 * Math.sin(t * 80) : 0;
  const cel = `<g transform="translate(${830 + vib} 1080) scale(${pop(t, T.phone)})"><rect x="-70" y="-130" width="140" height="260" rx="22" fill="#2B2F55" stroke="${C.contorno}" stroke-width="8"/><rect x="-52" y="-105" width="104" height="190" rx="8" fill="#4FB3F6"/></g>`;
  return `<g opacity="${v}">${faixa("THAT'S AN ELECTRIC MOTOR", pop(t, T.thats2), { y: 170, cor: C.laranja })}
   ${motorIcone(540, 620, 1.45 * pop(t, T.thats2 + 0.1), giro)}
   ${carro(260, 1110 + 8 * onda(t, 2), 0.95 * pop(t, T.car))}
   ${ventilador(560, 1010, 0.7 * pop(t, T.fan), giro * 1.5)}${cel}
   ${t > T.started ? bussola(540, 620, 120 * pop(t, T.started), 25 * onda(t, 1.2)) : ""}</g>`;
}

function proximo(t, v) {
  if (v <= 0) return "";
  return `<g opacity="${v}">${faixa("NEXT TIME", pop(t, T.next), { y: 170, cor: C.vermelho })}
   ${motorIcone(540, 720, 1.3 * pop(t, T.next + 0.1), Math.sin(t * 3) * 20)}
   <text x="540" y="1180" text-anchor="middle" font-size="${200 * pop(t, T.machine)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="9" paint-order="stroke">?</text></g>`;
}

function render(t) {
  desenhar(cena(lousaFundo() +
    experimento(t, Math.min(1, 1 - prog(t, T.so - 0.15, T.so + 0.15))) +
    porque(t, vis(t, T.so, T.crazy)) + historia(t, vis(t, T.crazy, T.changed)) +
    empurra(t, vis(t, T.changed, T.thats2)) + hoje(t, vis(t, T.thats2, T.next)) + proximo(t, Math.min(1, prog(t, T.next - 0.15, T.next + 0.15)))));
}
