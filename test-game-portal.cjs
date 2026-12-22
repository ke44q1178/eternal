const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const nodes=new Map();
function node(s){
  if(!nodes.has(s))nodes.set(s,{innerHTML:'',textContent:'',handlers:{},
    querySelector:node,addEventListener(n,f){this.handlers[n]=f},scrollIntoView(){}});
  return nodes.get(s);
}
const ctx={window:{},document:{querySelector:node}};
vm.createContext(ctx);
for(const f of ['data.js','market-data.js','market-art.js','players.js','player-portraits.js','listings.js','channels.js','game-portal.js'])
  vm.runInContext(fs.readFileSync(__dirname+'/assets/'+f,'utf8'),ctx,{filename:f});
assert.ok(node('#gameEconomy').innerHTML.includes('Featured economy'));
assert.ok(node('#gameEconomy').innerHTML.includes('Reference parity'));
assert.ok(node('#gamePortal').innerHTML.includes('Social channels'));
assert.ok(node('#gamePortal').innerHTML.includes('handlePreview'));
assert.ok(node('#gamePortal').innerHTML.includes('Sign up to view'));
assert.ok(node('#gamePortal').innerHTML.indexOf('Social channels')>node('#gamePortal').innerHTML.indexOf('Marketplace'));
assert.ok(node('#portalGrid').innerHTML.includes('sellerPortrait'));
assert.ok(node('#portalGrid').innerHTML.includes('marketplace.html?anuncio='));
assert.ok(node('#portalCount').textContent.includes('3,346'));
assert.ok(node('#gamePortal').innerHTML.includes('234,578'));
node('#portalSearch').handlers.input({target:{value:ctx.window.ELPlayers[0].name}});
assert.ok(node('#portalGrid').innerHTML.includes(ctx.window.ELPlayers[0].name));
const html=fs.readFileSync(__dirname+'/gameplay.html','utf8');
assert.ok(html.indexOf('id="gameEconomy"')<html.indexOf('id="stage"'));
assert.ok(!html.includes('Sobre a cena'));
assert.ok(!html.includes('Recording exports'));
for(const p of ['index','gameplay','marketplace','economia','atividade','comunidade','downloads'])
  assert.ok(html.includes('href="'+p+'.html"'));
console.log('OK: gameplay navigation, metrics, and marketplace verified.');
