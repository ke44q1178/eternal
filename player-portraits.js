(function(){
'use strict';
let serial=0;
const skins=['#f0c3a1','#dca886','#b77b5f','#925c48','#714635','#e6af97','#c48f70'];
const hairs=['#342b40','#24354b','#a45c42','#e0d3ad','#7764a7','#203e43','#704d50','#d3b269'];
const colors=['#61c9bb','#a397f1','#dba86b','#78a7e4','#d483a7','#82b884'];
function portrait(player){
  const n=player.portraitSeed||player.id,uid='portrait'+(++serial);
  const skin=skins[n%skins.length],hair=hairs[Math.floor(n/3)%hairs.length],accent=colors[Math.floor(n/7)%colors.length];
  const face=17+n%5,fringe=n%4,eyes=2+n%2;
  const crest=Array.from({length:5},(_,i)=>{
    const a=(i*72+n*13)*Math.PI/180,x=40+32*Math.cos(a),y=39+32*Math.sin(a);
    return `<circle cx="${x}" cy="${y}" r="${1+(n+i)%3}" fill="${accent}" opacity=".7"/>`;
  }).join('');
  return `<svg viewBox="0 0 80 80" role="img" aria-label="Retrato ilustrado do jogador">
  <defs><clipPath id="${uid}"><circle cx="40" cy="40" r="39"/></clipPath>
  <radialGradient id="${uid}bg"><stop stop-color="${accent}"/><stop offset="1" stop-color="#172638"/></radialGradient></defs>
  <g clip-path="url(#${uid})"><circle cx="40" cy="40" r="40" fill="url(#${uid}bg)"/>
  <path d="M40 3 77 40 40 77 3 40Z" fill="none" stroke="${accent}" opacity=".65"/> ${crest}
  <path d="M5 80q3-20 25-24h20q22 4 25 24Z" fill="#26374e" stroke="${accent}" stroke-width="2"/>
  <path d="m28 58 12 17 12-17-5 22H33Z" fill="${accent}"/>
  <path d="M23 33q-2-23 17-25 22 1 20 27l-3 22H23Z" fill="${hair}"/>
  <path d="m33 49-2 12 9 7 9-7-2-12Z" fill="${skin}"/>
  <ellipse cx="40" cy="37" rx="${face}" ry="21" fill="${skin}"/>
  <path d="M${40-face} 32q-3-19 16-23 21-3 22 22-8-4-12-13 ${fringe===0?'q-9 12-26 15':fringe===1?'q-5 11-21 16':fringe===2?'q-14 7-28 9':'q-7 14-24 16'}Z" fill="${hair}"/>
  <path d="M28 35q4-3 8-1m8 0q4-2 8 1" fill="none" stroke="${hair}" stroke-width="2" stroke-linecap="round"/>
  <circle cx="32" cy="38" r="${eyes}" fill="#293044"/><circle cx="48" cy="38" r="${eyes}" fill="#293044"/>
  <path d="m40 39-2 7 4 1m-8 4q6 5 12 0" stroke="#865947" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  ${n%3===0?`<path d="m23 26 17-8 17 8" stroke="${accent}" fill="none" stroke-width="2"/><path d="m40 15 4 5-4 5-4-5Z" fill="#f3d392"/>`:''}
  ${n%3===1?`<path d="M25 41q-5 5 0 10m30-10q5 5 0 10" stroke="${accent}" stroke-width="2" fill="none"/>`:''}
  <path d="m17 76 11-9m35 9-11-9" stroke="${accent}" stroke-width="2"/></g></svg>`;
}
window.ELPortrait={render:portrait};
})();
