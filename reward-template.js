(function(){
'use strict';
let priorFocus=null;
function close(){
  const overlay=document.querySelector('#registrationOverlay');
  if(!overlay)return;
  const root=document.querySelector('#modalRoot');
  if(root)root.innerHTML='';
  else overlay.remove();
  document.body.style.overflow='';
  if(priorFocus?.isConnected&&!priorFocus.closest?.('dialog:not([open])'))priorFocus.focus();
  priorFocus=null;
}
function open(){
  let root=document.querySelector('#modalRoot');
  if(!root){
    root=document.createElement('div');
    root.id='modalRoot';
    document.body.appendChild(root);
  }
  priorFocus=document.activeElement;
  const params=new URLSearchParams(location.search);
  const requested=params.get('perfil');
  const profile=['Aurora','Nexus','Eclipse'].includes(requested)?requested:'';
  const download='downloads.html'+(profile?'?perfil='+encodeURIComponent(profile)+'&':'?')+'autoDownload=windows#plataformas';
  root.innerHTML=`<div class="overlay" id="registrationOverlay"><div class="dialog" role="dialog" aria-modal="true" aria-labelledby="registrationTitle">
  <button class="close" data-registration-close aria-label="Close">×</button><div class="dialogBody"><div class="eyebrow">Player registration</div><h2 id="registrationTitle">Download the game to sign up</h2>
  <p class="muted">To create your profile and access account features, you need to download Eternal Lands. Registration happens inside the game.</p>
  <p>After installing, open the game and complete your explorer’s registration.</p>
  <a class="goldBtn" href="${download}">Download the game →</a>
  <button class="outline" data-registration-close style="width:100%;margin-top:8px">Not now</button></div></div></div>`;
  document.body.style.overflow='hidden';
  document.querySelector('#registrationOverlay .close')?.focus();
}
document.addEventListener('click',e=>{
  if(e.target.id==='registrationOverlay'){close();return}
  if(e.target.closest('[data-registration-close]'))close();
});
document.addEventListener('keydown',e=>{
  if(!document.querySelector('#registrationOverlay'))return;
  if(e.key==='Escape'){e.preventDefault();close();return}
  if(e.key==='Tab'){
    const focusable=[...document.querySelectorAll('#registrationOverlay button,#registrationOverlay a[href]')];
    if(!focusable.length)return;
    if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1).focus()}
    else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0].focus()}
  }
});
window.ELRegistrationModal={open,close};
})();
window.ELRewardMarkup="<dialog id=\"rewardDemo\" class=\"rewardDemo\" aria-labelledby=\"rewardTitle\" aria-describedby=\"rewardDisclaimer\">\n  <button class=\"rewardClose\" id=\"rewardClose\" aria-label=\"Close reward\">×</button>\n  <div class=\"rewardTop\"><span class=\"rewardGem\" aria-hidden=\"true\">✦</span><span>Realm reward</span></div>\n  <div id=\"rewardStepOne\">\n    <div class=\"rewardAmount\"><small>You received</small><strong>US$ 10.00</strong><span>Available for withdrawal</span></div>\n    <h2 id=\"rewardTitle\">Choose a network</h2>\n    <p>Select a network to continue.</p>\n    <div class=\"rewardNetworks\" role=\"group\" aria-label=\"Available networks\">\n      <button data-reward-network=\"Solana\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m5 5 3-3h15l-3 3Zm0 5h15l3 3H8Zm0 11 3-3h15l-3 3Z\" fill=\"#75e9c5\"/><path d=\"m5 5 3-3h9l-3 3Zm8 8h10l-3-3h-9Z\" fill=\"#b99aff\"/></svg><b>Solana</b><small>SOL</small></button>\n      <button data-reward-network=\"BNB Chain\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 1 6 6-2.5 2.5L12 6 8.5 9.5 6 7Zm0 22 6-6-2.5-2.5L12 18l-3.5-3.5L6 17ZM1 12l3-3 3 3-3 3Zm16 0 3-3 3 3-3 3Zm-9 0 4-4 4 4-4 4Z\" fill=\"#f2c84f\"/></svg><b>BNB Chain</b><small>BSC</small></button>\n      <button data-reward-network=\"Ethereum\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m12 1 7 11-7 4-7-4Z\" fill=\"#a5b6ff\"/><path d=\"m12 18 7-4-7 9-7-9Z\" fill=\"#8194ed\"/><path d=\"M12 1v15l-7-4Z\" fill=\"#6677c2\"/></svg><b>Ethereum</b><small>ETH</small></button>\n    </div>\n    <div class=\"rewardActions\">\n      <button class=\"goldBtn rewardCollect\" id=\"rewardCollect\" disabled>Sign up to withdraw</button>\n      <button class=\"outline rewardDeclineBtn\" id=\"rewardRefuse\">Decline</button>\n    </div>\n  </div>\n  <div id=\"rewardStepTwo\" hidden>\n    <div class=\"rewardSuccess\" aria-hidden=\"true\">✓</div>\n    <h2 id=\"rewardSuccessTitle\" tabindex=\"-1\">You’re all set!</h2>\n    <p>Registration and withdrawal completed successfully.</p>\n    <div class=\"rewardSelected\" id=\"rewardSelected\"></div>\n    <button class=\"goldBtn rewardCollect\" id=\"rewardDone\">Continue exploring</button>\n  </div>\n  <div class=\"rewardDisclaimer\" id=\"rewardDisclaimer\">Choose your preferred network to claim the realm reward.</div>\n</dialog>\n<dialog id=\"rewardDecline\" class=\"rewardDemo\" aria-labelledby=\"declineTitle\" aria-describedby=\"declineText\">\n  <div class=\"rewardTop\"><span class=\"rewardGem\" aria-hidden=\"true\">✦</span><span>Realm offer</span></div>\n  <h2 id=\"declineTitle\">Decline this offer?</h2>\n  <p id=\"declineText\">If you decline now, the offer will be lost for this visit. Would you like to sign up and withdraw, or leave it for later?</p>\n  <div class=\"rewardActions\">\n    <button class=\"goldBtn rewardCollect\" id=\"rewardReturn\">Sign up and withdraw</button>\n    <button class=\"outline rewardDeclineBtn\" id=\"rewardNotNow\">Not now</button>\n  </div>\n  <div class=\"rewardDisclaimer\">You can return and complete registration whenever you want.</div>\n</dialog>\n";
