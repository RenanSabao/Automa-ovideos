const N = 6, T0 = CENAS[N - 1].inicio;
function salao() {
  let s = `<rect width="1080" height="1920" fill="#F2E6D0"/><rect y="1250" width="1080" height="670" fill="#B5462F"/><rect y="1250" width="1080" height="20" fill="#7E2A1C"/>
  <path d="M0,0 L1080,0 L1080,150 Q540,260 0,150 Z" fill="#B5262F" stroke="${C.contorno}" stroke-width="7"/>`;
  [120, 360, 720, 960].forEach(x => { s += `<rect x="${x - 45}" y="260" width="90" height="990" fill="#FFF8EA" stroke="${C.contorno}" stroke-width="7"/>
    <rect x="${x - 65}" y="235" width="130" height="40" rx="8" fill="#FFF8EA" stroke="${C.contorno}" stroke-width="6"/><rect x="${x - 65}" y="1220" width="130" height="40" rx="8" fill="#FFF8EA" stroke="${C.contorno}" stroke-width="6"/>
    ${[0, 1, 2].map(k => `<line x1="${x - 20 + k * 20}" y1="290" x2="${x - 20 + k * 20}" y2="1210" stroke="#E2D3B5" stroke-width="5"/>`).join("")}`; });
  return s;
}
function render(t) {
  const g = t + T0;
  const tDes = cue(N, "desconfiança"), tRep = cue(N, "repetiram"), tExp = cue(N, "experimento"), tFr = cue(N, "frente"), tAi = cue(N, "aí");
  let s = salao() + faixa("FRANÇA, 1820", pop(g, cue(N, "frança") - 0.1), { y: 200, cor: "#1F4E9C" });
  const duvidam = g > tDes - 0.2 && g < tAi, convencidos = g >= tAi;
  const S = 0.68, Y = 1310 - 642 * S;  // pés no tapete (y = 1310)
  [{ x: 190, cab: "#EDEDED", tipo: "branco", casaco: "#5A3E7A" }, { x: 890, cab: "#3E2416", tipo: "careca", casaco: "#7A4A2A" }].forEach((c, i) => {
    s += sombraPes(c.x, 1310, S);
    s += personagem({ x: c.x, y: Y, s: S, casaco: c.casaco, cabelo: c.cab, tipoCabelo: c.tipo, bigode: i === 1, cruzados: duvidam,
      bravo: duvidam ? 1 : 0, surpresa: convencidos ? 1 : 0, boca: convencidos ? "o" : (duvidam ? "reta" : "sorriso"),
      bracoD: convencidos ? 140 : 12, bracoE: convencidos ? 140 : 12, olhar: g > tRep ? (i ? -12 : 12) : 0, piscando: pisca(g, [T0 + 1 + i, tRep + 0.4 + i * 0.3]),
      pulo: convencidos ? Math.abs(24 * onda(g, 1.5, i)) : 0 });
  });
  // quem repete o experimento, atrás da mesa
  const alc = suave(prog(g, tRep, tExp));
  s += personagem({ x: 540, y: Y, s: S, casaco: "#2E7D4F", cabelo: "#5A3A2A", gravata: C.amarelo, bracoD: 10 + 22 * alc, bracoE: 12,
    surpresa: convencidos ? 0.6 : 0, boca: convencidos ? "feliz" : "sorriso", piscando: pisca(g, [T0 + 1.6, tAi - 1]) });
  s += mesa(330, 1090, 420);
  let ag = 1.5 * onda(g, 1);
  if (g > tFr) { const u = g - tFr; ag = 30 * (1 - Math.exp(-2.5 * u) * Math.cos(7 * u)); }
  s += bussola(440, 1050, 40, ag, { norte: false }) + pilha(640, 1092, 6, 70, 20);
  s += fio("M675,970 C675,915 445,915 440,1008", g, prog(g, tExp, tExp + 0.3), 9) + faisca(675, 970, prog(g, tExp, tExp + 0.6));
  s += balao("HUM...", 190, 520, pop(g, tDes) * some(g, tAi - 0.1), { tam: 52 });
  s += balao("SERÁ?", 890, 520, pop(g, tDes + 0.3) * some(g, tAi - 0.1), { tam: 52 });
  s += faixa("ACADEMIA DE CIÊNCIAS", pop(g, cue(N, "academia")) * some(g, tAi - 0.1), { y: 400, cor: C.verde });
  if (convencidos) { [190, 540, 890].forEach((x, i) => { s += emblema("!", x, 500, pop(g, tAi + i * 0.12) * 0.9); }); s += confete(g, tAi, 540, 650); }
  desenhar(cena(s));
}
