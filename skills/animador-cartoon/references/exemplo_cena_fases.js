const N = 7, T0 = CENAS[N - 1].inicio;
function fioVertical(x, y0, y1, sentido, g) {
  let s = `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${C.contorno}" stroke-width="30" stroke-linecap="round"/><line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="#B5651D" stroke-width="18" stroke-linecap="round"/>`;
  const comp = y1 - y0;
  for (let k = 0; k < 6; k++) {
    const y = y0 + ((k * comp / 6 - sentido * g * 220) % comp + comp) % comp, d = sentido > 0 ? -1 : 1;
    s += `<path d="M${x - 16},${y - d * 14} L${x},${y + d * 10} L${x + 16},${y - d * 14}" fill="none" stroke="#FFF3A0" stroke-width="7" stroke-linecap="round"/>`;
  }
  return s;
}
function render(t) {
  const g = t + T0;
  const tSem = cue(N, "semana"), tOut = cue(N, "outro"), tNov = cue(N, "novo"), tDois = cue(N, "dois"), tAtr = cue(N, "atraem"), tRep = cue(N, "repelem"), tSen = cue(N, "sentido");
  let s = "";
  const fa = some(g, tDois - 0.15, 0.3);
  if (fa > 0) {
    let a = `<rect width="1080" height="1920" fill="#2A2140"/><rect y="1300" width="1080" height="620" fill="#4A2E2A"/><rect y="1300" width="1080" height="16" fill="#6E4438"/>`;
    const luz = suave(prog(g, tOut - 0.2, tOut + 0.3));
    a += `<ellipse cx="540" cy="900" rx="${430 * luz}" ry="${620 * luz}" fill="url(#gHolofote)"/><ellipse cx="540" cy="1340" rx="${260 * luz}" ry="${40 * luz}" fill="#FFF6C8" opacity="${0.35 * luz}"/>`;
    const Sl = 0.55;
    [170, 910].forEach(x => { a += `<g opacity="0.75">${personagem({ x, y: 1330 - 642 * Sl, s: Sl, casaco: "#3B3255", calca: "#2A2440", cabelo: "#3B3255", piscando: true, boca: "reta" })}</g>`; });
    const ideia = g > tNov - 0.3, S = 0.78;
    a += sombraPes(540, 1330, S);
    a += personagem({ x: 540, y: 1330 - 642 * S, s: S, casaco: "#7A4A2A", cabelo: "#5A3A2A", tipoCabelo: "careca", gravata: C.azul,
      surpresa: ideia ? 0.7 : 0, boca: ideia ? "feliz" : "sorriso", bracoD: ideia ? 150 : 12, bracoE: 12, olhar: g < tOut ? 10 : 0, piscando: pisca(g, [T0 + 0.8, tOut + 0.8]) });
    a += calendario(220, 380, "DEPOIS", "+7 DIAS", pop(g, tSem - 0.2, 0.4) * some(g, tNov - 0.3));
    a += faixa("FRANÇA", pop(g, tOut + 0.3) * some(g, tNov - 0.3), { y: 250, cor: "#1F4E9C", larg: 170 });
    a += lampada(540, 300, pop(g, tNov - 0.3, 0.45) * 1.1, suave(prog(g, tNov - 0.1, tNov + 0.3)) * (0.8 + 0.2 * onda(g, 1.5)));
    a += balao("ALGO NOVO!", 830, 430, pop(g, tNov) * 0.9, { tam: 48 });
    s += `<g opacity="${fa}">${a}</g>`;
  }
  const fb = suave(prog(g, tDois - 0.15, tDois + 0.15));
  if (fb > 0) {
    let b = `<rect width="1080" height="1920" fill="url(#gAzulRoxo)"/>`;
    const opostos = g >= tRep - 0.1, u = opostos ? g - (tRep - 0.1) : g - tDois;
    const sep = opostos ? 240 + 200 * suave(prog(u, 0.2, 1.2)) : 300 - 150 * suave(prog(u, 0.6, 1.4));
    const x1 = 540 - sep / 2, x2 = 540 + sep / 2;
    b += fioVertical(x1, 380, 1080, 1, g) + fioVertical(x2, 380, 1080, opostos ? -1 : 1, g);
    b += faixa(opostos ? "SENTIDOS OPOSTOS" : "MESMO SENTIDO", opostos ? pop(g, tRep - 0.1, 0.35) : pop(g, tDois, 0.35), { y: 230, cor: opostos ? C.vermelho : "#1F9D55" });
    const res = opostos ? pop(g, tRep, 0.4) : pop(g, tAtr, 0.4);
    if (res > 0) {
      b += `<g transform="translate(540 1200) scale(${res})"><rect x="-260" y="-62" width="520" height="124" rx="62" fill="${opostos ? C.vermelho : "#1F9D55"}" stroke="${C.contorno}" stroke-width="8"/>
        <text y="24" text-anchor="middle" font-size="66" fill="#FFF">${opostos ? "SE REPELEM" : "SE ATRAEM"}</text></g>`;
      [600, 730, 860].forEach(y => {
        const c = opostos ? C.amarelo : "#FFF";
        b += !opostos ? `<path d="M${x1 + 70},${y} L${x1 + 30},${y - 20} L${x1 + 30},${y + 20} Z" fill="${c}"/><path d="M${x2 - 70},${y} L${x2 - 30},${y - 20} L${x2 - 30},${y + 20} Z" fill="${c}"/>`
          : `<path d="M${x1 - 70},${y} L${x1 - 30},${y - 20} L${x1 - 30},${y + 20} Z" fill="${c}"/><path d="M${x2 + 70},${y} L${x2 + 30},${y - 20} L${x2 + 30},${y + 20} Z" fill="${c}"/>`;
      });
    }
    if (g > tSen - 0.2) b += `<g opacity="${prog(g, tSen - 0.2, tSen)}"><circle cx="${x1}" cy="380" r="36" fill="none" stroke="${C.amarelo}" stroke-width="8"/><circle cx="${x2}" cy="1080" r="36" fill="none" stroke="${C.amarelo}" stroke-width="8"/></g>`;
    s += `<g opacity="${fb}">${b}</g>`;
  }
  desenhar(cena(s));
}
