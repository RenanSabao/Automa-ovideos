// Peças do vídeo M1 (marcas de elétricos no Brasil)
function carrinho(x, y, s, cor, { estrela = false, faixaTxt = "" } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-150,30 Q-145,-40 -70,-50 L-20,-100 Q30,-125 90,-100 L140,-45 Q175,-35 175,30 Z" fill="${cor}" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M-5,-90 Q35,-108 80,-90 L115,-48 L-40,-48 Z" fill="#D6F1FF" stroke="${C.contorno}" stroke-width="6"/>
  <circle cx="-85" cy="35" r="38" fill="#2E2E36" stroke="${C.contorno}" stroke-width="6"/><circle cx="-85" cy="35" r="15" fill="#C9C9D1"/>
  <circle cx="110" cy="35" r="38" fill="#2E2E36" stroke="${C.contorno}" stroke-width="6"/><circle cx="110" cy="35" r="15" fill="#C9C9D1"/>
  ${estrela ? `<path d="M-75,-30 L-66,-8 L-42,-8 L-61,6 L-54,29 L-75,15 L-96,29 L-89,6 L-108,-8 L-84,-8 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="4"/>` : ""}
  ${faixaTxt ? `<rect x="-10" y="-38" width="150" height="54" rx="14" fill="#FFF" stroke="${C.contorno}" stroke-width="5"/><text x="65" y="0" text-anchor="middle" font-size="38" fill="${C.vermelho}">${faixaTxt}</text>` : ""}
  </g>`;
}

function bateria(x, y, s, nivel = 1, { rot = 0, rosto = null } = {}) {
  const h = 300 * nivel;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <rect x="-60" y="-205" width="120" height="40" rx="10" fill="#9AA5B1" stroke="${C.contorno}" stroke-width="7"/>
  <rect x="-130" y="-175" width="260" height="380" rx="36" fill="#2B2F55" stroke="${C.contorno}" stroke-width="9"/>
  <rect x="-105" y="${180 - h}" width="210" height="${h}" rx="22" fill="${C.verde}"/>
  <path d="M25,-120 L-55,25 L-5,25 L-30,140 L60,-15 L10,-15 L45,-120 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7" stroke-linejoin="round"/>
  ${rosto ? rostinho(0, 0, 0.9, rosto) : ""}</g>`;
}

function fabrica(x, y, s, g, { corTelhado = C.vermelho } = {}) {
  let fum = "";
  for (let i = 0; i < 4; i++) {
    const u = ((g * 0.5 + i / 4) % 1);
    fum += `<circle cx="${210 + 30 * u}" cy="${-330 - 260 * u}" r="${30 + 40 * u}" fill="#FFFFFF" opacity="${0.8 * (1 - u)}"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})">${fum}
  <rect x="180" y="-340" width="70" height="200" fill="#9AA5B1" stroke="${C.contorno}" stroke-width="8"/>
  <path d="M-330,0 L-330,-160 L-240,-250 L-240,-160 L-150,-250 L-150,-160 L-60,-250 L-60,-160 L30,-250 L30,-160 L120,-250 L120,-160 L330,-160 L330,0 Z" fill="${corTelhado}" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
  <rect x="-330" y="-160" width="660" height="260" fill="#FFF4E0" stroke="${C.contorno}" stroke-width="8"/>
  <rect x="-60" y="-30" width="170" height="130" fill="#3B2A20" stroke="${C.contorno}" stroke-width="7"/>
  <rect x="-290" y="-120" width="90" height="70" rx="8" fill="${C.azulClaro}" stroke="${C.contorno}" stroke-width="6"/>
  <rect x="-170" y="-120" width="90" height="70" rx="8" fill="${C.azulClaro}" stroke="${C.contorno}" stroke-width="6"/>
  <rect x="160" y="-120" width="130" height="70" rx="8" fill="${C.azulClaro}" stroke="${C.contorno}" stroke-width="6"/></g>`;
}

function esteira(x, y, w, g) {
  let rolos = "";
  for (let i = 0; i <= w / 60; i++) rolos += `<circle cx="${x + i * 60}" cy="${y + 22}" r="16" fill="#9AA5B1" stroke="${C.contorno}" stroke-width="5"/>`;
  return `<rect x="${x - 20}" y="${y}" width="${w + 40}" height="44" rx="22" fill="#3A3A4A" stroke="${C.contorno}" stroke-width="7"/>${rolos}
  <rect x="${x}" y="${y + 44}" width="20" height="120" fill="#6B6B7A" stroke="${C.contorno}" stroke-width="5"/><rect x="${x + w - 20}" y="${y + 44}" width="20" height="120" fill="#6B6B7A" stroke="${C.contorno}" stroke-width="5"/>`;
}

function navio(x, y, s, g) {
  const b = 8 * onda(g, 0.6);
  return `<g transform="translate(${x} ${y + b}) rotate(${1.5 * onda(g, 0.5)}) scale(${s})">
  <rect x="120" y="-260" width="110" height="150" fill="#FFF" stroke="${C.contorno}" stroke-width="7"/>
  <rect x="140" y="-235" width="70" height="40" fill="${C.azulClaro}" stroke="${C.contorno}" stroke-width="5"/>
  <rect x="-250" y="-190" width="120" height="80" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="6"/>
  <rect x="-125" y="-190" width="120" height="80" fill="${C.verde}" stroke="${C.contorno}" stroke-width="6"/>
  <rect x="-185" y="-270" width="120" height="80" fill="${C.azul}" stroke="${C.contorno}" stroke-width="6"/>
  <path d="M-330,-110 L330,-110 L270,40 L-280,40 Z" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="9" stroke-linejoin="round"/>
  <rect x="-320" y="-110" width="640" height="26" fill="#FFF" opacity="0.8"/></g>`;
}

function mar(y, g) {
  let ondas = "";
  for (let i = -1; i < 10; i++) { const ox = i * 130 + (g * 60) % 130; ondas += `<path d="M${ox},${y + 30} q32,-24 65,0 q32,24 65,0" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.6"/>`; }
  return `<rect y="${y}" width="1080" height="${1920 - y}" fill="url(#gMar)"/>${ondas}`;
}

function pizza(x, y, r, frac, esc, { cor = C.vermelho, resto = "#D5DAE6" } = {}) {
  if (esc <= 0) return "";
  const a = frac * 2 * Math.PI, x2 = Math.sin(a) * r, y2 = -Math.cos(a) * r;
  return `<g transform="translate(${x} ${y}) scale(${esc})"><circle r="${r}" fill="${resto}" stroke="${C.contorno}" stroke-width="8"/>
  ${frac > 0 ? `<path d="M0,0 L0,${-r} A${r},${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${x2},${y2} Z" fill="${cor}" stroke="${C.contorno}" stroke-width="7" stroke-linejoin="round"/>` : ""}</g>`;
}

function etiquetaPreco(x, y, s, desce) {
  return `<g transform="translate(${x} ${y}) rotate(-10) scale(${s})">
  <path d="M-110,-70 L80,-70 L140,0 L80,70 L-110,70 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
  <circle cx="80" cy="0" r="14" fill="#FFF" stroke="${C.contorno}" stroke-width="5"/>
  <text x="-20" y="26" text-anchor="middle" font-size="80" fill="${C.contorno}">$</text></g>
  <g transform="translate(${x + 170} ${y - 40 + 60 * desce}) scale(${s})"><path d="M-30,-70 L30,-70 L30,10 L65,10 L0,80 L-65,10 L-30,10 Z" fill="${C.verde}" stroke="${C.contorno}" stroke-width="7" stroke-linejoin="round"/></g>`;
}

function bandeiraBR(x, y, s, g) {
  const o = 6 * onda(g, 0.8);
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="0" width="16" height="320" fill="#6B6B7A" stroke="${C.contorno}" stroke-width="5"/>
  <path d="M8,10 Q90,${-5 + o} 170,10 Q250,${25 - o} 330,10 L330,150 Q250,${165 - o} 170,150 Q90,${135 + o} 8,150 Z" fill="#2A9D4F" stroke="${C.contorno}" stroke-width="6"/>
  <path d="M40,80 L169,25 L298,80 L169,135 Z" fill="#FFDF00" stroke="${C.contorno}" stroke-width="4"/><circle cx="169" cy="80" r="36" fill="#1E3A8A" stroke="${C.contorno}" stroke-width="4"/></g>`;
}

function placa(texto, x, y, esc, { cor = C.amarelo, tam = 72 } = {}) {
  if (esc <= 0) return "";
  const w = texto.length * tam * 0.66 + 90;
  return `<g transform="translate(${x} ${y}) scale(${esc}) rotate(-4)"><rect x="${-w / 2}" y="${-tam}" width="${w}" height="${tam * 1.75}" rx="26" fill="${cor}" stroke="${C.contorno}" stroke-width="9"/>
  <text y="${tam * 0.3}" text-anchor="middle" font-size="${tam}" fill="${C.contorno}">${texto}</text></g>`;
}

function podio(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <rect x="-330" y="-120" width="220" height="120" fill="${C.cinza}" stroke="${C.contorno}" stroke-width="8"/>
  <rect x="-110" y="-220" width="220" height="220" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="8"/>
  <rect x="110" y="-80" width="220" height="80" fill="${C.laranja}" stroke="${C.contorno}" stroke-width="8"/>
  <text x="0" y="-80" text-anchor="middle" font-size="110" fill="${C.contorno}">1</text></g>`;
}

function fundoRaios(g, cx = 540, cy = 640) {
  let a = `<rect width="1080" height="1920" fill="url(#gAzulRoxo)"/>`;
  for (let i = 0; i < 14; i++) { const ang = i / 14 * 6.28 + g * 0.25; a += `<path d="M${cx},${cy} L${cx + 1400 * Math.cos(ang)},${cy + 1400 * Math.sin(ang)} L${cx + 1400 * Math.cos(ang + 0.2)},${cy + 1400 * Math.sin(ang + 0.2)} Z" fill="#FFF" opacity="0.06"/>`; }
  return a + `<rect y="1300" width="1080" height="620" fill="#2B1F5C" opacity="0.75"/>`;
}
