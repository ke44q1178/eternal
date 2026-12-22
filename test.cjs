const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=__dirname;
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const files=['index','marketplace','economia','atividade','comunidade','downloads','jogador','regras'];
class Element{
  constructor(){this.innerHTML='';this.textContent='';this.style={};this.dataset={};this.value='';this.hidden=false;this.classList={toggle(){}};this.isConnected=true}
  addEventListener(){} setAttribute(){} focus(){} scrollIntoView(){} insertAdjacentHTML(_,html){this.innerHTML+=html}
}
for(const page of files){
  const html=read(page+'.html');assert.ok(html.includes('data-page="'+page+'"'));
  const elements=new Map(),get=s=>{if(!elements.has(s))elements.set(s,new Element());return elements.get(s)};
  const handlers={};
  const document={body:{dataset:{page},style:{}},querySelector:get,querySelectorAll:()=>[],addEventListener:(name,fn)=>handlers[name]=fn};
  const window={};
  const ctx={document,window,location:{search:''},URLSearchParams,localStorage:{getItem:()=>null,setItem(){}},setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){}};
  vm.createContext(ctx);
  const scripts=['data.js','market-data.js','market-art.js','visuals.js','expedition.js','channels.js'];
  if(page==='marketplace')scripts.push('players.js','player-portraits.js','listings.js');
  scripts.push('reward-template.js','site.js');
  for(const f of scripts)vm.runInContext(read('assets/'+f),ctx,{filename:f,timeout:3000});
  assert.ok(get('#app').innerHTML.length>300,page+' sem conteúdo');
  assert.ok(!get('#shell').innerHTML.includes('demoBar'));
  assert.ok(!/simula(?:ção|do|da|dos|das|r)|demonstra|fict[ií]ci|ilustrativ/i.test(get('#shell').innerHTML+get('#app').innerHTML));
  assert.ok(get('#shell').innerHTML.includes('Play now'));
  handlers.click({target:{closest:()=>({dataset:{action:'profile'}})}});
  assert.ok(get('#modalRoot').innerHTML.includes('Download the game to sign up'));
  assert.ok(get('#modalRoot').innerHTML.includes('downloads.html?autoDownload=windows#plataformas'));
  assert.ok(!get('#modalRoot').innerHTML.includes('profileChoice'));
  handlers.click({target:{closest:()=>({dataset:{action:'close'}})}});
  if(page!=='downloads')assert.ok(get('#app').innerHTML.includes('downloadBanner'));
  assert.equal(window.ELData.items.length,216);
  assert.equal(new Set(window.ELData.featured.map(i=>i.id)).size,216);
  for(const item of window.ELData.items){
    const h=window.ELMarket.history(item);
    assert.equal(h.length,10);assert.equal(h.at(-1).price,item.price);
    assert.ok(h[0].price<h.at(-1).price);assert.ok(h.every(v=>/^EL-[0-9A-F]{4}…[0-9A-F]{4}$/.test(v.buyer)));
    assert.ok(window.ELMarketArt.art(item).includes('<svg'));
    const series=window.ELMarket.series(item,365);
    assert.equal(series.length,366);assert.equal(series.at(-1).value,item.price);
    assert.ok(series.every(p=>p.value>0));
  }
  assert.equal(window.ELMarket.marketSeries(1).length,49);
  if(page==='marketplace'){
    const json=JSON.parse(read('listings.json'));
    assert.equal(json.length,3346);assert.equal(window.ELListings.length,3346);
    assert.equal(new Set(json.map(l=>l.id)).size,3346);
    assert.equal(window.ELData.inventory.total,234578);
    assert.equal(new Set(json.map(l=>l.itemId)).size,216);
    const players=new Map(window.ELPlayers.map(p=>[p.id,p]));
    assert.equal(new Set(window.ELPlayers.map(p=>p.wallet)).size,players.size);
    assert.equal(new Set(window.ELPlayers.map(p=>p.name)).size,players.size);
    assert.ok(json.every(l=>players.get(l.sellerId)?.name===l.seller&&players.get(l.sellerId)?.wallet===l.sellerWallet));
    assert.ok(window.ELPortrait.render(window.ELPlayers[0]).includes('<svg'));
    assert.ok(json.every(l=>l.priceET>0&&l.seller&&Number.isFinite(Date.parse(l.announcedAt))));
    assert.ok(get('#marketGrid').innerHTML.includes('Eye of Eternity'));
    assert.ok(get('#marketGrid').innerHTML.includes('data-listing='));
    assert.ok(get('#marketGrid').innerHTML.includes('<time datetime='));
    assert.ok(get('#marketPagination').innerHTML.includes('140'));
    const click=dataset=>handlers.click({target:{closest:()=>({dataset})}});
    click({marketStep:'1'});assert.ok(get('#marketPagination').innerHTML.includes('<b>2</b>'));
    click({listing:json[0].id});
    assert.ok(get('#modalRoot').innerHTML.includes(json[0].seller));
    assert.ok(get('#modalRoot').innerHTML.includes('Listed price'));
    assert.ok(get('#modalRoot').innerHTML.includes('sellerPortrait'));
    assert.ok(get('#modalRoot').innerHTML.includes('Sign up to view the full wallet'));
    click({range:'120D',scope:'item'});assert.ok(get('#itemTrend').innerHTML.includes('120 days'));
    click({range:'1A',scope:'global'});assert.ok(get('#marketGlobalTrend').innerHTML.includes('365 days'));
    const p=window.ELPlayers[0],full=window.ELMarket.walletFull(p);
    assert.ok(full.startsWith(p.wallet.split('…')[0])&&full.endsWith(p.wallet.split('…')[1]));
    click({action:'registerWallet'});assert.ok(get('#modalRoot').innerHTML.includes('Download the game to sign up'));
    assert.ok(get('#modalRoot').innerHTML.includes('downloads.html?autoDownload=windows#plataformas'));
    assert.ok(!get('#modalRoot').innerHTML.includes('profileChoice'));
  }
  if(page==='comunidade'){
    assert.ok(get('#app').innerHTML.includes('masked'));
    assert.ok(get('#app').innerHTML.includes('Featured conversations'));
    assert.ok(get('#app').innerHTML.includes('data-vote'));
  }
  if(page==='downloads'){
    assert.ok(get('#app').innerHTML.includes('Download now'));
    const click=dataset=>handlers.click({target:{closest:()=>({dataset})}});
    click({download:'0'});
    assert.equal(get('#status0').textContent,'Downloading · 0%');
    assert.equal(get('#downloadIndicator').hidden,false);
    assert.ok(get('#modalRoot').innerHTML.includes('Extract the .ZIP file'));
    assert.ok(get('#modalRoot').innerHTML.includes('assets/eternal-lands-launcher.png'));
    assert.ok(fs.statSync(path.join(root,'assets/eternal-lands-launcher.png')).size>0);
    click({action:'close'});click({download:'0'});
    assert.equal(get('#status0').textContent,'Download stopped');
    assert.equal(get('#downloadIndicator').hidden,true);
  }
}
console.log('OK: eight pages, assets, and logical rendering verified.');
