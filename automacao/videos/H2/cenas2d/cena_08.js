const N = 8, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tPro = cue(N, "problema"), tPub = cue(N, "publicou"), tCre = cue(N, "crédito"), tOut = cue(N, "outro"), tChe = cue(N, "chefe"), tDia = cue(N, "dias"), tMen = cue(N, "mentor"), tAcu = cue(N, "acusou"), tPla = cue(N, "plágio");
  let s = `<rect width="1080" height="1920" fill="url(#gParede)"/><rect y="1260" width="1080" height="660" fill="url(#gChao)"/>`;
  const fa = some(g, tDia - 0.15, 0.3);
  if (fa > 0) {
    let a = emblema("!", 540, 600, pop(g, tPro - 0.1) * some(g, tPub - 0.1) * 2.2, { cor: C.vermelho, tam: 90, r: 70 });
    a += faixa("UM PROBLEMA", pop(g, tPro - 0.1) * some(g, tPub - 0.1), { y: 170, cor: C.vermelho });
    a += jornal(540, 720, 0.85 * pop(g, tPub, 0.45), "O PRIMEIRO MOTOR", -3);
    const S = 0.55, yC = 1260;
    const ve = pop(g, tOut, 0.4), vc = pop(g, tChe, 0.4);
    if (ve > 0) a += sombraPes(170, yC, S) + `<g transform="translate(170 ${yC}) scale(${ve}) translate(-170 ${-yC})">${personagem({ x: 170, y: yC - 642 * S, s: S, ...OUTRO, cruzados: true, bravo: 1, boca: "reta" })}</g>`;
    if (vc > 0) a += sombraPes(910, yC, S) + `<g transform="translate(910 ${yC}) scale(${vc}) translate(-910 ${-yC})">${personagem({ x: 910, y: yC - 642 * S, s: S, ...CHEFE, cruzados: true, bravo: 1, boca: "reta" })}</g>`;
    a += carimbo("SEM CRÉDITO", 540, 940, pop(g, tCre, 0.35), { tam: 72 });
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tDia - 0.15, tDia + 0.15));
  if (fb > 0) {
    const S = 0.78, yC = 1260;
    let b = calendario(540, 400, "DIAS", "DEPOIS", pop(g, tDia, 0.4) * some(g, tMen + 0.2));
    b += sombraPes(300, yC, S) + personagem({ x: 300, y: yC - 642 * S, s: S, ...CHEFE, bravo: 1, boca: g > tAcu ? "o" : "reta", bracoD: g > tAcu - 0.1 ? 95 : 12, bracoE: 12, olhar: 12, piscando: pisca(g, [tDia + 0.8]) });
    b += sombraPes(800, yC, S) + personagem({ x: 800 + 6 * onda(g, 3) * prog(g, tPla, tPla + 0.2), y: yC - 642 * S, s: S, ...ASSIST, boca: "triste", surpresa: g > tPla ? 0.8 : 0, bracoD: 12, bracoE: 12, olhar: -12 });
    if (g > tPla) b += `<path d="M880,${380 + 40 * prog(g, tPla, tPla + 1.5)} Q900,410 880,430 Q860,410 880,${380 + 40 * prog(g, tPla, tPla + 1.5)} Z" fill="#7FD3F7" stroke="${C.contorno}" stroke-width="4"/>`;
    b += faixa("O MENTOR", pop(g, tMen - 0.1) * some(g, tPla - 0.2), { y: 170, cor: CHEFE.casaco });
    b += carimbo("PLÁGIO?", 540, 400, pop(g, tPla - 0.05, 0.35) * 1.0, { tam: 120 });
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
