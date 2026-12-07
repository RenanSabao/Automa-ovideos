const N = 4, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tMas = cue(N, "mas"), tAn = cue(N, "anos"), tBat = cue(N, "bateria"), tF = cue(N, "forte"), tAg = cue(N, "agora"), tD = cue(N, "dúvida");
  let s = "";
  const fa = some(g, tMas + 0.55, 0.35);
  if (fa > 0) {
    let a = `<rect width="1080" height="1920" fill="url(#gAzulRoxo)"/>`;
    [[200, "#3E2416", C.laranja], [540, "#E9C46A", C.verde], [880, "#1B1B2A", C.roxo]].forEach(([x, cab, roupa], i) => { a += alunoCostas(x, 1350, 0.9, roupa, cab, 0, 4 * onda(g, 0.4, i)); });
    a += balao("FOI SEM QUERER!", 330, 470, pop(g, T0 + 0.15), { tam: 48 });
    a += balao("UM ACIDENTE!", 740, 700, pop(g, cue(N, "acidente") - 0.3), { tam: 54 });
    a += balao("SORTE!", 360, 930, pop(g, cue(N, "acidente")), { tam: 50 });
    a += carimbo("MITO", 540, 720, pop(g, tMas, 0.35) * 1.15, { tam: 150 });
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tMas + 0.55, tMas + 0.9));
  if (fb > 0) {
    let b = salaFundo({ janela: false });
    const feliz = g > tAg;
    const forte = pop(g, tBat - 0.2, 0.5), ac = prog(g, tF, tF + 0.25);
    let ang = 1.5 * onda(g, 1);
    if (g > tAg) { const u = g - tAg; ang = 80 * (1 - Math.exp(-2.4 * u) * Math.cos(6 * u)); } else if (g > tF) ang = 10;
    const pensando = g < tBat - 0.4;
    b += personagem({ x: 640, y: 650, s: 0.85, oculos: true, bigode: true, bracoD: pensando ? 120 : 10 + 18 * suave(prog(g, tBat, tF)), bracoE: 12,
      surpresa: feliz ? 1 : 0, boca: feliz ? "feliz" : (pensando ? "reta" : "sorriso"), piscando: pisca(g, [tMas + 1.5, tAn + 0.8, tF + 0.3]),
      olhar: pensando ? -12 : 0, incl: pensando ? -6 : 0, pulo: feliz ? Math.abs(30 * onda(g, 1.6)) * prog(g, tAg, tAg + 0.2) : 0 });
    b += mesa(200, 1060, 760);
    b += bussola(380, 1010, 52, ang);
    if (forte > 0) b += `<g transform="translate(800 1062) scale(${forte}) translate(-800 -1062)">${pilha(755, 1062, 12, 90, 24)}</g>` + fio("M800,775 C800,700 400,720 385,955", g, ac, 11);
    b += faisca(800, 775, prog(g, tF, tF + 0.6));
    b += emblema("?", 380, 420, pop(g, tMas + 0.9) * some(g, tBat - 0.4), { cor: "#FFFFFF" });
    b += calendario(300, 560, "HAVIA", "2 ANOS", pop(g, tAn - 0.3, 0.45) * some(g, tBat - 0.4));
    b += faixa("MAIS FORTE", pop(g, tF) * some(g, tAg - 0.2), { y: 190, cor: C.cobre, larg: 260 });
    b += emblema("✓", 860, 400, pop(g, tD) * 1.3, { cor: "#7BD88F", tam: 72 });
    b += confete(g, tD, 640, 500);
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
