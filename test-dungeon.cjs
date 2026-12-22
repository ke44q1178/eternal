const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ctx={window:{},Math,Float32Array,Map,Set};vm.createContext(ctx);
for(const f of ['game-world.js','dungeon-scene.js'])
  vm.runInContext(fs.readFileSync(__dirname+'/assets/'+f,'utf8'),ctx,{filename:f});
const d=ctx.window.ELDungeon,scene=d.build(),a=d.creatures(0),b=d.creatures(2);
assert.ok(scene.length>100000&&scene.length%30===0);
assert.ok(a.length>1000&&a.length%30===0&&b.length===a.length);
assert.ok(scene.every(Number.isFinite)&&a.every(Number.isFinite)&&b.every(Number.isFinite));
assert.notDeepEqual(a,b);assert.equal(d.shots.length,3);
for(let i=0;i<3;i++){
  const shot=d.camera(i,.5);assert.equal(shot.eye.length,3);assert.ok(shot.target.every(Number.isFinite));
}
console.log('OK: três cenas, geometria da masmorra e criaturas animadas verificadas.');
