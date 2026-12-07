const N = 3, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tQui = cue(N, "químico"), tMan = cue(N, "mandou"), tPed = cue(N, "pediu"), tCon = cue(N, "conseguiu"), tVir = cue(N, "virou");
  let s = `<rect width="1080" height="1920" fill="url(#gParede)"/><rect y="1180" width="1080" height="740" fill="url(#gChao)"/><rect width="1080" height="1180" fill="url(#gLuz)"/>`;
  const fa = some(g, tVir - 0.15, 0.3);
  if (fa > 0) {
    const S = 0.75;
    let a = personagem({ x: 540, y: 1100 - 642 * S - 20, s: S, ...CHEFE, bracoD: 40 + 20 * onda(g, 0.8), bracoE: 30, boca: g > tCon ? "feliz" : "sorriso", olhar: g > tMan ? 0 : -8, piscando: pisca(g, [T0 + 1, tPed + 0.5]) });
    a += mesa(240, 960, 600);
    a += frasco(360, 960, 0.8, C.verde, g, 0) + frasco(540, 960, 0.9, C.roxo, g, 0.3) + frasco(720, 960, 0.8, C.laranja, g, 0.6);
    a += faixa("QUÍMICO FAMOSO", pop(g, tQui), { y: 170, cor: C.roxo });
    a += alunoCostas(230, 1480, 0.9, ASSIST.casaco, ASSIST.cabelo, 0, 3 * onda(g, 0.5));
    a += alunoCostas(850, 1500, 0.85, C.laranja, "#E9C46A", 0, 3 * onda(g, 0.4, 1));
    // anotações viram carta e voam até o químico
    const u = prog(g, tMan, tMan + 0.9);
    if (u > 0 && u < 1) a += `<g transform="translate(${230 + (540 - 230) * u} ${1250 - 600 * Math.sin(u * Math.PI) - 150 * u}) rotate(${20 * Math.sin(u * 8)})"><rect x="-55" y="-38" width="110" height="76" rx="8" fill="#FFF" stroke="${C.contorno}" stroke-width="6"/><path d="M-55,-38 L0,8 L55,-38" fill="none" stroke="${C.contorno}" stroke-width="6"/></g>`;
    a += balao("PODE ME CONTRATAR?", 470, 1240, pop(g, tPed - 0.1) * some(g, tCon - 0.1), { tam: 46 });
    a += emblema("✓", 820, 420, pop(g, tCon) * 1.2, { cor: "#7BD88F", tam: 72 }) + confete(g, tCon, 540, 500);
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tVir - 0.15, tVir + 0.15));
  if (fb > 0) {
    const S = 0.75, yC = 1180;
    let b = `<rect width="1080" height="1920" fill="url(#gParede)"/><rect y="1180" width="1080" height="740" fill="url(#gChao)"/>`;
    b += `<rect x="80" y="320" width="920" height="30" fill="#8B5A2B" stroke="${C.contorno}" stroke-width="6"/>` + frasco(200, 320, 0.6, C.verde, g, 0) + frasco(420, 320, 0.6, C.azulClaro, g, 0.5) + frasco(660, 320, 0.6, C.vermelho, g, 0.2) + frasco(880, 320, 0.6, C.amarelo, g, 0.7);
    b += sombraPes(330, yC, S) + personagem({ x: 330, y: yC - 642 * S, s: S, ...CHEFE, bracoD: 60, bracoE: 12, boca: "sorriso", piscando: pisca(g, [tVir + 0.8]) });
    b += sombraPes(750, yC, S) + personagem({ x: 750, y: yC - 642 * S, s: S, casaco: "#F2F2F2", calca: "#3A3A4A", cabelo: ASSIST.cabelo, gravata: C.amarelo, bracoD: 140, bracoE: 12, boca: "feliz", pulo: Math.abs(20 * onda(g, 1.5)) });
    b += faixa("ASSISTENTE DE LABORATÓRIO", pop(g, tVir + 0.2), { y: 170, cor: C.verde });
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
