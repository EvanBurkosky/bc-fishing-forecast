(async()=>{
  const page=document.body.dataset.page;
  const assets=new Map();
  function loadAsset(name,globalName){
    if(window[globalName])return Promise.resolve(window[globalName]);
    if(!assets.has(name)){
      const request=new Promise((resolve,reject)=>{
        const script=document.createElement('script');
        script.src='./assets/'+name;
        script.onload=()=>{script.remove();window[globalName]?resolve(window[globalName]):reject(Error('The data file is incomplete.'));};
        script.onerror=()=>{script.remove();reject(Error('The data file could not be loaded.'));};
        document.head.append(script);
      }).finally(()=>assets.delete(name));
      assets.set(name,request);
    }
    return assets.get(name);
  }
  const loadModel=()=>loadAsset('snapshot.js','BC_SNAPSHOT');
  const loadBulletins=()=>loadAsset('weather-bulletins.js','BC_WEATHER_BULLETINS');
  try{
    const p=new URLSearchParams(location.search);
    const forecastRequested=p.get('species')||['flow','habitat'].some(k=>p.get(k)==='1')||
      ['wind','waves','swell','sst','current','chlorophyll','thermal'].includes(p.get('layer'))||
      ['dated','seasonal','herring'].includes(p.get('forage'));
    const neutral=page==='home'&&!forecastRequested;
    const model=neutral?window.BC_MAP_INDEX:await loadModel();
    if(!model?.fisheries)throw Error('The map catalogue could not be loaded.');
    if(page==='home'){
      const label=document.getElementById('edition-label');
      const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Vancouver',day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date());
      const age=(Date.parse(today)-Date.parse(model.as_of))/86400000;
      label.textContent='Forecast issued '+model.as_of;
      if(age>1){
        label.textContent+=' · Update delayed. Check current conditions before departure.';
        label.style.color='#953904';label.style.fontWeight='650';
      }
    }
    await window.BC.planner.startPlanner(page,model,window.BC,{loadModel:neutral?loadModel:null,loadBulletins});
  }catch(error){
    const node=document.getElementById('app-error');node.hidden=false;node.textContent='Unable to load this view. '+error.message+' ';
    const retry=document.createElement('button');retry.type='button';retry.textContent='Reload';retry.onclick=()=>location.reload();node.append(retry);
    const agentStatus=document.getElementById('assistant-status');if(agentStatus)agentStatus.textContent='Reload the map to try again.';
    console.error(error);
  }
})();
