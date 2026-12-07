const N = 1, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tB = cue(N, "bússola"), tM = cue(N, "mexeu"), tA = cue(N, "não");
  let s = `<rect width="1080" height="1920" fill="url(#gAzulRoxo)"/>
  <circle cx="900" cy="260" r="260" fill="#FFF" opacity="0.08"/><circle cx="140" cy="1500" r="320" fill="#FFF" opacity="0.06"/>`;
  const sai = some(g, tB - 0.25, 0.35), ent = pop(g, 0.05, 0.5) * sai;
  if (ent > 0) {
    s += `<g transform="translate(540 760) scale(${ent})"><circle r="190" fill="#4AA8E0" stroke="${C.contorno}" stroke-width="9"/>
      <path d="M-120,-90 Q-60,-140 0,-110 Q40,-60 -10,-20 Q-80,10 -130,-20 Z M30,20 Q100,-10 140,40 Q120,120 60,130 Q10,100 30,20 Z M-90,80 Q-40,70 -20,120 Q-60,160 -110,130 Z" fill="#6CC56A" stroke="${C.contorno}" stroke-width="6"/></g>`;
    const tMo = cue(N, "motor");
    [[carro, tMo, 0.95], [ventilador, tMo + 0.3, 0.8], [motorIcone, tMo + 0.6, 0.75]].forEach(([f, t0, esc], i) => {
      const a = g * 0.9 + i * 2.094, e = pop(g, t0, 0.4) * sai;
      if (e > 0) s += f(540 + 360 * Math.cos(a), 760 + 330 * Math.sin(a), esc * e, g * 400);
    });
  }
  const b = pop(g, tB - 0.1, 0.5);
  if (b > 0) {
    let ang = 1.5 * onda(g, 1.2);
    if (g > tM) { const u = g - tM; ang = 32 * (1 - Math.exp(-2.3 * u) * Math.cos(7 * u)); }
    s += `<g transform="translate(540 760) scale(${b}) translate(-540 -760)">${bussola(540, 760, 260, ang)}</g>`;
    if (g > tM && g < tA) s += `<path d="M760,520 Q880,600 850,740" fill="none" stroke="${C.amarelo}" stroke-width="12" stroke-linecap="round" stroke-dasharray="6 26"/>`;
  }
  const c = pop(g, tA, 0.45);
  if (c > 0) s += `<g transform="translate(540 1200) scale(${c}) rotate(-4)"><rect x="-470" y="-80" width="940" height="160" rx="30" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="9"/>
    <text y="26" text-anchor="middle" font-size="70" fill="${C.contorno}">NÃO FOI POR ACASO</text></g>`;
  desenhar(cena(s));
}
