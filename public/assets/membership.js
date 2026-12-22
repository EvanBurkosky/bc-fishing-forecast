window.BC.membership=(()=>{
const membershipMarkup=`<section class="page-head"><h1>Membership</h1><p>Save a fishing trip once and reopen its waters, fishery and dates on the map or in trip economics.</p></section>
<section class="record-index membership-options" aria-label="Membership options"><article class="reader-card"><h2>Explorer</h2><p><strong>Free</strong></p><p>Use the fishing map, public catch records, outlooks and trip economics.</p><button id="member-explorer" type="button">Choose Explorer</button></article>
<article class="reader-card"><h2>Skipper</h2><p><strong>Free during beta</strong></p><p>Save, update and reopen private trip plans. Skipper is planned as a paid subscription. Pricing will be announced before the paid launch.</p><button id="member-skipper" type="button">Join the free Skipper beta</button></article></section>
<p id="member-current" role="status" aria-live="polite"></p><a id="member-signin" class="signin" hidden>Sign in to manage your plans</a><p id="member-storage" class="record-meta"></p>
<section><h2>Your trip plans</h2><p id="member-empty"></p><div class="record-index" id="member-plans"></div></section>
<section class="panel" id="member-editor" hidden><h2 id="member-heading">Save a trip plan</h2>
<form id="member-form"><fieldset id="member-fields"><label class="field">Trip name<input id="member-name" maxlength="100" required placeholder="e.g. September tuna trip"></label>
<label class="field">Fishery<select id="member-species" required></select></label><label class="field">Region<select id="member-region"></select></label><label class="field">DFO management area<select id="member-area"></select></label>
<label class="field">Trip dates<select id="member-period"><option value="today">Today</option><option value="week">Next seven days</option><option value="later">Seven days starting next week</option><option value="month">Seven days starting one month ahead</option><option value="custom">Fixed dates</option></select></label>
<div id="member-dates" hidden><label class="field">Start<input type="date" id="member-start"></label><label class="field">Through<input type="date" id="member-end"></label></div>
<p id="member-range"></p><button type="submit" id="member-save">Save plan</button> <button type="button" id="member-cancel" hidden>Cancel edit</button></fieldset></form></section>`;

const localKey='bc-fishing:skipper:membership:v1';
const periods={today:'Today',week:'Next seven days',later:'Starting next week',month:'Starting next month',custom:'Fixed dates'};
const iso=v=>typeof v==='string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v+'T12:00:00Z')) && new Date(v+'T12:00:00Z').toISOString().slice(0,10)===v;
const plus=(day,delta)=>new Date(Date.parse(day+'T12:00:00Z')+delta*86400000).toISOString().slice(0,10);
function bcToday(){
  const parts=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'America/Vancouver'}).formatToParts();
  return ['year','month','day'].map(k=>parts.find(p=>p.type===k).value).join('-');
}
function membershipDateParams(plan,today){
  let start=today,end;
  if(plan.period==='custom'){
    if(!iso(plan.start)||!iso(plan.end)||plan.start>plan.end)throw new Error('Enter valid start and end dates in chronological order.');
    start=plan.start;end=plan.end;
  }else{
    if(!Object.hasOwn(periods,plan.period)||!iso(today))throw new Error('Choose valid trip dates.');
    if(plan.period==='later')start=plus(today,7);
    if(plan.period==='month'){
      const d=new Date(today+'T12:00:00Z');d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+1);
      d.setUTCDate(Math.min(+today.slice(8),new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()));
      start=d.toISOString().slice(0,10);
    }
    end=plan.period==='today'?start:plus(start,6);
  }
  const p={species:plan.species,period:plan.period,start,end};
  if(plan.region)p.region=plan.region;if(plan.pfma)p.pfma=String(plan.pfma);
  return p;
}
function membershipIsLocal(address){
  return address.protocol==='file:' || (['http:','https:'].includes(address.protocol) && ['localhost','127.0.0.1','[::1]'].includes(address.hostname));
}
function browserMembership(storage,lockManager=null){
  function read(){
    const raw=storage.getItem(localKey);if(raw===null)return {tier:'explorer',plans:[]};
    const current=JSON.parse(raw);if(!['explorer','skipper'].includes(current.tier)||!Array.isArray(current.plans))throw new Error('Saved browser plans could not be read.');
    return current;
  }
  async function change(action){
    const run=()=>{const current=read();action(current);storage.setItem(localKey,JSON.stringify(current));return current;};
    return lockManager?lockManager.request(localKey,run):run();
  }
  return {load:async()=>read(),tier:tier=>change(current=>{if(!['explorer','skipper'].includes(tier))throw new Error('Choose an available plan.');current.tier=tier;}),
    put:(id,plan,revision)=>change(current=>{
      if(current.tier!=='skipper')throw new Error('Join the free Skipper beta to save plans.');
      const idx=current.plans.findIndex(r=>r.id===id),prior=current.plans[idx];
      if((prior?.revision||0)!==revision)throw new Error('This plan changed. Reload your plans before saving.');
      const saved={...plan,id,revision:revision+1,updatedAt:new Date().toISOString()};
      if(idx>=0)current.plans.splice(idx,1);current.plans.unshift(saved);
    }),remove:(id,revision)=>change(current=>{
      const old=current.plans.find(r=>r.id===id);
      if(old&&old.revision!==revision)throw new Error('This plan changed. Reload your plans before removing it.');
      current.plans=current.plans.filter(r=>r.id!==id);
    })};
}
function accountMembership(showSignIn){
  async function api(url,method='GET',body){
    let r;try{r=await fetch('/api/membership'+url,{method,cache:'no-store',credentials:'same-origin',headers:body?{'content-type':'application/json'}:{},body:body?JSON.stringify(body):undefined});}
    catch{throw new Error('Could not reach account storage. Try again when connected.');}
    const data=await r.json().catch(()=>({}));
    if(r.status===401){showSignIn();throw new Error('Sign in to this site to join the beta and manage your private trip plans.');}
    if(!r.ok)throw new Error(data.error||'Could not update your plans. Try again.');
    return data;
  }
  return {load:()=>api(''),tier:t=>api('','PUT',{tier:t}),put:(id,data,revision)=>api('/plans/'+id,'PUT',{...data,revision}),remove:(id,revision)=>api('/plans/'+id,'DELETE',{revision})};
}
function membershipId(){
  if(globalThis.crypto?.randomUUID)return crypto.randomUUID();
  const bytes=crypto.getRandomValues(new Uint8Array(16));bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;
  const hex=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
  return [hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-');
}
async function setupMembership(model,context){
  const get=k=>document.getElementById('member-'+k),text=(tag,value)=>{const n=document.createElement(tag);n.textContent=value;return n;};
  const {params,link,regions={},regionLabel=id=>regions[id]?.name||id}=context;
  const today=()=>typeof context.today==='function'?context.today():context.today||bcToday();
  const catalog=new Map((model.fisheries||[]).map(f=>[f.id,f])),names=globalThis.BC_AREA_NAMES||{};
  const local=true;
  let store,info={tier:'explorer',plans:[]},busy=false,ready=false,edit=null,newId=null;
  const btn=(label,fn)=>{const n=text('button',label);n.type='button';n.onclick=fn;return n;};
  const opts=(node,items)=>node.replaceChildren(...items.map(([value,title])=>new Option(title,value)));
  get('storage').textContent=local?'Plans made here are stored in this browser on this device. Open your account to see trips saved there.':'Membership and saved plans are private to your signed-in account.';
  function message(s){get('current').textContent=s;}
  function buttons(){
    get('explorer').disabled=busy||!ready||info.tier==='explorer';get('skipper').disabled=busy||!ready||info.tier==='skipper';
    get('explorer').textContent=info.tier==='explorer'?'Current plan · Explorer':'Switch to Explorer';
    get('skipper').textContent=info.tier==='skipper'?'Current plan · Skipper':'Join the free Skipper beta';
    get('fields').disabled=busy||!ready||info.tier!=='skipper';
  }
  function getAreaOptions(selected){
    const region=get('region').value;
    const codes=regions[region]?.areas||[...new Set(Object.values(regions).flatMap(r=>r.areas||[]))].sort((a,b)=>a-b);
    opts(get('area'),[['','All areas in this region'],...codes.map(code=>[String(code),'DFO '+code+(names[code]?' · '+names[code]:'')])]);
    get('area').value=codes.map(String).includes(String(selected))?String(selected):'';
  }
  function updateRange(){
    const period=get('period').value,custom=period==='custom';get('dates').hidden=!custom;get('start').required=get('end').required=custom;
    try{const p=membershipDateParams({period,start:get('start').value,end:get('end').value},today());get('range').textContent=p.start+' through '+p.end+(custom?' · Fixed trip dates.':' · Rolling dates update each time you open this trip.');}
    catch{get('range').textContent='Choose a valid start and end date.';}
  }
  function fill(plan){
    edit=plan||null;newId=null;
    const input=plan||Object.fromEntries(params||[]),period=Object.hasOwn(periods,input.period)?input.period:'week';
    get('name').value=plan?.name||'';get('species').value=catalog.has(input.species)?input.species:'';
    get('region').value=regions[input.region]?input.region:'';getAreaOptions(input.pfma);
    get('period').value=period;get('start').value=iso(input.start)?input.start:today();get('end').value=iso(input.end)?input.end:plus(today(),6);
    get('heading').textContent=plan?'Edit trip plan':'Save a trip plan';get('save').textContent=plan?'Save changes':'Save plan';get('cancel').hidden=!plan;updateRange();
  }
  function render(){
    buttons();get('editor').hidden=!(ready&&info.tier==='skipper');
    const box=get('plans');box.replaceChildren();
    get('empty').textContent=info.plans.length?(info.tier==='explorer'?'Your saved plans remain available. Rejoin Skipper to edit or add plans.':''):(info.tier==='skipper'?'No saved plans yet. Choose a fishery and waters below.':'Join the free Skipper beta to save your first trip.');
    for(const plan of info.plans){
      const card=text('article','');card.className='reader-card';card.append(text('h3',plan.name));
      const fish=catalog.get(plan.species)?.name||plan.species;
      const where=[plan.region?regionLabel(plan.region):'',plan.pfma?'DFO '+plan.pfma+(names[plan.pfma]?' · '+names[plan.pfma]:''):''].filter(Boolean).join(' · ');
      card.append(text('p',fish+' · '+(where||'All B.C. waters and offshore')));
      const q=membershipDateParams(plan,today());card.append(text('p',periods[plan.period]+' · '+q.start+' to '+q.end));
      const actions=document.createElement('p');actions.className='membership-actions';
      for(const [page,label] of [['home','Open map'],['economics','Trip economics']]){const a=text('a',label);a.href=link(page,q);actions.append(a,document.createTextNode(' '));}
      if(info.tier==='skipper')actions.append(btn('Edit',()=>{fill(plan);get('name').focus();}),document.createTextNode(' '));
      actions.append(btn('Remove',()=>{actions.replaceChildren(text('span','Remove this saved plan? '),btn('Keep plan',render),btn('Remove plan',()=>run(async()=>{await store.remove(plan.id,plan.revision);if(edit?.id===plan.id)fill(null);return 'Plan removed.';})));}));
      card.append(actions);box.append(card);
    }
  }
  async function run(action){
    if(busy)return;
    busy=true;buttons();
    try{const notice=await action();info=await store.load();ready=true;render();message(notice||'Your current membership is '+(info.tier==='skipper'?'Skipper beta.':'Explorer.'));}
    catch(error){message(error.message||'Could not update membership.');}
    finally{busy=false;buttons();}
  }
  opts(get('species'),[['','Choose a fishery'],...[...catalog.values()].sort((a,b)=>a.name.localeCompare(b.name)).map(f=>[f.id,f.name])]);
  opts(get('region'),[['','All B.C. waters and offshore'],...Object.keys(regions).filter(k=>k!=='coastwide').map(id=>[id,regionLabel(id)])]);
  get('region').onchange=()=>getAreaOptions('');get('period').onchange=updateRange;get('start').oninput=get('end').oninput=updateRange;
  get('explorer').onclick=()=>run(async()=>{await store.tier('explorer');fill(null);return 'Explorer selected. Your saved plans are preserved.';});
  get('skipper').onclick=()=>run(async()=>{await store.tier('skipper');return 'Skipper beta is active. You can now save a trip plan.';});
  get('cancel').onclick=()=>fill(null);
  get('form').onsubmit=e=>{e.preventDefault();run(async()=>{
    const name=get('name').value.trim(),species=get('species').value,region=get('region').value,pfma=get('area').value,period=get('period').value;
    if(!name||name.length>100||/[\u0000-\u001f\u007f]/.test(name))throw new Error('Enter a trip name of 1–100 characters.');
    if(!catalog.has(species))throw new Error('Choose a fishery.');
    const plan={name,species,region,pfma,period,start:period==='custom'?get('start').value:'',end:period==='custom'?get('end').value:''};membershipDateParams(plan,today());
    newId??=membershipId();await store.put(edit?.id||newId,plan,edit?.revision||0);fill(null);return 'Trip plan saved.';
  });};
  fill(null);buttons();
  try{
    store=local?browserMembership(window.localStorage,navigator.locks):accountMembership(()=>{
      const signIn=get('signin');
      signIn.href='/signin-with-chatgpt?returnTo=%2Fmembership';
      signIn.hidden=false;
    });
  }
  catch{message('This browser cannot access local storage. Allow site storage to save plans on this device.');return;}
  if(local)window.addEventListener('storage',e=>{if(e.key===localKey&&!busy)run(async()=>'Saved plans updated.');});
  await run(async()=>'');
}

return {membershipMarkup,membershipDateParams,membershipIsLocal,browserMembership,setupMembership};
})();