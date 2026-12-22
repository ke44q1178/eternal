const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const buttons=['Windows','macOS','Linux'].map(platform=>({dataset:{platform},attrs:{},
  addEventListener(n,f){this[n]=f},setAttribute(n,v){this.attrs[n]=v}}));
const message={hidden:true},selected={};
const document={querySelectorAll:()=>buttons,querySelector:s=>s==='#platformMessage'?message:selected};
vm.runInNewContext(fs.readFileSync(__dirname+'/assets/platform-panel.js','utf8'),{document});
for(const b of buttons){
  b.click();assert.equal(message.hidden,false);assert.ok(selected.textContent.includes(b.dataset.platform));
  assert.equal(b.attrs['aria-pressed'],'true');
  assert.equal(buttons.filter(x=>x.attrs['aria-pressed']==='true').length,1);
}
console.log('OK: seleção de plataforma e mensagem local verificadas.');
