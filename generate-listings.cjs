const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=__dirname,ctx={window:{}};
vm.createContext(ctx);
for(const name of ['data.js','market-data.js'])
  vm.runInContext(fs.readFileSync(path.join(root,'assets',name),'utf8'),ctx);
const items=ctx.window.ELData.items;
let seed=839271;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const prefixes=['Aurora','Luna','Nexus','Bruma','Sol','Eclipse','Jade','Vale','Atlas','Mira','Boreal','Safira','Cora','Zen','Orion','Nova','Vento','Duna','Eco','Prisma','Nimbo','Fenix','Lume','Cristal','Sombra','Terra','Maré','Arca','Vega','Runa'];
const suffixes=['Vale','Astral','Celeste','Prime','Norte','Lands','Rune','Bruma','Dawn','Lunar','Shard','Mist','Nova','Craft','Breeze','Stone','Dusk','Realm','Sky','Moon'];
const sellers=prefixes.flatMap(a=>suffixes.map(b=>a+b));
const existing=path.join(root,'listings.json');
let now=Date.now();
if(fs.existsSync(existing)){
  const first=JSON.parse(fs.readFileSync(existing,'utf8')).find(l=>l.id==='EL-L000001');
  if(first)now=Date.parse(first.announcedAt)+30000;
}
const listings=[],players=[],playerByName=new Map();
function playerFor(name){
  if(playerByName.has(name))return playerByName.get(name);
  const id=players.length+1,hex=(Math.imul(id,2654435761)>>>0).toString(16).toUpperCase().padStart(8,'0');
  const p={id,name,wallet:'EL-'+hex.slice(0,4)+'…'+hex.slice(4),portraitSeed:id};
  players.push(p);playerByName.set(name,p);return p;
}
for(let i=0;i<ctx.window.ELData.inventory.listed;i++){
  const item=items[(i*73)%items.length];
  const factor=.72+random()*.73;
  const timestamp=i===0?now-30000:now-120000-Math.floor(random()*7*86400000);
  const seller=sellers[Math.floor(random()*sellers.length)]+(random()<.22?String(10+Math.floor(random()*90)):'');
  const player=playerFor(seller);
  listings.push({id:'EL-L'+String(i+1).padStart(6,'0'),itemId:item.id,itemName:item.name,
    category:item.cat,rarity:ctx.window.ELData.tiers[item.tier],realm:item.realm,network:item.network,
    priceET:+(item.price*factor).toFixed(2),seller,sellerId:player.id,sellerWallet:player.wallet,
    announcedAt:new Date(timestamp).toISOString(),simulation:true});
}
listings.sort((a,b)=>b.announcedAt.localeCompare(a.announcedAt));
const json=JSON.stringify(listings,null,2);
fs.writeFileSync(path.join(root,'listings.json'),json+'\n');
// A local script copy also works when opening HTML directly with file://.
fs.writeFileSync(path.join(root,'assets','listings.js'),'window.ELListings='+JSON.stringify(listings)+';\n');
fs.writeFileSync(path.join(root,'players.json'),JSON.stringify(players,null,2)+'\n');
fs.writeFileSync(path.join(root,'assets','players.js'),'window.ELPlayers='+JSON.stringify(players)+';\n');
console.log('Gerados '+listings.length+' anúncios em listings.json e assets/listings.js.');
