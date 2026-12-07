const N = 6, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tVel = cue(N, "velas"), tPre = cue(N, "prendeu"), tTig = cue(N, "tigela"), tPen = cue(N, "pendurou"), tLig = cue(N, "ligou"), tCom = cue(N, "começou"), tPar = cue(N, "parar");
  let s = porao();
  s += vela(130, 1180, pop(g, tVel - 0.5, 0.4), g) + vela(950, 1180, 0.85 * pop(g, tVel - 0.3, 0.4), g, 1) + vela(820, 1180, 0.6 * pop(g, tVel, 0.4), g, 2);
  s += faixa("UM PORÃO, À LUZ DE VELAS", pop(g, cue(N, "porão") - 0.1) * some(g, tPre - 0.1), { y: 170, cor: "#6B3E26" });
  const ima = suave(prog(g, tPre, tPre + 0.5)), fio_ = suave(prog(g, tPen, tPen + 0.6)), ac = prog(g, tLig + 0.1, tLig + 0.4);
  const giro = g > tCom ? (g - tCom) * (2 + 3 * prog(g, tCom, tPar)) : 0;
  const tg = pop(g, tTig - 0.6, 0.5);
  if (tg > 0) {
    s += `<g transform="translate(470 880) scale(${tg}) translate(-470 -880)">${dispositivo(470, 880, 1.25, Math.PI / 2 + giro, { acesa: ac, g, ima, fio_ })}</g>`;
    s += `<g transform="translate(790 1000) scale(${tg}) translate(-790 -1000)">${pilha(745, 1000, 6, 90, 22)}</g>`;
    if (ac > 0) s += `<path d="M790,868 C790,500 470,420 470,455" fill="none" stroke="${C.contorno}" stroke-width="10"/><path d="M790,868 C790,500 470,420 470,455" fill="none" stroke="#FFE38A" stroke-width="5" stroke-dasharray="12 20" stroke-dashoffset="${-g * 120}" opacity="${ac}" filter="url(#fGlow)"/>`;
    s += faisca(790, 868, prog(g, tLig + 0.1, tLig + 0.7));
  }
  s += faixa("MERCÚRIO", pop(g, cue(N, "mercúrio"), 0.35) * some(g, tPen + 0.3), { y: 1120, cor: "#6C7380" });
  s += setasGiro(470, 890, 230, 60, giro, prog(g, tCom, tCom + 0.4));
  s += faixa("SEM PARAR!", pop(g, tPar - 0.1), { y: 170, cor: C.vermelho });
  desenhar(cena(s));
}
