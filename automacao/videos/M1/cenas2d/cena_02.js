const N = 2, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tNove = cue(N, "nove"), t26 = cue(N, "2026"), tByd = cue(N, "BYD"), tMet = cue(N, "metade");
  let s = fundoRaios(g);
  s += faixa("DE CADA 10", some(g, t26 - 0.2));
  s += faixa("BRASIL 2026", pop(g, t26 - 0.05), { cor: C.azul });
  const vira = i => g > tNove - 0.2 + i * 0.09;
  s += grade(g, { cor: i => (i < 9 && vira(i)) ? C.vermelho : (i === 9 && g > tNove + 0.7 ? C.azulClaro : C.cinza),
    estrela: i => i < 9 && vira(i), txt: i => (i < 5 && g > tByd + i * 0.08) ? "BYD" : "" });
  // destaque da metade (linha de cima)
  const d = pop(g, tByd - 0.1);
  if (d > 0) s += `<rect x="${40}" y="${560}" width="${1000 * d}" height="190" rx="40" fill="none" stroke="${C.amarelo}" stroke-width="12" stroke-dasharray="30 18" stroke-dashoffset="${-g * 60}"/>`;
  s += placa("MAIS DE 9", 540, 1170, pop(g, tNove - 0.1) * some(g, tMet - 0.25), { cor: C.amarelo, tam: 90 });
  s += placa("MAIS DA METADE", 540, 1170, pop(g, tMet - 0.1), { cor: "#FFF", tam: 72 });
  s += confete(g, tNove, 540, 800);
  desenhar(cena(s));
}
