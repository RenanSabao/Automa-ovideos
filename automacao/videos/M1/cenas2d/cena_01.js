const N = 1, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tCada = cue(N, "cada"), tDez = cue(N, "dez"), tQ = cue(N, "quantos"), tCh = cue(N, "chinesas");
  let s = fundoRaios(g);
  s += faixa("DE CADA 10", pop(g, tCada - 0.1), { y: 170 });
  s += grade(g, { t0: tDez - 0.2 });
  const q = pop(g, tQ);
  if (q > 0) s += `<g transform="translate(540 ${1170 + 15 * onda(g, 1.5)}) rotate(${8 * onda(g, 0.9)})">${emblema("?", 0, 0, q, { cor: "#FFF", tam: 110, r: 80 })}</g>`;
  s += balao("DE MARCAS CHINESAS?", 540, 400, pop(g, tCh - 0.15), { tam: 52 });
  desenhar(cena(s));
}
