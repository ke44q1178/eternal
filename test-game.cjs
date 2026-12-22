const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(path.join(__dirname,'assets',f),'utf8');
const ctx={window:{},Float32Array,Math,Map};vm.createContext(ctx);
for(const f of ['game-world.js','gameplay.js'])new vm.Script(read(f),{filename:f});
vm.runInContext(read('game-world.js'),ctx);
const w=ctx.window.ELWorld;
for(let i=0;i<100;i++){const p=w.route(i/100);assert.ok(p.every(Number.isFinite));assert.ok(Number.isFinite(w.height(...p)))}
const avatar=w.avatar(0,w.height(0,50)+.07,50,0,1,1);
assert.equal(avatar.length%30,0);assert.ok(avatar.every(Number.isFinite));
const mesh=w.makeWorld();assert.equal(mesh.length%30,0);assert.ok(mesh.length>1000000);
assert.ok(mesh.every(Number.isFinite));
assert.equal(w.canMove(0,-61,0,-60),false);
assert.equal(w.canMove(w.riverX(20),20,w.riverX(20)+.1,20),false);
assert.ok(w.walkHeight(w.riverX(-9),-9)>=2.2);
console.log('OK: 3D scene and avatar generated, '+(mesh.length/30).toLocaleString('en-US')+' triangles.');
