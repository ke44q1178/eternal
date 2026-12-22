(function(){
'use strict';
let serial=0;
const hues=['#70dbcc','#a694ff','#f0bb74','#84baff','#ed92bd','#a1d78a','#f49b75','#76c9e3','#d4a0ff','#e7cf86'];
function hash(n){const x=Math.sin(n*78.233+19.91)*43758.5453;return x-Math.floor(x)}
function art(it){
  const uid='mx'+(++serial),seed=it.id+17,c=hues[(it.id*7+Math.floor(it.id/9))%hues.length];
  const G='url(#'+uid+'g)',GOLD='url(#'+uid+'gold)',DARK='url(#'+uid+'dark)';
  const circle=(x,y,r,fill,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const facet=(points,fill=G,stroke=c)=>`<polygon points="${points}" fill="${fill}" stroke="${stroke}" stroke-width="1.1" stroke-linejoin="round"/>`;
  const ring=(x,y,rx,ry,rot=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${GOLD}" stroke-width="4"/>`;
  let body='',variant=it.styleIndex??(it.id*3+Math.floor(it.id/7))%12;
  if(it.cat==='Artifacts'){
    const motifs=[/hourglass/i,/lantern/i,/codex/i,/chalice/i,/astrolabe|orb|core|eye|heart/i,/mirror/i,/seal/i,/prism/i];
    const match=motifs.findIndex(re=>re.test(it.name));if(match>=0)variant=match;
    switch(variant%8){
      case 0: // Astral hourglass
        body=`<path d="M94 33h72l-7 13q-3 21-23 39 20 18 23 40l7 13H94l7-13q3-22 23-40-20-18-23-39Z" fill="${DARK}" stroke="${c}" stroke-width="2"/>
        <path d="M106 50q24 13 48 0-7 19-24 34-17-15-24-34Zm24 39q-19 18-23 35h46q-5-17-23-35Z" fill="${G}" opacity=".88"/>
        <path d="M93 32h74v8H93Zm0 100h74v8H93Z" fill="${GOLD}"/>
        <path d="M96 39v94m68-94v94" stroke="${GOLD}" stroke-width="5"/> ${circle(130,88,2,'#fff4c8')}`;break;
      case 1: // Lantern
        body=`${ring(130,32,14,12)}<path d="m96 53 34-16 34 16-7 9H103Z" fill="${GOLD}"/>
        <path d="m103 62 7 60 20 10 20-10 7-60Z" fill="${DARK}" stroke="${GOLD}" stroke-width="4"/>
        ${facet('130,65 145,88 130,116 115,88')}<path d="M104 62l15 61m37-61-15 61" stroke="${GOLD}" stroke-width="3"/>
        <path d="m107 122 23 12 23-12 4 10-27 10-27-10Z" fill="${GOLD}"/>`;break;
      case 2: // Illuminated codex
        body=`<path d="m81 48 74-17 30 16-4 83-73 16-28-18Z" fill="${GOLD}"/>
        <path d="m91 50 66-15 21 13-4 74-65 16-20-13Z" fill="#c7b68b"/>
        <path d="m81 44 73-16 26 15-72 18Z" fill="${G}"/><path d="m81 44 27 17v77l-27-17Z" fill="${DARK}" stroke="${GOLD}"/>
        <path d="m108 61 72-18-4 77-68 18Z" fill="${DARK}" stroke="${GOLD}" stroke-width="2"/>
        ${facet('143,59 158,77 143,101 128,83')}<path d="m114 69 56-14m-57 68 54-15" stroke="${GOLD}" stroke-width="2"/>`;break;
      case 3: // Chalice
        body=`<path d="M94 44h72l-7 27q-6 18-25 23v26l21 12 8 8H97l8-8 21-12V94q-22-5-28-23Z" fill="${GOLD}" stroke="#ffe2a3"/>
        <ellipse cx="130" cy="44" rx="36" ry="8" fill="${DARK}" stroke="${GOLD}" stroke-width="3"/>
        <path d="M103 57q27 13 54 0m-48 15q21 11 42 0" fill="none" stroke="${c}" stroke-width="2"/>
        ${facet('130,61 138,71 130,83 122,71')}`;break;
      case 4: // Armillary sphere
        body=`${circle(130,78,34,G)}${ring(130,78,48,15,-28)}${ring(130,78,18,45,24)}
        <path d="M125 110h10v15l20 8 5 6h-60l5-6 20-8Z" fill="${GOLD}"/>
        ${circle(119,61,8,'#f5e5b6','opacity=".55"')}`;break;
      case 5: // Nebular mirror
        body=`<ellipse cx="130" cy="71" rx="35" ry="42" fill="${GOLD}"/><ellipse cx="130" cy="71" rx="29" ry="36" fill="${DARK}" stroke="${c}"/>
        <path d="m110 85 36-41m-30 54 34-40" stroke="#e7f7ef" opacity=".55" stroke-width="3"/>
        <path d="m124 110 12 0-2 20 10 8h-28l10-8Z" fill="${GOLD}"/>`;break;
      case 6: // Engraved seal
        body=`${circle(130,83,43,GOLD)}${circle(130,83,36,DARK,'stroke="#f1d391" stroke-width="2"')}
        ${Array.from({length:16},(_,i)=>{let a=i*Math.PI/8;return circle(130+32*Math.cos(a),83+32*Math.sin(a),1.5,'#f5d99b')}).join('')}
        ${facet('130,55 153,83 130,111 107,83')}`;break;
      default: // Prism
        body=`${facet('130,22 161,57 151,117 130,140 104,116 98,57')}
        ${facet('130,22 130,115 98,57','#bfece0')}${facet('130,22 161,57 130,115',DARK)}
        <path d="m104 116 26-1 21 2m-21-2v25" stroke="${c}" fill="none"/>`;break;
    }
  }else if(it.cat==='Resources'){
    if(variant%4===0){
      body=`<path d="m83 97 12-41 35-24 35 24 12 42-22 29-48 5Z" fill="${DARK}" stroke="${GOLD}" stroke-width="3"/>
      ${Array.from({length:9},(_,i)=>{let x=104+(i%3)*19,y=61+Math.floor(i/3)*20;return facet(`${x},${y-12} ${x+9},${y} ${x},${y+13} ${x-9},${y}`)}).join('')}`;
    }else if(variant%4===1){
      body=`${facet('79,93 109,66 172,75 183,99 151,122 89,112',GOLD)}
      ${facet('79,93 109,66 172,75 151,97',G)}<path d="m95 98 53 9 22-17" stroke="#fff1bf" fill="none" opacity=".6"/>`;
    }else if(variant%4===2){
      body=`${circle(130,82,32,G,'stroke="#e4dfba" stroke-width="2"')}${circle(119,70,9,'#fff','opacity=".45"')}
      <path d="M87 113q43 30 86 0-14 28-43 30-29-2-43-30Z" fill="${GOLD}"/>
      <path d="M94 118q36 18 72 0" fill="none" stroke="${c}" stroke-width="2"/>`;
    }else{
      body=Array.from({length:5},(_,i)=>{let x=88+i*20,h=32+hash(seed+i)*32,y=113;return facet(`${x},${y} ${x-10},${y-h*.65} ${x},${y-h} ${x+11},${y-h*.62} ${x+8},${y}`)}).join('');
    }
  }else if(it.cat==='Lands'){
    const cold=/lunar|glacial|tundra|snow|boreal/i.test(it.name),dry=/desert|amber|oasis/i.test(it.name),lava=/volc|ember/i.test(it.name),sea=/coast|reef|cove|island/i.test(it.name);
    const ground=cold?'#9fc6d3':dry?'#bc9962':lava?'#745865':sea?'#539e9f':'#679b81';
    const trees=Array.from({length:9},(_,i)=>{let x=90+hash(seed+i)*78,y=66+hash(seed+i*7)*30,h=8+hash(seed+i*11)*13;return `<path d="m${x} ${y-h} -${h*.35} ${h} h${h*.7}Z" fill="${cold?'#d2edf2':dry?'#9b7546':lava?'#513c4e':i%2?'#397c61':'#72ad79'}" stroke="${ground}" stroke-width=".7"/>`}).join('');
    body=`<path d="m60 94 32-24 47-10 48 18 15 20-31 17-36 29-35-20-22-14Z" fill="${DARK}" stroke="${c}" stroke-width="1.5"/>
    <path d="m60 94 32-24 47-10 48 18 15 20-48 13-48-5Z" fill="${ground}" stroke="#9ec4ab"/>
    <path d="m100 79 27-14 21 5-17 12 10 13 25 13-21 12-8 17-8-15 5-16-23-13Z" fill="${G}" opacity=".85"/>
    ${trees}<path d="m83 108 24 8 27 27-15-32m35 1-19 31 36-28" stroke="${c}" fill="none" opacity=".5"/>`;
    if(variant%3===0)body+=`<path d="m147 72 0-15 10-9 10 9v18Z" fill="${GOLD}"/><path d="m143 58 14-17 14 17Z" fill="${DARK}"/>`;
    if(lava||cold)body+=`<path d="m88 78 17-29 17 29-15 7Z" fill="${DARK}" stroke="${c}"/><path d="m97 62 8-13 8 14-8-3Z" fill="${lava?'#ff9d62':'#e5faff'}"/>`;
    if(sea)body+=`<path d="M66 97q14-6 25 0m68 8q17-7 33-5" fill="none" stroke="#a0f2ea" stroke-width="2"/>`;
  }else if(it.cat==='Elixirs'){
    const shapes=[
      'M113 34h34v28q0 10 15 22c25 20 19 46-4 55h-56c-23-9-29-35-4-55q15-12 15-22Z',
      'M114 33h32v29l27 31v32l-17 15h-52l-17-15V93l27-31Z',
      'M115 33h30v31q37 22 37 47t-28 29h-48q-28-4-28-29t37-47Z',
      'M113 33h34v28l19 19 9 40-16 20h-58l-16-20 9-40 19-19Z'
    ];
    const p=shapes[variant%4];
    body=`<path d="${p}" fill="${DARK}" stroke="${c}" stroke-width="2"/>
    <path d="M91 100q18-10 39-3t39 0q15 30-12 39h-54q-24-10-12-36Z" fill="${G}" opacity=".9"/>
    <path d="M110 25q20-6 40 0l-4 12h-32Z" fill="${GOLD}"/><rect x="109" y="36" width="42" height="8" rx="3" fill="${GOLD}"/>
    <path d="M105 79q-13 15-14 34" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7" fill="none"/>
    ${facet('130,101 140,114 130,128 120,114',GOLD)}
    ${Array.from({length:5},(_,i)=>circle(107+hash(seed+i)*48,90+hash(seed+i*5)*35,1.4,'#fff0d0','opacity=".8"')).join('')}`;
  }else if(/phoenix/i.test(it.name)){
    body=`<path d="M122 93Q91 68 68 39q-1 35 26 57l-19-10q16 28 47 31m16-24q31-25 54-54 1 35-26 57l19-10q-16 28-47 31" fill="${G}" stroke="${GOLD}" stroke-width="2"/>
    <path d="m119 101 11 32 11-32-11-21Z" fill="${GOLD}"/><path d="M119 78q-4-19 10-25 18 5 14 23l-13 19Z" fill="${G}"/>
    <path d="m139 65 13 6-13 4" fill="${GOLD}"/>${circle(135,64,2.5,DARK)}
    <path d="m124 117-9 19 15-8 15 8-9-19" fill="${G}" stroke="${GOLD}"/>`;
  }else if(/steed/i.test(it.name)){
    body=`<path d="M105 116q-11-35 16-58l26-17 21 20-1 18-21 20-5 29Z" fill="${G}" stroke="${c}" stroke-width="2"/>
    <path d="M123 54q-26 7-36 45l14-8-8 25 19-10 6-31 20-26Z" fill="${DARK}" stroke="${GOLD}" stroke-width="2"/>
    <path d="m130 53 2-22 13 17m4 0 10-17 3 24" fill="${GOLD}" stroke="${c}"/>
    <path d="m146 74 21 4-21 21-10-8Z" fill="#d8c7a8"/>${circle(144,64,3,DARK)}
    <path d="m133 80 25 8" stroke="${GOLD}" stroke-width="3"/>`;
  }else if(/butterfly/i.test(it.name)){
    body=`<g stroke="${GOLD}" stroke-width="2">
    <path d="M125 83Q94 27 67 39q-13 26 14 53 14 12 43 2Q78 91 83 119q9 20 39-3Z" fill="${G}"/>
    <path d="M135 83q31-56 58-44 13 26-14 53-14 12-43 2 46-3 41 25-9 20-39-3Z" fill="${G}"/>
    <path d="m120 86-45-37m43 42-40-22m39 35-26 14m49-32 45-37m-43 42 40-22m-39 35 26 14" fill="none"/>
    <ellipse cx="130" cy="94" rx="6" ry="25" fill="${DARK}"/><path d="m127 74-9-14m15 14 9-14" fill="none"/></g>`;
  }else if(/owl/i.test(it.name)){
    body=`<path d="M101 69 94 40l25 16q11-5 22 0l25-16-7 29q13 25 3 49l-32 18-32-18q-10-24 3-49Z" fill="${G}" stroke="${GOLD}" stroke-width="2"/>
    <path d="M100 81q-9 24 8 44l11-27m41-17q9 24-8 44l-11-27" fill="${DARK}" stroke="${c}"/>
    ${circle(116,76,15,GOLD)}${circle(144,76,15,GOLD)}${circle(116,76,9,DARK)}${circle(144,76,9,DARK)}
    ${circle(113,73,3,'#fff')}${circle(141,73,3,'#fff')}${facet('124,88 136,88 130,100',GOLD)}
    <path d="m115 106 7 5 8-5 8 5 7-5m-29 12 7 5 7-5 7 5 7-5" fill="none" stroke="${GOLD}"/>`;
  }else if(/whale/i.test(it.name)){
    body=`<path d="M77 84q8-34 48-39 39-4 56 27l16-17-4 24 13 11-26-2q-12 29-52 33-41 5-51-24Z" fill="${G}" stroke="${c}" stroke-width="2"/>
    <path d="M82 97q32 23 91 0-21 30-60 22-24-5-31-22Z" fill="#dfd6b7"/>
    <path d="m133 96 17 30-26-14Z" fill="${DARK}" stroke="${c}"/>${circle(94,82,4,DARK)}
    <path d="M111 45q-10-17-20-12m22 12q3-19 14-23" stroke="${c}" fill="none" stroke-width="2"/>`;
  }else if(/stag|elk|deer/i.test(it.name)){
    const antler=flip=>`<g transform="${flip?'translate(260 0) scale(-1 1)':''}" fill="none" stroke="${GOLD}" stroke-linecap="round" stroke-width="4"><path d="M120 70q-18-21-25-46m13 28-20-12-5-12m18 13-2-22m12 35 4-24"/></g>`;
    body=`${antler(false)}${antler(true)}<path d="m107 73-24-13 9 23 16 6m45-16 24-13-9 23-16 6" fill="${G}" stroke="${GOLD}"/>
    <path d="M105 73q25-15 50 0l-5 25-20 25-20-25Z" fill="${G}" stroke="${c}" stroke-width="2"/>
    <path d="m113 92 17 12 17-12-5 16-12 15-12-15Z" fill="#ded4b9"/>
    ${circle(116,84,3,DARK)}${circle(144,84,3,DARK)}${facet('125,102 135,102 130,109',DARK)}`;
  }else{
    // Companion and mount portraits have different silhouettes and markings.
    const wing=variant%4===1,round=variant%4===2,ears=variant%4===3;
    if(wing){
      body=`<path d="M124 93Q93 47 65 43q0 35 30 52l-14 0q16 24 44 24m11-26q31-46 59-50 0 35-30 52l14 0q-16 24-44 24" fill="${G}" stroke="${c}" stroke-width="2"/>
      ${Array.from({length:5},(_,i)=>`<path d="M${78+i*7} ${54+i*7}l${24-i*2} 29m${82-i*4} -${29-i*2}l-${24-i*2} 29" stroke="${GOLD}" fill="none" opacity=".65"/>`).join('')}
      <ellipse cx="130" cy="98" rx="16" ry="29" fill="${DARK}" stroke="${c}"/>${circle(130,68,15,G)}${circle(125,67,3,'#f5e5b6')}`;
    }else{
      const ear=round?'M107 70q-16-16-5-29 15 4 20 24m16 0q5-20 20-24 11 13-5 29':ears?'M108 68l-5-32 24 22m7 0 23-22-5 32':'M107 70l-8-28 24 17m14 0 24-17-8 28';
      body=`<path d="M151 107q28 5 36-20 11 24-7 37-13 10-31 5Z" fill="${G}" stroke="${c}"/>
      <path d="M105 96q-11 17-8 38h64q3-23-10-39Z" fill="${G}" stroke="${c}"/>
      <path d="${ear}" fill="${GOLD}" stroke="${c}" stroke-width="2"/>
      <path d="M103 70q27-23 54 0l-5 24-22 20-22-20Z" fill="${G}" stroke="${c}" stroke-width="1.6"/>
      <path d="m106 82 24 14 24-14-6 16-18 15-18-15Z" fill="#e8dcc0" opacity=".8"/>
      ${circle(116,77,3,'#233043')}${circle(144,77,3,'#233043')}${facet('125,92 135,92 130,98',DARK)}
      <path d="M107 128v9m46-9v9" stroke="${GOLD}" stroke-width="3"/>`;
    }
  }
  const sparks=Array.from({length:23},(_,i)=>circle(42+hash(seed+i*3)*176,19+hash(seed+i*7)*119,.55+hash(seed+i*13)*1.1,c,`opacity="${.25+hash(seed+i*9)*.55}"`)).join('');
  const ticks=Array.from({length:18},(_,i)=>{let a=i*Math.PI/9;return `<path d="M${130+55*Math.cos(a)} ${133+8*Math.sin(a)}l${3*Math.cos(a)} ${1.2*Math.sin(a)}" stroke="${c}" opacity=".6"/>`}).join('');
  return `<svg viewBox="0 0 260 170" aria-hidden="true"><defs>
  <linearGradient id="${uid}g" x2=".85" y2="1"><stop stop-color="#fff8d9"/><stop offset=".24" stop-color="${c}"/><stop offset=".6" stop-color="${c}" stop-opacity=".82"/><stop offset="1" stop-color="#28334e"/></linearGradient>
  <linearGradient id="${uid}gold" x2=".85" y2="1"><stop stop-color="#fff0bc"/><stop offset=".32" stop-color="#c39044"/><stop offset=".52" stop-color="#ffe1a0"/><stop offset=".76" stop-color="#875525"/><stop offset="1" stop-color="#e9bc71"/></linearGradient>
  <linearGradient id="${uid}dark" x2=".8" y2="1"><stop stop-color="${c}"/><stop offset=".4" stop-color="#354864"/><stop offset="1" stop-color="#17223c"/></linearGradient>
  <radialGradient id="${uid}light"><stop stop-color="${c}" stop-opacity=".34"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="130" cy="83" rx="100" ry="72" fill="url(#${uid}light)"/>${sparks}
  <ellipse cx="130" cy="145" rx="60" ry="7" fill="#050b17" opacity=".6"/>
  <ellipse cx="130" cy="136" rx="56" ry="9" fill="${DARK}" stroke="${c}" stroke-opacity=".5"/>
  <ellipse cx="130" cy="133" rx="55" ry="8" fill="none" stroke="${c}" stroke-opacity=".6"/>${ticks}
  ${body}</svg>`;
}
window.ELMarketArt={art};
})();
