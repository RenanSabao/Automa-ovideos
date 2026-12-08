// R2: motor homopolar (pilha + ímã + fio). Cena única; tempos presos às palavras (palavras.js).
const nrm = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function cueW(p, n = 1) { let k = 0; for (const w of PALAVRAS) if (nrm(w.w) === p && ++k === n) return w.i; throw new Error("palavra: " + p + " " + n); }
const T = {};
for (const [k, p, n] of [["bat", "battery"], ["mag", "magnet"], ["wire", "copper"], ["noeng", "no", 2], ["stand", "stand"], ["touch", "touch"], ["top", "top"],
  ["mag3", "magnet", 3], ["spin", "spinning"], ["flip", "flip"], ["other", "other"], ["lift", "lift"], ["stops", "stops"],
  ["rem", "remember"], ["cur", "current"], ["field", "field"], ["here", "here"], ["runs", "runs"], ["magown", "magnets"], ["and2", "and", 6],
  ["pushed", "pushed"], ["toward", "toward"], ["away", "away"], ["side", "sideways"], ["right", "right", 2], ["both", "both"],
  ["so", "so"], ["shoved", "shoved"], ["side3", "sideways", 3], ["chasing", "chasing"], ["circle", "circle"],
  ["quick", "quick"], ["shorts", "shorts"], ["hot", "hot"], ["run", "run"], ["few", "few"],
  ["firstv", "first"], ["england", "england"], ["y1821", "1821"], ["wilder", "wilder"], ["dangling", "dangling"], ["mercury", "mercury"], ["circling", "circling"], ["dont", "dont"],
  ["it", "it", 4], ["nonstop", "nonstop"], ["every", "every"], ["motor", "motor"], ["blender", "blender"], ["pickup", "pickup"], ["same", "same"],
  ["but", "but", 2], ["weak", "weak"], ["how", "how"], ["strong", "strong"]]) T[k] = cueW(p, n || 1);
const FIM = PALAVRAS[PALAVRAS.length - 1].f;

function lousaFundo() {
  const giz = 'stroke="#FFFFFF" fill="none" stroke-width="3" opacity="0.18"';
  const tx = (x, y, s, txt, r = 0) => `<text x="${x}" y="${y}" font-size="${s}" fill="#FFFFFF" opacity="0.18" transform="rotate(${r} ${x} ${y})" font-family="DejaVu Serif" font-style="italic" font-weight="400">${txt}</text>`;
  return `<rect width="1080" height="1920" fill="#101016"/>
  <g ${giz}>${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${300 + i * 110}" x2="1080" y2="${300 + i * 110}" opacity="0.4"/>`).join("")}
  <circle cx="930" cy="420" r="90"/><circle cx="930" cy="420" r="45"/><path d="M60,360 q60,-80 120,0 t120,0"/><path d="M60,1290 l80,-50 l80,50 l80,-50 l80,50"/></g>
  ${tx(600, 1560, 50, "F = I L × B", -4)}${tx(60, 1720, 42, "τ = r × F", 3)}${tx(520, 1830, 40, "1821")}`;
}
function seta(x, y, ang, cor, s = 1) { return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><path d="M-22,-16 L14,0 L-22,16 Z" fill="${cor}" stroke="${C.contorno}" stroke-width="4"/></g>`; }
function setaLonga(x1, y1, x2, y2, cor, larg = 14, e = 1) {
  if (e <= 0) return ""; const xe = x1 + (x2 - x1) * e, ye = y1 + (y2 - y1) * e, a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return `<line x1="${x1}" y1="${y1}" x2="${xe}" y2="${ye}" stroke="${C.contorno}" stroke-width="${larg + 10}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${xe}" y2="${ye}" stroke="${cor}" stroke-width="${larg}" stroke-linecap="round"/>${seta(xe, ye, a, cor, 2.2)}`;
}
function pill(txt, x, y, esc, cor = C.amarelo) { if (esc <= 0) return ""; const w = txt.length * 33 + 90;
  return `<g transform="translate(${x} ${y}) scale(${esc})"><rect x="${-w / 2}" y="-45" width="${w}" height="90" rx="45" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/><text y="17" text-anchor="middle" font-size="48" fill="${C.contorno}">${txt}</text></g>`; }
const vis = (t, a, b) => Math.min(prog(t, a - 0.15, a + 0.15), 1 - prog(t, b - 0.15, b + 0.15));
const X = (x, y, s) => s <= 0 ? "" : `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="${C.vermelho}" stroke-width="22" stroke-linecap="round"/></g>`;

// ímã de disco (vista lateral) com polos
function imaDisco(x, y, w, h, s, virado) {
  const cTop = virado ? C.azul : C.vermelho, cBot = virado ? C.vermelho : C.azul, lt = virado ? "S" : "N", lb = virado ? "N" : "S";
  return `<g transform="translate(${x} ${y}) scale(${s})">
   <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h / 2}" fill="${cTop}" stroke="${C.contorno}" stroke-width="7"/>
   <rect x="${-w / 2}" y="0" width="${w}" height="${h / 2}" fill="${cBot}" stroke="${C.contorno}" stroke-width="7"/>
   <ellipse cx="0" cy="${-h / 2}" rx="${w / 2}" ry="22" fill="#D9D9E3" stroke="${C.contorno}" stroke-width="7"/>
   <text x="${w / 2 - 40}" y="${-h / 4 + 14}" text-anchor="middle" font-size="40" fill="#fff">${lt}</text><text x="${w / 2 - 40}" y="${h / 4 + 14}" text-anchor="middle" font-size="40" fill="#fff">${lb}</text></g>`;
}
function pilhaAA(x, y, s, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
   <rect x="-60" y="-170" width="120" height="340" rx="18" fill="#2B2F55" stroke="${C.contorno}" stroke-width="7"/>
   <rect x="-60" y="-170" width="120" height="110" rx="18" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7"/>
   <rect x="-20" y="-195" width="40" height="28" rx="6" fill="${C.cinza}" stroke="${C.contorno}" stroke-width="5"/>
   <text y="-98" text-anchor="middle" font-size="56" fill="${C.contorno}">+</text><text y="80" text-anchor="middle" font-size="46" fill="#fff">AA</text></g>`;
}
// fio que gira em volta da pilha: ângulo th (graus) em torno do eixo vertical
function fioGiro(cx, yTop, yBase, R, th, t, acesa, z) {
  const c = Math.cos(th * Math.PI / 180), xs = cx + R * c;
  const d = `M${cx},${yTop} Q${cx + R * 0.7 * c},${yTop - 40} ${xs},${yTop + 60} L${xs},${yBase - 40} Q${xs},${yBase} ${cx + (R - 30) * c},${yBase}`;
  return fio(d, t, acesa, 14);
}

function experimento(t, v) {
  if (v <= 0) return "";
  const yMag = 1150, cx = 540;
  const monta = suave(prog(t, T.stand, T.stand + 0.7));
  // antes de montar: peças lado a lado; depois: pilha em pé sobre o ímã
  const bx = cx + (1 - monta) * -260, by = (yMag - 205) * monta + 960 * (1 - monta);
  const brot = -90 * (1 - monta) * (t < T.stand ? 1 : 1);
  const mx = cx + (1 - monta) * 220;
  const virar = suave(prog(t, T.flip, T.flip + 0.5)), virado = t > T.flip + 0.25;
  const encosta = suave(prog(t, T.touch, T.mag3 + 0.3)) * (1 - suave(prog(t, T.lift, T.lift + 0.5)));
  const ligado = t > T.mag3 + 0.2 && t < T.lift + 0.3;
  // velocidade angular: acelera no "spinning", inverte no "other", para no "stops"
  let th = 0;
  const w1 = 400, w2 = -400;
  if (t > T.mag3 + 0.2) th = w1 * Math.min(t, T.flip) - w1 * (T.mag3 + 0.2);
  if (t > T.other - 0.2) th = w1 * (T.flip - T.mag3 - 0.2) + w2 * (Math.min(t, T.lift + 0.4) - (T.other - 0.2));
  // th = 0: fio do lado direito, de frente
  const R = 150;
  const s = Math.sin(th * Math.PI / 180);
  const fioY = -60 * (1 - encosta);
  const fioV = pop(t, T.wire);
  const fioSvg = monta > 0.95 ? `<g transform="translate(0 ${fioY})" opacity="${Math.min(1, fioV)}">${fioGiro(cx, yMag - 410, yMag + 30, R * encosta + 40 * (1 - encosta), th, t, ligado ? 1 : 0)}</g>`
    : `<g transform="translate(${cx + 20} 560) scale(${fioV})">${fio("M-160,0 Q0,-70 160,0 L160,170", t, 0, 14)}</g>`;
  const atras = monta > 0.95 && s < 0;
  const bateria = pilhaAA(bx, by, pop(t, T.bat - 0.2), brot);
  const ima = `<g transform="translate(${mx} ${yMag}) scale(1 ${Math.max(0.02, Math.abs(Math.cos(virar * Math.PI)))})">${imaDisco(0, 0, 260, 90, pop(t, T.mag - 0.2), virado)}</g>`;
  const giroSeta = ligado && t > T.spin - 0.3 ? `<g opacity="${pop(t, T.spin - 0.3)}"><path d="M${cx - 230},${yMag - 470} A240,60 0 0 ${t < T.other ? 0 : 1} ${cx + 230},${yMag - 470}" fill="none" stroke="${C.amarelo}" stroke-width="10"/>${seta(t < T.other ? cx + 230 : cx - 230, yMag - 470, t < T.other ? 70 : 110, C.amarelo, 1.6)}</g>` : "";
  let rotulo = "";
  if (t > T.noeng && t < T.stand) rotulo = pill("NO ENGINE", 540, 1260, pop(t, T.noeng), C.laranja);
  else if (t > T.spin && t < T.flip) rotulo = pill("IT SPINS!", 540, 1260, pop(t, T.spin));
  else if (t > T.other && t < T.lift) rotulo = pill("OTHER WAY!", 540, 1260, pop(t, T.other), C.azulClaro);
  else if (t > T.stops) rotulo = pill("STOP", 540, 1260, pop(t, T.stops), C.verde);
  return `<g opacity="${v}">${faixa("EXPERIMENT #2", pop(t, 0.1), { y: 170 })}
   ${t > T.flip - 0.1 && t < T.other + 0.4 ? faixa("FLIP THE MAGNET", pop(t, T.flip), { y: 170, cor: C.azul }) : ""}
   <g transform="translate(540 1150) scale(1.3) translate(-540 -1150)">${atras ? fioSvg : ""}${ima}${bateria}${!atras ? fioSvg : ""}${giroSeta}
   ${faisca(cx, yMag - 400, prog(t, T.touch + 0.6, T.touch + 1.2))}${faisca(cx + R, yMag + 20, prog(t, T.mag3, T.mag3 + 0.6))}</g>${rotulo}</g>`;
}

function porque(t, v) {
  if (v <= 0) return "";
  const x = 540, y1 = 380, y2 = 1150;
  const corOn = t > T.cur - 0.2;
  // ímã visto de frente atrás do fio, campo saindo da tela (⊙)
  const disco = `<g opacity="${pop(t, T.field)}"><circle cx="${x}" cy="760" r="330" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="9" opacity="0.85"/>
     <text x="${x + 220}" y="520" font-size="70" fill="#fff">N</text></g>`;
  const pontos = t > T.magown - 0.2 ? Array.from({ length: 12 }, (_, i) => { const px = 340 + (i % 4) * 133, py = 560 + Math.floor(i / 4) * 200;
    return `<g opacity="${pop(t, T.magown + i * 0.05)}"><circle cx="${px}" cy="${py}" r="26" fill="none" stroke="#4FB3F6" stroke-width="7"/><circle cx="${px}" cy="${py}" r="8" fill="#4FB3F6"/></g>`; }).join("") : "";
  const fioV = `${fio(`M${x},${y1} L${x},${y2}`, t, corOn ? 1 : 0, 22)}`;
  const setasCur = t > T.runs ? [480, 760, 1040].map((yy, i) => seta(x, yy + 20 * onda(t, 1.5, i), 90, C.amarelo, 1.6)).join("") : "";
  const empurra = t > T.side ? 140 * backOut(prog(t, T.side, T.side + 0.5)) : 0;
  const tw = pop(t, T.toward), aw = pop(t, T.away);
  return `<g opacity="${v}">${faixa(t < T.and2 ? "REMEMBER?" : "PUSHED!", pop(t, t < T.and2 ? T.rem : T.pushed), { y: 170, cor: t < T.and2 ? C.roxo : C.laranja })}
   ${disco}${pontos}<g transform="translate(${t > T.side ? empurra * 0.3 : 0} 0)">${fioV}${setasCur}</g>
   ${pill("CURRENT", 250, 400, pop(t, T.cur) * (1 - prog(t, T.and2, T.and2 + 0.3)))}${pill("MAGNETIC FIELD", 540, 1215, pop(t, T.field), "#4FB3F6")}
   ${t > T.toward - 0.2 && t < T.side ? pill("TOWARD?", 250, 380, tw, C.cinza) + X(250, 380, pop(t, T.toward + 0.5)) : ""}
   ${t > T.away - 0.2 && t < T.side ? pill("AWAY?", 830, 380, aw, C.cinza) + X(830, 380, pop(t, T.away + 0.5)) : ""}
   ${setaLonga(x + 40, 760, x + 300, 760, C.vermelho, 18, suave(prog(t, T.side, T.side + 0.4)))}
   ${t > T.side ? pill("SIDEWAYS", 800, 900, pop(t, T.side), C.vermelho) : ""}
   ${t > T.right ? `<g opacity="${pop(t, T.right)}"><path d="M${x + 40},700 L${x + 100},700 L${x + 100},760" fill="none" stroke="#fff" stroke-width="7"/><text x="${x + 120}" y="710" font-size="54" fill="#fff">90°</text></g>` : ""}</g>`;
}

function circulo(t, v) {
  if (v <= 0) return "";
  const cx = 540, cy = 800, R = 300;
  const t0 = T.shoved, passos = Math.max(0, Math.min(16, Math.floor((t - t0) / 0.35)));
  const frac = (t - t0) / 0.35 - passos;
  const ang = (passos + Math.min(1, frac)) * 22.5;
  let trilha = "";
  for (let k = 0; k < passos; k++) { const a = k * 22.5 * Math.PI / 180;
    trilha += seta(cx + R * Math.cos(a - Math.PI / 2), cy + R * Math.sin(a - Math.PI / 2), k * 22.5, C.vermelho, 1.1); }
  const a = ang * Math.PI / 180, px = cx + R * Math.cos(a - Math.PI / 2), py = cy + R * Math.sin(a - Math.PI / 2);
  const circ = t > T.circle - 0.2 ? `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.amarelo}" stroke-width="12" stroke-dasharray="${2 * Math.PI * R * suave(prog(t, T.circle - 0.2, T.circle + 0.5))} 9999" transform="rotate(-90 ${cx} ${cy})"/>` : "";
  return `<g opacity="${v}">${faixa("VIEW FROM ABOVE", pop(t, T.so), { y: 170, cor: C.verde })}
   <circle cx="${cx}" cy="${cy}" r="140" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="62" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7"/><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="54" fill="${C.contorno}">+</text>
   ${trilha}${circ}
   <line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="#B5651D" stroke-width="14" stroke-linecap="round"/>
   <circle cx="${px}" cy="${py}" r="24" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="6"/>
   ${t > T.shoved ? setaLonga(px, py, px + 120 * Math.cos(a), py + 120 * Math.sin(a), C.vermelho, 12, 1) : ""}
   ${pill(t < T.circle ? "PUSH... PUSH..." : "A CIRCLE!", 540, 1240, pop(t, t < T.circle ? T.shoved : T.circle), t < T.circle ? C.vermelho : C.amarelo)}</g>`;
}

function aviso(t, v) {
  if (v <= 0) return "";
  const calor = suave(prog(t, T.hot - 0.3, T.hot + 0.4));
  const segs = t > T.few ? Math.min(3, Math.floor((t - T.few) / 0.3) + 1) : 0;
  const ondas = calor > 0 ? [0, 1, 2].map(i => `<path d="M${430 + i * 110},${560 - 20 * onda(t, 1.5, i)} q25,-40 0,-80 q-25,-40 0,-80" fill="none" stroke="${C.laranja}" stroke-width="10" stroke-linecap="round" opacity="${calor * (0.6 + 0.4 * onda(t, 2, i))}"/>`).join("") : "";
  return `<g opacity="${v}">${faixa("QUICK WARNING", pop(t, T.quick), { y: 170, cor: C.vermelho })}
   ${pilhaAA(540, 830, pop(t, T.shorts), 0)}
   ${fio("M540,640 Q700,600 720,700 L720,1000 Q720,1040 640,1040", t, 1, 16)}
   <path d="M540,640 Q700,600 720,700 L720,1000 Q720,1040 640,1040" fill="none" stroke="${C.laranja}" stroke-width="16" stroke-linecap="round" opacity="${calor * (0.7 + 0.3 * onda(t, 3))}"/>
   ${ondas}${carimbo("HOT!", 800, 520, pop(t, T.hot), { cor: C.laranja })}
   ${t > T.run ? `<g transform="translate(260 1000) scale(${pop(t, T.run)})"><circle r="110" fill="#fff" stroke="${C.contorno}" stroke-width="8"/>
     <text y="30" text-anchor="middle" font-size="96" fill="${C.contorno}">${segs || ""}s</text></g>` : ""}
   ${pill("A FEW SECONDS", 540, 1240, pop(t, T.few), C.amarelo)}</g>`;
}

function historia(t, v) {
  if (v <= 0) return "";
  const cx = 540, by = 1000, th = (t - T.dangling) * 220;
  const ponta = t > T.dangling ? `${cx + 130 * Math.cos(th * Math.PI / 180)},${by - 20 + 25 * Math.sin(th * Math.PI / 180)}` : `${cx + 130},${by - 20}`;
  const ligado = t > T.dangling ? 1 : 0;
  return `<g opacity="${v}">${faixa("ENGLAND · 1821", pop(t, T.england), { y: 170, cor: C.verde })}
   ${t < T.wilder + 0.2 ? calendario(540, 700, "ENGLAND", "1821", pop(t, T.y1821) * (1 - prog(t, T.wilder - 0.1, T.wilder + 0.2))) : ""}
   ${t > T.wilder ? `<g opacity="${pop(t, T.wilder)}">
     <path d="M${cx - 260},${by - 60} Q${cx - 250},${by + 160} ${cx},${by + 170} Q${cx + 250},${by + 160} ${cx + 260},${by - 60} Z" fill="#C9A27A" stroke="${C.contorno}" stroke-width="8"/>
     <ellipse cx="${cx}" cy="${by - 30}" rx="230" ry="45" fill="#C8CDD6" stroke="${C.contorno}" stroke-width="6" opacity="${pop(t, T.mercury)}"/>
     <rect x="${cx - 35}" y="${by - 330}" width="70" height="320" rx="10" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="7"/><text x="${cx}" y="${by - 280}" text-anchor="middle" font-size="44" fill="#fff">N</text>
     <line x1="${cx + 60}" y1="${by - 520}" x2="${cx - 300}" y2="${by - 520}" stroke="${C.cinza}" stroke-width="12"/>
     <path d="M${cx + 60},${by - 520} L${ponta}" stroke="#B5651D" stroke-width="12" fill="none" stroke-linecap="round"/>
     <path d="M${cx + 60},${by - 520} L${ponta}" stroke="#FFE38A" stroke-width="7" fill="none" stroke-dasharray="18 30" stroke-dashoffset="${-t * 160}" opacity="${ligado}"/></g>` : ""}
   ${t > T.mercury ? pill("MERCURY", 820, 1220, pop(t, T.mercury), C.cinza) : ""}
   ${carimbo("DON'T TRY THIS", 540, 470, pop(t, T.dont), { cor: C.vermelho, tam: 80 })}</g>`;
}

function liquidificador(x, y, s, ang) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70,-200 L70,-200 L55,0 L-55,0 Z" fill="#D6F1FF" fill-opacity="0.8" stroke="${C.contorno}" stroke-width="7"/>
   <g transform="translate(0 -20) scale(${Math.cos(ang * Math.PI / 180).toFixed(3)} 1)"><path d="M-45,0 L45,0" stroke="${C.cinza}" stroke-width="12"/></g>
   <rect x="-85" y="0" width="170" height="90" rx="14" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="7"/><circle cx="0" cy="45" r="18" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5"/></g>`;
}
function picape(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-190,30 L-190,-40 L-40,-40 L-10,-105 L90,-105 L130,-40 L190,-30 L190,30 Z" fill="${C.verde}" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
   <path d="M0,-90 L80,-90 L108,-45 L-20,-45 Z" fill="#D6F1FF" stroke="${C.contorno}" stroke-width="6"/><line x1="-40" y1="-40" x2="-40" y2="30" stroke="${C.contorno}" stroke-width="6"/>
   <circle cx="-110" cy="35" r="40" fill="#2E2E36" stroke="${C.contorno}" stroke-width="6"/><circle cx="-110" cy="35" r="15" fill="#C9C9D1"/>
   <circle cx="120" cy="35" r="40" fill="#2E2E36" stroke="${C.contorno}" stroke-width="6"/><circle cx="120" cy="35" r="15" fill="#C9C9D1"/>
   <path d="M60,-20 L80,-20 L68,5 L88,5 L56,38 L66,12 L48,12 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="4"/></g>`;
}
function hoje(t, v) {
  if (v <= 0) return "";
  const giro = t * 300;
  return `<g opacity="${v}">${faixa(t < T.every ? "FIRST NONSTOP MOTION" : "SAME PUSH TODAY", pop(t, t < T.every ? T.it : T.every), { y: 170, cor: C.laranja })}
   ${t < T.every + 0.3 ? `<g opacity="${1 - prog(t, T.every, T.every + 0.3)}" transform="translate(540 760) scale(${pop(t, T.it)})">${imaDisco(0, 200, 240, 80, 1, false)}${pilhaAA(0, -5, 1, 0)}${fioGiro(0, -200, 180, 140, giro, t, 1)}</g>` : ""}
   ${motorIcone(540, 620, 1.3 * pop(t, T.motor), giro)}
   ${liquidificador(260, 1060 + 6 * onda(t, 3), pop(t, T.blender), giro * 2)}
   ${picape(760, 1090 + 6 * onda(t, 2), 0.95 * pop(t, T.pickup))}
   ${pill("SAME SIDEWAYS PUSH", 540, 1260, pop(t, T.same), C.amarelo)}</g>`;
}

function fim(t, v) {
  if (v <= 0) return "";
  const esc = 1 - 0.45 * suave(prog(t, T.weak, T.weak + 0.8));
  return `<g opacity="${v}">${faixa(t < T.how ? "TOO WEAK" : "MAKE IT STRONG?", pop(t, t < T.how ? T.weak : T.how), { y: 170, cor: C.vermelho })}
   <g transform="translate(540 860) scale(${1.4 * esc * pop(t, T.but)})">${fioGiro(0, -200, 180, 140, t * 200, t, 1)}${pilhaAA(0, -5, 1, 0)}${imaDisco(0, 220, 240, 80, 1, false)}</g>
   ${pill("TOO WEAK", 540, 1240, pop(t, T.weak), C.cinza)}
   <text x="860" y="700" text-anchor="middle" font-size="${220 * pop(t, T.strong)}" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="9" paint-order="stroke">?</text></g>`;
}

function render(t) {
  desenhar(cena(lousaFundo() +
    experimento(t, Math.min(1, 1 - prog(t, T.rem - 0.15, T.rem + 0.15))) +
    porque(t, vis(t, T.rem, T.so)) + circulo(t, vis(t, T.so, T.quick)) + aviso(t, vis(t, T.quick, T.firstv)) +
    historia(t, vis(t, T.firstv, T.it)) + hoje(t, vis(t, T.it, T.but)) + fim(t, Math.min(1, prog(t, T.but - 0.15, T.but + 0.15)))));
}
