// Biblioteca de desenho do canal (estilo cartoon 2D).
// Cada função devolve um pedaço de SVG em texto. As cenas montam o quadro
// inteiro a cada render(t), então tudo é determinístico e pode ser filmado.

const C = {
  contorno: "#1B1B2A", pele: "#F6C59A", bochecha: "#F49A8A",
  parede1: "#FFE3B3", parede2: "#F7B977", chao1: "#C47A45", chao2: "#8A4E2B",
  vermelho: "#D7263D", amarelo: "#FFE066", azul: "#457B9D", azulClaro: "#4FB3F6",
  cobre: "#D9822B", cinza: "#9AA5B1", verde: "#2A9D8F", roxo: "#8E7DBE", laranja: "#E76F51",
};
const L = 7; // espessura do contorno

// ---------- tempo e movimento ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const suave = x => x * x * (3 - 2 * x);
const backOut = x => { const c1 = 1.70158, c3 = c1 + 1; return x <= 0 ? 0 : 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const pop = (t, a, dur = 0.45) => Math.max(0, backOut(prog(t, a, a + dur)));
const some = (t, a, dur = 0.3) => 1 - suave(prog(t, a, a + dur));
const onda = (t, f = 1, fase = 0) => Math.sin(t * f * 2 * Math.PI + fase);
const pisca = (t, lista) => lista.some(b => t > b && t < b + 0.13);

// ---------- defs comuns ----------
function defs() {
  return `<defs>
  <linearGradient id="gParede" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.parede1}"/><stop offset="1" stop-color="${C.parede2}"/></linearGradient>
  <linearGradient id="gChao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.chao1}"/><stop offset="1" stop-color="${C.chao2}"/></linearGradient>
  <linearGradient id="gCeu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FB3F6"/><stop offset="1" stop-color="#BFE8FF"/></linearGradient>
  <linearGradient id="gNoite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E1435"/><stop offset="1" stop-color="#3B2E6E"/></linearGradient>
  <linearGradient id="gMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9773F"/><stop offset="1" stop-color="#8B5428"/></linearGradient>
  <linearGradient id="gAzulRoxo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5B2EFF"/><stop offset="1" stop-color="#00C2FF"/></linearGradient>
  <linearGradient id="gMar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD3F7"/><stop offset="1" stop-color="#4AA8E0"/></linearGradient>
  <radialGradient id="gBrilho"><stop offset="0" stop-color="#FFF7B0"/><stop offset="0.5" stop-color="#FFD54A" stop-opacity="0.8"/><stop offset="1" stop-color="#FFB300" stop-opacity="0"/></radialGradient>
  <radialGradient id="gLuz" cx="0.7" cy="0.15" r="0.9"><stop offset="0" stop-color="#FFF6D8" stop-opacity="0.5"/><stop offset="1" stop-color="#FFF6D8" stop-opacity="0"/></radialGradient>
  <radialGradient id="gHolofote" cx="0.5" cy="0.4" r="0.5"><stop offset="0" stop-color="#FFF6C8" stop-opacity="0.9"/><stop offset="1" stop-color="#FFF6C8" stop-opacity="0"/></radialGradient>
  <filter id="fGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="fSombra" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#5A2E12" flood-opacity="0.35"/></filter>
  </defs>`;
}

// ---------- cenários ----------
function salaFundo({ lousa = true, janela = true } = {}) {
  let s = `<rect width="1080" height="1320" fill="url(#gParede)"/>
  <rect y="1150" width="1080" height="170" fill="#E59A5C"/><rect y="1150" width="1080" height="14" fill="#C9783E"/>
  <rect y="1320" width="1080" height="600" fill="url(#gChao)"/>
  <g stroke="#7A4224" stroke-width="5" opacity="0.6"><line y1="1420" x2="1080" y2="1420"/><line y1="1540" x2="1080" y2="1540"/><line y1="1680" x2="1080" y2="1680"/><line y1="1840" x2="1080" y2="1840"/></g>`;
  if (lousa) s += `<rect x="70" y="262" width="530" height="360" rx="20" fill="#9C5F30" stroke="#3B2A20" stroke-width="7"/>
  <rect x="94" y="286" width="482" height="312" rx="10" fill="#2F7A5A"/>`;
  if (janela) s += `<rect x="652" y="272" width="326" height="356" rx="18" fill="url(#gCeu)" stroke="#3B2A20" stroke-width="7"/>
  <circle cx="905" cy="350" r="38" fill="${C.amarelo}"/>
  <line x1="815" y1="276" x2="815" y2="624" stroke="#FFF4E0" stroke-width="12"/><line x1="656" y1="450" x2="974" y2="450" stroke="#FFF4E0" stroke-width="12"/>
  <rect x="652" y="272" width="326" height="356" rx="18" fill="none" stroke="#3B2A20" stroke-width="7"/>`;
  return s + `<rect width="1080" height="1320" fill="url(#gLuz)"/>`;
}

function mesa(x, y, w) {
  return `<g filter="url(#fSombra)"><rect x="${x}" y="${y}" width="${w}" height="46" rx="14" fill="url(#gMesa)" stroke="#3B2A20" stroke-width="${L}"/>
  <rect x="${x + 30}" y="${y + 40}" width="${w - 60}" height="140" rx="10" fill="#A0622F" stroke="#3B2A20" stroke-width="${L}"/></g>`;
}

// ---------- personagens ----------
// Personagem de corpo inteiro. A cabeça fica em (x, y); com s = 1 os pés ficam
// em y + 650. Os dois braços são desenhados NA FRENTE do corpo, para nunca sumirem.
// estilo de cabelo: "curto", "careca", "branco", "coque"
// bracoD / bracoE: graus para fora (0 = caído ao lado do corpo; 150 = erguido)
function personagem(o) {
  const { x = 540, y = 640, s = 1, casaco = "#2D4C8C", calca = "#3A3A4A", cabelo = "#6B3E26", tipoCabelo = "curto", oculos = false,
    bigode = false, bracoD = 12, bracoE = 12, cruzados = false, surpresa = 0, piscando = false, boca = "sorriso", incl = 0,
    gravata = C.vermelho, olhar = 0, bravo = 0, passo = 0, pulo = 0 } = o;
  const k = L;
  let cab = "";
  if (tipoCabelo === "curto") cab = `<path d="M-120,-30 Q-110,-135 0,-135 Q110,-135 120,-30 Q90,-85 0,-80 Q-90,-85 -120,-30 Z" fill="${cabelo}" stroke="${C.contorno}" stroke-width="${k}" stroke-linejoin="round"/>
    <path d="M-120,-30 L-120,50 L-102,50 L-98,-20 Z" fill="${cabelo}" stroke="${C.contorno}" stroke-width="5"/><path d="M120,-30 L120,50 L102,50 L98,-20 Z" fill="${cabelo}" stroke="${C.contorno}" stroke-width="5"/>`;
  if (tipoCabelo === "branco") cab = `<path d="M-125,10 Q-140,-60 -95,-90 Q-60,-70 -40,-105 Q0,-80 40,-105 Q60,-70 95,-90 Q140,-60 125,10 Q110,-40 0,-60 Q-110,-40 -125,10 Z" fill="${cabelo}" stroke="${C.contorno}" stroke-width="${k}" stroke-linejoin="round"/>`;
  if (tipoCabelo === "careca") cab = `<path d="M-124,30 Q-130,-50 -95,-70 Q-100,-10 -110,40 Z" fill="${cabelo}" stroke="${C.contorno}" stroke-width="5"/><path d="M124,30 Q130,-50 95,-70 Q100,-10 110,40 Z" fill="${cabelo}" stroke="${C.contorno}" stroke-width="5"/>`;
  if (tipoCabelo === "coque") cab = `<circle cx="0" cy="-130" r="40" fill="${cabelo}" stroke="${C.contorno}" stroke-width="${k}"/><path d="M-122,10 Q-120,-130 0,-128 Q120,-130 122,10 Q100,-70 0,-75 Q-100,-70 -122,10 Z" fill="${cabelo}" stroke="${C.contorno}" stroke-width="${k}"/>`;
  const sob = -14 * surpresa + 8 * bravo, sobInc = 10 * bravo;
  const olhoRy = piscando ? 2 : 17 + 5 * surpresa;
  let bocaSvg = `<path d="M-25,95 Q0,112 25,95" fill="none" stroke="${C.contorno}" stroke-width="6" stroke-linecap="round"/>`;
  if (boca === "o") bocaSvg = `<ellipse cx="0" cy="100" rx="16" ry="20" fill="#7A1F2B" stroke="${C.contorno}" stroke-width="5"/>`;
  if (boca === "feliz") bocaSvg = `<path d="M-38,88 Q0,135 38,88 Z" fill="#7A1F2B" stroke="${C.contorno}" stroke-width="6" stroke-linejoin="round"/>`;
  if (boca === "reta") bocaSvg = `<line x1="-24" y1="100" x2="24" y2="100" stroke="${C.contorno}" stroke-width="6" stroke-linecap="round"/>`;
  if (boca === "triste") bocaSvg = `<path d="M-25,105 Q0,88 25,105" fill="none" stroke="${C.contorno}" stroke-width="6" stroke-linecap="round"/>`;
  const braco = (lado, ang) => {
    const ox = lado * 118;
    return `<g transform="rotate(${-lado * ang} ${ox} 175)">
      <rect x="${ox - 30}" y="160" width="60" height="245" rx="30" fill="${casaco}" stroke="${C.contorno}" stroke-width="${k}"/>
      <rect x="${ox - 30}" y="370" width="60" height="22" fill="#FFFFFF" stroke="${C.contorno}" stroke-width="5"/>
      <circle cx="${ox}" cy="415" r="29" fill="${C.pele}" stroke="${C.contorno}" stroke-width="${k}"/></g>`;
  };
  const pernas = `
    <g transform="rotate(${passo} -45 430)"><rect x="-82" y="420" width="74" height="200" rx="18" fill="${calca}" stroke="${C.contorno}" stroke-width="${k}"/>
      <path d="M-100,612 Q-100,580 -45,582 Q0,584 -4,618 Q-4,640 -50,640 L-92,640 Q-104,638 -100,612 Z" fill="#2A1E18" stroke="${C.contorno}" stroke-width="6"/></g>
    <g transform="rotate(${-passo} 45 430)"><rect x="8" y="420" width="74" height="200" rx="18" fill="${calca}" stroke="${C.contorno}" stroke-width="${k}"/>
      <path d="M100,612 Q100,580 45,582 Q0,584 4,618 Q4,640 50,640 L92,640 Q104,638 100,612 Z" fill="#2A1E18" stroke="${C.contorno}" stroke-width="6"/></g>`;
  const tronco = `<path d="M-112,150 Q0,115 112,150 L138,445 L-138,445 Z" fill="${casaco}" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M-40,140 L0,210 L40,140 Z" fill="#FFFFFF" stroke="${C.contorno}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-22,152 L0,166 L22,152 L22,178 L0,166 L-22,178 Z" fill="${gravata}" stroke="${C.contorno}" stroke-width="4"/>
    <circle cx="0" cy="265" r="9" fill="#F2C14E" stroke="${C.contorno}" stroke-width="3"/><circle cx="0" cy="330" r="9" fill="#F2C14E" stroke="${C.contorno}" stroke-width="3"/>`;
  const bracos = cruzados ? `
    <rect x="-118" y="160" width="58" height="150" rx="29" fill="${casaco}" stroke="${C.contorno}" stroke-width="${k}"/>
    <rect x="60" y="160" width="58" height="150" rx="29" fill="${casaco}" stroke="${C.contorno}" stroke-width="${k}"/>
    <rect x="-112" y="262" width="224" height="58" rx="29" fill="${casaco}" stroke="${C.contorno}" stroke-width="${k}"/>
    <rect x="-112" y="296" width="224" height="58" rx="29" fill="${casaco}" stroke="${C.contorno}" stroke-width="${k}" transform="rotate(-4 0 325)"/>
    <circle cx="-108" cy="292" r="24" fill="${C.pele}" stroke="${C.contorno}" stroke-width="6"/><circle cx="108" cy="322" r="24" fill="${C.pele}" stroke="${C.contorno}" stroke-width="6"/>`
    : braco(-1, bracoE) + braco(1, bracoD);
  return `<g transform="translate(${x} ${y - pulo}) scale(${s})">
    ${pernas}${tronco}
    <g transform="rotate(${incl} 0 60)">
      <circle cx="-124" cy="15" r="24" fill="${C.pele}" stroke="${C.contorno}" stroke-width="${k}"/><circle cx="124" cy="15" r="24" fill="${C.pele}" stroke="${C.contorno}" stroke-width="${k}"/>
      <circle cx="0" cy="0" r="125" fill="${C.pele}" stroke="${C.contorno}" stroke-width="8"/>
      ${cab}
      <g stroke="#3E2416" stroke-width="10" stroke-linecap="round" transform="translate(0 ${sob})">
        <line x1="-70" y1="-50" x2="-25" y2="${-56 + sobInc}"/><line x1="25" y1="${-56 + sobInc}" x2="70" y2="-50"/></g>
      <ellipse cx="${-48 + olhar}" cy="-8" rx="13" ry="${olhoRy}" fill="${C.contorno}"/><ellipse cx="${48 + olhar}" cy="-8" rx="13" ry="${olhoRy}" fill="${C.contorno}"/>
      ${oculos ? `<g fill="none" stroke="${C.contorno}" stroke-width="6"><circle cx="-48" cy="-8" r="34"/><circle cx="48" cy="-8" r="34"/><line x1="-14" y1="-8" x2="14" y2="-8"/></g>` : ""}
      <circle cx="0" cy="35" r="15" fill="#EFA57E"/>
      ${bigode ? `<path d="M-55,65 Q-30,50 0,60 Q30,50 55,65 Q30,82 0,72 Q-30,82 -55,65 Z" fill="${cabelo === "#EDEDED" ? "#BDBDBD" : cabelo}" stroke="${C.contorno}" stroke-width="5"/>` : ""}
      ${bocaSvg}
      <ellipse cx="-82" cy="50" rx="20" ry="12" fill="${C.bochecha}" opacity="0.6"/><ellipse cx="82" cy="50" rx="20" ry="12" fill="${C.bochecha}" opacity="0.6"/>
    </g>
    ${bracos}
  </g>`;
}
// sombra no chão, sob os pés de um personagem
function sombraPes(x, yPes, s) { return `<ellipse cx="${x}" cy="${yPes + 6 * s}" rx="${150 * s}" ry="${22 * s}" fill="#000" opacity="0.18"/>`; }

function alunoCostas(x, y, s, roupa, cabelo, rot = 0, dy = 0) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-120,470 L-100,110 Q0,50 100,110 L120,470 Z" fill="${roupa}" stroke="${C.contorno}" stroke-width="8"/>
    <g transform="rotate(${rot} 0 110) translate(0 ${dy})"><circle cx="0" cy="0" r="105" fill="${cabelo}" stroke="${C.contorno}" stroke-width="8"/>
    <circle cx="-104" cy="20" r="22" fill="${C.pele}" stroke="${C.contorno}" stroke-width="6"/><circle cx="104" cy="20" r="22" fill="${C.pele}" stroke="${C.contorno}" stroke-width="6"/></g>
  </g>`;
}

// ---------- objetos ----------
function bussola(x, y, r, ang, { norte = true } = {}) {
  const tracos = Array.from({ length: 12 }, (_, i) => {
    const a = i * Math.PI / 6, r1 = r * (i % 3 === 0 ? 0.78 : 0.86);
    return `<line x1="${x + r1 * Math.sin(a)}" y1="${y - r1 * Math.cos(a)}" x2="${x + r * 0.93 * Math.sin(a)}" y2="${y - r * 0.93 * Math.cos(a)}" stroke="#7A5A40" stroke-width="${Math.max(2, r * 0.035)}"/>`;
  }).join("");
  const w = r * 0.14;
  return `<g filter="url(#fSombra)"><circle cx="${x}" cy="${y}" r="${r * 1.14}" fill="#7A4B2A" stroke="#3B2A20" stroke-width="${Math.max(4, r * 0.05)}"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="#FFF6E0"/></g>${tracos}
    ${norte ? `<text x="${x}" y="${y - r * 0.5}" text-anchor="middle" font-size="${r * 0.3}" fill="#7A5A40">N</text>` : ""}
    <g transform="rotate(${ang} ${x} ${y})">
      <path d="M${x},${y - r * 0.78} L${x + w},${y} L${x - w},${y} Z" fill="#E63946" stroke="#3B2A20" stroke-width="${Math.max(2, r * 0.03)}"/>
      <path d="M${x},${y + r * 0.78} L${x + w},${y} L${x - w},${y} Z" fill="${C.azul}" stroke="#3B2A20" stroke-width="${Math.max(2, r * 0.03)}"/></g>
    <circle cx="${x}" cy="${y}" r="${r * 0.09}" fill="#F2C14E" stroke="#3B2A20" stroke-width="${Math.max(2, r * 0.03)}"/>`;
}

function pilha(x, yBase, n = 6, w = 90, h = 22) {
  let s = "";
  for (let i = 0; i < n; i++) s += `<rect x="${x}" y="${yBase - (i + 1) * h}" width="${w}" height="${h}" rx="8" fill="${i % 2 ? C.cinza : C.cobre}" stroke="#3B2A20" stroke-width="5"/>`;
  return s;
}

function fio(d, t, acesa, larg = 12) {
  return `<path d="${d}" fill="none" stroke="#B5651D" stroke-width="${larg}" stroke-linecap="round"/>
    <path d="${d}" fill="none" stroke="#FFE38A" stroke-width="${larg * 0.66}" stroke-linecap="round" stroke-dasharray="18 30" stroke-dashoffset="${-t * 160}" filter="url(#fGlow)" opacity="${acesa}"/>`;
}

function faisca(x, y, f) {
  if (f <= 0 || f >= 1) return "";
  let s = `<circle cx="${x}" cy="${y}" r="${40 + 90 * f}" fill="url(#gBrilho)" opacity="${1 - f}"/>`;
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, r1 = 40 + 60 * f, r2 = 70 + 110 * f;
    s += `<line x1="${x + r1 * Math.cos(a)}" y1="${y + r1 * Math.sin(a)}" x2="${x + r2 * Math.cos(a)}" y2="${y + r2 * Math.sin(a)}" stroke="#FFD23F" stroke-width="8" stroke-linecap="round" opacity="${1 - f}"/>`;
  }
  return s;
}

// faixa de título com "pulo"
function faixa(texto, escala, { x = 540, y = 150, cor = C.vermelho, larg = 330 } = {}) {
  if (escala <= 0) return "";
  larg = Math.max(larg, texto.length * 21 + 75);
  return `<g transform="translate(${x} ${y}) scale(${escala}) rotate(${-3 * (1 - Math.min(1, escala))})">
    <path d="M${-larg},-55 L${larg},-55 L${larg - 35},0 L${larg},55 L${-larg},55 L${-larg + 35},0 Z" fill="${cor}" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
    <text x="0" y="20" text-anchor="middle" font-size="58" fill="#FFFFFF">${texto}</text></g>`;
}

function carimbo(texto, x, y, escala, { cor = C.vermelho, ang = -12, tam = 110 } = {}) {
  if (escala <= 0) return "";
  const w = texto.length * tam * 0.72 + 60;
  return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${escala})" opacity="${Math.min(1, escala * 3)}">
    <rect x="${-w / 2}" y="${-tam * 0.75}" width="${w}" height="${tam * 1.4}" rx="18" fill="none" stroke="${cor}" stroke-width="14"/>
    <text x="0" y="${tam * 0.36}" text-anchor="middle" font-size="${tam}" fill="${cor}">${texto}</text></g>`;
}

function balao(texto, x, y, escala, { tam = 54, rabo = "baixo", cor = "#FFFFFF" } = {}) {
  if (escala <= 0) return "";
  const w = texto.length * tam * 0.7 + 80, h = tam * 1.9;
  const r = rabo === "baixo" ? `<path d="M-20,${h / 2 - 4} L0,${h / 2 + 45} L25,${h / 2 - 4} Z" fill="${cor}" stroke="${C.contorno}" stroke-width="6" stroke-linejoin="round"/>` : "";
  return `<g transform="translate(${x} ${y}) scale(${escala})">${r}
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/>
    ${rabo === "baixo" ? `<rect x="-17" y="${h / 2 - 12}" width="38" height="14" fill="${cor}"/>` : ""}
    <text x="0" y="${tam * 0.36}" text-anchor="middle" font-size="${tam}" fill="${C.contorno}">${texto}</text></g>`;
}

function emblema(texto, x, y, escala, { cor = C.amarelo, tam = 64, r = 48 } = {}) {
  if (escala <= 0) return "";
  return `<g transform="translate(${x} ${y}) scale(${escala})"><circle r="${r}" fill="${cor}" stroke="${C.contorno}" stroke-width="6"/>
    <text y="${tam * 0.35}" text-anchor="middle" font-size="${tam}" fill="${C.contorno}">${texto}</text></g>`;
}

function calendario(x, y, linha1, linha2, escala) {
  if (escala <= 0) return "";
  return `<g transform="translate(${x} ${y}) scale(${escala})" filter="url(#fSombra)">
    <rect x="-130" y="-120" width="260" height="250" rx="22" fill="#FFFFFF" stroke="${C.contorno}" stroke-width="7"/>
    <rect x="-130" y="-120" width="260" height="70" rx="22" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="7"/>
    <rect x="-123" y="-75" width="246" height="22" fill="${C.vermelho}"/>
    <circle cx="-70" cy="-120" r="12" fill="${C.contorno}"/><circle cx="70" cy="-120" r="12" fill="${C.contorno}"/>
    <text y="-68" text-anchor="middle" font-size="40" fill="#FFFFFF">${linha1}</text>
    <text y="${linha2.length > 4 ? 60 : 70}" text-anchor="middle" font-size="${linha2.length > 4 ? 52 : 90}" fill="${C.contorno}">${linha2}</text></g>`;
}

function confete(t, t0, x, y, n = 26) {
  const u = t - t0;
  if (u < 0 || u > 2.2) return "";
  const cores = [C.vermelho, C.amarelo, C.azulClaro, C.verde, C.roxo];
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + i, v = 380 + (i * 37) % 260;
    const px = x + Math.cos(a) * v * u, py = y + Math.sin(a) * v * u * 0.8 + 600 * u * u;
    s += `<rect x="${px}" y="${py}" width="18" height="28" rx="4" fill="${cores[i % 5]}" transform="rotate(${u * 400 + i * 30} ${px} ${py})" opacity="${1 - u / 2.2}"/>`;
  }
  return s;
}

function cena(conteudo) {
  return `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg" style="font-family:'DejaVu Sans',sans-serif;font-weight:700">${defs()}${conteudo}</svg>`;
}

function desenhar(svg) { document.getElementById("palco").innerHTML = svg; }
