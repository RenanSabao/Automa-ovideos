const N = 9, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tGi = cue(N, "girar"), tVer = cue(N, "verdade"), tIng = cue(N, "inglaterra"), tFaz = cue(N, "fazer");
  let s = "";
  const fa = some(g, tIng - 0.25, 0.35);
  if (fa > 0) {
    let a = `<rect width="1080" height="1920" fill="url(#gParede)"/><rect y="1250" width="1080" height="670" fill="url(#gChao)"/>`;
    const tenta = Math.max(0, onda(g, 1.6)) * 14;
    a += `<g transform="translate(540 820) rotate(${tenta})"><path d="M-200,0 Q-100,-120 0,0 Q100,120 200,0" fill="none" stroke="${C.contorno}" stroke-width="40" stroke-linecap="round"/>
      <path d="M-200,0 Q-100,-120 0,0 Q100,120 200,0" fill="none" stroke="#D9822B" stroke-width="26" stroke-linecap="round"/>
      ${rostinho(0, -110, 1.3, { humor: g > tGi ? "triste" : "feliz", piscando: pisca(g, [T0 + 1.0, tVer + 0.3]) })}</g>`;
    a += `<path d="M330,520 A260,260 0 1 1 300,640" fill="none" stroke="${C.azul}" stroke-width="12" stroke-dasharray="20 22" stroke-linecap="round" opacity="${prog(g, tGi - 0.3, tGi)}"/>`;
    a += emblema("?", 790, 470, pop(g, tVer) * 1.1, { cor: "#FFF", tam: 80, r: 60 });
    a += faixa("AINDA NÃO GIRAVA", pop(g, tGi, 0.4), { y: 1200, cor: C.azul });
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tIng - 0.25, tIng + 0.1));
  if (fb > 0) {
    let b = `<rect width="1080" height="1920" fill="url(#gNoite)"/>`;
    for (let i = 0; i < 40; i++) { const x = (i * 263) % 1080, y = (i * 137) % 900 + 40; b += `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#FFF" opacity="${0.5 + 0.5 * onda(g, 0.7 + (i % 5) * 0.2, i)}"/>`; }
    b += `<circle cx="830" cy="300" r="90" fill="#FFF4C2"/>
      <path d="M0,1100 L0,820 L120,820 L120,760 L150,760 L150,820 L260,820 L330,740 L400,820 L400,700 L430,700 L430,820 L560,820 L560,780 L700,780 L700,650 L740,650 L740,780 L860,780 L930,700 L1000,780 L1080,780 L1080,1100 Z" fill="#141633" stroke="#05060F" stroke-width="6"/>
      <rect y="1100" width="1080" height="820" fill="#1E1A33"/>
      <rect x="300" y="900" width="480" height="420" fill="#2A2650" stroke="#05060F" stroke-width="7"/><path d="M280,900 L540,780 L800,900 Z" fill="#3A2F5E" stroke="#05060F" stroke-width="7"/>
      <rect x="350" y="960" width="100" height="120" rx="8" fill="#1A1838" stroke="#05060F" stroke-width="5"/><rect x="630" y="960" width="100" height="120" rx="8" fill="#1A1838" stroke="#05060F" stroke-width="5"/>`;
    const br = 0.75 + 0.25 * onda(g, 1.1);
    b += `<ellipse cx="540" cy="1250" rx="230" ry="110" fill="url(#gBrilho)" opacity="${0.7 * br}"/>
      <rect x="440" y="1190" width="200" height="110" rx="10" fill="#FFD66B" opacity="${br}" stroke="#05060F" stroke-width="6"/><line x1="540" y1="1190" x2="540" y2="1300" stroke="#05060F" stroke-width="6"/>
      <g fill="#3A2A20" opacity="0.85"><circle cx="500" cy="1225" r="20"/><path d="M470,1300 Q470,1250 500,1248 Q530,1250 530,1300 Z"/></g>`;
    b += faixa("INGLATERRA", pop(g, tIng, 0.4), { y: 200, cor: C.vermelho });
    const p2 = pop(g, tFaz, 0.5);
    if (p2 > 0) b += `<g transform="translate(540 620) scale(${p2}) rotate(-3)"><rect x="-330" y="-110" width="660" height="220" rx="40" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="10"/>
      <text y="10" text-anchor="middle" font-size="110" fill="${C.contorno}">PARTE 2</text><text y="80" text-anchor="middle" font-size="44" fill="${C.contorno}">O PRIMEIRO MOTOR</text></g>`;
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
