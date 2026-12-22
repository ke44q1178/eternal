(function(){
'use strict';
const $=s=>document.querySelector(s),D=window.ELData,V=window.ELVisuals;
const expedition=window.ELExpedition.read(),expSummary=window.ELExpedition.summary(expedition);
const page=document.body.dataset.page;
const pages=[['index','Home'],['gameplay','3D Gameplay'],['marketplace','Marketplace'],['economia','Economy'],['atividade','Activity'],['comunidade','Community'],['downloads','Downloads']];
const profiles=['Aurora','Nexus','Eclipse'];
const params=new URLSearchParams(location.search);
let profile=profiles.includes(params.get('perfil'))?params.get('perfil'):'';
let favorites=new Set();
try{favorites=new Set(JSON.parse(localStorage.getItem('el2027-favorites')||'[]').filter(n=>Number.isInteger(n)&&n>=0&&n<D.items.length))}catch{}
function saveFav(){try{localStorage.setItem('el2027-favorites',JSON.stringify([...favorites]))}catch{}}
const fmt=n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const price=n=>fmt(n)+' ÉT';
const usd=n=>'US$ '+fmt(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function url(p){return p+'.html'+(profile?'?perfil='+encodeURIComponent(profile):'')}
function link(p,t,cls='outline'){return `<a class="${cls}" href="${url(p)}">${t}</a>`}
function playLink(cls='goldBtn'){return `<a class="${cls} playLink" href="${url('downloads')}#plataformas">Play now <span aria-hidden="true">↗</span></a>`}
function downloadBanner(){
  return `<section class="downloadBanner section"><div><div class="eyebrow">Eternal Lands · Game access</div>
  <h2>Ready to enter the realm?</h2><p>Choose your platform in the download center.</p></div>
  ${playLink()}</section>`;
}
const crest='<svg viewBox="0 0 48 52" aria-hidden="true"><path d="m24 2 21 12v24L24 50 3 38V14Z" fill="#12283a" stroke="#e8c17b" stroke-width="2"/><path d="m24 7 14 19-14 19-14-19Z" fill="#58cdbd" stroke="#b5f1dc"/><path d="M24 7v38l-9-19Z" fill="#267c85"/><path d="m10 26 14-6 14 6-14 5Z" fill="#c0f4db" opacity=".75"/></svg>';
function shell(){
  $('#shell').innerHTML=`<header class="siteHeader"><div class="container headerInner">
    <a class="brand" href="${url('index')}">${crest}<span><b>ETERNAL LANDS</b><small>REALM PORTAL</small></span></a>
    <nav class="nav" aria-label="Main navigation">${pages.map(([p,n])=>`<a href="${url(p)}" class="${p===page?'active':''}" ${p===page?'aria-current="page"':''}>${n}</a>`).join('')}</nav>
    <div class="headerActions">${profile?`<a class="accountBtn" href="${url('jogador')}">◈ ${profile}</a>`:'<button class="accountBtn" data-action="profile">◈ Profile</button>'}
    <span class="downloadIndicator" id="downloadIndicator" role="status" aria-label="Download in progress" title="Download in progress" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m-4-4 4 4 4-4M5 16v4h14v-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><i aria-hidden="true"></i></span>
    ${playLink()}</div></div></header>
    <div class="ticker" aria-label="Market prices"><div class="tickerTrack">${ticker()}</div></div>`;
  $('#foot').innerHTML=`<footer class="footer"><div class="container footerInner"><span>Eternal Lands · Realm portal 2027</span>${link('regras','Rules and transparency','')}<span>Explore Aurora, Nexus, and Eclipse</span></div></footer>`;
}
function ticker(){
  const row=D.featured.slice(0,8).map(it=>`<span class="tick"><b>${it.name}</b> · ${price(it.price)} <span class="${it.change>=0?'positive':'negative'}">${it.change>=0?'↗':'↘'} ${fmt(Math.abs(it.change))}%</span></span>`).join('');
  return row+row;
}
function head(k,t,d){return `<div class="pageHead"><div class="eyebrow">${k}</div><h1>${t}</h1><p>${d}</p></div>`}
function section(k,t,d,action=''){return `<div class="sectionHead"><div><div class="eyebrow">${k}</div><h2>${t}</h2><p>${d}</p></div>${action}</div>`}
function spark(n){
  const pts=Array.from({length:18},(_,i)=>[i*5,31-(i/17*18+Math.sin(i*1.7+n)*3+Math.cos(i*.8+n)*2)]);
  return `<svg class="sparkline" viewBox="0 0 85 38" preserveAspectRatio="none" aria-hidden="true"><path d="${pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')}" stroke="#69dfc4" fill="none" stroke-width="2"/></svg>`;
}
function metrics(){return `<div class="metrics">${[
  ['Total market value','3.84','B ÉT','US$ 3.84 B · +6.24%'],
  ['24-hour volume','84.72','M ÉT','US$ 84.72 M'],
  ['Active collectors','1.28','M','In the last 24 hours'],
  ['Active listings',D.inventory.listed.toLocaleString('en-US'),'','All realms']
].map(([l,v,u,s],i)=>`<div class="metric"><div class="metricLabel">${l}</div><div class="metricValue">${v} <small>${u}</small></div><div class="metricSub">${s}</div>${spark(i)}</div>`).join('')}</div>`}
function inventoryStrip(){
  const {listed,total}=D.inventory;
  return `<div class="inventoryStrip"><div><small>Listed items</small><b>${listed.toLocaleString('en-US')}</b></div>
  <span aria-hidden="true">→</span><div><small>Total items in game</small><b>${total.toLocaleString('en-US')}</b></div>
  <span class="inventoryShare">${fmt(listed/total*100)}% listed</span></div>`;
}
function networkRail(){
  return `<div class="networkRail"><div class="rateTile"><div class="eyebrow">Aether · USD</div><div class="ratePair"><span>ÉT</span> 1.00 <i>=</i> <span>$</span> US$ 1.00</div><small>Reference parity</small></div>
  <div class="networkTiles"><div class="eyebrow">Supported networks</div><div class="networkButtons">
  ${D.networks.map(n=>`<button class="netButton ${marketNetwork===n.id&&page==='marketplace'?'active':''}" data-net="${n.id}" style="--net:${n.color}" aria-pressed="${marketNetwork===n.id&&page==='marketplace'}">
  <span class="netIcon"><svg viewBox="0 0 24 24" aria-hidden="true">${n.svg}</svg></span><span><b>${n.name}</b><small>${n.id}</small></span></button>`).join('')}</div></div></div>`;
}
const listings=window.ELListings||[],listingById=new Map(listings.map(l=>[l.id,l]));
const playersById=new Map((window.ELPlayers||[]).map(p=>[p.id,p]));
function playerBadge(listing){
  const p=playersById.get(listing.sellerId);
  return p&&window.ELPortrait?`<div class="sellerIdentity"><span class="sellerPortrait">${window.ELPortrait.render(p)}</span>
  <span><b>${esc(p.name)}</b><small>${p.wallet}</small></span></div>`:'';
}
function announcedDate(value){
  return new Date(value).toLocaleString('en-US',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
}
function itemCard(it,listing){
  if(!listing||typeof listing!=='object')listing=null;
  const h=window.ELMarket.history(it),market=page==='marketplace';
  return `<article class="item" style="--ac:${D.tierColors[it.tier]}"><div class="itemArt" style="--ac:${it.color}">
  <span class="badge" style="--ac:${D.tierColors[it.tier]}">${D.tiers[it.tier]}</span>
  <button class="star ${favorites.has(it.id)?'on':''}" data-fav="${it.id}" aria-label="Add ${it.name} to favorites" aria-pressed="${favorites.has(it.id)}">★</button>${window.ELMarketArt.art(it)}</div>
  <div class="itemBody"><div class="itemCat">${it.cat} · ${it.realm}</div><h3>${it.name}</h3>
  <div class="itemPrice"><b>${fmt(listing?listing.priceET:it.price)} <small>ÉT</small></b><span class="${it.change>=0?'positive':'negative'}">${it.change>=0?'↗':'↘'} ${fmt(Math.abs(it.change))}%</span></div>
  ${listing?`${playerBadge(listing)}<button class="walletHint" data-wallet-listing="${listing.id}">${profile?'View full wallet':'Sign up to view wallet'}</button>
  <div class="listingMeta"><time datetime="${listing.announcedAt}">◷ ${announcedDate(listing.announcedAt)}</time></div>`:market?`<div class="cardHistory"><span>Initial <b>${price(h[0].price)}</b></span>${historyLine(h,it.id,true)}<span>Last sale</span></div>`:''}
  <div class="usd">${usd(listing?listing.priceET:it.price)} · Reference parity</div><button class="detailBtn" ${listing?`data-listing="${listing.id}"`:`data-detail="${it.id}"`}>${listing?'View listing ↗':'Details and offers ↗'}</button></div></article>`;
}
function world(){if($('#world'))V.buildWorld()}
function expeditionShowcase(){
  const art=[D.items.find(i=>i.art==='land'),D.items.find(i=>i.art==='gem'),D.items.find(i=>i.art==='fox')];
  const cards=[
    ['Customize','Choose a cloak for your explorer.','gameplay','Open wardrobe',true],
    ['Explore','Collect crystals throughout the valley.','gameplay','Explore the valley',false],
    ['Make friends','Bond with friendly creatures.','gameplay','Meet creatures',false]
  ];
  return `<section class="section expeditionShowcase">
  ${section('Discover the game','Your first expedition','See what you can explore in Aurora Valley.',link('gameplay','View 3D gameplay →','outline'))}
  <div class="expShowGrid">${cards.map(([t,d,p,cta,ward],i)=>`<article class="expShowCard">
    <div class="itemArt" style="--ac:${art[i].color}">${V.art(art[i])}<span class="badge">Step 0${i+1}</span></div>
    <div class="itemBody"><h3>${t}</h3><p>${d}</p>
    <a class="detailBtn" href="${url(p)}${ward?(profile?'&':'?')+'acao=vestuario':''}">${cta} ↗</a></div></article>`).join('')}</div>
  <div class="expShowFoot"><span>${expSummary.complete?'✓ Expedition complete':'Expedition progress · '+expSummary.steps.filter(Boolean).length+'/3 steps'}</span>
  <b>${expSummary.reward} ÉT · Realm reward</b></div></section>`;
}
function home(){
  $('#app').innerHTML=`<div class="crumb">Eternal Lands / Realm portal</div>
  <section class="hero"><div class="world" id="world" aria-hidden="true"></div><div class="heroCopy">
    <div class="eyebrow">Fantasy MMORPG · Official portal</div><h1>Your world in<br>Eternal Lands.</h1>
    <p>Explore celestial cities, discover creatures, and follow an artifact economy in a fantasy universe.</p>
    <div class="heroActions">${playLink()}${link('gameplay','▶ View 3D gameplay','outline')}</div>
    <div class="heroSimulation">Windows · macOS · Linux &nbsp; | &nbsp; Download available</div>
  </div><span class="sceneLabel">✧ CELESTIAL CITY / AURORA</span></section>
  <div class="releaseStrip"><div><span>◈</span><b>Current version</b><small>1.8.4</small></div>
  <div><span>▦</span><b>Platforms</b><small>Windows · macOS · Linux</small></div>
  <div><span>▶</span><b>Gameplay available</b><small>3D browser experience</small></div></div>
  ${metrics()}${networkRail()}
  ${expeditionShowcase()}
  <section class="section split"><div class="panel"><div class="eyebrow">Global index</div><h2>Market value</h2><div class="chartValue">3.84 B ÉT <span class="positive">↗ +6.24%</span></div><div id="homeChart"></div></div>
  <div class="panel"><div class="eyebrow">Economic overview</div><h2>Connected realms</h2>
  ${[['Aurora','1.62 B'],['Nexus','1.28 B'],['Eclipse','0.94 B']].map(([n,v])=>`<div class="lineRow"><span>${n}</span><b>${v} ÉT</b></div>`).join('')}
  <p>Distribution of global value across the realms.</p><div class="more">${link('economia','Open economy →','outline')}</div></div></section>
  <section class="section">${section('Global catalog','Featured market','A selection from the realm catalog.',link('marketplace','View marketplace →'))}
  ${inventoryStrip()}
  <div class="itemGrid">${D.featured.slice(0,4).map(itemCard).join('')}</div></section>
  <section class="section split"><div class="panel">${section('Realm activity','Recent activity','Latest events from the realm.',link('atividade','View activity →'))}<div class="feed">${feedRows(0,4)}</div></div>
  <div class="panel"><div class="eyebrow">Game client</div><h2>Download center</h2><p>Explore the versions available for each platform.</p><div class="more">${playLink()}</div></div></section>`;
  world();$('#homeChart').innerHTML=chart(6.24);
}
function chart(pct){
  const values=Array.from({length:60},(_,i)=>{const t=i/59;return t+(Math.sin(i*(1.2+pct/90))*.025+Math.sin(i*(.35+pct/200))*.065)*Math.sin(Math.PI*t)});
  const pts=values.map((v,i)=>[10+i*570/59,151-v*127]);
  const d=pts.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ');
  return `<svg class="chart" viewBox="0 0 600 190" preserveAspectRatio="none" role="img" aria-label="Market value history">
  <defs><linearGradient id="chartArea" x2="0" y2="1"><stop stop-color="#69dfc4" stop-opacity=".4"/><stop offset="1" stop-color="#69dfc4" stop-opacity="0"/></linearGradient></defs>
  ${[24,56,88,120,152].map(y=>`<path d="M0 ${y}H590" stroke="#2b3b4d" stroke-dasharray="3 4"/>`).join('')}
  <path d="${d} L580 154 L10 154Z" fill="url(#chartArea)"/><path d="${d}" fill="none" stroke="#69dfc4" stroke-width="2.7" stroke-linejoin="round"/>
  <circle cx="580" cy="24" r="4" fill="#b9ffe9"/><text x="10" y="177" fill="#97a9bd" font-size="11">${pct===6.24?'−24h':'Start of period'}</text><text x="580" y="177" text-anchor="end" fill="#97a9bd" font-size="11">Now</text></svg>`;
}
const events=Array.from({length:80},(_,i)=>({item:D.featured[(i*17+3)%D.featured.length],type:['Sale completed','New listing','Reward distributed','Listing ended'][i%4],minutes:i*3+1}));
function feedRows(start,count){
  return events.slice(start,start+count).map((e,i)=>`<div class="feedRow"><span class="eventIcon">${['↗','＋','✧','−'][(start+i)%4]}</span>
  <div><b>${e.type}</b><small>${e.item.name} · ${e.item.realm} · ${price(e.item.price)}</small></div><time>${e.minutes} min</time></div>`).join('');
}
let marketCat='All',marketQuery='',marketTier='',marketSort='featured',marketPage=0,onlyFav=false;
const marketPageSize=24;
let marketNetwork=D.networks.some(n=>n.id===params.get('rede'))?params.get('rede'):'';
const spotlightIds=[0,144,168,180,204];
let spotlightIndex=0;
const ranges=[['1D',1,'1 day'],['7D',7,'7 days'],['30D',30,'30 days'],['90D',90,'90 days'],['120D',120,'120 days'],['1A',365,'1 year']];
let globalRange='30D',itemRange='30D',trendItem=0,detailReturn=null;
function rangeContent(scope,it,period){
  const days=ranges.find(r=>r[0]===period)[1];
  const points=scope==='global'?window.ELMarket.marketSeries(days):window.ELMarket.series(it,days);
  const vals=points.map(p=>p.value),lo=Math.min(...vals),hi=Math.max(...vals),pad=(hi-lo)*.1||1;
  const pts=vals.map((v,i)=>[8+i*584/(vals.length-1),132-(v-lo+pad)/(hi-lo+2*pad)*118]);
  const path=pts.map(([x,y],i)=>(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ');
  const change=(vals.at(-1)/vals[0]-1)*100,positive=change>=0,color=positive?'#69dfc4':'#f19b9e';
  const display=v=>scope==='global'?fmt(v/1e9)+' B ÉT':price(v);
  const gid=scope+'RangeArea';
  return `<div class="rangeChoices" role="group" aria-label="History period">
  ${ranges.map(([key,n,label])=>`<button data-range="${key}" data-scope="${scope}" aria-pressed="${key===period}">${label}</button>`).join('')}</div>
  <div class="rangeSummary"><b>${display(vals.at(-1))}</b><span class="${positive?'positive':'negative'}">${positive?'↗ +':'↘ '}${fmt(change)}%</span></div>
  <svg class="rangeChart" viewBox="0 0 600 145" preserveAspectRatio="none" role="img" aria-label="${days}-day history">
  <defs><linearGradient id="${gid}" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".3"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
  ${[18,55,92,132].map(y=>`<path d="M0 ${y}H600" stroke="#33465a" stroke-dasharray="3 5"/>`).join('')}
  <path d="${path} L592 140 L8 140Z" fill="url(#${gid})"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>
  </svg><div class="rangeEnds"><span>${period==='1D'?'24 hours ago':days+' days ago'}</span><span>Now</span></div>
  <div class="rangeBounds"><span>Low <b>${display(lo)}</b></span><span>High <b>${display(hi)}</b></span></div>`;
}
function globalTrendPanel(){
  return `<section class="section panel"><div class="eyebrow">Global market cap</div><h2>Global market performance</h2>
  <div id="marketGlobalTrend">${rangeContent('global',null,globalRange)}</div></section>`;
}
function marketSpotlight(){
  const it=D.items[spotlightIds[spotlightIndex]],h=window.ELMarket.history(it);
  return `<div class="spotlightCopy"><div class="spotlightTag"><i class="dot"></i> Featured collection</div>
  <h2>${it.name}</h2><p>${it.cat} · ${D.tiers[it.tier]} · ${it.realm} Realm</p>
  <div class="spotlightPrices"><div><small>First sale</small><b>${price(h[0].price)}</b></div><span>→</span>
  <div><small>Last sale</small><b>${price(it.price)}</b></div></div>
  <div class="spotlightActions"><button class="goldBtn" data-detail="${it.id}">Explore item ↗</button>
  <div class="spotlightNav"><button data-spotlight="-1" aria-label="Previous feature">‹</button><small>${spotlightIndex+1} / ${spotlightIds.length}</small><button data-spotlight="1" aria-label="Next feature">›</button></div></div></div>
  <div class="spotlightArt" style="--ac:${it.color}">${window.ELMarketArt.art(it)}</div>`;
}
function market(){
  $('#app').innerHTML=`<div class="crumb">Portal / Marketplace</div>
  ${head('Global market','Marketplace','Explore artifacts, compare prices, and review each item’s history.')}
  <section class="marketSpotlight" id="marketSpotlight">${marketSpotlight()}</section>
  ${metrics()}${networkRail()}${inventoryStrip()}${globalTrendPanel()}<div class="panel"><div class="sectionHead"><div><div class="eyebrow">Realm catalog</div><h2>Explore items</h2></div>
  <button class="outline" id="favOnly" data-action="favOnly">☆ Favorites</button></div>
  <div class="filters"><input class="search" id="query" type="search" placeholder="Search artifacts…" aria-label="Search artifacts">
  <select id="tier" aria-label="Rarity"><option value="">All rarities</option>${D.tiers.map(t=>`<option>${t}</option>`).join('')}</select>
  <select id="sort" aria-label="Sort order"><option value="featured">Newest</option><option value="oldest">Oldest</option><option value="asc">Lowest price</option><option value="desc">Highest price</option><option value="change">Biggest gain</option></select></div>
  <div id="marketChips" class="chips"></div><div class="muted" id="resultCount"></div></div>
  <div class="section itemGrid" id="marketGrid"></div>
  <div class="marketPagination" id="marketPagination"></div>`;
  renderMarket();
}
function renderMarket(){
  if(!$('#marketGrid'))return;
  let list=listings.filter(l=>(marketCat==='All'||l.category===marketCat)&&(!marketNetwork||l.network===marketNetwork)&&(!marketTier||l.rarity===marketTier)&&(!onlyFav||favorites.has(l.itemId))&&(!marketQuery||(l.itemName+' '+l.category+' '+l.seller+' '+l.sellerWallet+' '+l.id).toLocaleLowerCase('en-US').includes(marketQuery)));
  if(marketSort==='asc')list.sort((a,b)=>a.priceET-b.priceET);
  if(marketSort==='desc')list.sort((a,b)=>b.priceET-a.priceET);
  if(marketSort==='change')list.sort((a,b)=>D.items[b.itemId].change-D.items[a.itemId].change);
  if(marketSort==='oldest')list.reverse();
  const totalPages=Math.max(1,Math.ceil(list.length/marketPageSize));
  marketPage=Math.min(marketPage,totalPages-1);
  const start=marketPage*marketPageSize;
  $('#marketChips').innerHTML=['All',...D.cats.map(c=>c.name)].map(c=>`<button data-cat="${c}" class="filterChip ${c===marketCat?'active':''}" aria-pressed="${c===marketCat}">${c}</button>`).join('');
  $('#resultCount').textContent=list.length?`Listings ${start+1}–${Math.min(start+marketPageSize,list.length)} of ${list.length.toLocaleString('en-US')}`:'No listings found';
  $('#favOnly').textContent=onlyFav?'★ All items':'☆ Favorites';
  $('#favOnly').classList.toggle('active',onlyFav);
  document.querySelectorAll('[data-net]').forEach(b=>{b.classList.toggle('active',b.dataset.net===marketNetwork);b.setAttribute('aria-pressed',String(b.dataset.net===marketNetwork))});
  $('#marketGrid').innerHTML=list.length?list.slice(start,start+marketPageSize).map(l=>itemCard(D.items[l.itemId],l)).join(''):'<div class="empty">No listings found for these filters.</div>';
  $('#marketPagination').innerHTML=`<button class="outline" data-market-step="-1" ${marketPage===0?'disabled':''}>← Previous</button>
  <span>Page <b>${marketPage+1}</b> of ${totalPages}</span><button class="outline" data-market-step="1" ${marketPage>=totalPages-1?'disabled':''}>Next →</button>`;
}
let chartPeriod='1D';
function economy(){
  $('#app').innerHTML=`<div class="crumb">Portal / Economy</div>
  ${head('Economic observatory','Realm economy','Indicators of value, circulation, and distribution across the realms.')}
  ${metrics()}<div class="split"><section class="panel"><div class="sectionHead"><div><div class="eyebrow">Global index</div><h2>Market value</h2></div><div class="period" id="period"></div></div>
  <div class="chartValue">3.84 B ÉT <span id="periodChange" class="positive"></span></div><div id="economyChart"></div><div class="muted">Historical values · ÉT / USD 1:1</div></section>
  <section class="panel"><div class="eyebrow">Distribution</div><h2>Value by realm</h2>
  ${[['Aurora',42.19,'1.62 B'],['Nexus',33.33,'1.28 B'],['Eclipse',24.48,'0.94 B']].map(([n,p,v],i)=>`<div class="lineRow"><span>${n}</span><b>${v} ÉT</b></div><div class="bar"><i style="width:${p}%;background:${['#69dfc4','#91adff','#c29aff'][i]}"></i></div>`).join('')}</section></div>
  <div class="section">${section('Circulation','Issuance and consumption','Activity over the last 24 hours.')}
  <div class="flowGrid">${[['Issuance','1.84 M ÉT','Rewards 1.22 M · Production 0.62 M'],['Consumption','1.79 M ÉT','Fees 0.74 M · Crafting 0.61 M · Lands 0.44 M'],['Net balance','+50 K ÉT','Consumption equals 97.28% of issuance']].map(([n,v,d])=>`<div class="tile"><div class="eyebrow">${n}</div><h3>${v}</h3><p>${d}</p></div>`).join('')}</div></div>
  <div class="section split"><div class="panel"><div class="eyebrow">Reference unit</div><h2>Aether · ÉT</h2><div class="chartValue">1 ÉT <span class="gold">= US$ 1.00</span></div><p>Reference parity used by the realm economy.</p></div>
  <div class="panel"><div class="eyebrow">Methodology</div><h2>How to read the numbers</h2><p>Global value combines item estimates. Volume and listings are separate indicators.</p><div class="more">${link('regras','View methodology →')}</div></div></div>`;
  renderPeriod();
}
function renderPeriod(){
  if(!$('#period'))return;
  const periods={'1D':6.24,'7D':14.8,'30D':32.6,'1A':118.4};
  $('#period').innerHTML=Object.keys(periods).map(p=>`<button data-period="${p}" class="${p===chartPeriod?'active':''}">${p==='1A'?'1Y':p}</button>`).join('');
  $('#periodChange').textContent='↗ +'+fmt(periods[chartPeriod])+'%';
  $('#economyChart').innerHTML=chart(periods[chartPeriod]);
}
let eventFilter='All',eventLimit=16;
function activity(){
  $('#app').innerHTML=`<div class="crumb">Portal / Activity</div>
  ${head('Realm ledger','Market activity','Follow the flow of listings, sales, and rewards.')}
  ${metrics()}<div class="split"><section class="panel"><div class="sectionHead"><div><div class="eyebrow">Market ledger</div><h2>Timeline</h2></div></div>
  <div id="eventChips" class="chips"></div><div class="timelineLabel">Latest activity</div><div id="eventFeed" class="feed timeline"></div>
  <div class="more"><button class="outline" id="moreEvents" data-action="moreEvents">Load earlier events</button></div></section>
  <aside class="panel"><div class="eyebrow">Record sample</div><h2>Activity summary</h2>
  ${['Sale completed','New listing','Reward distributed','Listing ended'].map((t,i)=>{
    const count=events.filter(e=>e.type===t).length;
    return `<div class="lineRow"><span>${t}</span><b>${count}</b></div><div class="bar"><i style="width:${count/events.length*100}%;background:${['#69dfc4','#91adff','#d0a0ff','#e7bf7b'][i]}"></i></div>`;
  }).join('')}<p>Distribution dos ${events.length} eventos carregados.</p>
  <div class="more">${link('regras','View methodology →')}</div></aside></div>`;
  renderEvents();
}
function renderEvents(){
  if(!$('#eventFeed'))return;
  const types=['All','Sale completed','New listing','Reward distributed','Listing ended'];
  $('#eventChips').innerHTML=types.map(t=>`<button class="filterChip ${t===eventFilter?'active':''}" data-event="${t}">${t}</button>`).join('');
  const list=events.filter(e=>eventFilter==='All'||e.type===eventFilter);
  $('#eventFeed').innerHTML=list.slice(0,eventLimit).map((e,i)=>`<div class="feedRow"><span class="eventIcon">${['↗','＋','✧','−'][types.indexOf(e.type)-1]}</span>
  <div><b>${e.type}</b><small>${e.item.name} · ${e.item.realm} · ${price(e.item.price)}</small></div><time>${e.minutes} min ago</time></div>`).join('');
  $('#moreEvents').hidden=eventLimit>=list.length;
}
const socials=window.ELChannels;
const communityEvents=[
  ['Lantern Festival','Meet in Lantern Woods for exploration and group photos.','Saturday · 6 PM','Aurora',144],
  ['Reliquary Fair','A guided tour of artifact collections from the three realms.','Sunday · 4 PM','Nexus',153],
  ['Boreal Expedition','A group journey through the crystal landscapes of the north.','Wednesday · 8 PM','Eclipse',168]
];
const threads=[
  ['Which realm has the most beautiful scenery?','LunaVale','Exploration','The community is comparing the landscapes of Aurora, Nexus, and Eclipse.',128,34],
  ['How to organize an artifact collection','AtlasNexus','Collections','Show how you organize your items by rarity and realm.',94,21],
  ['Lantern Festival photos','BrumaAzul','Gallery','Share your favorite forest scenes from the festival.',76,18],
  ['Getting started in Aurora','Solstice','Guides','A starting point for exploring Aurora’s squares and trails.',61,12],
  ['Creatures you would like to meet','NinaCeleste','Companions','Discuss the most interesting companions in the realm.',52,9]
];
let communityState={joined:[],reacted:[],vote:-1};
try{const saved=JSON.parse(localStorage.getItem('el2027-community')||'null');if(saved)communityState={...communityState,...saved}}catch{}
function saveCommunity(){try{localStorage.setItem('el2027-community',JSON.stringify(communityState))}catch{}}
const votes=['Aurora','Nexus','Eclipse'],voteCounts=[48,31,21];
function community(){
  $('#app').innerHTML=`<div class="crumb">Portal / Community</div>
  <section class="hero communityHero"><div class="world" id="world" aria-hidden="true"></div><div class="heroCopy">
  <div class="eyebrow">Eternal Lands · Community</div><h1>Realm<br>Square.</h1>
  <p>Meet explorers, follow events, and discover conversations from each realm.</p>
  <div class="heroActions"><button class="goldBtn" data-community-event="0">View featured event ↗</button><a class="outline" href="#conversas">Explore conversations ↓</a></div>
  <div class="heroSimulation">Community interactions · Your participation is saved in this browser</div></div>
  <span class="sceneLabel">✧ REALM SQUARE</span></section>
  <div class="communityNumbers">${[['3','Connected realms'],['3','Community events'],[String(threads.length),'Featured conversations']].map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>
  <section class="section">${section('Realm calendar','Upcoming events','Featured community meetups and activities.')}
  <div class="communityEvents">${communityEvents.map(([t,d,date,r,id],i)=>`<article class="eventCard">
  <div class="itemArt" style="--ac:${D.items[id].color}">${window.ELMarketArt.art(D.items[id])}<span class="badge" style="--ac:#ebc47e">${r}</span></div>
  <div class="itemBody"><div class="eyebrow">${date}</div><h3>${t}</h3><p>${d}</p>
  <button class="detailBtn" data-community-event="${i}">${communityState.joined.includes(i)?'✓ Attendance confirmed':'View event ↗'}</button></div></article>`).join('')}</div></section>
  <section class="section communityColumns" id="conversas"><div class="panel"><div class="eyebrow">Realm forum</div><h2>Featured conversations</h2>
  <div class="threadList">${threads.map(([t,a,tag,d,views,replies],i)=>`<button class="threadRow" data-thread="${i}">
  <span class="threadAvatar">${a[0]}</span><span><small>${tag} · ${a}</small><b>${t}</b><em>${views} views · ${replies} replies</em></span><span>↗</span></button>`).join('')}</div></div>
  <aside class="panel"><div class="eyebrow">Community poll</div><h2>Your favorite realm</h2><p>Choose an option to cast your vote.</p>
  <div class="poll">${votes.map((v,i)=>`<button data-vote="${i}" class="pollChoice ${communityState.vote===i?'selected':''}" aria-pressed="${communityState.vote===i}">
  <span><b>${v}</b><strong>${voteCounts[i]+(communityState.vote===i?1:0)} votes</strong></span>
  <i><em style="width:${voteCounts[i]}%"></em></i></button>`).join('')}</div><small class="muted">Community poll</small></aside></section>
  <section class="section" id="canais">${section('Realm channels','Social channels','Handles available to registered players.')}
  ${!profile?'<div class="notice">Sign up in the game to reveal the handles. <button class="outline" data-action="profile">Register profile</button></div>':'<div class="notice">Active profile · '+profile+'</div>'}
  <div class="socialGrid">${socials.map(([n,icon,c,handle,desc],i)=>`<article class="tile">
  <div class="socialCard" style="--sc:${c}"><span class="socialIcon">${icon}</span><div><div class="eyebrow">Community channel</div><h3>${n}</h3></div></div>
  <p>${desc}</p><div class="lineRow"><span>Handle</span><b class="${profile?'':'masked'}">${profile?'@'+handle:'••••••••••••'}</b></div>
  <button class="detailBtn" data-social="${i}">${profile?'View channel':'Access channel'}</button></article>`).join('')}</div>
  <div class="section notice">Find the channels for each platform and join the community conversations.</div></section>`;
  world();
}
function eventModal(i){
  const e=communityEvents[i];if(!e)return;
  const [t,d,date,r,id]=e,joined=communityState.joined.includes(i);
  modal(`<div class="itemArt" style="--ac:${D.items[id].color}">${window.ELMarketArt.art(D.items[id])}</div>
  <div class="dialogBody"><div class="eyebrow">Community event · ${r}</div><h2>${t}</h2><p>${d}</p>
  <div class="lineRow"><span>Time</span><b>${date}</b></div>
  <div class="lineRow"><span>Attendees</span><b>${[248,186,312][i]+Number(joined)}</b></div>
  <button class="goldBtn" data-join="${i}">${joined?'Cancel attendance':'Attend event'}</button></div>`,'communityDialog');
}
function threadModal(i){
  const t=threads[i];if(!t)return;
  const reacted=communityState.reacted.includes(i);
  modal(`<div class="dialogBody"><div class="eyebrow">${t[2]} · Community forum</div><h2>${t[0]}</h2>
  <div class="threadAuthor"><span class="threadAvatar">${t[1][0]}</span><b>${t[1]}</b></div><p>${t[3]}</p>
  <div class="lineRow"><span>Replies</span><b>${t[5]}</b></div>
  <button class="goldBtn" data-react="${i}">${reacted?'♥ Reaction saved':'♡ React to conversation'}</button>
  <small class="muted">Your reaction is saved in this browser.</small></div>`,'communityDialog');
}
const platforms=[
  ['Windows','▦','Version 1.8.4','64-bit',248610],
  ['macOS','◉','Version 1.8.4','Apple Silicon / Intel',86420],
  ['Linux','◇','Version 1.8.4','64-bit',45980]
];
function downloads(){
  $('#app').innerHTML=`<div class="crumb">Portal / Downloads</div>
  <section class="hero downloadHero"><div class="world" id="world" aria-hidden="true"></div><div class="heroCopy">
  <div class="eyebrow">Access center · Eternal Lands</div><h1>Download the game.</h1>
  <p>Choose your platform and get ready to explore the realms of Eternal Lands.</p>
  <a class="goldBtn" href="#plataformas">Choose platform ↓</a>
  <div class="heroSimulation">Version 1.8.4 · Windows, macOS, and Linux</div></div>
  <span class="sceneLabel">✧ ACCESS PORTAL</span></section>
  <div class="releaseStrip"><div><span>◈</span><b>Current version</b><small>1.8.4</small></div>
  <div><span>▦</span><b>Platforms</b><small>Windows · macOS · Linux</small></div>
  <div><span>▶</span><b>Gameplay available</b><small>3D browser experience</small></div></div>
  <section class="section" id="plataformas">${section('01 · Choose your platform','Download center','Select a platform to start the download.')}
  <div class="downloadGrid">${platforms.map(([name,ic,ver,arch,count],i)=>`<article class="tile downloadCard">
  <div class="platform">${ic}</div><div class="eyebrow">Game client</div><h3>${name}</h3>
  <p>${ver} · ${arch}</p><div class="lineRow"><span>Downloads</span><b id="downloadCount${i}">${count.toLocaleString('en-US')}</b></div>
  <div class="bar"><i id="progress${i}" style="width:0%;background:var(--mint)"></i></div><div class="downloadStatus" id="status${i}">Ready to download</div>
  <button class="goldBtn" data-download="${i}">Download now</button>
  <a class="outline launchPreview" id="launchPreview${i}" href="${url('gameplay')}" hidden>▶ Open 3D gameplay</a>
  <small class="downloadStatus">Eternal Lands client · Version 1.8.4</small>
  </article>`).join('')}</div></section>
  <div class="section panel downloadPreview"><div><div class="eyebrow">Instant access</div><h2>Experience the valley in your browser</h2>
  <p>Explore the 3D scene without installing anything.</p></div>${link('gameplay','▶ Open 3D gameplay','outline')}</div>
  <section class="section panel"><div class="eyebrow">Before you begin</div><h2>Version information</h2>
  <div class="lineRow"><span>Version</span><b>Eternal Lands 1.8.4</b></div>
  <div class="lineRow"><span>Systems</span><b>Windows, macOS, and Linux</b></div>
  <div class="lineRow"><span>Available experience</span><b>3D browser gameplay</b></div>
  <p>Choose the client compatible with your system and follow the download progress.</p>
  <div class="more">${link('regras','Rules and transparency →','outline')}</div></section>`;
  world();
}
const downloadTimers=new Map();
const downloadCounts=platforms.map(p=>p[4]);
function setDownloadIndicator(state,i=0){
  const indicator=$('#downloadIndicator');if(!indicator)return;
  indicator.hidden=!state;
  indicator.classList.toggle('complete',state==='complete');
  const label=state==='complete'?platforms[i][0]+' download complete':platforms[i][0]+' download in progress';
  indicator.setAttribute('aria-label',label);indicator.title=label;
}
function windowsDownloadGuide(){
  modal(`<div class="downloadGuide">
  <div class="launcherPreview"><img src="eternal-lands-launcher.png" alt="Eternal Lands launcher featuring Aurora Valley and the Play button">
  <span class="launcherPreviewBadge"><i class="dot"></i> ETERNAL LANDS LAUNCHER</span></div>
  <div class="dialogBody downloadGuideBody"><div class="eyebrow">Windows · Next steps</div>
  <h2>Your adventure is almost ready.</h2>
  <p class="muted">Your download is in progress. While it finishes, here’s how to open the game.</p>
  <ol class="extractSteps">
    <li><span>01</span><div><b>Extract the .ZIP file</b><small>Right-click the downloaded file and choose <strong>Extract All…</strong>.</small></div></li>
    <li><span>02</span><div><b>Open the launcher</b><small>Open the extracted folder and run <strong>EternalLands.exe</strong>.</small></div></li>
    <li><span>03</span><div><b>Create your explorer</b><small>Complete your registration inside the game, then select <strong>Play</strong>.</small></div></li>
  </ol>
  <div class="zipHint"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h7l2 2h9v10H3V7Zm9-3v8m-3-3 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span><b>Eternal-Lands-1.8.4-Windows.zip</b><small>Extract all contents before launching.</small></span></div>
  <button class="goldBtn" data-action="close">Got it · Continue download</button>
  <small class="downloadGuideFoot">Keep this page open to follow your download progress.</small></div></div>`,'downloadGuideDialog');
}
function simulateDownload(i,b,guideDelay=0){
  $('#launchPreview'+i).hidden=true;
  if(downloadTimers.has(i)){clearInterval(downloadTimers.get(i));downloadTimers.delete(i);b.textContent='Download again';$('#status'+i).textContent='Download stopped';setDownloadIndicator('');return}
  let p=0;b.textContent='Cancel download';$('#progress'+i).style.width='0%';$('#status'+i).textContent='Downloading · 0%';setDownloadIndicator('active',i);
  const timer=setInterval(()=>{p=Math.min(100,p+5+Math.floor(Math.random()*8));$('#progress'+i).style.width=p+'%';$('#status'+i).textContent='Downloading · '+p+'%';
    if(p===100){clearInterval(timer);downloadTimers.delete(i);b.textContent='Download again';$('#status'+i).textContent='Download complete';$('#downloadCount'+i).textContent=(++downloadCounts[i]).toLocaleString('en-US');$('#launchPreview'+i).hidden=false;setDownloadIndicator('complete',i);notify('Download complete')}
  },220);downloadTimers.set(i,timer);
  if(i===0){
    if(guideDelay>0)setTimeout(()=>{if(downloadTimers.get(i)===timer)windowsDownloadGuide()},guideDelay);
    else windowsDownloadGuide();
  }
}
function player(){
  if(!profile){
    $('#app').innerHTML=`<div class="crumb">Portal / Player area</div>${head('Realm profile','Player area','Sign up in the game to explore your personal dashboard.')}
    <div class="panel"><h2>Your profile</h2><p>Download the game and complete registration to view your inventory, favorites, and rewards.</p>
    <div class="more"><button class="goldBtn" data-action="profile">Register profile</button></div></div>`;return;
  }
  const inv=D.featured.filter(i=>i.realm===profile).slice(0,4);
  $('#app').innerHTML=`<div class="crumb">Portal / Player area</div>${head('Player profile','Player area','Your personal view as a realm participant.')}
  <div class="panel profileHero"><div class="avatar">${profile[0]}</div><div><div class="eyebrow">Active profile</div><h2>${profile}</h2></div>
  <button class="outline" data-action="logout" style="margin-left:auto">Sign out</button></div>
  <div class="section flowGrid">${[['Expedition reward',expSummary.reward+' ÉT',expSummary.steps.filter(Boolean).length+'/3 steps completed'],['Inventory items','4','Explorer collection'],['Favorites',String(favorites.size),'Items saved in this browser']].map(([k,v,d])=>`<div class="tile"><div class="eyebrow">${k}</div><h3>${v}</h3><p>${d}</p></div>`).join('')}</div>
  <div class="more">${link('gameplay','Continue expedition →','goldBtn')}</div>
  <div class="section">${section('Collection','Inventory','Items associated with your profile.',link('marketplace','Open marketplace →'))}
  <div class="itemGrid">${inv.map(itemCard).join('')}</div></div>
  <div class="section panel"><div class="eyebrow">Personal list</div><h2>Favorites</h2>
  ${favorites.size?`<div class="section itemGrid">${[...favorites].map(i=>itemCard(D.items[i])).join('')}</div>`:'<p>Use an item’s star to add it to your list.</p>'}</div>`;
}
function rules(){
  const entries=[
    ['Project overview','Eternal Lands 2027 brings exploration, economy, and community together in a fantasy universe. Discover the profiles, prices, activities, and channels of each realm.'],
    ['Reference unit','ÉT is the reference unit of the realm economy. The 1 ÉT to US$ 1 relationship makes values easy to read and compare.'],
    ['Global value','The value of 3.84 billion ÉT combines estimates for the items in the universe. Daily volume and listing counts are separate indicators.'],
    ['Supported networks','Explore the networks associated with each item and use marketplace filters to compare artifacts, sellers, and prices.'],
    ['Catalog and activity','The '+D.items.length+' catalog models have price histories, unique characteristics, and listings linked to realm participants.'],
    ['Downloads and profiles','Choose the version compatible with your system and customize your profile to track inventory, favorites, rewards, and channels.']
  ];
  $('#app').innerHTML=`<div class="crumb">Portal / Transparency</div>${head('Documentation','Rules and transparency','Information about the economy, catalog, and realm experience.')}
  <div class="tileGrid">${entries.map(([t,d])=>`<article class="tile"><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>`;
}
let priorFocus=null;
function modal(content,kind=''){
  priorFocus=document.activeElement;
  $('#modalRoot').innerHTML=`<div class="overlay" id="overlay"><div class="dialog ${kind}" role="dialog" aria-modal="true" aria-label="Details window">
  <button class="close" data-action="close" aria-label="Close">×</button>${content}</div></div>`;
  document.body.style.overflow='hidden';$('.dialog .close').focus();
}
function closeModal(){
  $('#modalRoot').innerHTML='';document.body.style.overflow='';
  if(priorFocus?.isConnected)priorFocus.focus();priorFocus=null;
}
function profileModal(){
  window.ELRegistrationModal.open();
}
function historyLine(h,id,small=false){
  const w=small?100:540, height=small?34:154, pad=small?3:12;
  const values=h.map(v=>v.price),lo=Math.min(...values),hi=Math.max(...values);
  const pts=values.map((v,i)=>[pad+i*(w-2*pad)/(values.length-1),height-pad-(v-lo)/(hi-lo||1)*(height-2*pad)]);
  const line=pts.map(([x,y],i)=>(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)).join(' ');
  const gid='priceArea'+id+(small?'s':'l');
  return `<svg class="${small?'cardSpark':'historyChart'}" viewBox="0 0 ${w} ${height}" preserveAspectRatio="none" role="img" aria-label="Sales history">
  <defs><linearGradient id="${gid}" x2="0" y2="1"><stop stop-color="#69dfc4" stop-opacity=".28"/><stop offset="1" stop-color="#69dfc4" stop-opacity="0"/></linearGradient></defs>
  ${small?'':[.25,.5,.75].map(f=>`<path d="M0 ${height*f}H${w}" stroke="#33465a" stroke-dasharray="3 5"/>`).join('')}
  <path d="${line} L${w-pad} ${height} L${pad} ${height}Z" fill="url(#${gid})"/>
  <path d="${line}" fill="none" stroke="#69dfc4" stroke-width="${small?2:2.8}" stroke-linejoin="round"/>
  ${small?'':`<circle cx="${pts.at(-1)[0]}" cy="${pts.at(-1)[1]}" r="4" fill="#b6ffe7"/>`}</svg>`;
}
const marketLinks=`<div class="externalMarkets"><small>External platforms · unlisted items</small>
  <div><a href="https://opensea.io/" target="_blank" rel="noopener noreferrer"><b class="externalIcon oceanIcon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 3v13H4Zm2 4 7 9h-7ZM3 17h19l-4 4H7Z" fill="currentColor"/></svg></b> OpenSea ↗</a>
  <a href="https://magiceden.io/" target="_blank" rel="noopener noreferrer"><b class="externalIcon magicIcon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 19 3-13 6 8 6-8 3 13h-5l-1-6-3 5-3-5-1 6Z" fill="currentColor"/></svg></b> Magic Eden ↗</a></div></div>`;
function detail(id,listing=null){
  const it=D.items[id];if(!it)return;
  detailReturn=listing?{listing:listing.id}:{item:id};trendItem=id;itemRange='30D';
  const net=D.networks.find(n=>n.id===it.network),h=window.ELMarket.history(it);
  const seller=listing?playersById.get(listing.sellerId):null;
  modal(`<div class="itemArt" style="--ac:${it.color}">${window.ELMarketArt.art(it)}</div><div class="dialogBody">
  <div class="eyebrow">${it.cat} · ${D.tiers[it.tier]} · ${net.name}</div><h2>${it.name}</h2>
  ${listing?`<div class="eyebrow">Listed price · ${listing.id}</div>
  <div class="chartValue">${price(listing.priceET)} <span class="usd">${usd(listing.priceET)}</span></div>
  <div class="lineRow"><span>Seller</span><b>${esc(listing.seller)}</b></div>
  ${playerBadge(listing)}
  ${seller?`<div class="walletAccess"><small>Seller wallet</small>
  ${profile?`<code>${window.ELMarket.walletFull(seller)}</code>`:`<b>${seller.wallet}</b>
  <button class="outline" data-action="registerWallet">Sign up to view the full wallet</button>`}</div>`:''}
  <div class="lineRow"><span>Listed on</span><b>${announcedDate(listing.announcedAt)}</b></div>`:
  `<div class="chartValue">${price(it.price)} <span class="usd">${usd(it.price)}</span></div>`}
  <div class="historyPanel"><div class="historyHeading"><b>Item performance</b><span>History</span></div>
  <div id="itemTrend">${rangeContent('item',it,itemRange)}</div>
  <div class="historyEnds"><span>First sale <b>${price(h[0].price)}</b></span><span>Last sale <b>${price(h.at(-1).price)}</b></span></div></div>
  <div class="lineRow"><span>Realm</span><b>${it.realm}</b></div><div class="lineRow"><span>24-hour change</span><b class="${it.change>=0?'positive':'negative'}">${fmt(it.change)}%</b></div>
  <div class="eyebrow" style="margin-top:12px">Other listings for this item</div>
  ${listings.filter(l=>l.itemId===id&&l.id!==listing?.id).slice(0,3).map(l=>`<button class="relatedListing" data-listing="${l.id}"><span>${esc(l.seller)}</span><b>${price(l.priceET)} ↗</b></button>`).join('')||'<p class="muted">No other listings on this page.</p>'}
  <button class="goldBtn" data-fav="${id}" data-modal-fav="true">${favorites.has(id)?'Remove from favorites':'Save to favorites'}</button>
  <div class="salesHistory"><h3>Previous transactions</h3><div class="tableWrap"><table><thead><tr><th>When</th><th>Price</th><th>From</th><th>To</th></tr></thead><tbody>
  ${h.slice().reverse().map(v=>`<tr><td>${v.hours?v.hours+'h ago':v.days+' day'+(v.days===1?'':'s')+' ago'}</td><td>${price(v.price)}</td><td>${v.seller}</td><td>${v.buyer}</td></tr>`).join('')}
  </tbody></table></div><small>Sales history and participant wallets</small></div>
  ${marketLinks}</div>`,'marketDialog');
}
function social(i){
  if(!profile){profileModal();return}
  const s=socials[i];if(!s)return;
  modal(`<div class="dialogBody"><div class="eyebrow">Community channel</div><h2>${s[0]}</h2><p class="muted">${s[4]}</p>
  <div class="lineRow"><span>Handle</span><b>@${s[3]}</b></div><div class="notice">Follow news and conversations from this channel.</div>
  <button class="goldBtn" data-action="close">Close</button></div>`);
}
let toastTimer;
function notify(t){$('#toast').textContent=t;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,2200)}
document.addEventListener('click',e=>{
  if(e.target.id==='overlay'){closeModal();return}
  const b=e.target.closest('button');if(!b)return;
  const a=b.dataset.action;
  if(a==='profile')profileModal();
  if(a==='registerWallet')profileModal(true);
  if(a==='close')closeModal();
  if(a==='enterProfile'){
    profile=$('#profileChoice').value;
    const resume=page==='marketplace'&&detailReturn?(detailReturn.listing?'&anuncio='+encodeURIComponent(detailReturn.listing):'&item='+detailReturn.item):'';
    location.href=url(page)+resume+(page==='comunidade'?'#canais':'');
  }
  if(a==='logout'){profile='';location.href=url(page)}
  if(a==='favOnly'){onlyFav=!onlyFav;marketPage=0;renderMarket()}
  if(a==='moreEvents'){eventLimit+=16;renderEvents()}
  if(b.dataset.cat){marketCat=b.dataset.cat;marketPage=0;renderMarket()}
  if(b.dataset.net){
    if(page!=='marketplace'){location.href=url('marketplace')+(profile?'&':'?')+'rede='+b.dataset.net;return}
    marketNetwork=marketNetwork===b.dataset.net?'':b.dataset.net;marketPage=0;renderMarket();
  }
  if(b.dataset.period){chartPeriod=b.dataset.period;renderPeriod()}
  if(b.dataset.range&&b.dataset.scope){
    if(b.dataset.scope==='global'){
      globalRange=b.dataset.range;$('#marketGlobalTrend').innerHTML=rangeContent('global',null,globalRange);
    }else{
      itemRange=b.dataset.range;$('#itemTrend').innerHTML=rangeContent('item',D.items[trendItem],itemRange);
    }
    const root=b.dataset.scope==='global'?'#marketGlobalTrend':'#itemTrend';
    $(root+' [data-range="'+b.dataset.range+'"]').focus();
  }
  if(b.dataset.spotlight!==undefined){
    spotlightIndex=(spotlightIndex+Number(b.dataset.spotlight)+spotlightIds.length)%spotlightIds.length;
    $('#marketSpotlight').innerHTML=marketSpotlight();
    $('#marketSpotlight [data-spotlight="'+b.dataset.spotlight+'"]').focus();
  }
  if(b.dataset.event){eventFilter=b.dataset.event;eventLimit=16;renderEvents()}
  if(b.dataset.detail!==undefined)detail(Number(b.dataset.detail));
  if(b.dataset.walletListing!==undefined){
    const l=listingById.get(b.dataset.walletListing);
    if(l){detailReturn={listing:l.id};if(profile)detail(l.itemId,l);else profileModal(true)}
  }
  if(b.dataset.listing!==undefined){
    const l=listingById.get(b.dataset.listing);
    if(l){if($('#overlay'))closeModal();detail(l.itemId,l)}
  }
  if(b.dataset.marketStep!==undefined){
    marketPage=Math.max(0,marketPage+Number(b.dataset.marketStep));renderMarket();
    $('#marketGrid').scrollIntoView({block:'start',behavior:'smooth'});
  }
  if(b.dataset.social!==undefined)social(Number(b.dataset.social));
  if(b.dataset.communityEvent!==undefined)eventModal(Number(b.dataset.communityEvent));
  if(b.dataset.thread!==undefined)threadModal(Number(b.dataset.thread));
  if(b.dataset.join!==undefined){
    const i=Number(b.dataset.join);
    communityState.joined=communityState.joined.includes(i)?communityState.joined.filter(n=>n!==i):[...communityState.joined,i];
    saveCommunity();closeModal();community();eventModal(i);
  }
  if(b.dataset.react!==undefined){
    const i=Number(b.dataset.react);
    communityState.reacted=communityState.reacted.includes(i)?communityState.reacted.filter(n=>n!==i):[...communityState.reacted,i];
    saveCommunity();closeModal();community();threadModal(i);
  }
  if(b.dataset.vote!==undefined){
    communityState.vote=Number(b.dataset.vote);saveCommunity();community();notify('Vote saved in this browser');
  }
  if(b.dataset.download!==undefined)simulateDownload(Number(b.dataset.download),b);
  if(b.dataset.fav!==undefined){
    const id=Number(b.dataset.fav);if(favorites.has(id)){favorites.delete(id);notify('Removed from favorites')}else{favorites.add(id);notify('Saved to favorites')}
    saveFav();
    if(b.dataset.modalFav)b.textContent=favorites.has(id)?'Remove from favorites':'Save to favorites';
    else if(page==='marketplace')renderMarket();
    else {b.classList.toggle('on',favorites.has(id));b.setAttribute('aria-pressed',String(favorites.has(id)))}
  }
});
document.addEventListener('keydown',e=>{
  if(!$('#overlay'))return;
  if(e.key==='Escape'){closeModal();return}
  if(e.key==='Tab'){
    const focusable=[...document.querySelectorAll('.dialog button,.dialog select,.dialog input,.dialog a[href]')];
    if(!focusable.length)return;
    if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1).focus()}
    else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0].focus()}
  }
});
shell();
const routes={index:home,marketplace:market,economia:economy,atividade:activity,comunidade:community,downloads,jogador:player,regras:rules};
(routes[page]||home)();
if(page==='downloads'&&params.get('autoDownload')==='windows'){
  const windowsButton=$('[data-download="0"]');if(windowsButton)simulateDownload(0,windowsButton,1500);
}
if(page==='comunidade'&&params.get('cadastro')==='1'&&!profile)profileModal(true);
if(page==='marketplace'&&listingById.has(params.get('anuncio'))){
  const l=listingById.get(params.get('anuncio'));detail(l.itemId,l);
}else if(page==='marketplace'&&params.has('item')&&D.items[Number(params.get('item'))])detail(Number(params.get('item')));
if(page!=='downloads')$('#app').insertAdjacentHTML('beforeend',downloadBanner());
if(page==='marketplace'){
  $('#query').addEventListener('input',e=>{marketQuery=e.target.value.trim().toLocaleLowerCase('en-US');marketPage=0;renderMarket()});
  $('#tier').addEventListener('change',e=>{marketTier=e.target.value;marketPage=0;renderMarket()});
  $('#sort').addEventListener('change',e=>{marketSort=e.target.value;marketPage=0;renderMarket()});
}
})();
