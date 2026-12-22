const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class Element {
  constructor(){this.handlers={};this.attrs={};this.dataset={};this.hidden=false;this.open=false}
  addEventListener(n,f){this.handlers[n]=f}
  setAttribute(n,v){this.attrs[n]=v}
  click(){this.handlers.click?.()}
  focus(){}
  showModal(){this.open=true}
  close(){this.open=false}
}
const nodes=new Map(),get=s=>{if(!nodes.has(s))nodes.set(s,new Element());return nodes.get(s)};
const buttons=['Solana','BNB Chain','Ethereum'].map(n=>{const b=new Element();b.dataset.rewardNetwork=n;return b});
get('#rewardDemo').querySelectorAll=()=>buttons;
get('#rewardCollect').disabled=true;get('#rewardStepTwo').hidden=true;
let ready;const timers=[];
let registrationCalls=0;
const ctx={document:{body:{dataset:{page:'downloads'}},querySelector:get,readyState:'loading',addEventListener:(_,f)=>ready=f},
  window:{ELRegistrationModal:{open(){registrationCalls++}}},setTimeout:(f,t)=>timers.push({f,t})};
vm.createContext(ctx);
const source=fs.readFileSync(__dirname+'/assets/reward-demo.js','utf8');
vm.runInContext(source,ctx);
assert.equal(timers.length,0);ready();
assert.equal(timers[0].t,7000);timers.shift().f();
assert.equal(get('#rewardDemo').open,true);
buttons[1].click();assert.equal(get('#rewardCollect').disabled,false);
get('#rewardRefuse').click();
assert.equal(get('#rewardDemo').open,false);assert.equal(get('#rewardDecline').open,true);
assert.equal(timers.length,0);
get('#rewardNotNow').click();
assert.equal(get('#rewardDecline').open,false);
assert.equal(timers[0].t,12000);timers.shift().f();
assert.equal(get('#rewardDemo').open,true);
assert.equal(get('#rewardCollect').disabled,true);
buttons[1].click();get('#rewardCollect').click();
assert.equal(get('#rewardDemo').open,false);
assert.equal(registrationCalls,1);
assert.equal(get('#rewardStepOne').hidden,false);assert.equal(get('#rewardStepTwo').hidden,true);
assert.equal(timers.length,0);
for(const page of ['index','marketplace','economia','atividade','comunidade','jogador','regras','gameplay']){
  let scheduled=false;const otherTimers=[];
  const otherCtx={document:{body:{dataset:{page}},querySelector:get,readyState:'loading',addEventListener(){scheduled=true}},
    window:{ELRegistrationModal:{open(){}}},setTimeout:(f,t)=>otherTimers.push({f,t})};
  vm.createContext(otherCtx);
  vm.runInContext(source,otherCtx);
  assert.equal(scheduled,false,page+' nao deve agendar a recompensa');
  assert.equal(otherTimers.length,0,page+' nao deve exibir a recompensa');
}
for(const file of fs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){
  const html=fs.readFileSync(__dirname+'/'+file,'utf8');
  assert.ok(html.includes('assets/reward-demo.css'),file);
  assert.ok(html.indexOf('assets/reward-template.js')>=0,file);
  assert.ok(html.indexOf('assets/reward-template.js')<html.indexOf('assets/reward-demo.js'),file);
}
console.log('OK: recompensa exclusiva de Downloads apos 7 segundos, recusa, retorno e cadastro.');
