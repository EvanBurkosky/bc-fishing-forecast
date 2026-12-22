// Both scripts defer until the static page and its agent panel have been parsed.
(()=>{
  const app=window.BC;
  app.pageGuide.mountPageGuide({paths:app.pageRoutes,handoff:app.assistantHandoff,voiceFactory:app.assistantVoice.createAssistantVoice,composerFactory:app.assistantComposer.bindVoiceComposer});
  const panel=document.getElementById('section-agent'),column=document.getElementById('reading-agent-column');
  const page=document.getElementById('main');
  const breakpoint=window.matchMedia('(max-width: 999px)');
  function placePanel(){
    const focus=document.activeElement;
    const keepFocus=focus&&panel.contains(focus);
    if(breakpoint.matches){
      // These are public page introductions, including the groundfish archive's
      // introduction. The logbook's upload form and records are never queried.
      const introduction=page.querySelector('.page-head, .log-head, .gf-intro');
      if(!introduction||introduction.nextElementSibling===panel)return;
      introduction.after(panel);
    }else if(panel.parentNode!==column){column.append(panel);}else return;
    if(keepFocus&&document.activeElement!==focus)focus.focus({preventScroll:true});
  }
  placePanel();breakpoint.addEventListener?.('change',placePanel);
})();
