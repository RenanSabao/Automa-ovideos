const N = 5, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tQue = cue(N, "queria"), tEix = cue(N, "eixo"), tPen = cue(N, "pensou"), tDif = cue(N, "diferente"), tGs = cue(N, "girasse"), tIma = cue(N, "ímã");
  let s = `<rect width="1080" height="1920" fill="url(#gParede)"/><rect y="1240" width="1080" height="680" fill="url(#gChao)"/>`;
  const fa = some(g, tPen - 0.35, 0.3);
  if (fa > 0) {
    const S = 0.78;
    let a = sombraPes(300, 1240, S) + personagem({ x: 300, y: 1240 - 642 * S, s: S, ...OUTRO, bracoD: 60 + 10 * onda(g, 1), bracoE: 12, bravo: g > tEix ? 1 : 0, boca: g > tEix ? "reta" : "sorriso", olhar: 12, piscando: pisca(g, [T0 + 1.3]) });
    a += faixa("OUTRO CIENTISTA", pop(g, cue(N, "outro")) * some(g, cue(N, "torno") - 0.1, 0.2), { y: 170, cor: "#4A4A7A" });
    // fio que tenta girar no próprio eixo: só balança
    const bal = 8 * onda(g, 2);
    a += `<g transform="translate(760 760)"><rect x="-14" y="-300" width="28" height="600" rx="14" fill="#D9822B" stroke="${C.contorno}" stroke-width="7" transform="skewX(${bal})"/>
      <path d="M-90,-120 A90,30 0 1 0 90,-120" fill="none" stroke="${C.azul}" stroke-width="10" stroke-dasharray="14 16" opacity="${prog(g, tQue, tQue + 0.4)}"/>
      <path d="M82,-130 L100,-110 L76,-104 Z" fill="${C.azul}" opacity="${prog(g, tQue, tQue + 0.4)}"/></g>`;
    a += faixa("NO PRÓPRIO EIXO", pop(g, cue(N, "torno")), { y: 170, cor: C.azul });
    a += emblema("?", 760, 380, pop(g, tEix + 0.2) * 1.1, { cor: "#FFF", tam: 80, r: 60 });
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tPen - 0.35, tPen - 0.05));
  if (fb > 0) {
    const S = 0.78;
    let b = sombraPes(260, 1240, S) + personagem({ x: 260, y: 1240 - 642 * S, s: S, ...ASSIST, bracoD: 145, bracoE: 12, surpresa: 0.6, boca: "feliz", piscando: pisca(g, [tDif + 0.4]) });
    b += lampada(260, 330, pop(g, tPen, 0.4) * 0.9, suave(prog(g, tDif, tDif + 0.4)) * (0.8 + 0.2 * onda(g, 1.5)));
    b += faixa("PENSOU DIFERENTE", pop(g, tDif - 0.1) * some(g, cue(N, "volta") - 0.2, 0.2), { y: 170, cor: C.verde });
    const bal = pop(g, tGs - 0.2, 0.4);
    if (bal > 0) {
      b += `<g transform="translate(740 760) scale(${bal})"><circle r="250" fill="#FFF" stroke="${C.contorno}" stroke-width="8"/>
        <circle cx="-210" cy="250" r="28" fill="#FFF" stroke="${C.contorno}" stroke-width="6"/><circle cx="-260" cy="320" r="16" fill="#FFF" stroke="${C.contorno}" stroke-width="5"/>
        <rect x="-26" y="-90" width="52" height="80" rx="6" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="6"/><rect x="-26" y="-12" width="52" height="80" rx="6" fill="${C.azul}" stroke="${C.contorno}" stroke-width="6"/>`;
      const a2 = g * 3, ex = 140 * Math.cos(a2), ey = -20 + 40 * Math.sin(a2);
      b += `<ellipse cx="0" cy="-20" rx="140" ry="40" fill="none" stroke="${C.amarelo}" stroke-width="8" stroke-dasharray="10 16"/>
        <line x1="0" y1="-210" x2="${ex}" y2="${ey}" stroke="#D9822B" stroke-width="10" stroke-linecap="round"/><circle cx="${ex}" cy="${ey}" r="12" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="4"/></g>`;
    }
    b += faixa("EM VOLTA DO ÍMÃ", pop(g, cue(N, "volta") - 0.1), { y: 170, cor: C.vermelho });
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
