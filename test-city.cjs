const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={window:{},Math,Float32Array,Map,Set};vm.createContext(ctx);
for(const f of ['game-world.js','city-scene.js'])
  vm.runInContext(fs.readFileSync(__dirname+'/assets/'+f,'utf8'),ctx,{filename:f});
const city=ctx.window.ELCity,mesh=city.build(),early=city.actors(80,2,0),late=city.actors(95,2,1);
assert.equal(city.shots.length,3);
for(const m of [mesh,city.crowd(false),city.crowd(true),early,late])assert.ok(m.length>1000&&m.length%30===0&&m.every(Number.isFinite));
assert.notDeepEqual(early,late);
for(let i=0;i<3;i++)assert.ok(city.camera(i,.5).eye.every(Number.isFinite));
console.log('OK: cidade, habitantes, criaturas e montagem da armadura verificados.');
