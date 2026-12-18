// Peças prontas reaproveitáveis: carro, ventilador, motor, rostinho, raio e ímã com rosto, lâmpada
function carro(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-150,30 Q-145,-40 -70,-50 L-20,-100 Q30,-125 90,-100 L140,-45 Q175,-35 175,30 Z" fill="${C.azulClaro}" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M-5,-90 Q35,-108 80,-90 L115,-48 L-40,-48 Z" fill="#D6F1FF" stroke="${C.contorno}" stroke-width="6"/>
  <circle cx="-85" cy="35" r="38" fill="#2E2E36" stroke="${C.contorno}" stroke-width="6"/><circle cx="-85" cy="35" r="15" fill="#C9C9D1"/>
  <circle cx="110" cy="35" r="38" fill="#2E2E36" stroke="${C.contorno}" stroke-width="6"/><circle cx="110" cy="35" r="15" fill="#C9C9D1"/>
  <path d="M10,-30 L35,-30 L20,0 L45,0 L5,40 L18,8 L-5,8 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="4"/></g>`;
}
function ventilador(x, y, s, ang) {
  let pas = "";
  for (let k = 0; k < 3; k++) pas += `<ellipse cx="0" cy="-62" rx="30" ry="58" fill="${C.verde}" stroke="${C.contorno}" stroke-width="6" transform="rotate(${ang + k * 120})"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-12" y="20" width="24" height="150" fill="#9AA5B1" stroke="${C.contorno}" stroke-width="6"/>
  <ellipse cx="0" cy="175" rx="80" ry="22" fill="#9AA5B1" stroke="${C.contorno}" stroke-width="6"/>
  <circle r="128" fill="#FFFFFF" fill-opacity="0.4" stroke="${C.contorno}" stroke-width="6"/>${pas}<circle r="22" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="6"/></g>`;
}
function motorIcone(x, y, s, ang) {
  let bob = "";
  for (let k = 0; k < 8; k++) bob += `<rect x="-14" y="-118" width="28" height="44" rx="8" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="4" transform="rotate(${k * 45})"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="150" fill="#D5DAE6" stroke="${C.contorno}" stroke-width="8"/>
  <circle r="125" fill="#2B2F55" stroke="${C.contorno}" stroke-width="5"/>${bob}
  <g transform="rotate(${ang})"><circle r="68" fill="#7B61FF" stroke="${C.contorno}" stroke-width="6"/>
  <rect x="-8" y="-68" width="16" height="136" fill="#A895FF"/><rect x="-68" y="-8" width="136" height="16" fill="#A895FF"/></g>
  <circle r="20" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="5"/></g>`;
}
function rostinho(x, y, s, { humor = "feliz", olhar = 0, piscando = false } = {}) {
  const ry = piscando ? 2 : 12;
  let boca = `<path d="M-22,22 Q0,42 22,22" fill="none" stroke="${C.contorno}" stroke-width="6" stroke-linecap="round"/>`;
  if (humor === "bravo") boca = `<line x1="-18" y1="30" x2="18" y2="30" stroke="${C.contorno}" stroke-width="6" stroke-linecap="round"/>`;
  if (humor === "o") boca = `<ellipse cx="0" cy="30" rx="12" ry="15" fill="#7A1F2B" stroke="${C.contorno}" stroke-width="5"/>`;
  if (humor === "triste") boca = `<path d="M-20,36 Q0,20 20,36" fill="none" stroke="${C.contorno}" stroke-width="6" stroke-linecap="round"/>`;
  const sob = humor === "bravo" ? `<line x1="-42" y1="-34" x2="-14" y2="-24" stroke="${C.contorno}" stroke-width="7" stroke-linecap="round"/><line x1="14" y1="-24" x2="42" y2="-34" stroke="${C.contorno}" stroke-width="7" stroke-linecap="round"/>` : "";
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="${-26 + olhar}" cy="-6" rx="10" ry="${ry}" fill="${C.contorno}"/><ellipse cx="${26 + olhar}" cy="-6" rx="10" ry="${ry}" fill="${C.contorno}"/>${sob}${boca}
  <ellipse cx="-46" cy="18" rx="12" ry="7" fill="${C.bochecha}" opacity="0.7"/><ellipse cx="46" cy="18" rx="12" ry="7" fill="${C.bochecha}" opacity="0.7"/></g>`;
}
function raioPersonagem(x, y, s, rot, rosto) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M30,-230 L-120,20 L-10,20 L-60,230 L120,-40 L10,-40 L80,-230 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="10" stroke-linejoin="round"/>
  ${rostinho(0, -30, 1.1, rosto)}</g>`;
}
function imaPersonagem(x, y, s, rot, rosto) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M-150,180 L-150,-20 A150,150 0 0 1 150,-20 L150,180 L60,180 L60,-20 A60,60 0 0 0 -60,-20 L-60,180 Z" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="10" stroke-linejoin="round"/>
  <rect x="-150" y="110" width="90" height="70" fill="#EDEDED" stroke="${C.contorno}" stroke-width="8"/><rect x="60" y="110" width="90" height="70" fill="#EDEDED" stroke="${C.contorno}" stroke-width="8"/>
  ${rostinho(0, -95, 1.0, rosto)}</g>`;
}
function lampada(x, y, s, brilho) {
  return `<g transform="translate(${x} ${y}) scale(${s})">${brilho > 0 ? `<circle r="${120 + 30 * brilho}" fill="url(#gBrilho)" opacity="${brilho}"/>` : ""}
  <path d="M-55,20 Q-80,-20 -70,-55 Q-50,-110 0,-110 Q50,-110 70,-55 Q80,-20 55,20 L40,55 L-40,55 Z" fill="${brilho > 0.3 ? "#FFF3A0" : "#FFFFFF"}" stroke="${C.contorno}" stroke-width="7"/>
  <rect x="-38" y="55" width="76" height="40" rx="8" fill="#9AA5B1" stroke="${C.contorno}" stroke-width="6"/>
  <path d="M-20,20 L-10,-30 L0,0 L10,-30 L20,20" fill="none" stroke="${C.cobre}" stroke-width="5"/></g>`;
}
