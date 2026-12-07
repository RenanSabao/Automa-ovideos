// grade de 10 carrinhos (cenas 1 e 2)
const GX = [140, 340, 540, 740, 940], GY = [660, 940];
function grade(g, { t0 = -9, cor = () => C.cinza, estrela = () => false, txt = () => "", balanco = 1 } = {}) {
  let s = "";
  for (let i = 0; i < 10; i++) {
    const x = GX[i % 5], y = GY[Math.floor(i / 5)];
    const e = pop(g, t0 + i * 0.1);
    if (e <= 0) continue;
    const b = balanco * 5 * onda(g, 1.2, i);
    s += `<ellipse cx="${x}" cy="${y + 38}" rx="85" ry="12" fill="#000" opacity="0.2"/>`;
    s += `<g transform="translate(${x} ${y + b}) scale(${e}) translate(${-x} ${-y})">${carrinho(x, y, 0.5, cor(i), { estrela: estrela(i), faixaTxt: txt(i) })}</g>`;
  }
  return s;
}
