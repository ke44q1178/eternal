const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'assets',f),'utf8');
let draws=0,nextFrame;
const gl=new Proxy({}, {get(t,k){
  if(k==='drawArrays')return ()=>draws++;
  if(k==='getShaderParameter'||k==='getProgramParameter')return ()=>true;
  if(k==='getAttribLocation')return ()=>0;
  if(k.startsWith('create')||k==='getUniformLocation')return ()=>({});
  if(k===k.toUpperCase())return 1;
  return ()=>{};
}});
const ctx2=new Proxy({}, {get:(t,k)=>t[k]||(()=>{}),set:(t,k,v)=>(t[k]=v,true)});
class Element{
  constructor(id){this.id=id;this.style={};this.dataset={};this.clientWidth=800;this.clientHeight=410;this.width=0;this.height=0;this.classList={toggle(){}}}
  getContext(type){return type==='webgl'?gl:ctx2}
  addEventListener(){} focus(){} setAttribute(){} showModal(){this.open=true} close(){this.open=false}
}
const els=new Map(),get=s=>{if(!els.has(s))els.set(s,new Element(s));return els.get(s)};
const outfits=[0,1,2].map(i=>{const b=new Element('outfit'+i);b.dataset.outfit=String(i);return b});
const handlers={};
const document={querySelector:get,querySelectorAll:s=>s==='[data-outfit]'?outfits:[],createElement:()=>new Element('canvas'),addEventListener:(n,f)=>handlers[n]=f,body:{style:{}}};
const ctx={window:{addEventListener(){}},document,Float32Array,Math,Map,Set,devicePixelRatio:1,
  location:{search:''},URLSearchParams,localStorage:{getItem:()=>null,setItem(){}},
  requestAnimationFrame:f=>{nextFrame=f},setTimeout:()=>1,clearTimeout(){}};
vm.createContext(ctx);
vm.runInContext(read('game-world.js'),ctx);
vm.runInContext(read('expedition.js'),ctx);
vm.runInContext(read('gameplay.js'),ctx);
assert.equal(typeof nextFrame,'function');
nextFrame(16);assert.equal(draws,3);
get('#controlBtn').onclick();nextFrame(32);assert.equal(draws,6);
assert.equal(get('#modeText').textContent,'Free exploration');
get('#resetBtn').onclick();nextFrame(48);assert.equal(draws,9);
get('#wardrobeBtn').onclick();assert.equal(get('#wardrobeDialog').open,true);
outfits[1].onclick();get('#equipBtn').onclick();
assert.equal(ctx.window.ELExpedition.read().outfit,1);
ctx.window.ELWorld.avatar=()=>new Float32Array(0);
let found=false;
for(let i=1;i<180;i++){
  nextFrame(48+i*50);
  if(String(get('#interactionText').textContent).includes('Form bond')){
    handlers.keydown({key:'e',repeat:false,preventDefault(){}});found=true;break;
  }
}
assert.ok(found,'Creature not found during tour');
assert.equal(ctx.window.ELExpedition.read().bonds.length,1);
assert.equal(get('#rewardValue').textContent,'25 ÉT');
console.log('OK: frames, controls, wardrobe, bonds, and rewards tested with simulated WebGL.');
