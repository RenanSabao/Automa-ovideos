const N = 2, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tE = cue(N, "eletricidade"), tMg = cue(N, "magnetismo"), tS = cue(N, "separadas"), tN = cue(N, "ninguém");
  let s = `<rect width="1080" height="1920" fill="url(#gParede)"/><rect y="1250" width="1080" height="670" fill="url(#gChao)"/><rect width="1080" height="1250" fill="url(#gLuz)"/>`;
  s += faixa("1820", pop(g, cue(N, "1820")), { larg: 170 });
  const separadas = suave(prog(g, tS - 0.3, tS + 0.2)), duvida = g > tN;
  const humor = duvida ? "triste" : (separadas > 0.5 ? "bravo" : "feliz");
  const pulo = k => -Math.abs(30 * onda(g, 1.4, k));
  const pr = pop(g, tE - 0.25, 0.5), pi = pop(g, tMg - 0.25, 0.5);
  s += `<ellipse cx="280" cy="1100" rx="120" ry="20" fill="#000" opacity="${0.15 * pr}"/><ellipse cx="800" cy="1100" rx="150" ry="22" fill="#000" opacity="${0.15 * pi}"/>`;
  if (pr > 0) s += raioPersonagem(280 - 40 * separadas, 820 + pulo(0), 0.95 * pr, -6 * separadas, { humor, olhar: separadas > 0.5 ? -10 : 8, piscando: pisca(g, [tE + 1, tN - 0.5]) });
  if (pi > 0) s += imaPersonagem(800 + 40 * separadas, 860 + pulo(1.5), 1.15 * pi, 6 * separadas, { humor, olhar: separadas > 0.5 ? 10 : -8, piscando: pisca(g, [tMg + 1, tN + 1]) });
  const r1 = pop(g, tE, 0.4), r2 = pop(g, tMg, 0.4);
  if (r1 > 0) s += `<g transform="translate(270 1180) scale(${r1})"><rect x="-235" y="-48" width="470" height="96" rx="48" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7"/><text y="18" text-anchor="middle" font-size="46" fill="${C.contorno}">ELETRICIDADE</text></g>`;
  if (r2 > 0) s += `<g transform="translate(810 1180) scale(${r2})"><rect x="-220" y="-48" width="440" height="96" rx="48" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="7"/><text y="18" text-anchor="middle" font-size="46" fill="#FFFFFF">MAGNETISMO</text></g>`;
  if (separadas > 0) {
    const yb = -900 + 1150 * backOut(prog(g, tS - 0.3, tS + 0.2));
    s += `<g transform="translate(540 ${yb})"><rect x="-26" y="0" width="52" height="1000" rx="12" fill="#B07A52" stroke="${C.contorno}" stroke-width="8"/>
      ${[100, 260, 420, 580, 740].map(y => `<line x1="-26" y1="${y}" x2="26" y2="${y}" stroke="${C.contorno}" stroke-width="5"/>`).join("")}</g>`;
  }
  s += emblema("?", 540, 430 + 10 * onda(g, 1.5), pop(g, tN, 0.5) * 1.4, { cor: "#FFFFFF", tam: 90, r: 70 });
  s += emblema("?", 270, 560, pop(g, cue(N, "mexia"), 0.4) * 0.8, { cor: C.amarelo });
  s += emblema("?", 810, 560, pop(g, cue(N, "outra"), 0.4) * 0.8, { cor: C.amarelo });
  desenhar(cena(s));
}
