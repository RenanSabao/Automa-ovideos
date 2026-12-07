// Acervo de reações do gatinho do Rotor Lab. gatoR(x, yChao, s, tipo, t)
function gatoR(x,y,s,tipo,t=0){
  const k=C.contorno, w=7, P=G.pelo;
  const R={confuso:{inc:-12,orelha:"torta"},chocado:{inc:0,orelha:"pra_tras"},explodiu:{inc:0,orelha:"normal"},
           carregando:{inc:8,orelha:"normal"},entendeu:{inc:6,orelha:"normal"},triste:{inc:-4,orelha:"caida"},
           bravo:{inc:0,orelha:"pra_tras"},curioso:{inc:14,orelha:"normal"}}[tipo];
  const braco=(lado,ang)=>{const sx=lado*55; const ex=sx+Math.sin(ang*Math.PI/180)*150*lado, ey=-170+Math.cos(ang*Math.PI/180)*150;
    return `<path d="M${sx},-170 L${ex.toFixed(0)},${ey.toFixed(0)}" stroke="${k}" stroke-width="52"/><path d="M${sx},-170 L${ex.toFixed(0)},${ey.toFixed(0)}" stroke="${P}" stroke-width="38"/><circle cx="${ex.toFixed(0)}" cy="${ey.toFixed(0)}" r="26" fill="${P}" stroke="${k}" stroke-width="6"/>`;};
  let bE=braco(-1,0), bD=braco(1,0);
  if(tipo==="confuso") bD=`<path d="M55,-170 Q120,-260 85,-400" fill="none" stroke="${k}" stroke-width="52"/><path d="M55,-170 Q120,-260 85,-400" fill="none" stroke="${P}" stroke-width="38"/>`;
  if(tipo==="chocado"||tipo==="explodiu"){bE=braco(-1,150+5*onda(t,2)); bD=braco(1,150+5*onda(t,2,1));}
  if(tipo==="entendeu"){bE=braco(-1,140); bD=braco(1,140);}
  if(tipo==="bravo"){bE=braco(-1,70); bD=braco(1,70);}
  if(tipo==="curioso") bD=braco(1,100);
  const orelhas={torta:[-500,-470,175],pra_tras:[-450,-450,165],caida:[-430,-430,185],normal:[-500,-500,130]}[R.orelha];
  const oE=R.orelha==="pra_tras"?`M-120,-370 L-170,-450 L-40,-430 Z`:R.orelha==="caida"?`M-120,-370 L-190,-420 L-40,-430 Z`:`M-120,-370 L-130,-500 L-40,-430 Z`;
  const oD=`M120,-370 L${orelhas[2]},${orelhas[1]} L40,-430 Z`;
  // olhos
  const olhoN=(cx,r,p)=>`<ellipse cx="${cx}" cy="-325" rx="${r}" ry="${r*1.1}" fill="#fff" stroke="${k}" stroke-width="5"/><circle cx="${cx+3}" cy="-322" r="${p}" fill="${k}"/><circle cx="${cx-6}" cy="-334" r="${p*0.35}" fill="#fff"/>`;
  let olhos=olhoN(-55,34,20)+olhoN(55,34,20), boca=`<path d="M-22,-258 Q-11,-242 0,-258 Q11,-242 22,-258" fill="none" stroke="${k}" stroke-width="5"/>`, extra="";
  if(tipo==="confuso"){olhos=olhoN(-55,30,16)+olhoN(55,42,24); boca=`<path d="M-22,-250 Q-12,-260 -2,-250 Q8,-240 18,-250 Q26,-258 32,-250" fill="none" stroke="${k}" stroke-width="5"/>`;
    extra=`<path d="M-90,-375 L-30,-365" stroke="${k}" stroke-width="7"/><path d="M25,-385 Q60,-400 95,-382" fill="none" stroke="${k}" stroke-width="7"/><ellipse cx="88" cy="-418" rx="34" ry="24" fill="${P}" stroke="${k}" stroke-width="6"/>`;}
  if(tipo==="chocado"){olhos=olhoN(-55,44,10)+olhoN(55,44,10); boca=`<ellipse cx="0" cy="-245" rx="18" ry="26" fill="#7A1F2B" stroke="${k}" stroke-width="5"/>`;
    extra=`<path d="M-150,-420 l-30,-30 M-160,-360 l-45,-5 M150,-420 l30,-30 M160,-360 l45,-5" stroke="${C.amarelo}" stroke-width="9"/>`;}
  if(tipo==="explodiu"){const esp=cx=>`<circle cx="${cx}" cy="-325" r="36" fill="#fff" stroke="${k}" stroke-width="5"/><path d="M${cx},-325 m-4,0 a4,4 0 1,1 8,0 a10,10 0 1,1 -18,0 a16,16 0 1,1 30,0 a22,22 0 1,1 -42,0" fill="none" stroke="${k}" stroke-width="4" transform="rotate(${t*400} ${cx} -325)"/>`;
    olhos=esp(-55)+esp(55); boca=`<ellipse cx="0" cy="-245" rx="22" ry="16" fill="#7A1F2B" stroke="${k}" stroke-width="5"/>`;
    extra=[0,1,2,3,4].map(i=>{const a=t*90+i*72,r=210;return `<text x="${(Math.cos(a*Math.PI/180)*r).toFixed(0)}" y="${(-460+Math.sin(a*Math.PI/180)*50).toFixed(0)}" font-size="56" fill="${C.amarelo}" stroke="${k}" stroke-width="5" paint-order="stroke" text-anchor="middle">★</text>`}).join("");}
  if(tipo==="carregando"){olhos=`<path d="M-80,-322 L-30,-322" stroke="${k}" stroke-width="8"/><path d="M30,-322 L80,-322" stroke="${k}" stroke-width="8"/>`; boca=`<line x1="-14" y1="-250" x2="14" y2="-250" stroke="${k}" stroke-width="5"/>`;
    extra=`<g transform="translate(0 -580)"><circle r="70" fill="#fff" stroke="${k}" stroke-width="6"/>${Array.from({length:10},(_,i)=>`<rect x="-6" y="-52" width="12" height="24" rx="6" fill="${k}" opacity="${((i+Math.floor(t*12))%10)/10+0.1}" transform="rotate(${i*36})"/>`).join("")}</g><circle cx="-40" cy="-470" r="12" fill="#fff" stroke="${k}" stroke-width="4"/><circle cx="-25" cy="-500" r="18" fill="#fff" stroke="${k}" stroke-width="4"/>`;}
  if(tipo==="entendeu"){olhos=`<path d="M-80,-320 Q-55,-350 -30,-320" fill="none" stroke="${k}" stroke-width="8"/><path d="M30,-320 Q55,-350 80,-320" fill="none" stroke="${k}" stroke-width="8"/>`;
    boca=`<path d="M-30,-262 Q0,-215 30,-262 Z" fill="#7A1F2B" stroke="${k}" stroke-width="5"/>`; extra=`<g transform="translate(0 -560)">${lampada(0,0,0.6,0.6+0.4*onda(t,1))}</g>`;}
  if(tipo==="triste"){olhos=olhoN(-55,32,22)+olhoN(55,32,22); boca=`<path d="M-20,-244 Q0,-262 20,-244" fill="none" stroke="${k}" stroke-width="5"/>`;
    extra=`<path d="M-75,-300 Q-85,${-240+20*((t*2)%1)} -75,-190" stroke="#8FD3FF" stroke-width="12" fill="none" opacity="0.85"/><path d="M75,-300 Q85,${-240+20*((t*2)%1)} 75,-190" stroke="#8FD3FF" stroke-width="12" fill="none" opacity="0.85"/>`;}
  if(tipo==="bravo"){olhos=olhoN(-55,30,18)+olhoN(55,30,18); boca=`<path d="M-22,-245 Q0,-262 22,-245" fill="none" stroke="${k}" stroke-width="5"/>`;
    extra=`<path d="M-95,-375 L-25,-350" stroke="${k}" stroke-width="9"/><path d="M95,-375 L25,-350" stroke="${k}" stroke-width="9"/><text x="150" y="-450" font-size="70" fill="${C.vermelho}" stroke="${k}" stroke-width="5" paint-order="stroke">#!</text>`;}
  if(tipo==="curioso"){olhos=olhoN(-55,38,26)+olhoN(55,38,26); boca=`<path d="M-12,-252 Q0,-244 12,-252" fill="none" stroke="${k}" stroke-width="5"/>`;
    extra=`<g transform="translate(230 -150) rotate(-20)"><circle r="55" fill="#D6F1FF" fill-opacity="0.5" stroke="${k}" stroke-width="10"/><line x1="40" y1="40" x2="100" y2="100" stroke="${k}" stroke-width="18" stroke-linecap="round"/></g>`;}
  const pulo=tipo==="entendeu"?-Math.abs(30*onda(t,1.5)):0;
  return `<g transform="translate(${x} ${y+pulo*s}) scale(${s})" stroke-linejoin="round" stroke-linecap="round">
  <path d="M95,-40 Q230,-60 210,-190 Q200,-250 ${150+10*onda(t,1)},-240" fill="none" stroke="${k}" stroke-width="44"/>
  <path d="M95,-40 Q230,-60 210,-190 Q200,-250 ${150+10*onda(t,1)},-240" fill="none" stroke="${G.pelo2}" stroke-width="30"/>
  <ellipse cx="0" cy="-130" rx="125" ry="${140+3*onda(t,0.5)}" fill="${P}" stroke="${k}" stroke-width="${w}"/><ellipse cx="0" cy="-110" rx="70" ry="95" fill="#FFF6EA"/>
  <ellipse cx="-92" cy="-30" rx="62" ry="40" fill="${P}" stroke="${k}" stroke-width="${w}"/><ellipse cx="92" cy="-30" rx="62" ry="40" fill="${P}" stroke="${k}" stroke-width="${w}"/>
  ${bE}${bD}
  <g transform="rotate(${R.inc} 0 -320)">
   <path d="${oE}" fill="${P}" stroke="${k}" stroke-width="${w}"/><path d="${oD}" fill="${P}" stroke="${k}" stroke-width="${w}"/>
   <ellipse cx="0" cy="-320" rx="150" ry="128" fill="${P}" stroke="${k}" stroke-width="${w}"/>
   <path d="M-20,-445 L-14,-405 M0,-448 L0,-405 M20,-445 L14,-405" stroke="${G.listra}" stroke-width="9"/>
   ${olhos}<path d="M-12,-282 L12,-282 L0,-268 Z" fill="${G.rosa}" stroke="${k}" stroke-width="4"/>${boca}
   <ellipse cx="-95" cy="-270" rx="20" ry="11" fill="${G.rosa}" opacity="0.7"/><ellipse cx="95" cy="-270" rx="20" ry="11" fill="${G.rosa}" opacity="0.7"/>
   <path d="M-60,-268 L-175,-285 M-60,-258 L-172,-250 M60,-268 L175,-285 M60,-258 L172,-250" stroke="${k}" stroke-width="3"/>
   ${extra}</g></g>`;
}
function folha(){
  const tipos=[["confuso","CONFUSED"],["chocado","SHOCKED"],["explodiu","MIND BLOWN"],["carregando","LOADING..."],["entendeu","GOT IT!"],["triste","SAD"],["bravo","ANGRY"],["curioso","CURIOUS"]];
  let g=""; tipos.forEach(([t,l],i)=>{const cx=225+(i%4)*450, cy=620+Math.floor(i/4)*740;
    g+=`<rect x="${cx-205}" y="${cy-560}" width="410" height="680" rx="30" fill="#191922" stroke="#2E2E3C" stroke-width="4"/>${gatoR(cx-15,cy,0.62,t,0.3)}
    <text x="${cx}" y="${cy+85}" font-size="40" fill="${C.amarelo}" text-anchor="middle">${l}</text>`;});
  return `<svg width="1800" height="1500" viewBox="0 0 1800 1500" xmlns="http://www.w3.org/2000/svg" style="font-family:'DejaVu Sans',sans-serif;font-weight:700">${defs()}<rect width="1800" height="1500" fill="#101016"/>${g}</svg>`;
}
