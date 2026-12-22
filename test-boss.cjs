const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={window:{},Math,Float32Array,Map,Set};vm.createContext(ctx);
for(const f of ['game-world.js','boss-scene.js'])vm.runInContext(fs.readFileSync(__dirname+'/assets/'+f,'utf8'),ctx,{filename:f});
const boss=ctx.window.ELBoss,arena=boss.build(),dragons=boss.dragonMesh();
assert.equal(boss.shots.length,3);
for(const m of [arena,dragons,...[0,1,2].map(i=>boss.actors(2,i,.4))])
  assert.ok(m.length>1000&&m.length%30===0&&m.every(Number.isFinite));
assert.ok(dragons.some((v,i)=>i%10===9&&v>1.3));
assert.notDeepEqual(boss.actors(1,1,.1),boss.actors(2,1,.5));
for(let i=0;i<3;i++)assert.ok(boss.camera(i,.5).eye.every(Number.isFinite));
console.log('OK: arena, dragões, herói e efeitos das três cenas verificados.');
