const N = 5, T0 = CENAS[N - 1].inicio;
const CIDADES = [[350, 805], [270, 700], [620, 800], [680, 930], [230, 1050], [600, 1070], [800, 640]];
const ORIGEM = [565, 640];
function mapa() {
  return `<rect width="1080" height="1920" fill="url(#gMar)"/>
  <path d="M120,1200 Q90,1080 180,1010 Q150,950 230,900 Q250,840 320,830 Q300,760 270,720 Q240,640 300,600 Q360,620 360,700 Q380,760 420,780 Q470,740 520,720 Q500,650 540,610 Q600,560 640,620 Q620,680 600,700 Q660,700 720,660 Q760,560 840,520 Q930,500 960,600 Q1000,700 960,800 Q1000,900 940,980 Q880,1040 800,1000 Q760,1060 700,1040 Q660,1120 620,1160 Q580,1100 560,1040 Q520,1000 480,1040 Q440,1100 380,1060 Q340,1120 300,1180 Q220,1240 120,1200 Z" fill="#9CD67A" stroke="${C.contorno}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M250,560 Q230,470 290,450 Q330,520 300,600 Z" fill="#9CD67A" stroke="${C.contorno}" stroke-width="7"/>
  <path d="M590,1080 Q640,1120 650,1200 Q620,1210 600,1150 Z" fill="#9CD67A" stroke="${C.contorno}" stroke-width="7"/>`;
}
function envelope(x, y, s, rot) {
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-55" y="-38" width="110" height="76" rx="8" fill="#FFF" stroke="${C.contorno}" stroke-width="6"/>
  <path d="M-55,-38 L0,8 L55,-38" fill="none" stroke="${C.contorno}" stroke-width="6"/><circle cy="10" r="13" fill="${C.vermelho}"/></g>`;
}
function render(t) {
  const g = t + T0;
  const tPub = cue(N, "publicou"), tMan = cue(N, "mandou"), tEu = cue(N, "europa"), fimC = CENAS[N - 1].fim;
  let s = "";
  const fa = some(g, tMan - 0.1, 0.3);
  if (fa > 0) {
    let a = `<rect width="1080" height="1920" fill="#F4E4C1"/><rect width="1080" height="1920" fill="url(#gLuz)"/>`;
    const pp = pop(g, T0, 0.4);
    a += `<g transform="translate(540 800) scale(${pp}) rotate(-3)" filter="url(#fSombra)"><rect x="-300" y="-330" width="600" height="660" rx="16" fill="#FFFBEF" stroke="${C.contorno}" stroke-width="8"/>
      <text y="-230" text-anchor="middle" font-size="56" fill="${C.contorno}">RESULTADO</text>`;
    const pr = prog(g, tPub, tMan - 0.15);
    for (let i = 0; i < 8; i++) { const w = 440 * clamp(pr * 8 - i); if (w > 0) a += `<line x1="-220" y1="${-150 + i * 55}" x2="${-220 + w}" y2="${-150 + i * 55}" stroke="#8A8FA3" stroke-width="10" stroke-linecap="round"/>`; }
    if (pr > 0 && pr < 1) { const yP = -150 + Math.min(7, Math.floor(pr * 8)) * 55, xP = -220 + 440 * ((pr * 8) % 1); a += `<g transform="translate(${xP} ${yP - 70}) rotate(30)"><path d="M0,0 Q40,-120 10,-200 Q-30,-120 0,0 Z" fill="#FFF" stroke="${C.contorno}" stroke-width="6"/></g>`; }
    a += `</g>` + faixa("1820", pop(g, T0 + 0.1), { y: 230, larg: 170 });
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tMan - 0.1, tMan + 0.2));
  if (fb > 0) {
    s += `<g opacity="${fb}">${mapa()}`;
    s += emblema("★", ORIGEM[0], ORIGEM[1], pop(g, tMan) * 0.9, { cor: C.vermelho, tam: 60, r: 42 });
    const passo = (fimC - 0.9 - tMan) / CIDADES.length;
    CIDADES.forEach(([x, y], i) => {
      const t0 = tMan + 0.1 + i * passo, u = prog(g, t0, t0 + 0.6);
      if (u <= 0) return;
      const cx = (ORIGEM[0] + x) / 2, cy = Math.min(ORIGEM[1], y) - 160;
      const bx = (1 - u) ** 2 * ORIGEM[0] + 2 * (1 - u) * u * cx + u * u * x, by = (1 - u) ** 2 * ORIGEM[1] + 2 * (1 - u) * u * cy + u * u * y;
      s += `<path d="M${ORIGEM[0]},${ORIGEM[1]} Q${cx},${cy} ${x},${y}" fill="none" stroke="#FFF" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round" opacity="0.9"/>`;
      s += u < 1 ? envelope(bx, by, 0.8, 20 * Math.sin(u * 6)) : emblema("✉", x, y, pop(g, t0 + 0.6, 0.3) * 0.75, { cor: C.amarelo, tam: 56, r: 40 });
    });
    s += faixa("TODA A EUROPA", pop(g, tEu - 0.2), { y: 1330, cor: C.azul }) + `</g>`;
  }
  desenhar(cena(s));
}
