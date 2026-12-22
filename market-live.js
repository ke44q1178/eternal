(function(){
'use strict';
const track=document.querySelector('#liveTickerTrack'),pause=document.querySelector('#livePause');
if(!track||!pause||!window.ELListings?.length)return;
const networks=new Map(window.ELData.networks.map(n=>[n.id,n]));
const listings=window.ELListings,byId=new Map(listings.map(l=>[l.id,l]));
const fmt=(n,d=2)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
let paused=!!reduced,offset=0,last=0,frame=0;
const state={cap:3840,volume:84.72,collectors:1280000,offers:listings.length};
const history=Array.from({length:48},(_,i)=>3840/(1.0624)+(3840-3840/1.0624)*i/47+Math.sin(i*1.7)*2);
history[47]=state.cap;
function bounded(value,base,step,range){
  return Math.max(base-range,Math.min(base+range,value+(Math.random()-.5)*step+(base-value)*.025));
}
function transaction(){
  const l=listings[Math.floor(Math.random()*listings.length)],net=networks.get(l.network);
  const suffix=l.sellerWallet.split('…').at(-1);
  return `<span class="liveTrade" style="--trade:${net.color}">
    <span class="liveTradeIcon"><svg viewBox="0 0 24 24" aria-hidden="true">${net.svg}</svg></span>
    <b>${net.id}</b><strong>${fmt(l.priceET)} ÉT</strong><span class="liveWallet">…${suffix}</span></span>`;
}
track.innerHTML=Array.from({length:24},transaction).join('');
function updateMetrics(){
  state.cap=bounded(state.cap,3840,1.25,12);
  state.volume=bounded(state.volume,84.72,.045,.65);
  state.collectors=Math.round(bounded(state.collectors,1280000,330,4500));
  const change=(state.cap/(3840/1.0624)-1)*100,cap=fmt(state.cap/1000,3);
  const values=[cap+' B ÉT',fmt(state.volume)+' M ÉT',state.collectors.toLocaleString('en-US'),state.offers.toLocaleString('en-US')];
  const subs=['US$ '+cap+' B · +'+fmt(change)+'%','US$ '+fmt(state.volume)+' M','In the last 24 hours','All realms'];
  document.querySelectorAll('[data-live-value]').forEach(el=>el.textContent=values[Number(el.dataset.liveValue)]);
  document.querySelectorAll('[data-live-sub]').forEach(el=>el.textContent=subs[Number(el.dataset.liveSub)]);
  const index=document.querySelector('[data-live-index]'),pct=document.querySelector('[data-live-change]');
  if(index)index.textContent=cap+' B ÉT';
  if(pct)pct.textContent='↗ +'+fmt(change)+'%';
  history.shift();history.push(state.cap);
  const lo=Math.min(...history)-2,hi=Math.max(...history)+2;
  const d=history.map((v,i)=>(i?'L':'M')+(i*500/47).toFixed(1)+' '+(88-(v-lo)/(hi-lo)*80).toFixed(1)).join(' ');
  const line=document.querySelector('[data-live-line]'),area=document.querySelector('[data-live-area]');
  if(line)line.setAttribute('d',d);
  if(area)area.setAttribute('d',d+' L500 95 L0 95 Z');
}
function updateListings(){
  const prices=[...document.querySelectorAll('[data-live-listing-price]')];
  if(!prices.length)return;
  const dollars=new Map([...document.querySelectorAll('[data-live-listing-usd]')].map(el=>[el.dataset.liveListingUsd,el]));
  for(let i=0;i<Math.min(3,prices.length);i++){
    const el=prices[Math.floor(Math.random()*prices.length)],l=byId.get(el.dataset.liveListingPrice);
    if(!l)continue;
    l.priceET=Math.max(.01,Math.round(l.priceET*(1+(Math.random()-.5)*.002)*100)/100);
    el.textContent=fmt(l.priceET);
    const usd=dollars.get(l.id);if(usd)usd.textContent='US$ '+fmt(l.priceET);
  }
}
function animate(now){
  frame=0;if(paused||document.hidden)return;
  const dt=last?Math.min(50,now-last):0;last=now;offset+=dt*.045;
  while(track.firstElementChild&&track.firstElementChild.offsetWidth>0&&offset>=track.firstElementChild.offsetWidth){
    offset-=track.firstElementChild.offsetWidth;
    track.firstElementChild.remove();track.insertAdjacentHTML('beforeend',transaction());
  }
  track.style.transform='translate3d('+(-offset)+'px,0,0)';
  frame=requestAnimationFrame(animate);
}
function sync(){
  pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-pressed',String(paused));
  pause.setAttribute('aria-label',paused?'Resume updates':'Pause updates');
  last=0;
  if(frame){cancelAnimationFrame(frame);frame=0}
  if(!paused&&!document.hidden)frame=requestAnimationFrame(animate);
}
pause.addEventListener('click',()=>{paused=!paused;sync()});
document.addEventListener('visibilitychange',sync);
setInterval(()=>{if(!paused&&!document.hidden){updateMetrics();updateListings()}},2400);
sync();
})();
