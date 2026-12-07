const N = 4, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tCor = cue(N, "coração"), tCh = cue(N, "china"), tMai = cue(N, "maior"), tEsc = cue(N, "escala"), tBar = cue(N, "barato");
  let s = "";
  const fa = some(g, tCh - 0.25, 0.3);
  if (fa > 0) {
    let a = fundoRaios(g, 540, 760);
    const pulso = 1 + 0.12 * Math.max(0, onda(g, 1.6));
    a += `<g transform="translate(540 ${820 + 6 * onda(g, 1)})">${carrinho(0, 0, 1.9, C.azulClaro)}</g>`;
    const h = pop(g, tCor - 0.1);
    if (h > 0) a += `<g transform="translate(560 690) scale(${h * pulso})"><path d="M0,40 C-90,-20 -60,-100 0,-60 C60,-100 90,-20 0,40 Z" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="7"/>
      <path d="M8,-58 L-14,-14 L2,-14 L-8,22 L18,-24 L2,-24 L14,-58 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="3"/></g>`;
    a += faixa("O CORAÇÃO DO CARRO", pop(g, tCor - 0.05), { y: 170 });
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tCh - 0.25, tCh + 0.05));
  if (fb > 0) {
    let b = `<rect width="1080" height="1100" fill="url(#gCeu)"/><rect y="1000" width="1080" height="920" fill="#7BBE5A"/><rect y="1000" width="1080" height="14" fill="#5E9A43"/>`;
    b += fabrica(540, 900, 0.95, g);
    b += esteira(120, 1110, 840, g);
    const vel = 120 + 260 * suave(prog(g, tEsc - 0.2, tEsc + 0.5));
    // posição acumulada das baterias na esteira
    const dist = g < tEsc - 0.2 ? (g - tCh) * 120 : (tEsc - 0.2 - tCh) * 120 + (g - tEsc + 0.2) * (120 + 260 * 0.5);
    for (let i = 0; i < 6; i++) {
      const x = 110 + ((dist + i * 150) % 900);
      b += bateria(x, 1050, 0.26, 1, { rot: 0 });
    }
    b += faixa("CHINA", pop(g, tCh), { y: 170 });
    const pz = pop(g, tMai - 0.1);
    b += pizza(850, 420, 110, 0.82 * suave(prog(g, tMai, tMai + 0.6)), pz);
    if (pz > 0) b += `<g transform="translate(850 600) scale(${pz})"><rect x="-150" y="-36" width="300" height="64" rx="20" fill="#FFF" stroke="${C.contorno}" stroke-width="6"/><text y="14" text-anchor="middle" font-size="38" fill="${C.contorno}">MAIOR PARTE</text></g>`;
    const e = pop(g, tBar - 0.1);
    if (e > 0) b += etiquetaPreco(230, 420, e, prog(g, tBar, tBar + 0.6));
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
