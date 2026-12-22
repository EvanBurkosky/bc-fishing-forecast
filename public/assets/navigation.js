(()=>{
const menu=document.getElementById('menu'),nav=document.getElementById('main-nav');
const more=document.getElementById('more-nav'),moreToggle=document.getElementById('more-toggle');
const toggle=open=>{
  nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));
  if(!open)more.open=false;
};
menu.onclick=()=>toggle(!nav.classList.contains('open'));
const agentToggle=document.getElementById('agent-toggle');
const panel=document.getElementById(agentToggle.getAttribute('aria-controls'));
const title=document.getElementById(panel.getAttribute('aria-labelledby'));
const close=document.getElementById(document.body.dataset.page==='home'?'assistant-close':'section-agent-close');
let onPanelClose, dismissed=false;
function setOpen(open, focus=true){
  if(open){
    toggle(false);
    panel.hidden=false;
    document.body.dataset.agentOpen='true';
  }else{
    if(!panel.hidden){
      dismissed=true;
      onPanelClose?.();
    }
    panel.hidden=true;
    delete document.body.dataset.agentOpen;
  }
  agentToggle.setAttribute('aria-expanded',String(open));
  if(focus)(open?title:agentToggle).focus();
}
window.fishingAgentPanel={setOpen,get dismissed(){return dismissed;},onClose(callback){onPanelClose=callback;}};
agentToggle.onclick=()=>setOpen(panel.hidden);
close.onclick=()=>setOpen(false);
// Generic Map and brand links open the coastwide chart. Trip-specific links carry their filters.
const tripKeys=['place','lat','lon','forecast','region','pfma','species','period','start','end','layer','flow','marine','basemap','bathymetry','pin','gma','ground','groundsOn','majorOn','habitat','forage'];
window.updateTripLinks=(params=new URLSearchParams(location.search))=>{
  const trip=new URLSearchParams();
  for(const key of tripKeys)if(params.has(key))trip.set(key,params.get(key));
  for(const a of document.querySelectorAll('[data-trip-route]')){
    const path=a.getAttribute('href').split('?')[0];
    a.setAttribute('href',path+(a.getAttribute('data-trip-route')!=='home'&&trip.size?'?'+trip:''));
  }
};
window.updateTripLinks();
document.addEventListener('click',e=>{
  if(more.open&&!more.contains(e.target))more.open=false;
  if(nav.classList.contains('open')&&!nav.contains(e.target)&&!menu.contains(e.target))toggle(false);
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(more.open){more.open=false;moreToggle.focus();e.stopImmediatePropagation();}
  else if(nav.classList.contains('open')){toggle(false);menu.focus();e.stopImmediatePropagation();}
  else if(!panel.hidden&&(e.target===agentToggle||panel.contains(e.target))){
    e.stopImmediatePropagation();setOpen(false);
  }
});
})();
