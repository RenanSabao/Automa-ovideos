const N = 6, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tIs = cue(N, "isso"), tMon = cue(N, "montar"), tByd = cue(N, "BYD"), tBa = cue(N, "bahia");
  let s = `<rect width="1080" height="1100" fill="url(#gCeu)"/><circle cx="900" cy="330" r="60" fill="${C.amarelo}"/><rect y="1050" width="1080" height="870" fill="#7BBE5A"/><rect y="1050" width="1080" height="14" fill="#5E9A43"/>`;
  s += `<rect x="0" y="1140" width="1080" height="90" fill="#6B6B7A"/><g stroke="#FFF" stroke-width="8" stroke-dasharray="50 40" stroke-dashoffset="${-g * 120}"><line x1="0" y1="1185" x2="1080" y2="1185"/></g>`;
  const f = pop(g, tIs - 0.2);
  s += `<g transform="translate(560 1050) scale(${f}) translate(-560 -1050)">${fabrica(560, 1050, 1.0, g, { corTelhado: C.verde })}</g>`;
  s += bandeiraBR(220, 470, 0.75 * pop(g, tMon), g);
  // carros saindo da fábrica
  for (let i = 0; i < 4; i++) {
    const u = g - tMon - i * 0.9;
    if (u < 0) continue;
    const x = 600 + u * 260;
    if (x > 1250) continue;
    s += carrinho(x, 1150, 0.45, [C.vermelho, C.azulClaro, C.laranja, C.roxo][i], { estrela: true });
  }
  s += faixa("MONTADO NO BRASIL", pop(g, tMon - 0.05) * some(g, tBa - 0.25), { y: 170, cor: C.verde });
  s += faixa("BAHIA", pop(g, tBa - 0.05), { y: 170, cor: C.azul });
  s += balao("BYD", 760, 560, pop(g, tByd - 0.1), { tam: 60 });
  s += confete(g, tBa, 540, 600);
  desenhar(cena(s));
}
