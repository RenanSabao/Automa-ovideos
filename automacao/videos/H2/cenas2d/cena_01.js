const N = 1, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tNada = cue(N, "nada"), tFio = cue(N, "fio"), tQ = cue(N, "quase"), tCar = cue(N, "carreira");
  let s = porao() + vela(140, 1180, 1, g) + vela(940, 1180, 0.85, g, 1);
  const fa = some(g, tQ - 0.2, 0.3);
  if (fa > 0) {
    const vel = 1.2 + 3 * suave(prog(g, tFio, tFio + 0.8));
    let a = dispositivo(540, 860, 1.4 * pop(g, 0.05, 0.5), g * vel, { acesa: 1, g });
    a += faixa("O PRIMEIRO MOTOR", pop(g, cue(N, "primeiro")), { y: 160, cor: C.vermelho });
    a += caixaPesada(880, 1180, 0.8 * pop(g, tNada - 0.4, 0.4), g) + emblema("?", 880, 900, pop(g, tNada) * 0.9, { cor: "#FFF" });
    a += setasGiro(540, 870, 190, 50, g * vel, prog(g, tFio, tFio + 0.3));
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tQ - 0.2, tQ + 0.1));
  if (fb > 0) {
    const S = 0.85, yC = 1180;
    let b = `<ellipse cx="540" cy="${yC}" rx="${300}" ry="40" fill="#FFF6C8" opacity="0.12"/>` + sombraPes(540, yC, S);
    b += personagem({ x: 540, y: yC - 642 * S, s: S, ...ASSIST, boca: "triste", bravo: 0, surpresa: 0.3, olhar: -6, piscando: pisca(g, [tCar + 0.5]), bracoD: 12, bracoE: 12 });
    const nuvem = pop(g, tCar - 0.2, 0.4);
    if (nuvem > 0) b += `<g transform="translate(540 330) scale(${nuvem})"><ellipse cx="-70" cy="0" rx="110" ry="70" fill="#5C6270" stroke="${C.contorno}" stroke-width="7"/><ellipse cx="60" cy="-20" rx="120" ry="85" fill="#5C6270" stroke="${C.contorno}" stroke-width="7"/><ellipse cx="0" cy="30" rx="160" ry="55" fill="#5C6270"/>
      <path d="M-10,60 L-40,140 L0,140 L-30,220" fill="none" stroke="${C.amarelo}" stroke-width="14" stroke-linecap="round" opacity="${0.5 + 0.5 * onda(g, 3)}"/></g>`;
    b += carimbo("CARREIRA EM RISCO", 540, 1060, pop(g, cue(N, "criou") - 0.3, 0.35), { tam: 62 });
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
