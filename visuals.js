(function(){
const $=s=>document.querySelector(s);
let seed=8456;
function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
// The celestial capital is an original, locally rendered vector scene.
function buildWorld(){
  let stars='',city='',lights='',rocks='',clouds='',dust='';
  for(let i=0;i<260;i++){let x=rand()*1480,y=rand()*345,r=.35+rand()*1.35;stars+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#d2e9fa" opacity="'+(.18+rand()*.7)+'"/>'}
  for(let i=0;i<42;i++){let x=570+rand()*870,y=80+rand()*250;dust+='<circle class="spark" cx="'+x+'" cy="'+y+'" r="'+(1+rand()*1.7)+'" fill="#f8d593" style="animation-delay:'+rand()*4+'s"/>'}
  for(let i=0;i<16;i++){let x=560+rand()*920,y=240+rand()*140;clouds+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(35+rand()*110)+'" ry="'+(3+rand()*7)+'" fill="#7bb4c6" opacity=".22"/>'}
  // A dense skyline with terraces, spires, illuminated windows and bridges.
  for(let i=0;i<26;i++){
    let x=810+i*13,w=12+rand()*13,base=247+Math.sin(i*.19)*10,h=22+rand()*64+(1-Math.abs(i-13)/13)*27,y=base-h;
    city+='<path d="M'+x+' '+base+'V'+y+'l'+w/2+' -'+(6+w*.45)+' '+w/2+' '+(6+w*.45)+'V'+base+'Z" fill="url(#cityWall)" stroke="#668a99" stroke-width=".8"/>';
    city+='<path d="M'+x+' '+y+'l'+w/2+' -'+(6+w*.45)+' '+w/2+' '+(6+w*.45)+'Z" fill="#23465d" stroke="#91b4bc" stroke-width=".8"/>';
    for(let yy=y+6;yy<base-3;yy+=8)for(let xx=x+3;xx<x+w-2;xx+=5){if(rand()>.28)lights+='<rect x="'+xx+'" y="'+yy+'" width="1.5" height="3" rx=".5" fill="'+(rand()>.35?'#f5cf87':'#89e5d7')+'" opacity="'+(.45+rand()*.5)+'"/>'}
  }
  for(let i=0;i<42;i++){let x=810+rand()*350,y=260+rand()*20;rocks+='<path d="m'+x+' '+y+' 9 4 -5 10 -6 -8Z" fill="#345467" opacity=".8"/>'}
  for(let i=0;i<4;i++){let x=640+i*216,y=273+(i%2)*24;rocks+='<path d="m'+x+' '+y+' 18 -5 19 4 -12 15 -10 4Z" fill="#2d5064" stroke="#618794" stroke-width=".8"/>'}
  $('#world').innerHTML=`<svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMid slice"><defs>
  <linearGradient id="sky2" x2=".2" y2="1"><stop stop-color="#10182e"/><stop offset=".55" stop-color="#244c66"/><stop offset="1" stop-color="#457b86"/></linearGradient>
  <radialGradient id="neb"><stop stop-color="#6dcfc8" stop-opacity=".48"/><stop offset=".5" stop-color="#597caf" stop-opacity=".2"/><stop offset="1" stop-color="#263654" stop-opacity="0"/></radialGradient>
  <radialGradient id="planet" cx=".3" cy=".25"><stop stop-color="#c3eddb"/><stop offset=".35" stop-color="#679eac"/><stop offset=".8" stop-color="#284763"/><stop offset="1" stop-color="#15283e"/></radialGradient>
  <radialGradient id="giant" cx=".25" cy=".7"><stop stop-color="#8399ba"/><stop offset=".35" stop-color="#455c82"/><stop offset=".78" stop-color="#223652"/><stop offset="1" stop-color="#18243b"/></radialGradient>
  <clipPath id="giantClip"><circle cx="1398" cy="-83" r="192"/></clipPath>
  <linearGradient id="cityWall" x2="1" y2=".7"><stop stop-color="#7395a0"/><stop offset=".36" stop-color="#3a5d73"/><stop offset=".7" stop-color="#263f55"/><stop offset="1" stop-color="#172b42"/></linearGradient>
  <linearGradient id="island" x2=".3" y2="1"><stop stop-color="#557c87"/><stop offset=".45" stop-color="#29465d"/><stop offset="1" stop-color="#101b32"/></linearGradient>
  <radialGradient id="shine"><stop stop-color="#adffe2" stop-opacity=".8"/><stop offset="1" stop-color="#5cd7c9" stop-opacity="0"/></radialGradient>
  <filter id="cloudBlur"><feGaussianBlur stdDeviation="8"/></filter></defs>
  <rect width="1440" height="360" fill="url(#sky2)"/><ellipse cx="1070" cy="135" rx="420" ry="220" fill="url(#neb)"/>${stars}
  <circle class="glow" cx="1398" cy="-83" r="194" fill="url(#giant)" stroke="#9baacc" stroke-opacity=".6"/>
  <g clip-path="url(#giantClip)" fill="none" stroke="#a2b2d2" stroke-opacity=".17">
  ${Array.from({length:17},(_,i)=>`<path d="M1170 ${-50+i*12}q150 115 345 2" stroke-width="${i%3===0?5:1.5}"/>`).join('')}</g>
  <path d="M1202 49q109 78 245 54m-245-47q109 78 245 54" fill="none" stroke="#b7a7d6" stroke-opacity=".35" stroke-width="1"/>
  <g opacity=".5" stroke="#9bc9d3" fill="none"><path d="M590 97 681 53 733 80 799 38" stroke-width=".7"/><circle cx="681" cy="53" r="3"/><circle cx="733" cy="80" r="2"/></g>
  <circle class="glow" cx="1175" cy="77" r="90" fill="url(#shine)"/><circle cx="1175" cy="77" r="49" fill="url(#planet)" stroke="#95c7c9" stroke-width="1"/>
  <path d="M1130 81q36 17 87-13m-81 26q39 16 75-10m-69-30q37 10 64-8" fill="none" stroke="#b7e8dd" stroke-opacity=".25" stroke-width="3"/>
  <ellipse cx="1175" cy="77" rx="75" ry="12" fill="none" stroke="#cfbc89" stroke-opacity=".7" stroke-width="1.6" transform="rotate(-19 1175 77)"/>
  <g class="mist" filter="url(#cloudBlur)">${clouds}</g>
  <g opacity=".75"><path d="m1235 223 23-8 38 3 18 8-24 7-12 19-15-16Z" fill="url(#island)" stroke="#668a97"/>
  <path d="m1244 221 17-6 34 3 15 7-36 3Z" fill="#658e89"/><path d="M1266 216v-16l8-7 8 7v17Z" fill="url(#cityWall)" stroke="#8fa5ac"/>
  <path d="m1262 200 12-18 12 18Z" fill="#315569"/><path d="m1277 230 3 1-1 25-3 10Z" fill="#80d5d7" opacity=".6"/></g>
  <g opacity=".58"><path d="m660 179 18-6 25 2 14 5-17 6-12 13-10-13Z" fill="url(#island)" stroke="#7192a0"/>
  <path d="m668 177 15-5 20 3 10 4-29 3Z" fill="#648783"/><path d="M682 174v-11l5-5 5 5v12Z" fill="#476a7d"/></g>
  <g fill="none" stroke="#9fcbd0" stroke-opacity=".2"><ellipse cx="1020" cy="185" rx="245" ry="115"/><ellipse cx="1020" cy="185" rx="254" ry="122" stroke-dasharray="2 8"/></g>
  <g class="orbit" fill="#f3cf8b"><circle cx="1274" cy="185" r="3"/><circle cx="766" cy="185" r="2"/></g>
  <path d="M750 259 809 241 880 238 949 229 1045 232 1120 242 1194 250 1229 265 1171 277 1133 310 1072 349 994 319 928 300 848 288 788 279Z" fill="url(#island)" stroke="#537b87" stroke-width="1.5"/>
  <path d="m750 259 59-18 71-3 69-9 96 3 75 10 74 8 35 15-79 1-97-12-114-3-97 15Z" fill="#547f84"/>
  <path d="m879 263 66 10 49 46-66-19Zm174-9 97 12-78 83-78-30Z" fill="#263f55" opacity=".85"/>
  <path d="m827 272 80 13 32 12m44-18 30 39 59 31m61-68-36 36" fill="none" stroke="#72949b" stroke-opacity=".45"/>
  ${city}${lights}
  <g stroke="#8bb0b4" stroke-width="1"><path d="M989 237V135l20-16 20 16v102Z" fill="url(#cityWall)"/><path d="m982 136 27-57 27 57Z" fill="#23475e"/><path d="M1009 79V65" stroke="#edc989"/><path d="M1051 241V157l18-12 18 12v84Z" fill="url(#cityWall)"/><path d="m1045 157 24-43 24 43Z" fill="#254b61"/><path d="M960 239v-74l13-11 13 11v74Z" fill="url(#cityWall)"/><path d="m955 165 18-35 18 35Z" fill="#284a60"/></g>
  <g fill="#efca85"><path d="M1005 145h7v9h-7zm0 17h7v9h-7zm0 17h7v9h-7zM1066 163h5v9h-5zm0 16h5v9h-5zM970 173h5v9h-5zm0 16h5v9h-5z"/></g>
  <ellipse class="glow" cx="1010" cy="230" rx="36" ry="32" fill="url(#shine)"/>
  <path d="M1001 237v-20q8-16 16 0v20Z" fill="#79e3cb" stroke="#c3ffe0" stroke-width="1.5"/>
  <path d="M1005 236v-18q4-9 8 0v18Z" fill="#d5ffe2"/><path d="M989 241q21 8 42-1" fill="none" stroke="#a8edd7" stroke-width="2"/>
  <path d="m1110 271 5 1-2 28-6 25 1-29Z" fill="#87d7db" opacity=".52"/><path d="m1112 274-2 29-3 22" fill="none" stroke="#c1f3e8" stroke-opacity=".55"/>
  ${rocks}<g class="mist" filter="url(#cloudBlur)" opacity=".4" fill="#95bfc4"><ellipse cx="922" cy="304" rx="155" ry="8"/><ellipse cx="1222" cy="283" rx="90" ry="7"/></g>${dust}
  <path d="M0 353q260-33 570-4t550 0 360-19v45H0Z" fill="#12273a" opacity=".7"/></svg>`;
}

let artSerial=0;
function art(it){
  const id='art'+(++artSerial),c=it.color;
  const fill='url(#'+id+'gem)',gold='url(#'+id+'gold)';
  let shape='';
  if(it.art==='gem'){
    shape=`<g stroke="${c}" stroke-width="1.3" stroke-linejoin="round">
    <path d="m66 108 21-49 15 17 3 44-20 15Z" fill="${fill}"/>
    <path d="m141 88 21-39 13 30-15 44-24 10Z" fill="${fill}"/>
    <path d="m100 66 24-43 27 42-5 44-26 32-16-28Z" fill="${fill}"/>
    <path d="m124 23-10 45 8 45-2 28 26-32 5-44Z" fill="#152140" opacity=".35"/>
    <path d="m124 23-10 45-14-2Z" fill="#fff" opacity=".55"/>
    <path d="m100 66 14 2 8 45 29-48m-29 48-2 28M87 59l1 43-22 6m22-6-3 33m77-86-4 53 17-23" fill="none" stroke="#efffff" opacity=".55"/>
    </g>`;
  }else if(it.art==='potion'){
    shape=`<g transform="rotate(-8 120 85)">
    <path d="M107 36h26v29q0 9 11 18c23 20 20 39 7 50q-12 9-31 9t-31-9c-14-11-16-30 7-50q11-9 11-18Z" fill="#243148" stroke="${c}" stroke-width="2.5"/>
    <path d="M86 99q18-11 35-4t34 0c8 18 4 32-7 39q-12 7-28 7t-29-9c-10-9-12-20-5-33Z" fill="${fill}"/>
    <path d="M87 99q17-10 34-4t34 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
    <path d="M109 39h22v26q0 9 12 19c-13-6-20-14-20-27V41Z" fill="#fff" opacity=".22"/>
    <path d="M106 26q14-5 28 0l-3 14h-22Z" fill="#b68e59" stroke="#e1c391"/>
    <rect x="103" y="38" width="34" height="8" rx="3" fill="${gold}" stroke="#ffe0a3"/>
    <path d="M99 88q-11 12-12 26" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="m120 104 8 11-8 11-8-11Z" fill="#fff" opacity=".65"/>
    <circle cx="139" cy="107" r="2.6" fill="#fff" opacity=".65"/><circle cx="132" cy="129" r="2" fill="#fff" opacity=".55"/></g>`;
  }else if(it.art==='orb'){
    shape=`<g>
    <ellipse cx="120" cy="133" rx="34" ry="7" fill="${gold}" stroke="#f3d599"/>
    <path d="m90 130 12-18h36l12 18q-30 12-60 0Z" fill="${gold}" stroke="#e7bf78"/>
    <circle cx="120" cy="78" r="35" fill="url(#${id}orb)" stroke="${c}" stroke-width="2"/>
    <path d="M91 71q27-24 58 0M90 83q30 22 60 0M118 44q-26 34 1 69m7-69q22 32 0 68" fill="none" stroke="#f8e5b3" stroke-opacity=".45"/>
    <ellipse cx="120" cy="79" rx="49" ry="12" transform="rotate(-24 120 79)" fill="none" stroke="#885c2b" stroke-width="7"/>
    <ellipse cx="120" cy="76" rx="49" ry="12" transform="rotate(-24 120 76)" fill="none" stroke="${gold}" stroke-width="5"/>
    <path d="m120 59 7 19-7 18-7-18Z" fill="#fff3bc" opacity=".85"/>
    <ellipse cx="108" cy="58" rx="10" ry="4" transform="rotate(-30 108 58)" fill="#fff" opacity=".55"/></g>`;
  }else if(it.art==='land'){
    shape=`<g stroke-linejoin="round">
    <path d="m49 88 36-25 47-7 53 20 12 17-31 19-30 32-32-13-20-27Z" fill="url(#${id}rock)" stroke="${c}" stroke-width="1.2"/>
    <path d="m49 88 36-25 47-7 53 20 12 17-49 13-43-4Z" fill="#527b76" stroke="#9ccbc5"/>
    <path d="m83 78 39-14 39 10 22 13-41 11-35-6Z" fill="#77a78b"/>
    <path d="m105 91 23 12 12 1-9 7 4 22-9-12-7-13Z" fill="#6dcdd9" opacity=".9"/>
    <g fill="#285951" stroke="#88b9a0" stroke-width=".7">
    ${Array.from({length:13},(_,i)=>{let x=70+(i*19%95),y=76+(i*7%17),h=9+i%4*3;return '<path d="m'+x+' '+(y-h)+' -5 '+h+'h10Z"/>'}).join('')}
    </g><path d="M134 67v-15l8-8 8 8v19Z" fill="#b6b6b1" stroke="#e2d7be"/><path d="m130 53 12-17 12 17Z" fill="#415c75" stroke="#94b4cb"/>
    <path d="m87 105 25 13 24 26-13-29m31-12-18 41 29-32" fill="none" stroke="#5c8493"/></g>`;
  }else if(it.art==='fox'){
    shape=`<g stroke="#d3b6ff" stroke-width="1.2" stroke-linejoin="round">
    <path d="M137 116q45 2 48-35 19 20 4 43-16 22-48 11Z" fill="${fill}"/>
    <path d="M177 105q7-10 8-24 13 13 12 25-10 1-20-1Z" fill="#e4d8ff"/>
    <path d="M94 103q-5 18 2 33h54q7-17-3-35Z" fill="${fill}"/>
    <path d="m79 65 4-39 25 24 23-1 25-23 5 39-10 28-30 22-29-22Z" fill="${fill}"/>
    <path d="m84 35 7 28 15-12Zm66 0-18 17 17 10Z" fill="#695393"/>
    <path d="m80 67 24 6 16 21-16-3Zm80 0-24 6-16 21 16-3Z" fill="#eee4ff"/>
    <path d="m99 72 12 5-9 4Zm42 0-12 5 9 4Z" fill="#30264e"/>
    <path d="m114 91 6-3 6 3-6 6Z" fill="#30264e"/>
    <path d="m105 105 15 12 15-12-6 25h-18Z" fill="#e9ddff" opacity=".85"/>
    <path d="M99 121v15m42-15v15" stroke="#e6d7ff" stroke-width="2"/></g>`;
  }else{
    shape=`<g stroke="#f6c497" stroke-width="1.3" stroke-linejoin="round">
    <path d="M96 102q-13 13-10 32l18 3 13-16 23 15 17-1q2-25-12-40Z" fill="${fill}"/>
    <path d="M97 76q-16-9-18-27l-10-14 6 18-14-9 9 16 17 15 12 14m41-13q16-9 18-27l10-14-6 18 14-9-9 16-17 15-12 14" fill="none" stroke="${gold}" stroke-width="4"/>
    <path d="m93 76-15-13 4 21 16 9m42-17 15-13-4 21-16 9" fill="${fill}"/>
    <path d="M94 75q26-21 52 0l-5 24-21 22-20-22Z" fill="${fill}"/>
    <path d="m96 80 13 4-8 4Zm48 0-13 4 8 4Z" fill="#4b2a29"/>
    <path d="m111 105 9 8 9-8-9-5Z" fill="#67443c"/>
    <path d="m120 64 7 13-7 10-7-10Z" fill="${gold}"/>
    <path d="M99 98q8 8 15 10m27-10q-8 8-15 10" fill="none" stroke="#fff0d8" opacity=".6"/></g>`;
  }
  let flecks='';
  for(let i=0;i<18;i++){let x=43+i*43%157,y=24+i*29%113;flecks+=`<circle cx="${x}" cy="${y}" r="${i%3===0?1.5:.75}" fill="${c}" opacity=".65"/>`}
  return `<svg viewBox="0 0 240 160" aria-hidden="true"><defs>
  <linearGradient id="${id}gem" x2=".8" y2="1"><stop stop-color="#f5fff9"/><stop offset=".22" stop-color="${c}"/><stop offset=".62" stop-color="${c}" stop-opacity=".8"/><stop offset="1" stop-color="#263751"/></linearGradient>
  <linearGradient id="${id}gold" x2=".85" y2="1"><stop stop-color="#fff2bc"/><stop offset=".3" stop-color="#bf8a40"/><stop offset=".5" stop-color="#ffe6a4"/><stop offset=".75" stop-color="#8e5c27"/><stop offset="1" stop-color="#e8bc74"/></linearGradient>
  <radialGradient id="${id}orb" cx=".3" cy=".25"><stop stop-color="#fff6ce"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="#574265"/></radialGradient>
  <linearGradient id="${id}rock" x2=".3" y2="1"><stop stop-color="#527e8c"/><stop offset="1" stop-color="#22334b"/></linearGradient>
  <radialGradient id="${id}light"><stop stop-color="${c}" stop-opacity=".28"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="120" cy="82" rx="82" ry="72" fill="url(#${id}light)"/><ellipse cx="120" cy="145" rx="53" ry="6" fill="#050b13" opacity=".55"/>
  <ellipse cx="120" cy="143" rx="49" ry="5" fill="none" stroke="${c}" stroke-opacity=".35"/>${flecks}${shape}</svg>`;
}

window.ELVisuals={buildWorld,art};
})();
