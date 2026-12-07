const N = 7, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tPri = cue(N, "primeira"), tMov = cue(N, "movimento"), tMes = cue(N, "mesmo"), tMot = cue(N, "motor"), tHoj = cue(N, "hoje");
  let s = "";
  const fa = some(g, tMes - 0.15, 0.3);
  if (fa > 0) {
    let a = porao() + vela(140, 1180, 1, g) + vela(940, 1180, 0.85, g, 1);
    a += dispositivo(540, 900, 1.3, g * 4, { acesa: 1, g }) + setasGiro(540, 910, 240, 62, g * 4, 1);
    a += faixa("PELA 1ª VEZ", pop(g, tPri), { y: 170, cor: C.laranja });
    const p = pop(g, tMov, 0.4);
    if (p > 0) a += `<g transform="translate(540 1130) scale(${p})"><rect x="-400" y="-58" width="800" height="116" rx="58" fill="${C.verde}" stroke="${C.contorno}" stroke-width="8"/><text y="20" text-anchor="middle" font-size="56" fill="#FFF">MOVIMENTO CONTÍNUO</text></g>`;
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tMes - 0.15, tMes + 0.15));
  if (fb > 0) {
    let b = `<rect width="1080" height="1920" fill="url(#gAzulRoxo)"/><circle cx="540" cy="760" r="${360 + 20 * onda(g, 1)}" fill="#FFF" opacity="0.08"/>`;
    b += `<g transform="translate(250 420) scale(${0.55 * (1 - 0.3 * prog(g, tMot, tMot + 0.5))})">${dispositivo(0, 0, 1, g * 4, { acesa: 1, g })}</g>`;
    b += `<path d="M380,450 Q540,420 600,560" fill="none" stroke="#FFF" stroke-width="10" stroke-dasharray="6 22" stroke-linecap="round" opacity="${prog(g, tMot - 0.3, tMot)}"/>`;
    b += motorIcone(600, 820, 1.3 * pop(g, tMot - 0.2, 0.5), g * 500);
    [[carro, tHoj - 0.3, 0.6], [ventilador, tHoj, 0.5]].forEach(([f, t0, esc], i) => { const a = g * 0.8 + i * 3.14, e = pop(g, t0, 0.4); if (e > 0) b += f(600 + 340 * Math.cos(a), 820 + 330 * Math.sin(a), esc * e, g * 600); });
    b += faixa("O MESMO PRINCÍPIO", pop(g, tMes), { y: 170, cor: C.vermelho });
    b += faixa("ATÉ HOJE", pop(g, tHoj - 0.1), { y: 1200, cor: C.verde });
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
