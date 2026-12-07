const N = 3, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tPor = cue(N, "por"), tPri = cue(N, "primeiro"), tBat = cue(N, "bateria");
  let s = fundoRaios(g, 540, 820);
  s += balao("POR QUE A CHINA?", 540, 560, pop(g, tPor - 0.1) * some(g, tPri - 0.2), { tam: 64 });
  s += placa("MOTIVO 1", 540, 330, pop(g, tPri - 0.05), { cor: C.amarelo, tam: 90 });
  const b = pop(g, tBat - 0.1, 0.5);
  if (b > 0) s += `<g transform="translate(540 ${860 + 12 * onda(g, 1.1)}) scale(${b})">${bateria(0, 0, 1.25, 0.4 + 0.6 * prog(g, tBat, tBat + 1.2), { rot: 4 * onda(g, 0.7), rosto: { humor: "feliz", piscando: pisca(g, [tBat + 0.8, tBat + 2.4]) } })}</g>`;
  s += faisca(540, 860, prog(g, tBat, tBat + 0.6));
  desenhar(cena(s));
}
