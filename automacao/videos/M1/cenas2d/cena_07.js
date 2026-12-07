const N = 7, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tComo = cue(N, "como"), tEmp = cue(N, "empresa"), tMai = cue(N, "maior"), tPar = cue(N, "parte");
  let s = fundoRaios(g, 540, 900);
  const fp = some(g, tPar - 0.3, 0.3);
  let a = podio(540, 1230, 1);
  const c = pop(g, tEmp - 0.1);
  if (c > 0) a += `<g transform="translate(540 ${960 - Math.abs(14 * onda(g, 1.3)) * prog(g, tMai, tMai + 0.3)}) scale(${c})">${carrinho(0, 0, 0.62, C.vermelho, { estrela: true })}</g>`;
  a += emblema("?", 840, 620, pop(g, tComo) * (1 + 0.08 * onda(g, 2)), { cor: "#FFF", tam: 110, r: 80 });
  a += emblema("★", 540, 760, pop(g, tMai) * 1.1, { cor: C.amarelo, tam: 80, r: 60 });
  a += faixa("COMO CHEGOU LÁ?", pop(g, tComo - 0.05), { y: 170 });
  a += confete(g, tMai, 540, 800);
  s += `<g opacity="${fp}">${a}</g>`;
  const p2 = pop(g, tPar - 0.2, 0.45);
  if (p2 > 0) s += `<g transform="translate(540 760) scale(${p2}) rotate(-3)"><rect x="-320" y="-120" width="640" height="240" rx="40" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="10"/>
    <text y="40" text-anchor="middle" font-size="140" fill="${C.contorno}">PARTE 2</text></g>`;
  desenhar(cena(s));
}
