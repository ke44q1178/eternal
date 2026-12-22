(function(){
'use strict';
const key='el2027-expedition-v1';
let fallback={outfit:null,crystals:[],bonds:[]};
function clean(v){
  v=v&&typeof v==='object'?v:{};
  const ids=(a,allowed)=>Array.isArray(a)?[...new Set(a.filter(n=>allowed.includes(n)))]:[];
  return {outfit:[0,1,2].includes(v.outfit)?v.outfit:null,
    crystals:ids(v.crystals,[0,1,2,3]),bonds:ids(v.bonds,[6,7,8])};
}
function read(){try{const raw=localStorage.getItem(key);if(raw)fallback=clean(JSON.parse(raw))}catch{}return clean(fallback)}
function save(v){fallback=clean(v);try{localStorage.setItem(key,JSON.stringify(fallback))}catch{}return clean(fallback)}
function summary(v){
  v=clean(v);const steps=[v.outfit!==null,v.crystals.length>0,v.bonds.length>0];
  return {steps,complete:steps.every(Boolean),reward:v.crystals.length*10+v.bonds.length*25+(steps.every(Boolean)?50:0)};
}
window.ELExpedition={read,save,summary};
})();
