const N = 8, T0 = CENAS[N - 1].inicio;
function render(t) {
  const g = t + T0;
  const tCor = cue(N, "corrente"), tCam = cue(N, "campo"), tCams = cue(N, "campos"), tPux = cue(N, "puxam"), tEmp = cue(N, "empurram"), tIs = cue(N, "isso"), tGir = cue(N, "girar");
  let s = "";
  const fa = some(g, tCams - 0.2, 0.3);
  if (fa > 0) {
    let a = `<rect width="1080" height="1920" fill="url(#gAzulRoxo)"/>`;
    const cx = 540, cy = 760;
    [110, 190, 270, 350].forEach((r, i) => {
      const e = pop(g, tCam + i * 0.18, 0.4); if (e <= 0) return;
      a += `<ellipse cx="${cx}" cy="${cy}" rx="${r * e}" ry="${r * 0.42 * e}" fill="none" stroke="${C.amarelo}" stroke-width="10"/>`;
      for (let k = 0; k < 3; k++) { const f = g * 1.8 + k * 2.09 + i; a += `<circle cx="${cx + r * e * Math.cos(f)}" cy="${cy + r * 0.42 * e * Math.sin(f)}" r="12" fill="#FFF" stroke="${C.contorno}" stroke-width="4"/>`; }
    });
    a += `<line x1="${cx}" y1="300" x2="${cx}" y2="1220" stroke="${C.contorno}" stroke-width="40" stroke-linecap="round"/><line x1="${cx}" y1="300" x2="${cx}" y2="1220" stroke="#B5651D" stroke-width="26" stroke-linecap="round"/>
      <line x1="${cx}" y1="300" x2="${cx}" y2="1220" stroke="#FFE38A" stroke-width="16" stroke-linecap="round" stroke-dasharray="22 40" stroke-dashoffset="${g * 200}" filter="url(#fGlow)" opacity="${prog(g, tCor, tCor + 0.3)}"/>`;
    a += `<g transform="translate(${cx + 190} 420) scale(${pop(g, tCor, 0.4)})"><rect x="-175" y="-45" width="350" height="90" rx="45" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="7"/><text y="16" text-anchor="middle" font-size="46" fill="#FFF">CORRENTE</text></g>`;
    a += `<g transform="translate(540 1150) scale(${pop(g, tCam, 0.4)})"><rect x="-300" y="-48" width="600" height="96" rx="48" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7"/><text y="16" text-anchor="middle" font-size="46" fill="${C.contorno}">CAMPO MAGNÉTICO</text></g>`;
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tCams - 0.2, tCams + 0.1)) * some(g, tIs - 0.15, 0.3);
  if (fb > 0) {
    let b = `<rect width="1080" height="1920" fill="url(#gParede)"/><rect y="1250" width="1080" height="670" fill="url(#gChao)"/>`;
    const puxa = suave(prog(g, tPux, tPux + 0.4)), emp = backOut(prog(g, tEmp, tEmp + 0.45));
    const d = 260 - 120 * puxa + 220 * emp, humor = g > tEmp ? "o" : "feliz";
    b += imaPersonagem(540 - d, 820, 0.75, 90, { humor, olhar: 10 }) + imaPersonagem(540 + d, 820, 0.75, -90, { humor, olhar: -10 });
    b += faixa("PUXAM", pop(g, tPux, 0.35) * some(g, tEmp - 0.1, 0.2), { y: 330, cor: "#1F9D55", larg: 200 });
    b += faixa("EMPURRAM", pop(g, tEmp, 0.35), { y: 330, cor: C.vermelho, larg: 250 });
    b += faisca(540, 820, prog(g, tEmp, tEmp + 0.55));
    s += `<g opacity="${fb}">${b}</g>`;
  }
  const fc = suave(prog(g, tIs - 0.15, tIs + 0.15));
  if (fc > 0) {
    let c = `<rect width="1080" height="1920" fill="url(#gAzulRoxo)"/><circle cx="540" cy="760" r="${360 + 20 * onda(g, 1)}" fill="#FFF" opacity="0.08"/>`;
    const vel = 200 + 900 * suave(prog(g, tGir - 0.8, tGir + 0.6));
    c += motorIcone(540, 760, 1.55 * pop(g, tIs - 0.1, 0.5), (g - tIs) * vel);
    [[carro, tIs + 0.6, 0.7], [ventilador, tIs + 0.9, 0.6]].forEach(([f, t0, esc], i) => { const a = g * 0.8 + i * 3.14, e = pop(g, t0, 0.4); if (e > 0) c += f(540 + 390 * Math.cos(a), 760 + 380 * Math.sin(a), esc * e, g * 600); });
    c += faixa("MOTOR ELÉTRICO", pop(g, tGir - 0.4, 0.4), { y: 1240, cor: C.vermelho });
    s += `<g opacity="${fc}">${c}</g>`;
  }
  desenhar(cena(s));
}
