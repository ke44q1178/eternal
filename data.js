(function(){
let seed=8456;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
const networks=[
  {id:'ETH',name:'Ethereum',color:'#a7b7ff',svg:'<path d="m12 1 7 11-7 4-7-4Z" fill="currentColor"/><path d="m12 18 7-4-7 9-7-9Z" fill="currentColor" opacity=".75"/><path d="m12 1 0 15-7-4Z" fill="#6072bd"/>'},
  {id:'BSC',name:'BNB Chain',color:'#f1c84d',svg:'<g fill="currentColor"><path d="m12 1 6 6-2.5 2.5L12 6 8.5 9.5 6 7Z"/><path d="m12 23 6-6-2.5-2.5L12 18l-3.5-3.5L6 17Z"/><path d="m1 12 3-3 3 3-3 3Zm16 0 3-3 3 3-3 3Zm-9 0 4-4 4 4-4 4Z"/></g>'},
  {id:'POL',name:'Polygon',color:'#b79aff',svg:'<g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"><path d="m9 7-3-2-4 2.5v5L6 15l5-3V9"/><path d="m15 17 3 2 4-2.5v-5L18 9l-5 3v3"/><path d="m8 13 8-5"/></g>'},
  {id:'SOL',name:'Solana',color:'#72e5c5',svg:'<path d="m5 4 3-3h15l-3 3Zm0 6h15l3 3H8Zm0 11 3-3h15l-3 3Z" fill="currentColor"/><path d="m5 4 3-3h8L13 4Zm8 9h7l-3-3h-7Z" fill="#c7a3ff"/>'}
];

const cats=[
  {name:'Artifacts',art:'orb',color:'#e6bd75',names:['Eye of Eternity','Heart of the Void','Orb of Prophecy','Seal of the First King','Stellar Core','Celestial Hourglass','Ancestral Lantern','Mirror of Echoes','Chalice of Twilight','Dawn Prism','Codex of Tides','Labyrinth Key']},
  {name:'Resources',art:'gem',color:'#6bdeca',names:['Aether Crystal','Void Ore','Celestial Pearl','Lunar Fragment','Stardust','Solar Ingot','Dawn Opal','Ember Stone','Primal Essence','Spirit Silk','Glacial Crystal','Core Fragment']},
  {name:'Lands',art:'land',color:'#86b5ff',names:['Floating Islands','Volcanic Valley','Mystic Forest','Celestial Lands','Storm Coast','Lunar Prairie','Desert Oasis','Shadow Swamp','Crystal Garden','Ancient Citadel','Blue Tundra','Abyssal Reef']},
  {name:'Companions',art:'fox',color:'#bc9cff',names:['Frost Fox','Ghost Owl','Void Feline','Prism Butterfly','Young Phoenix','Mist Spirit','Star Deer','Eclipse Lynx','Moss Guardian','Ember Salamander','Solar Hare','Dawn Wolf']},
  {name:'Elixirs',art:'potion',color:'#e791d5',names:['Dawn Elixir','Ambrosia Nectar','Clarity Potion','Lunar Essence','Celestial Tonic','Mist Elixir','Glacial Flask','Jade Infusion','Aether Elixir','Sapphire Mist','Star Nectar','Fortune Potion']},
  {name:'Mounts',art:'stag',color:'#f3a67d',names:['Celestial Stag','Golden Griffon','Mist Steed','Moon Lynx','Horizon Phoenix','Storm Wolf','Crystal Bear','Celestial Whale','Lunar Tiger','Dawn Elk','Solar Fox','Jade Boar']}
];
const tiers=['Common','Uncommon','Rare','Epic','Legendary'];
const tierColors=['#a7b6c9','#82d6a6','#80baff','#c49bff','#f0c77e'];
const variants=['Ancient','Pristine','Radiant','Arcane','Primeval','Astral','Golden','Everlasting','Veiled','Sovereign','Ethereal','Reforged'];
const realms=['Aurora','Nexus','Eclipse'];
const items=[];
cats.forEach((cat,ci)=>cat.names.forEach((name,ni)=>{
  for(let v=0;v<2;v++){
    const tier=(ni*3+ci+v*2)%5,price=+(18+rand()*70).toFixed(2)*[1,1.7,3.1,6.4,15.8][tier];
    items.push({id:items.length,name:v?variants[ni]+' '+name:name,cat:cat.name,art:cat.art,color:cat.color,tier,price:+price.toFixed(2),change:+((rand()-.29)*18).toFixed(2),realm:realms[(ni+v+ci)%3],network:networks[(ni+v+ci*2)%networks.length].id});
  }
}));
// Interleave categories so the first page represents the whole economy.
const featured=Array.from({length:24},(_,n)=>cats.map((c,i)=>items[i*24+n])).flat();

window.ELData={networks,cats,tiers,tierColors,realms,items,featured,inventory:{listed:3346,total:234578}};
})();
