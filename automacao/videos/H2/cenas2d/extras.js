// Peças da H2
const ASSIST = { casaco: "#2E6B5E", cabelo: "#4A2A1A", gravata: C.amarelo };          // o assistente
const CHEFE = { casaco: "#7A2E3A", cabelo: "#2A1E18", gravata: "#FFFFFF" };            // o químico famoso, mentor
const OUTRO = { casaco: "#4A4A7A", cabelo: "#EDEDED", tipoCabelo: "branco", oculos: true }; // o outro cientista inglês

// O aparelho do primeiro motor: tigela de mercúrio, ímã em pé e fio pendurado girando em volta.
function dispositivo(x, y, s, ang, { acesa = 0, g = 0, ima = 1, fio_ = 1 } = {}) {
  const R = 105, ex = R * Math.cos(ang), ey = 6 + 26 * Math.sin(ang), atras = Math.sin(ang) < 0;
  const yHook = -340, fioY = yHook + (1 - fio_) * 0; // fio_ = quanto do fio já desceu (0..1)
  const fimX = ex * fio_, fimY = yHook + (ey - yHook) * fio_;
  const fioSvg = fio_ > 0 ? `<path d="M0,${yHook} Q${fimX * 0.4},${(yHook + fimY) / 2} ${fimX},${fimY}" fill="none" stroke="${C.contorno}" stroke-width="16" stroke-linecap="round"/>
    <path d="M0,${yHook} Q${fimX * 0.4},${(yHook + fimY) / 2} ${fimX},${fimY}" fill="none" stroke="#D9822B" stroke-width="9" stroke-linecap="round"/>
    ${acesa > 0 ? `<path d="M0,${yHook} Q${fimX * 0.4},${(yHook + fimY) / 2} ${fimX},${fimY}" fill="none" stroke="#FFE38A" stroke-width="6" stroke-dasharray="12 20" stroke-dashoffset="${-g * 120}" filter="url(#fGlow)" opacity="${acesa}"/>` : ""}` : "";
  const imaSvg = ima > 0 ? `<g transform="translate(0 ${-200 * (1 - ima)})"><rect x="-24" y="-115" width="48" height="90" rx="6" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="7"/>
    <rect x="-24" y="-28" width="48" height="90" rx="6" fill="${C.azul}" stroke="${C.contorno}" stroke-width="7"/><text y="-60" text-anchor="middle" font-size="40" fill="#FFF">N</text></g>` : "";
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-200" y="${yHook - 12}" width="200" height="22" rx="8" fill="#8B5A2B" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="-212" y="${yHook - 12}" width="24" height="${-yHook + 120}" rx="8" fill="#8B5A2B" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="-260" y="100" width="130" height="26" rx="8" fill="#8B5A2B" stroke="${C.contorno}" stroke-width="6"/>
    <circle cx="0" cy="${yHook + 6}" r="12" fill="#C9C9D1" stroke="${C.contorno}" stroke-width="5"/>
    <path d="M-160,0 Q-150,110 0,112 Q150,110 160,0" fill="#CFEFFF" fill-opacity="0.6" stroke="${C.contorno}" stroke-width="7"/>
    <ellipse cx="0" cy="8" rx="140" ry="30" fill="#B9C2CF" stroke="${C.contorno}" stroke-width="5"/>
    <ellipse cx="-40" cy="2" rx="40" ry="8" fill="#FFF" opacity="0.6"/>
    ${atras ? fioSvg + imaSvg : imaSvg + fioSvg}
    <ellipse cx="0" cy="0" rx="160" ry="38" fill="none" stroke="${C.contorno}" stroke-width="7"/>
  </g>`;
}
function setasGiro(x, y, rx, ry, g, op) {
  if (op <= 0) return "";
  let s = `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${C.amarelo}" stroke-width="8" stroke-dasharray="10 22" opacity="${op}"/>`;
  for (let k = 0; k < 3; k++) { const a = g * 3 + k * 2.09; s += `<circle cx="${x + rx * Math.cos(a)}" cy="${y + ry * Math.sin(a)}" r="12" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="4" opacity="${op}"/>`; }
  return s;
}
function bigorna(x, y, s, golpe, { martelo = true } = {}) {
  const a = -60 + 60 * golpe;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-150,-60 L120,-60 Q190,-60 200,-20 L60,-20 L60,40 L100,90 L-100,90 L-60,40 L-60,-20 L-150,-20 Z" fill="#4A4F5C" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
    <rect x="-40" y="-80" width="80" height="22" rx="6" fill="#E76F51" stroke="${C.contorno}" stroke-width="5"/>
    ${martelo ? `<g transform="rotate(${a} 160 -230)"><rect x="150" y="-240" width="22" height="200" rx="8" fill="#8B5A2B" stroke="${C.contorno}" stroke-width="6" transform="rotate(90 160 -230)"/>
    <rect x="-20" y="-270" width="70" height="80" rx="10" fill="#6C7380" stroke="${C.contorno}" stroke-width="6"/></g>` : ""}</g>`;
}
function livros(x, y, s, n, g) {
  const cores = [C.vermelho, C.azul, C.verde, C.amarelo, C.roxo, C.laranja];
  let r = `<g transform="translate(${x} ${y}) scale(${s})">`;
  for (let i = 0; i < n; i++) { const w = 220 - (i % 3) * 20; r += `<rect x="${-w / 2 + (i % 2) * 10}" y="${-(i + 1) * 46}" width="${w}" height="42" rx="6" fill="${cores[i % 6]}" stroke="${C.contorno}" stroke-width="6"/><line x1="${-w / 2 + 20}" y1="${-(i + 1) * 46 + 21}" x2="${w / 2 - 20}" y2="${-(i + 1) * 46 + 21}" stroke="#FFF" stroke-width="4" opacity="0.6"/>`; }
  return r + `</g>`;
}
function frasco(x, y, s, cor, g, fase) {
  let b = "";
  for (let k = 0; k < 3; k++) { const f = ((g * 0.8 + k / 3 + fase) % 1); b += `<circle cx="${x + 10 * Math.sin(f * 9 + k)}" cy="${y - 90 * s - f * 120 * s}" r="${(6 + 6 * f) * s}" fill="${cor}" opacity="${1 - f}"/>`; }
  return b + `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22,-110 L-22,-60 L-70,20 Q-80,40 -60,40 L60,40 Q80,40 70,20 L22,-60 L22,-110 Z" fill="#E8F7FF" fill-opacity="0.8" stroke="${C.contorno}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-48,-5 L48,-5 L68,25 Q72,36 58,36 L-58,36 Q-72,36 -68,25 Z" fill="${cor}"/><rect x="-28" y="-122" width="56" height="16" rx="4" fill="#B5651D" stroke="${C.contorno}" stroke-width="5"/></g>`;
}
function vela(x, y, s, g, fase = 0) {
  const fl = 1 + 0.12 * onda(g, 2.3, fase) + 0.06 * onda(g, 5.1, fase);
  return `<circle cx="${x}" cy="${y - 150 * s}" r="${150 * s * fl}" fill="url(#gBrilho)" opacity="0.5"/>
    <g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-120" width="44" height="120" rx="8" fill="#FFF4DA" stroke="${C.contorno}" stroke-width="6"/>
    <line x1="0" y1="-120" x2="0" y2="-135" stroke="${C.contorno}" stroke-width="4"/>
    <path d="M0,${-185 * fl} Q22,-150 0,-132 Q-22,-150 0,${-185 * fl} Z" fill="#FFB238" stroke="#E0701B" stroke-width="3"/>
    <ellipse cx="0" cy="0" rx="40" ry="10" fill="#B9A27A" stroke="${C.contorno}" stroke-width="5"/></g>`;
}
function jornal(x, y, s, titulo, rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" filter="url(#fSombra)"><rect x="-260" y="-320" width="520" height="640" rx="12" fill="#FFFBEF" stroke="${C.contorno}" stroke-width="8"/>
    <text y="-240" text-anchor="middle" font-size="44" fill="${C.contorno}">${titulo}</text><line x1="-220" y1="-210" x2="220" y2="-210" stroke="${C.contorno}" stroke-width="6"/>
    <g transform="translate(0 -60) scale(0.45)">${dispositivo(0, 0, 1, 0.5)}</g>
    ${[110, 150, 190, 230, 270].map(yy => `<line x1="-220" y1="${yy}" x2="${yy % 80 ? 220 : 120}" y2="${yy}" stroke="#8A8FA3" stroke-width="10" stroke-linecap="round"/>`).join("")}</g>`;
}
function podio(x, yChao, s) {
  return `<g transform="translate(${x} ${yChao}) scale(${s})"><rect x="-170" y="-160" width="340" height="160" rx="10" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="8"/>
    <text y="-50" text-anchor="middle" font-size="96" fill="${C.contorno}">1</text></g>`;
}
function caixaPesada(x, yChao, s, g) {
  return `<g transform="translate(${x} ${yChao}) scale(${s})"><rect x="-110" y="-200" width="220" height="200" rx="14" fill="#8B5A2B" stroke="${C.contorno}" stroke-width="8"/>
    <line x1="-110" y1="-200" x2="110" y2="0" stroke="${C.contorno}" stroke-width="6"/><line x1="110" y1="-200" x2="-110" y2="0" stroke="${C.contorno}" stroke-width="6"/>
    <rect x="-85" y="-130" width="170" height="60" rx="8" fill="#FFF" stroke="${C.contorno}" stroke-width="5"/><text y="-88" text-anchor="middle" font-size="34" fill="${C.contorno}">500 kg</text></g>`;
}
function porao() {
  return `<rect width="1080" height="1920" fill="#2B2238"/><rect y="1180" width="1080" height="740" fill="#3D2E2A"/><rect y="1180" width="1080" height="16" fill="#5A4038"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 190 - 30}" y="200" width="170" height="90" rx="6" fill="#3A2F48" stroke="#1C1626" stroke-width="5"/><rect x="${i * 190 + 60}" y="300" width="170" height="90" rx="6" fill="#3A2F48" stroke="#1C1626" stroke-width="5"/>`).join("")}`;
}
