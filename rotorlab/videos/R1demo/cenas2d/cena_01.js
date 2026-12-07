// R1 (demo): experimento da bússola. Uma cena única; tempos presos às palavras (palavras.js).
function cueW(p, n = 1) { let k = 0; const a = p.toLowerCase();
  for (const w of PALAVRAS) { if (w.w.toLowerCase().replace(/[^a-z0-9]/g, "") === a) { k++; if (k === n) return w.i; } }
  throw new Error("palavra não encontrada: " + p); }
const T = {}; for (const [k, p, n] of [["nada","nothing"],["now","now"],["con","connect"],["pula","jumps"],["flip","flip"],["outro","other"],
  ["why","why"],["cur","current"],["campo","field"],["sente","feels"],["this","this"],["dk","denmark"],["ano","1820"],["hoje","today"],["motor","motor"]]) T[k] = cueW(p, n);
const FIM = PALAVRAS[PALAVRAS.length - 1].f;

function lousaFundo(t) {
  const giz = 'stroke="#FFFFFF" fill="none" stroke-width="3" opacity="0.18"';
  const tx = (x, y, s, txt, r = 0) => `<text x="${x}" y="${y}" font-size="${s}" fill="#FFFFFF" opacity="0.18" transform="rotate(${r} ${x} ${y})" font-family="DejaVu Serif" font-style="italic" font-weight="400">${txt}</text>`;
  return `<rect width="1080" height="1920" fill="#101016"/>
  <g ${giz}>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${300 + i * 110}" x2="1080" y2="${300 + i * 110}" opacity="0.4"/>`).join("")}
  <circle cx="160" cy="430" r="100"/><circle cx="160" cy="430" r="55"/><path d="M780,330 q60,-80 120,0 t120,0"/>
  <path d="M60,1290 l80,-50 l80,50 l80,-50 l80,50"/></g>
  ${tx(560, 440, 50, "B = μ₀ I / 2πr", -4)}${tx(70, 720, 42, "F = I L × B", 3)}${tx(80, 1790, 40, "∮ B · dl = μ₀ I")}`;
}
function seta(x, y, ang, cor, s = 1) { return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><path d="M-22,-16 L14,0 L-22,16 Z" fill="${cor}" stroke="${C.contorno}" stroke-width="4"/></g>`; }
function pill(txt, x, y, esc, cor = C.amarelo) { if (esc <= 0) return ""; const w = txt.length * 30 + 80;
  return `<g transform="translate(${x} ${y}) scale(${esc})"><rect x="${-w / 2}" y="-45" width="${w}" height="90" rx="45" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/><text y="17" text-anchor="middle" font-size="48" fill="${C.contorno}">${txt}</text></g>`; }

function experimento(t, vis) {
  if (vis <= 0) return "";
  const yM = 1180, bx = 840, cx = 420, cy = 1010;
  // agulha: parada -> pula para 70 -> volta e vai para -70
  let ang = 3 * onda(t, 0.6);
  if (t > T.pula) ang = 70 * backOut(prog(t, T.pula - 0.1, T.pula + 0.45)) + 2 * onda(t, 1.5);
  if (t > T.outro - 0.25) ang = 70 - 140 * backOut(prog(t, T.outro - 0.25, T.outro + 0.35)) + 2 * onda(t, 1.5);
  const liga = suave(prog(t, T.con, T.con + 0.5));             // fio encosta na pilha
  const giro = 180 * suave(prog(t, T.flip, T.flip + 0.6));      // pilha virando
  const corrente = t > T.con + 0.5 ? 1 : 0;
  const sentido = t > T.flip + 0.6 ? -1 : 1;
  const yPonta = 905 + (1 - liga) * 60, xPonta = bx - 30 * (1 - liga);
  const d = `M120,${cy} L${bx - 60},${cy} Q${bx},${cy} ${xPonta},${yPonta}`;
  const pilhaSvg = `<g transform="translate(${bx} 1030) rotate(${giro})"><rect x="-45" y="-90" width="90" height="180" rx="16" fill="#2B2F55" stroke="${C.contorno}" stroke-width="7"/>
     <rect x="-45" y="-90" width="90" height="62" rx="16" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7"/><rect x="-16" y="-110" width="32" height="22" rx="5" fill="${C.cinza}" stroke="${C.contorno}" stroke-width="5"/>
     <text y="45" text-anchor="middle" font-size="56" fill="#fff">+</text></g>`;
  const setas = corrente ? [200, 300, 640].map((x, i) => seta(x, cy - 45, sentido > 0 ? 0 : 180, C.amarelo, 0.9 + 0.1 * onda(t, 2, i))).join("") : "";
  return `<g opacity="${vis}">
   ${faixa("EXPERIMENT #1", pop(t, 0.1), { y: 170 })}
   <rect x="40" y="${yM}" width="1000" height="40" rx="12" fill="#B9773F" stroke="${C.contorno}" stroke-width="7"/>
   <rect x="90" y="${yM + 40}" width="34" height="200" fill="#8B5428" stroke="${C.contorno}" stroke-width="6"/><rect x="956" y="${yM + 40}" width="34" height="200" fill="#8B5428" stroke="${C.contorno}" stroke-width="6"/>
   <g transform="translate(0 ${-30 * (1 - pop(t, 0.2))})" opacity="${pop(t, 0.2) > 0 ? 1 : 0}">${bussola(cx, cy, 150, ang)}</g>
   ${fio(d, t, corrente * sentido >= 0 ? corrente : corrente)}
   ${pilhaSvg}${setas}
   ${faisca(xPonta, yPonta, prog(t, T.con + 0.45, T.con + 0.95))}
   ${faisca(cx, cy - 170, prog(t, T.pula, T.pula + 0.6))}
   ${t > T.nada && t < T.now ? pill("NOTHING...", 540, 790, pop(t, T.nada)) : ""}
   ${t > T.pula ? pill(t < T.flip ? "IT MOVES!" : "FLIP IT!", 540, 790, pop(t, T.pula), t < T.flip ? C.amarelo : C.azulClaro) : ""}
  </g>`;
}

function porque(t, vis) {
  if (vis <= 0) return "";
  const x = 540, y = 820, a = pop(t, T.why);
  const aneis = [150, 240, 330].map((r, i) => { const e = suave(prog(t, T.campo - 0.1 + i * 0.2, T.campo + 0.4 + i * 0.2));
    return e > 0 ? `<circle cx="${x}" cy="${y}" r="${r * e}" fill="none" stroke="#4FB3F6" stroke-width="10" stroke-dasharray="40 26" stroke-dashoffset="${-t * 60}" opacity="0.9"/>` +
      [0, 120, 240].map(g => { const ang = (g + t * 40) * Math.PI / 180; return seta(x + r * Math.cos(ang), y + r * Math.sin(ang), g + t * 40 + 90, "#4FB3F6", 1.1 * e); }).join("") : ""; }).join("");
  const sente = suave(prog(t, T.sente, T.sente + 0.6));
  const mini = [35, 145, 215, 325].map(g => { const r = 420, ang = g * Math.PI / 180;
    return bussola(x + r * Math.cos(ang), y + r * Math.sin(ang), 62, (1 - sente) * 0 + sente * (g + 180) + 3 * onda(t, 1, g)); }).join("");
  return `<g opacity="${vis}">
   ${faixa("WHY?", a, { y: 170, cor: C.roxo })}
   ${aneis}
   <g transform="translate(${x} ${y}) scale(${a})"><circle r="70" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="8"/><circle r="22" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5" filter="url(#fGlow)"/></g>
   ${t > T.sente - 0.2 ? `<g opacity="${sente}">${mini}</g>` : ""}
   ${pill("CURRENT", x, 330 - 40, pop(t, T.cur))}${pill("MAGNETIC FIELD", x, 1245, pop(t, T.campo), "#4FB3F6")}
  </g>`;
}

function historia(t, vis) {
  if (vis <= 0) return "";
  return `<g opacity="${vis}">${faixa("FIRST SEEN", pop(t, T.this), { y: 170, cor: C.verde })}
   <g transform="translate(540 620)" opacity="${pop(t, T.dk) > 0 ? 1 : 0}"><g transform="scale(${pop(t, T.dk)})">
    <rect x="-260" y="-160" width="520" height="320" rx="20" fill="#C8102E" stroke="${C.contorno}" stroke-width="8"/>
    <rect x="-130" y="-160" width="70" height="320" fill="#FFFFFF"/><rect x="-260" y="-35" width="520" height="70" fill="#FFFFFF"/>
    <rect x="-260" y="-160" width="520" height="320" rx="20" fill="none" stroke="${C.contorno}" stroke-width="8"/></g></g>
   ${pill("DENMARK", 540, 860, pop(t, T.dk + 0.15))}
   ${calendario(540, 1100, "YEAR", "1820", pop(t, T.ano))}</g>`;
}

function hoje(t, vis) {
  if (vis <= 0) return "";
  const giro = t * 300;
  return `<g opacity="${vis}">${faixa("EVERY ELECTRIC MOTOR", pop(t, T.hoje), { y: 170, cor: C.laranja })}
   ${motorIcone(540, 640, 1.5 * pop(t, T.hoje + 0.1), giro)}
   ${carro(300, 1120 + 8 * onda(t, 2), 1.0 * pop(t, T.motor))}
   ${ventilador(800, 1000, 0.85 * pop(t, T.motor + 0.25), giro * 1.5)}</g>`;
}

function render(t) {
  const vExp = some(t, T.why - 0.15, 0.3), vPq = pop(t, T.why - 0.1, 0.3) * some(t, T.this - 0.15, 0.3),
        vHist = Math.min(1, prog(t, T.this - 0.1, T.this + 0.2)) * some(t, T.hoje - 0.15, 0.3), vHoje = Math.min(1, prog(t, T.hoje - 0.1, T.hoje + 0.2));
  desenhar(cena(lousaFundo(t) + experimento(t, vExp) + porque(t, Math.min(1, vPq)) + historia(t, vHist) + hoje(t, vHoje)));
}
