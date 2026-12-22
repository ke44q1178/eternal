const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class Element{
  constructor(dataset={}){this.dataset=dataset;this.style={};this.attrs={};this.handlers={};this.textContent='';this.innerHTML=''}
  setAttribute(k,v){this.attrs[k]=v}
  addEventListener(k,f){this.handlers[k]=f}
  insertAdjacentHTML(_,html){this.innerHTML+=html}
}
const track=new Element(),pause=new Element(),value=new Element({liveValue:'0'}),sub=new Element({liveSub:'0'});
const index=new Element(),pct=new Element(),line=new Element(),area=new Element();
const nodes={'#liveTickerTrack':track,'#livePause':pause,'[data-live-index]':index,'[data-live-change]':pct,'[data-live-line]':line,'[data-live-area]':area};
let interval,raf;
const document={hidden:false,querySelector:s=>nodes[s]||null,
  querySelectorAll:s=>s==='[data-live-value]'?[value]:s==='[data-live-sub]'?[sub]:[],addEventListener(){}};
const ctx={window:{ELData:{networks:[{id:'ETH',color:'#abc',svg:'<path/>'}]},
  ELListings:[{id:'EL-L1',network:'ETH',sellerWallet:'EL-ABCD…1234',priceET:42}]},
  document,Math,setInterval:f=>interval=f,requestAnimationFrame:f=>{raf=f;return 1},cancelAnimationFrame(){}};
vm.runInNewContext(fs.readFileSync(__dirname+'/assets/market-live.js','utf8'),ctx);
assert.ok(track.innerHTML.includes('…1234'));assert.ok(track.innerHTML.includes('42.00 ÉT'));
interval();assert.ok(value.textContent.includes('B ÉT'));assert.ok(line.attrs.d);
raf(16);assert.ok(track.style.transform.includes('translate3d'));
pause.handlers.click();const old=value.textContent;interval();assert.equal(value.textContent,old);
assert.equal(pause.attrs['aria-pressed'],'true');pause.handlers.click();assert.equal(pause.attrs['aria-pressed'],'false');
console.log('OK: metrics, transactions, and pause verified.');
