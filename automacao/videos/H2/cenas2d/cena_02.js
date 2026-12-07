const N = 2, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tIng = cue(N, "inglaterra"), tFil = cue(N, "filho"), tFer = cue(N, "ferreiro"), tApr = cue(N, "aprendiz"), t14 = cue(N, "14");
  let s = "";
  const fa = some(g, tFil - 0.15, 0.3);
  if (fa > 0) {
    const S = 0.95, yC = 1260;
    let a = `<rect width="1080" height="1920" fill="url(#gParede)"/><rect y="1260" width="1080" height="660" fill="url(#gChao)"/><rect width="1080" height="1260" fill="url(#gLuz)"/>` + sombraPes(540, yC, S);
    a += personagem({ x: 540, y: yC - 642 * S, s: S, ...ASSIST, bracoD: 140 + 15 * onda(g, 1.5), bracoE: 12, boca: "feliz", piscando: pisca(g, [T0 + 1.2]), pulo: Math.abs(16 * onda(g, 1.2)) });
    a += faixa("INGLATERRA", pop(g, tIng - 0.1), { y: 170, cor: C.vermelho });
    a += balao("OI!", 830, 420, pop(g, T0 + 0.2) * some(g, tIng + 0.3), { tam: 60 });
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tFil - 0.15, tFil + 0.15)) * some(g, tApr - 0.15, 0.3);
  if (fb > 0) {
    const S = 0.85, yC = 1250;
    let b = `<rect width="1080" height="1920" fill="#3A2A2A"/><rect y="1250" width="1080" height="670" fill="#2A1E1A"/><circle cx="250" cy="900" r="300" fill="url(#gBrilho)" opacity="${0.5 + 0.15 * onda(g, 2)}"/>`;
    b += `<rect x="60" y="760" width="300" height="490" rx="20" fill="#5A3A30" stroke="${C.contorno}" stroke-width="7"/><path d="M110,1000 Q210,860 310,1000 Z" fill="#FF8C2A"/>`;
    const golpe = Math.max(0, onda(g, 1.4)), aB = 35 + 75 * golpe;   // braço sobe e desce
    b += bigorna(420, 1180, 0.8, 0, { martelo: false });
    b += sombraPes(700, yC, S) + personagem({ x: 700, y: yC - 642 * S, s: S, casaco: "#6B4A2A", cabelo: "#2A1E18", bigode: true, gravata: "#6B4A2A", bracoE: aB, bracoD: 12, boca: "sorriso", olhar: -12 });
    const sx = 700 - 118 * S, sy = yC - 642 * S + 175 * S, Lb = 240 * S, ar = aB * Math.PI / 180;
    const hx = sx - Lb * Math.sin(ar), hy = sy + Lb * Math.cos(ar);
    b += `<g transform="translate(${hx} ${hy}) rotate(${-aB + 90})"><rect x="-10" y="-12" width="150" height="24" rx="8" fill="#8B5A2B" stroke="${C.contorno}" stroke-width="6"/><rect x="120" y="-40" width="60" height="80" rx="10" fill="#6C7380" stroke="${C.contorno}" stroke-width="6"/></g>`;
    if (golpe < 0.08) b += faisca(440, 1120, 0.4);
    b += `<g transform="translate(540 330) scale(${pop(g, tFer, 0.4)})"><rect x="-330" y="-55" width="660" height="110" rx="55" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="8"/><text y="20" text-anchor="middle" font-size="56" fill="#FFF">FILHO DE FERREIRO</text></g>`;
    s += `<g opacity="${fb}">${b}</g>`;
  }
  const fc = suave(prog(g, tApr - 0.15, tApr + 0.15));
  if (fc > 0) {
    const S = 0.85;
    let c = `<rect width="1080" height="1920" fill="url(#gParede)"/><rect y="1260" width="1080" height="660" fill="url(#gChao)"/>`;
    c += `<rect x="60" y="300" width="960" height="40" fill="#8B5A2B" stroke="${C.contorno}" stroke-width="6"/>` + livros(250, 300, 0.7, 5, g) + livros(560, 300, 0.7, 4, g) + livros(840, 300, 0.7, 6, g);
    c += personagem({ x: 540, y: 1260 - 642 * S - 40, s: S, ...ASSIST, bracoD: 25 + 10 * onda(g, 1), bracoE: 25 - 10 * onda(g, 1), olhar: 0, boca: "sorriso", piscando: pisca(g, [tApr + 1]) });
    c += mesa(250, 1060, 580);
    const virada = (g * 1.2) % 1;
    c += `<g transform="translate(540 1040)"><rect x="-150" y="-30" width="300" height="34" rx="6" fill="#FFFBEF" stroke="${C.contorno}" stroke-width="6"/>
      <path d="M0,-28 Q${-140 + 280 * virada},${-90 + 60 * Math.abs(virada - 0.5) * 2} ${-150 + 300 * virada},-28" fill="#FFF" stroke="${C.contorno}" stroke-width="4"/></g>`;
    c += faixa("APRENDIZ DE ENCADERNADOR", pop(g, tApr, 0.4), { y: 170, cor: C.azul });
    const p = pop(g, t14 - 0.1, 0.4);
    if (p > 0) c += `<g transform="translate(540 440) scale(${p})"><rect x="-260" y="-58" width="520" height="116" rx="58" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="8"/>
      <text y="20" text-anchor="middle" font-size="56" fill="${C.contorno}">DOS 14 AOS ${g > cue(N, "21") - 0.05 ? "21" : "..."}</text></g>`;
    s += `<g opacity="${fc}">${c}</g>`;
  }
  desenhar(cena(s));
}
