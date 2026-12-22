(function(){
'use strict';
const D=window.ELData;
const additions=[
 ['Artifacts','orb',['Tide Hourglass','Opal Lantern','Cloud Codex','Solar Chalice','Aurora Astrolabe','Nebular Mirror','Jade Seal','Horizon Prism','Crown of Mists','Lunar Reliquary','Amber Disc','Boreal Orb']],
 ['Resources','gem',['Sapphire Geode','Orichalcum Ingot','Mist Pearl','Crystal Flower','Opal Fragment','Solar Quartz','Star Grain','Jade Core','Amethyst Stone','Celestial Shell','Ember Essence','Tourmaline Crystal']],
 ['Lands','land',['Lantern Woods','Zenith Island','Sapphire Valley','Cloud Garden','Amber Lake','Boreal Coast','Jade Oasis','Lunar Plateau','Opal Reef','Mist Forest','Land of Arches','Celestial Cove']],
 ['Companions','fox',['Opal Owl','Boreal Butterfly','Jade Fox','Mist Hare','Haze Deer','Lunar Kitten','Amber Phoenix','Jade Salamander','Star Snail','Aurora Firefly','Pearl Familiar','Boreal Fox']],
 ['Elixirs','potion',['Opal Elixir','Tide Nectar','Jade Essence','Sapphire Mist','Zenith Tonic','Amber Elixir','Lunar Infusion','Aurora Potion','Lavender Nectar','Boreal Essence','Pearl Tonic','Crystal Mist']],
 ['Mounts','stag',['Opal Steed','Boreal Griffon','Jade Whale','Haze Stag','Amber Bear','Celestial Lynx','Boreal Phoenix','Jade Steed','Celestial Turtle','Mist Wolf','Opal Tiger','Lunar Griffon']]
];
const palette=['#78dfce','#bb9aff','#f0bb76','#84baff','#ed92bd','#a1d78a','#f49b75','#76c9e3'];
const extra=[];
for(let ci=0;ci<additions.length;ci++){
  const [cat,art,names]=additions[ci];
  names.forEach((name,n)=>{
    const id=D.items.length,tier=(n+ci*2)%5;
    const price=+(24+((id*37)%91)*[1,1.6,2.8,5.1,10.4][tier]).toFixed(2);
    const it={id,name,cat,art,color:palette[(n+ci*3)%palette.length],tier,price,
      change:+(((id*13)%210)/10-5).toFixed(2),realm:D.realms[(n+ci)%3],
      network:D.networks[(n+ci)%4].id,styleIndex:n};
    D.items.push(it);extra.push(it);
  });
}
const old=D.featured.slice();
// Mix the new collection into the first rows.
D.featured=[...old.slice(0,6),...Array.from({length:12},(_,n)=>extra.filter(i=>i.styleIndex===n)).flat(),...old.slice(6)];
function hash(n){let x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)}
function wallet(seed){
  const hex='0123456789ABCDEF';let s='';
  for(let j=0;j<8;j++)s+=hex[Math.floor(hash(seed*23+j*17)*16)];
  return 'EL-'+s.slice(0,4)+'…'+s.slice(4);
}
function history(it){
  const factors=[.22+hash(it.id+4)*.17,.34,.48,.44,.61,.72,.67,.86,1/(1+it.change/100),1];
  const days=[94,82,71,59,47,34,22,12,1,0];
  return factors.map((f,i)=>({price:+(it.price*f).toFixed(2),days:days[i],hours:i===9?2:0,
    buyer:wallet(it.id*11+i+2),seller:wallet(it.id*17+i+37),kind:i===0?'First sale':'Sale completed'}));
}
function walletFull(player){
  if(!player?.wallet)return '';
  const [head,tail]=player.wallet.split('…');
  let middle='';
  for(let i=0;i<24;i++)middle+=Math.floor(hash(player.id*91+i*13)*16).toString(16).toUpperCase();
  return head+middle+tail;
}
function series(it,days){
  const knots=[0,1,7,30,90,120,365];
  const base=[1,1/(1+it.change/100),.82+hash(it.id+7)*.12,.63+hash(it.id+8)*.13,
    .34+hash(it.id+9)*.12,.27+hash(it.id+10)*.12,.10+hash(it.id+11)*.15];
  const count=days===1?49:days+1;
  return Array.from({length:count},(_,i)=>{
    const age=days*(1-i/(count-1));
    let k=0;while(k<knots.length-2&&age>knots[k+1])k++;
    const t=(age-knots[k])/(knots[k+1]-knots[k]),smooth=t*t*(3-2*t);
    const noise=(Math.sin(age*1.3+it.id)*.026+Math.sin(age*4.1+it.id*.3)*.014)*Math.sin(Math.PI*t);
    return {age,value:it.price*Math.max(.01,base[k]+(base[k+1]-base[k])*smooth+noise)};
  });
}
function marketSeries(days){return series({id:901,price:3840000000,change:6.24},days)}
window.ELMarket={history,wallet,walletFull,series,marketSeries};
})();
