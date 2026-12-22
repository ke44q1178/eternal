(function(){
'use strict';
let dialog=document.querySelector('#rewardDemo');
if(!dialog && window.ELRewardMarkup){
  document.body.insertAdjacentHTML('beforeend',window.ELRewardMarkup);
  dialog=document.querySelector('#rewardDemo');
}
if(!dialog)return;
if(document.body.dataset.page!=='downloads')return;
const collect=document.querySelector('#rewardCollect'),networks=[...dialog.querySelectorAll('[data-reward-network]')];
const decline=document.querySelector('#rewardDecline');
let selected='',shown=false,repeatScheduled=false,repeated=false;
function show(isRepeat=false){
  if((!isRepeat&&shown)||(isRepeat&&repeated)||dialog.open)return;
  if(document.querySelector('#wardrobeDialog')?.open||decline.open||document.fullscreenElement||document.querySelector('#overlay')?.isConnected||document.querySelector('#registrationOverlay')?.isConnected){
    setTimeout(()=>show(isRepeat),500);return;
  }
  try{
    if(isRepeat){
      selected='';
      networks.forEach(b=>b.setAttribute('aria-pressed','false'));
      collect.disabled=true;
    }
    if(dialog.showModal)dialog.showModal();
    else dialog.setAttribute('open','');
    shown=true;
    if(isRepeat)repeated=true;
  }catch{
    // A temporarily inactive document can reject showModal.
    setTimeout(()=>show(isRepeat),500);
  }
}
function close(d=dialog){
  if(d.close)d.close();
  else d.removeAttribute('open');
}
function open(d){
  if(d.showModal)d.showModal();
  else d.setAttribute('open','');
}
networks.forEach(button=>button.addEventListener('click',()=>{
  selected=button.dataset.rewardNetwork;
  networks.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  collect.disabled=false;
}));
function complete(){
  if(!selected)return;
  close();
  window.ELRegistrationModal.open();
}
collect.addEventListener('click',complete);
document.querySelector('#rewardRefuse').addEventListener('click',()=>{
  close();open(decline);
});
document.querySelector('#rewardReturn').addEventListener('click',()=>{
  close(decline);open(dialog);
  if(selected)complete();
  else networks[0]?.focus();
});
function finishDecline(){
  close(decline);
  if(!repeatScheduled){
    repeatScheduled=true;
    setTimeout(()=>show(true),12000);
  }
}
document.querySelector('#rewardNotNow').addEventListener('click',finishDecline);
decline.addEventListener('cancel',e=>{
  e.preventDefault();
  finishDecline();
});
document.querySelector('#rewardClose').addEventListener('click',()=>close());
document.querySelector('#rewardDone').addEventListener('click',()=>close());
function schedule(){
  setTimeout(show,7000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule,{once:true});
else schedule();
})();
