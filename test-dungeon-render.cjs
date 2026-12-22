const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let frame,draws=0;
const gl=new Proxy({}, {get(_,k){
  if(k==='drawArrays')return ()=>draws++;
  if(k==='getShaderParameter'||k==='getProgramParameter')return ()=>true;
  if(k==='getAttribLocation')return ()=>0;
  if(k.startsWith('create')||k==='getUniformLocation')return ()=>({});
  if(k===k.toUpperCase())return 1;
  return ()=>{};
}});
const context2=new Proxy({}, {get:()=>()=>{},set:()=>true});
class Element{
  constructor(){this.style={};this.dataset={};this.clientWidth=800;this.clientHeight=410;this.classList={toggle(){}}}
  getContext(type){return type==='webgl'?gl:context2}
  addEventListener(){} setAttribute(){} focus(){}
}
const nodes=new Map(),get=s=>{if(!nodes.has(s))nodes.set(s,new Element());return nodes.get(s)};
const chapters=Array.from({length:9},(_,i)=>{const b=new Element();b.dataset.chapter=String(i);return b});
const document={querySelector:get,querySelectorAll:s=>s==='[data-chapter]'?chapters:[],createElement:()=>new Element(),addEventListener(){},body:{style:{}}};
const ctx={window:{addEventListener(){}},document,Float32Array,Math,Map,Set,devicePixelRatio:1,
  location:{search:''},URLSearchParams,localStorage:{getItem:()=>null,setItem(){}},
  requestAnimationFrame:f=>frame=f,setTimeout:()=>1,clearTimeout(){}};
vm.createContext(ctx);
for(const f of ['game-world.js','dungeon-scene.js','city-scene.js','boss-scene.js','expedition.js','gameplay.js'])
  vm.runInContext(fs.readFileSync(__dirname+'/assets/'+f,'utf8'),ctx,{filename:f});
assert.equal(get('#dungeonHUD').hidden,false);
frame(16);assert.equal(draws,4);assert.equal(get('#dungeonName').textContent,'The Convergence Dragon');
get('#dungeonPause').onclick();frame(32);assert.equal(draws,8);assert.equal(get('#dungeonName').textContent,'The Convergence Dragon');
chapters[0].onclick();frame(48);assert.equal(draws,11);assert.equal(get('#dungeonName').textContent,'Gallery of Tides');
chapters[5].onclick();frame(64);assert.equal(draws,15);assert.equal(get('#dungeonName').textContent,'Armor equipment');
get('#dungeonToggle').onclick();assert.equal(get('#dungeonHUD').hidden,true);
frame(80);assert.equal(draws,18);
console.log('OK: renderização da masmorra, pausa e retorno à exploração testados com WebGL simulado.');
