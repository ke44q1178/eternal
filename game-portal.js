(function(){
'use strict';
const root=document.querySelector('#gamePortal');if(!root)return;
const economy=document.querySelector('#gameEconomy');
const D=window.ELData,players=new Map(window.ELPlayers.map(p=>[p.id,p]));
const metrics=[
  ['Total market value','3.84 B ÉT','US$ 3.84 B · +6.24%'],
  ['24-hour volume','84.72 M ÉT','US$ 84.72 M'],
  ['Active collectors','1.28 M','In the last 24 hours'],
  ['Active listings',D.inventory.listed.toLocaleString('en-US'),'All realms']
];
function trend(i){
  const pts=Array.from({length:24},(_,j)=>[j*4,35-j*.95+Math.sin(j*1.4+i)*2]);
  return `<svg class="portalSpark" viewBox="0 0 92 40" aria-hidden="true"><path d="${pts.map(([x,y],j)=>(j?'L':'M')+x+' '+y).join(' ')}" stroke="#69dfc4" stroke-width="2" fill="none"/></svg>`;
}
let page=0,query='',sort='recent';
const pageSize=12;
const money=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const date=v=>new Date(v).toLocaleString('en-US',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
function card(l){
  const it=D.items[l.itemId],p=players.get(l.sellerId);
  return `<article class="item portalItem"><div class="itemArt" style="--ac:${it.color}">
  <span class="badge" style="--ac:${D.tierColors[it.tier]}">${D.tiers[it.tier]}</span>${window.ELMarketArt.art(it)}</div>
  <div class="itemBody"><div class="itemCat">${it.cat} · ${it.realm}</div><h3>${it.name}</h3>
  <div class="itemPrice"><b><span data-live-listing-price="${l.id}">${money(l.priceET)}</span> <small>ÉT</small></b><span class="usd" data-live-listing-usd="${l.id}">US$ ${money(l.priceET)}</span></div>
  <div class="sellerIdentity"><span class="sellerPortrait">${window.ELPortrait.render(p)}</span>
  <span><b>${p.name}</b><small>${p.wallet}</small></span></div>
  <div class="listingMeta"><time datetime="${l.announcedAt}">◷ ${date(l.announcedAt)}</time></div>
  <a class="detailBtn" href="marketplace.html?anuncio=${encodeURIComponent(l.id)}">View listing ↗</a></div></article>`;
}
economy.innerHTML=`<section class="section portalEconomy"><div class="sectionHead"><div><div class="eyebrow">Realm observatory</div>
<h2>Featured economy</h2><p>Global indicators for the realm economy.</p></div>
<a class="outline" href="economia.html">View economy →</a></div>
<div class="metrics">${metrics.map(([k,v,s],i)=>`<div class="metric"><div class="metricLabel">${k}</div>
<div class="metricValue" data-live-value="${i}">${v}</div><div class="metricSub" data-live-sub="${i}">${s}</div>${trend(i)}</div>`).join('')}</div>
<div class="portalIndex"><div><div class="eyebrow">Global index · 24h</div><h3>Market performance</h3>
<b><span data-live-index>3.84 B ÉT</span> <span class="positive" data-live-change>↗ +6.24%</span></b></div>
<svg viewBox="0 0 500 95" preserveAspectRatio="none" role="img" aria-label="Market performance em 24 horas">
<defs><linearGradient id="portalArea" x2="0" y2="1"><stop stop-color="#69dfc4" stop-opacity=".35"/><stop offset="1" stop-color="#69dfc4" stop-opacity="0"/></linearGradient></defs>
<path data-live-area d="M0 77 28 69 55 73 82 56 110 59 137 43 165 51 193 38 221 45 249 31 276 36 304 22 332 28 360 17 388 22 416 12 444 16 472 7 500 3V95H0Z" fill="url(#portalArea)"/>
<path data-live-line d="M0 77 28 69 55 73 82 56 110 59 137 43 165 51 193 38 221 45 249 31 276 36 304 22 332 28 360 17 388 22 416 12 444 16 472 7 500 3" stroke="#69dfc4" stroke-width="2.5" fill="none"/></svg></div></section>
<div class="networkRail portalNetworks"><div class="rateTile"><div class="eyebrow">Aether · USD</div>
<div class="ratePair"><span>ÉT</span> 1.00 <i>=</i> <span>$</span> US$ 1.00</div><small>Reference parity</small></div>
<div class="networkTiles"><div class="eyebrow">Supported networks</div><div class="networkButtons">
${D.networks.filter(n=>['ETH','BSC','POL'].includes(n.id)).map(n=>`<a class="netButton" href="marketplace.html?rede=${n.id}" style="--net:${n.color}">
<span class="netIcon"><svg viewBox="0 0 24 24" aria-hidden="true">${n.svg}</svg></span><span><b>${n.name}</b><small>${n.id}</small></span></a>`).join('')}</div></div></div>`;
root.innerHTML=`<section class="section"><div class="sectionHead"><div><div class="eyebrow">Global market</div><h2>Marketplace</h2>
<p>Recent listings from realm players.</p></div><a class="goldBtn" href="marketplace.html">Explore ${D.inventory.listed.toLocaleString('en-US')} listings ↗</a></div>
<div class="inventoryStrip"><div><small>Listed items</small><b>${D.inventory.listed.toLocaleString('en-US')}</b></div>
<span aria-hidden="true">→</span><div><small>Total items in game</small><b>${D.inventory.total.toLocaleString('en-US')}</b></div>
<span class="inventoryShare">${(D.inventory.listed/D.inventory.total*100).toLocaleString('en-US',{maximumFractionDigits:2})}% listed</span></div>
<div class="filters"><input class="search" id="portalSearch" type="search" placeholder="Search items or players…" aria-label="Search items or players">
<select id="portalSort" aria-label="Sort listings"><option value="recent">Newest</option><option value="asc">Lowest price</option><option value="desc">Highest price</option></select></div>
<div class="muted" id="portalCount"></div><div class="itemGrid" id="portalGrid"></div>
<div class="marketPagination" id="portalPages"></div></section>
<section class="section portalChannels"><div class="sectionHead"><div><div class="eyebrow">Realm channels</div>
<h2>Social channels</h2><p>Discover the community channels.</p></div>
<a class="outline" href="comunidade.html#canais">Open community →</a></div>
<div class="socialGrid">${window.ELChannels.map(([name,icon,color,handle,desc])=>`<article class="tile">
<div class="socialCard" style="--sc:${color}"><span class="socialIcon">${icon}</span><div><div class="eyebrow">Community channel</div><h3>${name}</h3></div></div>
<p>${desc}</p><div class="lineRow"><span>Handle</span>
<b class="handlePreview"><span class="masked" aria-hidden="true">@${handle.slice(0,-5)}</span><span>${handle.slice(-5)}</span></b></div>
<a class="detailBtn" href="comunidade.html?cadastro=1#canais">Sign up to view ↗</a></article>`).join('')}</div></section>`;
const grid=root.querySelector('#portalGrid'),count=root.querySelector('#portalCount'),pages=root.querySelector('#portalPages');
function render(){
  const list=window.ELListings.filter(l=>(l.itemName+' '+l.seller+' '+l.sellerWallet).toLocaleLowerCase('en-US').includes(query));
  if(sort==='asc')list.sort((a,b)=>a.priceET-b.priceET);
  if(sort==='desc')list.sort((a,b)=>b.priceET-a.priceET);
  const total=Math.max(1,Math.ceil(list.length/pageSize));page=Math.min(page,total-1);
  const start=page*pageSize;
  grid.innerHTML=list.length?list.slice(start,start+pageSize).map(card).join(''):'<div class="empty">No listings found.</div>';
  count.textContent=list.length?'Listings '+(start+1)+'–'+Math.min(start+pageSize,list.length)+' of '+list.length.toLocaleString('en-US'):'No listings found';
  pages.innerHTML=`<button class="outline" data-step="-1" ${page===0?'disabled':''}>← Previous</button>
  <span>Page <b>${page+1}</b> of ${total}</span><button class="outline" data-step="1" ${page>=total-1?'disabled':''}>Next →</button>`;
}
root.querySelector('#portalSearch').addEventListener('input',e=>{query=e.target.value.trim().toLocaleLowerCase('en-US');page=0;render()});
root.querySelector('#portalSort').addEventListener('change',e=>{sort=e.target.value;page=0;render()});
pages.addEventListener('click',e=>{
  const b=e.target.closest('[data-step]');if(!b||b.disabled)return;
  page=Math.max(0,page+Number(b.dataset.step));render();grid.scrollIntoView({block:'start',behavior:'smooth'});
});
render();
})();
