const N = 3, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tP = cue(N, "professor"), tL = cue(N, "ligou") + 0.25, tAg = cue(N, "agulha"), tMx = cue(N, "mexeu"), tPl = cue(N, "plateia");
  const fimCena = CENAS[N - 1].fim;
  const zoom = 1 + 0.06 * suave(prog(g, T0, fimCena));
  const foco = suave(prog(g, tAg - 0.6, tAg + 0.3)) * (1 - suave(prog(g, tPl + 0.3, fimCena)));
  const cx = 540 - 140 * foco, cy = 900;
  let s = `<g transform="translate(${cx} ${cy}) scale(${zoom + 0.08 * foco}) translate(${-cx} ${-cy})">`;
  s += salaFundo();
  s += `<g fill="none" stroke="#EAF6EE" stroke-width="7" stroke-linecap="round" opacity="0.9"><path d="M150,520 L150,420 A55,55 0 0 1 260,420 L260,520"/>
    <path d="M350,340 L320,420 L360,420 L330,500" stroke="${C.amarelo}"/><line x1="440" y1="380" x2="520" y2="380"/><line x1="480" y1="340" x2="480" y2="420"/><line x1="440" y1="490" x2="520" y2="490"/></g>`;
  const nx = 905;
  s += `<line x1="${nx}" y1="690" x2="${nx}" y2="870" stroke="#3B2A20" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(${nx} 735) skewY(${2.5 * onda(g, 0.5)}) translate(${-nx} -735)"><path d="M905,695 L1035,702 L1031,782 L905,776 Z" fill="#D7263D" stroke="#3B2A20" stroke-width="5"/>
    <path d="M942,697 L958,698 L954,779 L938,778 Z" fill="#FFF"/><path d="M905,731 L1033,737 L1032,752 L905,746 Z" fill="#FFF"/></g>`;
  // professor atrás da mesa: o braço vai até a pilha e liga o circuito
  const alc = suave(prog(g, tP + 0.3, tL)), rec = suave(prog(g, tL + 0.8, tL + 1.5));
  const surpresa = suave(prog(g, tMx - 0.1, tMx + 0.3));
  s += personagem({ x: 640, y: 650, s: 0.85, oculos: true, bigode: true, bracoD: 10 + 18 * alc - 8 * rec, bracoE: 10 + 3 * onda(g, 0.35),
    surpresa, boca: surpresa > 0.5 ? "o" : "sorriso", incl: -6 * surpresa, piscando: pisca(g, [T0 + 1.2, tP + 1.5, tPl + 0.8]),
    olhar: g > tAg - 0.3 ? -14 : 0 });
  s += mesa(230, 1060, 700);
  s += pilha(770, 1062, 6, 90, 22);
  const ac = prog(g, tL, tL + 0.25);
  s += fio("M815,930 C815,860 440,860 432,1000", g, ac, 11);
  s += faisca(815, 930, prog(g, tL, tL + 0.6));
  let ag = 1.5 * onda(g, 1);
  if (g > tMx) { const u = g - tMx; ag = 14 * (1 - Math.exp(-2.5 * u) * Math.cos(7 * u)); }
  s += bussola(430, 1030, 40, ag, { norte: false });
  // lupa
  const lp = pop(g, tAg - 0.5, 0.5) * some(g, fimCena - 0.5, 0.4);
  if (lp > 0) s += `<g transform="translate(250 830) scale(${lp}) translate(-250 -830)">
    <line x1="330" y1="930" x2="410" y2="1000" stroke="#3B2A20" stroke-width="26" stroke-linecap="round"/><line x1="330" y1="930" x2="410" y2="1000" stroke="#C98B4B" stroke-width="16" stroke-linecap="round"/>
    <circle cx="250" cy="830" r="152" fill="#FFF6E0" stroke="#3B2A20" stroke-width="12"/>${bussola(250, 830, 128, ag)}
    <circle cx="200" cy="770" r="26" fill="#FFF" opacity="0.5"/></g>`;
  s += emblema("!", 820, 470, pop(g, tMx + 0.1) * some(g, tPl + 0.6) * 0.9);
  // alunos; o do meio cochila
  const sono = suave(prog(g, tPl - 0.2, tPl + 0.5));
  s += alunoCostas(200, 1470, 0.9, C.laranja, "#3E2416", 0, 3 * onda(g, 0.4));
  s += alunoCostas(540, 1490, 0.95, C.verde, "#E9C46A", 20 * sono, 3 * onda(g, 0.35, 1));
  s += alunoCostas(880, 1470, 0.9, C.roxo, "#1B1B2A", -4 * onda(g, 0.15), 3 * onda(g, 0.37, 2));
  for (let k = 0; k < 3; k++) {
    const f = ((g * 0.7) + k / 3) % 1;
    s += `<text x="${640 + f * 110 + k * 10}" y="${1350 - f * 200}" font-size="${48 + k * 14}" fill="#FFF" stroke="${C.contorno}" stroke-width="6" paint-order="stroke" opacity="${sono * (1 - f)}">z</text>`;
  }
  s += `</g>`;
  s += faixa("DINAMARCA, 1820", pop(g, cue(N, "dinamarca") - 0.1), { y: 150 });
  desenhar(cena(s));
}
