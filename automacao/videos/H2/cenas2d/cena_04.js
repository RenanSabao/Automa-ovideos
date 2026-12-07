const N = 4, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tPed = cue(N, "pediram"), tRes = cue(N, "resumo"), tTud = cue(N, "tudo"), tEle = cue(N, "eletromagnetismo"), tAl = cue(N, "além"), tRep = cue(N, "repetiu"), tExp = cue(N, "experimentos");
  let s = `<rect width="1080" height="1920" fill="url(#gParede)"/><rect y="1220" width="1080" height="700" fill="url(#gChao)"/><rect width="1080" height="1220" fill="url(#gLuz)"/>`;
  s += faixa("1821", pop(g, cue(N, "1821") - 0.1), { y: 170, larg: 170 });
  const fa = some(g, tAl - 0.15, 0.3);
  if (fa > 0) {
    const S = 0.8;
    let a = sombraPes(300, 1220, S) + personagem({ x: 300, y: 1220 - 642 * S, s: S, ...ASSIST, bracoD: 20, bracoE: 12, surpresa: suave(prog(g, tTud, tTud + 0.4)), boca: g > tTud ? "o" : "sorriso", olhar: 12, piscando: pisca(g, [tPed + 0.3]) });
    const n = Math.floor(14 * prog(g, tRes, tEle + 0.6));
    a += livros(760, 1220, 0.9, n, g);
    a += balao("FAZ UM RESUMO?", 760, 420, pop(g, tPed) * some(g, tEle - 0.2), { tam: 46 });
    a += faixa("ELETROMAGNETISMO", pop(g, tEle, 0.4), { y: 420, cor: C.azul });
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tAl - 0.15, tAl + 0.15));
  if (fb > 0) {
    const S = 0.78;
    let b = personagem({ x: 540, y: 1080 - 642 * S - 30, s: S, ...ASSIST, bracoD: 25 + 15 * onda(g, 1.2), bracoE: 25 + 15 * onda(g, 1.2, 1), boca: "feliz", olhar: 8 * onda(g, 0.5), piscando: pisca(g, [tRep + 0.6]) });
    b += mesa(180, 1000, 720);
    const itens = [(x) => bussola(x, 950, 42, 25 * onda(g, 1)), (x) => pilha(x - 40, 1002, 5, 80, 18), (x) => `<rect x="${x - 25}" y="900" width="50" height="100" rx="6" fill="${C.vermelho}" stroke="${C.contorno}" stroke-width="6"/>`, (x) => `<path d="M${x - 50},990 Q${x},880 ${x + 50},990" fill="none" stroke="#D9822B" stroke-width="10" stroke-linecap="round"/>`];
    const xs = [270, 450, 640, 820];
    const passo = (CENAS[N - 1].fim - 0.4 - tExp) / 4;
    itens.forEach((f, i) => {
      const ti = tExp - 0.4 + i * Math.max(0.35, passo);
      const e = pop(g, ti, 0.35); if (e <= 0) return;
      b += `<g transform="translate(${xs[i]} 950) scale(${e}) translate(${-xs[i]} -950)">${f(xs[i])}</g>`;
      b += emblema("✓", xs[i], 790, pop(g, ti + 0.3, 0.3) * 0.7, { cor: "#7BD88F", tam: 60 });
    });
    b += faixa("UM POR UM", pop(g, cue(N, "por") - 0.1), { y: 400, cor: C.verde });
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
