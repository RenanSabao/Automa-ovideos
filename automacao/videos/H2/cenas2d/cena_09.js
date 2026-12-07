const N = 9, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tSup = cue(N, "superou"), tMai = cue(N, "maiores"), tAq = cue(N, "aquele"), tNad = cue(N, "nada"), tVir = cue(N, "virar"), tFor = cue(N, "força");
  let s = "";
  const fa = some(g, tAq - 0.15, 0.3);
  if (fa > 0) {
    const S = 0.78, yC = 1260;
    let a = `<rect width="1080" height="1920" fill="url(#gAzulRoxo)"/><rect y="1260" width="1080" height="660" fill="#3B2E6E"/>`;
    for (let i = 0; i < 14; i++) { const ang = i / 14 * 6.28 + g * 0.3; a += `<path d="M540,620 L${540 + 900 * Math.cos(ang)},${620 + 900 * Math.sin(ang)} L${540 + 900 * Math.cos(ang + 0.2)},${620 + 900 * Math.sin(ang + 0.2)} Z" fill="#FFF" opacity="0.05"/>`; }
    a += podio(540, yC, 1) + sombraPes(540, yC - 160, S);
    a += personagem({ x: 540, y: yC - 160 - 642 * S, s: S, ...ASSIST, bracoD: 145, bracoE: 145, boca: "feliz", surpresa: 0.3, pulo: Math.abs(18 * onda(g, 1.3)) * prog(g, tMai, tMai + 0.3) });
    a += faixa("SUPEROU O ESCÂNDALO", pop(g, tSup), { y: 170, cor: C.verde });
    a += emblema("★", 300, 420, pop(g, tMai) * 1.1, { cor: C.amarelo, tam: 70 }) + emblema("★", 780, 380, pop(g, tMai + 0.2) * 1.1, { cor: C.amarelo, tam: 70 });
    a += confete(g, tMai, 540, 500);
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tAq - 0.15, tAq + 0.15));
  if (fb > 0) {
    let b = porao() + vela(140, 1180, 1, g) + vela(950, 1180, 0.8, g, 1);
    b += dispositivo(360, 900, 0.95, g * 4, { acesa: 1, g }) + setasGiro(360, 905, 175, 46, g * 4, 1);
    b += caixaPesada(820, 1180, 0.9, g) + emblema("?", 820, 900, pop(g, tNad) * 0.9, { cor: "#FFF" });
    b += faixa("AINDA NÃO MOVIA NADA", pop(g, tNad - 0.2) * some(g, tVir - 0.2), { y: 170, cor: C.azul });
    b += faixa("FALTAVA FORÇA", pop(g, cue(N, "faltava") - 0.1), { y: 170, cor: C.vermelho });
    const p3 = pop(g, tVir + 0.3, 0.45);
    if (p3 > 0) b += `<g transform="translate(540 520) scale(${p3}) rotate(-3)"><rect x="-300" y="-95" width="600" height="190" rx="36" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="10"/>
      <text y="10" text-anchor="middle" font-size="100" fill="${C.contorno}">PARTE 3</text><text y="70" text-anchor="middle" font-size="40" fill="${C.contorno}">A MÁQUINA DE VERDADE</text></g>`;
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
