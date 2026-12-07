function mascote(x,y,s,ang){
  let bob="";
  for(let k=0;k<8;k++) bob+=`<rect x="-16" y="-122" width="32" height="48" rx="9" fill="${C.cobre}" stroke="${C.contorno}" stroke-width="5" transform="rotate(${k*45+22.5})"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#fSombra)">
  <circle r="156" fill="#E3E8F2" stroke="${C.contorno}" stroke-width="10"/>
  <circle r="128" fill="#2B2F55" stroke="${C.contorno}" stroke-width="6"/>${bob}
  <g transform="rotate(${ang})"><circle r="74" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7"/></g>
  ${rostinho(0,-4,1.05,{humor:"feliz"})}</g>`;
}
function raio(x,y,s,r){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M10,-60 L-30,6 L-2,6 L-16,60 L32,-12 L4,-12 L22,-60 Z" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="6" stroke-linejoin="round"/></g>`;}
function braco(x,y,s){ // braço robótico simples
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${C.contorno}" stroke-width="7" stroke-linejoin="round">
  <rect x="-70" y="40" width="140" height="34" rx="10" fill="${C.cinza}"/>
  <rect x="-22" y="-120" width="44" height="170" rx="18" fill="${C.laranja}" transform="rotate(-20)"/>
  <circle cx="0" cy="40" r="26" fill="${C.amarelo}"/>
  <rect x="20" y="-210" width="40" height="150" rx="16" fill="${C.laranja}" transform="rotate(55 40 -130)"/>
  <circle cx="40" cy="-128" r="22" fill="${C.amarelo}"/>
  <path d="M150,-196 l30,-22 M150,-196 l34,8" fill="none" stroke-linecap="round" stroke-width="10"/></g>`;}
function avatar(){
  return `<svg width="800" height="800" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">${defs()}
  <rect width="800" height="800" fill="url(#gAzulRoxo)"/>
  <circle cx="400" cy="400" r="330" fill="url(#gBrilho)" opacity="0.55"/>
  ${raio(150,190,1.1,-15)}${raio(655,600,1.0,20)}${raio(640,170,0.7,10)}
  ${mascote(400,410,1.65,15)}</svg>`;
}
function banner(){
  const W=2560,H=1440;
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="font-family:'DejaVu Sans',sans-serif;font-weight:700">${defs()}
  <rect width="${W}" height="${H}" fill="url(#gAzulRoxo)"/>
  <g opacity="0.12" stroke="#fff" stroke-width="4">${Array.from({length:22},(_,i)=>`<line x1="${i*130-200}" y1="0" x2="${i*130+300}" y2="${H}"/>`).join("")}</g>
  ${carro(300,760,1.05)}${bussola(500,600,62,35)}${braco(2150,830,0.85)}${lampada(2380,700,0.85,0.8)}
  ${raio(620,860,0.8,15)}${raio(1960,600,0.75,-20)}
  ${mascote(720,720,0.82,10)}
  <text x="870" y="760" font-size="150" fill="#FFFFFF" stroke="${C.contorno}" stroke-width="13" paint-order="stroke" letter-spacing="3">ROTOR LAB</text>
  <rect x="880" y="800" width="900" height="80" rx="40" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7"/>
  <text x="1330" y="855" font-size="42" fill="${C.contorno}" text-anchor="middle">HOW THINGS ACTUALLY WORK</text>
  </svg>`;
}
