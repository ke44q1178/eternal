(function(){
'use strict';
const buttons=[...document.querySelectorAll('[data-platform]')];
const message=document.querySelector('#platformMessage'),selected=document.querySelector('#platformSelected');
if(!message||!selected)return;
buttons.forEach(button=>button.addEventListener('click',()=>{
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  selected.textContent='Platform selected · '+button.dataset.platform;
  message.hidden=false;
}));
})();
