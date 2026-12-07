const G={pelo:"#F4DFC4",pelo2:"#E9C49C",listra:"#D9A36E",rosa:"#F2A7A7",olho:"#1B1B2A"};
function gato(x,y,s,o={}){
  const inc=o.incl??-10, pis=o.piscando, conf=o.confuso??true, patinha=o.patinha??true;
  const k=C.contorno, w=7;
  // olhos: um maior que o outro quando confuso
  const olho=(cx,r,pupR)=>`<ellipse cx="${cx}" cy="-325" rx="${r}" ry="${pis?3:r*1.1}" fill="#FFFFFF" stroke="${k}" stroke-width="5"/>`+
     (pis?"":`<circle cx="${cx+3}" cy="-322" r="${pupR}" fill="${G.olho}"/><circle cx="${cx-6}" cy="-334" r="${pupR*0.35}" fill="#fff"/><circle cx="${cx+9}" cy="-314" r="${pupR*0.15}" fill="#fff"/>`);
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke-linejoin="round" stroke-linecap="round">
  <path d="M95,-40 Q230,-60 210,-190 Q200,-250 150,-240" fill="none" stroke="${k}" stroke-width="44"/>
  <path d="M95,-40 Q230,-60 210,-190 Q200,-250 150,-240" fill="none" stroke="${G.pelo2}" stroke-width="30"/>
  <ellipse cx="0" cy="-130" rx="125" ry="140" fill="${G.pelo}" stroke="${k}" stroke-width="${w}"/>
  <ellipse cx="0" cy="-110" rx="70" ry="95" fill="#FFF6EA"/>
  <ellipse cx="-92" cy="-30" rx="62" ry="40" fill="${G.pelo}" stroke="${k}" stroke-width="${w}"/>
  <ellipse cx="92" cy="-30" rx="62" ry="40" fill="${G.pelo}" stroke="${k}" stroke-width="${w}"/>
  <path d="M-55,-170 L-58,-20" stroke="${k}" stroke-width="52"/><path d="M-55,-170 L-58,-20" stroke="${G.pelo}" stroke-width="38"/>
  <ellipse cx="-58" cy="-14" rx="34" ry="20" fill="${G.pelo}" stroke="${k}" stroke-width="6"/>
  ${patinha?`<path d="M55,-170 Q120,-260 85,-400" fill="none" stroke="${k}" stroke-width="52"/><path d="M55,-170 Q120,-260 85,-400" fill="none" stroke="${G.pelo}" stroke-width="38"/>`
           :`<path d="M55,-170 L58,-20" stroke="${k}" stroke-width="52"/><path d="M55,-170 L58,-20" stroke="${G.pelo}" stroke-width="38"/><ellipse cx="58" cy="-14" rx="34" ry="20" fill="${G.pelo}" stroke="${k}" stroke-width="6"/>`}
  <g transform="rotate(${inc} 0 -320)">
    <path d="M-120,-370 L-130,-500 L-40,-430 Z" fill="${G.pelo}" stroke="${k}" stroke-width="${w}"/><path d="M-110,-395 L-117,-470 L-62,-428 Z" fill="${G.rosa}"/>
    <path d="M120,-370 L${conf?175:130},${conf?-470:-500} L40,-430 Z" fill="${G.pelo}" stroke="${k}" stroke-width="${w}"/><path d="M108,-395 L${conf?150:117},${conf?-455:-470} L62,-428 Z" fill="${G.rosa}"/>
    <ellipse cx="0" cy="-320" rx="150" ry="128" fill="${G.pelo}" stroke="${k}" stroke-width="${w}"/>
    <path d="M-20,-445 L-14,-405 M0,-448 L0,-405 M20,-445 L14,-405" stroke="${G.listra}" stroke-width="9"/>
    ${olho(-55,conf?30:34,conf?16:20)}${olho(55,conf?42:34,conf?24:20)}
    ${conf?`<path d="M-90,-375 L-30,-365" stroke="${k}" stroke-width="7"/><path d="M25,-385 Q60,-400 95,-382" fill="none" stroke="${k}" stroke-width="7"/>`:""}
    <path d="M-12,-282 L12,-282 L0,-268 Z" fill="${G.rosa}" stroke="${k}" stroke-width="4"/>
    ${conf?`<path d="M-22,-250 Q-12,-260 -2,-250 Q8,-240 18,-250 Q26,-258 32,-250" fill="none" stroke="${k}" stroke-width="5"/>`
          :`<path d="M-22,-258 Q-11,-242 0,-258 Q11,-242 22,-258" fill="none" stroke="${k}" stroke-width="5"/>`}
    <ellipse cx="-95" cy="-270" rx="20" ry="11" fill="${G.rosa}" opacity="0.7"/><ellipse cx="95" cy="-270" rx="20" ry="11" fill="${G.rosa}" opacity="0.7"/>
    <path d="M-60,-268 L-175,-285 M-60,-258 L-172,-250 M60,-268 L175,-285 M60,-258 L172,-250" stroke="${k}" stroke-width="3"/>
    ${patinha?`<ellipse cx="88" cy="-418" rx="34" ry="24" fill="${G.pelo}" stroke="${k}" stroke-width="6" transform="rotate(-30 88 -418)"/>`:""}
    ${conf?`<path d="M140,-430 Q152,-405 140,-392 Q128,-405 140,-430 Z" fill="#8FD3FF" stroke="${k}" stroke-width="4"/>`:""}
  </g></g>`;
}
function lousa(){ // fundo escuro de quadro, rabiscos de giz genéricos
  const giz='stroke="#FFFFFF" fill="none" stroke-width="3" opacity="0.22"';
  const t=(x,y,s,txt,r=0)=>`<text x="${x}" y="${y}" font-size="${s}" fill="#FFFFFF" opacity="0.22" transform="rotate(${r} ${x} ${y})" font-family="DejaVu Serif" font-style="italic" font-weight="400">${txt}</text>`;
  return `<rect width="1080" height="1920" fill="#101016"/>
  <g ${giz}>${Array.from({length:9},(_,i)=>`<line x1="0" y1="${300+i*110}" x2="1080" y2="${300+i*110}" opacity="0.4"/>`).join("")}
  <circle cx="180" cy="420" r="110"/><circle cx="180" cy="420" r="60"/><line x1="40" y1="420" x2="320" y2="420"/><line x1="180" y1="280" x2="180" y2="560"/>
  <path d="M760,330 q60,-80 120,0 t120,0"/><ellipse cx="880" cy="560" rx="150" ry="50"/><ellipse cx="880" cy="560" rx="90" ry="28"/><line x1="880" y1="470" x2="880" y2="650"/>
  <path d="M60,900 l80,-60 l80,60 l80,-60 l80,60"/></g>
  ${t(520,420,52,"B = μ₀ I / 2πr",-4)}${t(80,700,44,"F = I L × B",3)}${t(640,780,40,"I = V / R",-2)}${t(60,1780,40,"∮ B · dl = μ₀ I")}`;
}
function previa(){
  const yMesa=1180;
  return `<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg" style="font-family:'DejaVu Sans',sans-serif;font-weight:700">${defs()}
  ${lousa()}
  ${faixa("EXPERIMENT #1",1,{y:170,cor:C.vermelho})}
  <rect x="40" y="${yMesa}" width="1000" height="40" rx="12" fill="#B9773F" stroke="${C.contorno}" stroke-width="7"/>
  <rect x="90" y="${yMesa+40}" width="34" height="230" fill="#8B5428" stroke="${C.contorno}" stroke-width="6"/><rect x="956" y="${yMesa+40}" width="34" height="230" fill="#8B5428" stroke="${C.contorno}" stroke-width="6"/>
  ${bussola(330,yMesa-75,85,62)}
  <path d="M120,${yMesa-75} L560,${yMesa-75}" stroke="${C.contorno}" stroke-width="20" stroke-linecap="round"/><path d="M120,${yMesa-75} L560,${yMesa-75}" stroke="${C.cobre}" stroke-width="10" stroke-linecap="round"/>
  <path d="M560,${yMesa-75} Q600,${yMesa-75} 600,${yMesa-110}" fill="none" stroke="${C.contorno}" stroke-width="20" stroke-linecap="round"/><path d="M560,${yMesa-75} Q600,${yMesa-75} 600,${yMesa-110}" fill="none" stroke="${C.cobre}" stroke-width="10" stroke-linecap="round"/>
  <g transform="translate(560 ${yMesa-250})"><rect x="0" y="0" width="80" height="150" rx="14" fill="#2B2F55" stroke="${C.contorno}" stroke-width="7"/><rect x="0" y="0" width="80" height="55" rx="14" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7"/><rect x="25" y="-18" width="30" height="20" rx="4" fill="${C.cinza}" stroke="${C.contorno}" stroke-width="5"/><text x="40" y="115" font-size="40" fill="#fff" text-anchor="middle">+</text></g>
  ${faisca(250,yMesa-140,0.8)}
  ${gato(785,yMesa,1.0,{incl:-12})}
  <text x="660" y="640" font-size="120" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="8" paint-order="stroke" transform="rotate(-12 660 640)">?</text>
  <text x="930" y="600" font-size="90" fill="${C.amarelo}" stroke="${C.contorno}" stroke-width="7" paint-order="stroke" transform="rotate(15 980 600)">?</text>
  <text x="540" y="1640" font-size="76" fill="#fff" stroke="#000" stroke-width="10" paint-order="stroke" text-anchor="middle">THE NEEDLE <tspan fill="#FFE500">JUMPS</tspan></text>
  </svg>`;
}
