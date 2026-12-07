const N = 5, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tSeg = cue(N, "segundo"), tImp = cue(N, "imposto"), t26 = cue(N, "2026"), tImpd = cue(N, "importado"), tTr = cue(N, "trinta"), tFim = cue(N, "importação");
  let s = `<rect width="1080" height="1100" fill="url(#gCeu)"/>` + mar(1060, g);
  // cais
  s += `<rect x="-20" y="980" width="330" height="120" fill="#B9773F" stroke="${C.contorno}" stroke-width="8"/><rect x="40" y="1100" width="30" height="200" fill="#8B5428"/><rect x="220" y="1100" width="30" height="200" fill="#8B5428"/>`;
  s += `<rect x="40" y="800" width="200" height="180" fill="#FFF4E0" stroke="${C.contorno}" stroke-width="7"/><path d="M20,800 L140,720 L260,800 Z" fill="${C.azul}" stroke="${C.contorno}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<text x="140" y="905" text-anchor="middle" font-size="34" fill="${C.contorno}">PORTO</text>`;
  const xN = 1500 - 820 * suave(prog(g, tImp - 0.3, tImpd + 0.3));
  s += `<g>${navio(xN, 1080, 0.85, g)}${`<g transform="translate(0 ${8 * onda(g, 0.6)})">${carrinho(xN - 92, 838, 0.4, C.vermelho, { estrela: true })}</g>`}</g>`;
  s += placa("MOTIVO 2", 540, 330, pop(g, tSeg - 0.05) * some(g, tImp - 0.2), { cor: C.amarelo, tam: 90 });
  s += faixa("IMPOSTO", pop(g, tImp - 0.05), { y: 170, cor: C.vermelho });
  s += calendario(860, 420, "ANO", "2026", pop(g, t26 - 0.1) * some(g, tTr - 0.3));
  const c = pop(g, tTr - 0.05, 0.35);
  s += carimbo("35%", 640, 480, c > 0 ? 1 + 1.5 * (1 - Math.min(1, c)) : 0, { tam: 170, ang: -10 });
  s += faisca(640, 480, prog(g, tTr + 0.1, tTr + 0.7));
  s += balao("DE IMPORTAÇÃO", 640, 660, pop(g, tFim - 0.2), { tam: 48, rabo: "nenhum" });
  desenhar(cena(s));
}
