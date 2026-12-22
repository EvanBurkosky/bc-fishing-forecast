window.BC=window.BC||{};window.BC.assistantWeather=(()=>{
// GeoMet city pages contain separately issued shore forecasts and station observations.
// Keep the forecast location, valid period and issue time together when speaking.
const cityAPI='https://api.weather.gc.ca/collections/citypageweather-realtime/items';
const marineAPI='https://api.weather.gc.ca/collections/marineweather-realtime/items';
const marineIndex='https://weather.gc.ca/marine/index_e.html';
const hour=3600000,day=24*hour;
const weekdays=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const english=value=>typeof value==='string'?value:value?.en;
const norm=text=>String(text||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const cleanDate=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&
  Number.isFinite(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;
const offsetDay=(date,n)=>new Date(Date.parse(date)+n*day).toISOString().slice(0,10);
function pacificZone(time){
  // Older shipboard browsers still switch Vancouver to UTC−8 in November 2026.
  return +new Date(time)>=Date.UTC(2026,2,8,10)?'Etc/GMT+7':'America/Vancouver';
}
function pacificDay(time){
  const p=new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:pacificZone(time)}).formatToParts(new Date(time));
  return ['year','month','day'].map(key=>p.find(v=>v.type===key).value).join('-');
}
const pretty=date=>new Intl.DateTimeFormat('en-CA',{weekday:'long',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
const issueTime=value=>new Intl.DateTimeFormat('en-CA',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZone:pacificZone(value)}).format(new Date(value))+' Pacific';
function distanceKm(lat1,lon1,lat2,lon2){
  const rad=Math.PI/180;
  const a=Math.sin((lat1-lat2)*rad/2)**2+Math.cos(lat1*rad)*Math.cos(lat2*rad)*Math.sin((lon1-lon2)*rad/2)**2;
  return 12742*Math.asin(Math.sqrt(Math.min(a,1)));
}
function cityBulletin(feature,place){
  const p=feature?.properties,g=p?.forecastGroup,issuedAt=english(g?.timestamp);
  const coords=feature?.geometry?.coordinates;
  if(!Array.isArray(coords)||!coords.every(Number.isFinite)||!Number.isFinite(Date.parse(issuedAt))||!Array.isArray(g?.forecasts))return null;
  const km=distanceKm(place.lat,place.lon,coords[1],coords[0]);
  if(km>35||!english(p.name))return null;
  const first=pacificDay(issuedAt),baseWeekday=new Date(first+'T12:00:00Z').getUTCDay();
  const periods=new Map();
  for(const item of g.forecasts){
    const label=english(item.period?.value)||'',relative=english(item.period?.textForecastName)||label;
    const weekday=weekdays.findIndex(name=>new RegExp('^'+name+'\\b','i').test(label));
    let offset;
    if(weekday>=0)offset=(weekday-baseWeekday+7)%7;
    else if(/^(?:today|tonight|this |rest of )/i.test(relative))offset=0;
    else if(/^tomorrow/i.test(relative))offset=1;
    else continue;
    // An after-midnight amendment can retain yesterday's overnight period.
    if(offset===6&&!periods.size&&/night/i.test(label)&&/tonight|overnight/i.test(relative))offset=-1;
    const date=offsetDay(first,offset),night=/night|overnight|evening/i.test(label+' '+relative);
    const summary=english(item.textSummary);
    if(!summary)continue;
    const weather=summary.replace(/\b((?:high|low|temperature steady near|temperature rising to|temperature falling to)(?: plus| minus)? \d+)\b(?!\s*°)/gi,'$1°C');
    const period=periods.get(date)||{date};period[night?'night':'day']=weather;periods.set(date,period);
  }
  const url=english(p.url);
  return {kind:'shore',location:english(p.name),issuedAt,expiresAt:new Date(Date.parse(issuedAt)+18*hour).toISOString(),
    source:typeof url==='string'&&url.startsWith('https://weather.gc.ca/')?url:'https://weather.gc.ca/en/location/index.html?coords='+coords[1]+','+coords[0],
    periods:[...periods.values()],warnings:[],km};
}
function relevantBulletin(b,place){
  const names=[b.location,...(b.aliases||[])].map(norm);
  const exact=names.includes(norm(place.name));
  if(b.kind==='marine'){
    // Island-centre and nearshore pins may fall on land in the marine service.
    // These small, verified localities are well inside their forecast sector.
    return exact||(b.nearbyWaters||[]).some(w=>distanceKm(place.lat,place.lon,w.lat,w.lon)<=w.radiusKm);
  }
  if(b.kind!=='shore')return false;
  if(Number.isFinite(b.lat)&&Number.isFinite(b.lon)&&Number.isFinite(b.maxDistanceKm))
    return distanceKm(place.lat,place.lon,b.lat,b.lon)<=b.maxDistanceKm;
  return exact;
}
function cityURL(place){
  const cos=Math.cos(place.lat*Math.PI/180),dy=35/110.5,dx=dy/Math.max(.1,cos);
  const bounds=[place.lon-dx,place.lat-dy,place.lon+dx,place.lat+dy].map(v=>v.toFixed(4));
  const params=new URLSearchParams({f:'json',bbox:bounds.join(','),limit:'100'});
  return cityAPI+'?'+params;
}
async function publicFeatures(url,request,signal,timeoutMs){
  const controller=new AbortController();
  let timer,abort;
  try{
    const deadline=new Promise((_,reject)=>{
      abort=()=>{controller.abort();reject(new Error('Forecast request cancelled'));};
      timer=setTimeout(abort,timeoutMs);signal?.addEventListener('abort',abort,{once:true});
    });
    const fetchData=async()=>{
      const r=await request(url,{signal:controller.signal,credentials:'omit',mode:'cors',cache:'no-cache'});
      if(!r.ok)throw Error('Forecast service unavailable');
      const body=await r.json();if(body.type==='Feature')return [body];
      if(!Array.isArray(body.features))throw Error('Invalid forecast collection');
      return body.features;
    };
    return await Promise.race([fetchData(),deadline]);
  }finally{clearTimeout(timer);signal?.removeEventListener('abort',abort);}
}
// Keep support for earlier archived issues that predate the featureId field.
const marineFeatureId=b=>b?.featureId||(b?.id==='georgia-north'?'m0000028':null);
function marineURL(place,known){
  const id=marineFeatureId(known);
  if(id)return marineAPI+'/'+encodeURIComponent(id)+'?f=json';
  const x=place.lon,y=place.lat,d=.0001;
  const bounds=[x-d,y-d,x+d,y+d].map(v=>v.toFixed(5));
  return marineAPI+'?'+new URLSearchParams({f:'json',bbox:bounds.join(','),limit:'8'});
}
function marineBulletin(f,place,known,insideArea){
  const p=f?.properties,group=p?.regularForecast,issuedAt=group?.issuedDatetimeUTC;
  if(!Number.isFinite(Date.parse(issuedAt))||!Array.isArray(group.locations))return null;
  const id=marineFeatureId(known),labeled=id&&f.id===id;
  if(!labeled&&(!['Polygon','MultiPolygon'].includes(f.geometry?.type)||!insideArea?.(f,place.lon,place.lat)))return null;
  const zone=norm(known?.location||place.name);
  const rows=group.locations;
  const sector=rows.find(row=>norm(english(row.name))===zone)||
    (rows.length===1&&(!known||!english(rows[0].name))?rows[0]:null);
  if(!sector)return null;
  const area=english(sector.name)||english(p.area?.value);
  if(!area)return null;
  const first=pacificDay(issuedAt),firstWeekday=new Date(first).getUTCDay();
  const byWeekday=name=>offsetDay(first,(weekdays.indexOf(name)-firstWeekday+7)%7);
  const condition=sector.weatherCondition,coverage=english(condition?.periodOfCoverage)||'';
  const named=weekdays.filter(w=>new RegExp('\\b'+w+'\\b','i').test(coverage)).map(byWeekday).sort();
  const begins=/today|tonight|this (morning|afternoon|evening)/i.test(coverage)?first:named[0];
  const through=named.at(-1)||(/tomorrow/i.test(coverage)?offsetDay(first,1):begins);
  const regular=[english(condition?.wind),english(condition?.weatherVisibility)].filter(Boolean).join(' ');
  const periods=[];
  if(regular&&begins&&through&&through>=begins)periods.push({date:begins,through,day:regular});
  const warnings=(p.warnings?.locations||[]).filter(r=>norm(english(r.name)||area)===norm(area))
    .flatMap(r=>(r.events||[]).filter(e=>english(e.status)?.toUpperCase()==='IN EFFECT').map(e=>english(e.name)+' in effect.'));
  return {kind:'marine',location:area,source:known?.source||marineAPI+'/'+encodeURIComponent(f.id)+'?f=html',
    issuedAt,expiresAt:new Date(Date.parse(issuedAt)+8*hour).toISOString(),warningsAt:Number.isFinite(Date.parse(p.lastUpdated))?p.lastUpdated:issuedAt,periods,warnings};
}
function extendedBulletin(group,regular){
  const issuedAt=group?.issuedDatetimeUTC,issued=Date.parse(issuedAt);
  if(!Number.isFinite(issued)||!Array.isArray(group.locations))return null;
  const zones=group.locations;
  const sector=zones.find(row=>norm(english(row.name))===norm(regular.location))||
    (zones.length===1&&!english(zones[0].name)?zones[0]:null);
  const forecast=sector?.weatherCondition?.forecastPeriods;
  if(!Array.isArray(forecast))return null;
  // Pacific extended winds cover days 3–5 and are issued at 04:00 and 16:00,
  // independently of the regular forecast in the same GeoMet feature.
  const issueDay=pacificDay(issuedAt),issuedWeekday=new Date(issueDay).getUTCDay();
  const periods=[];
  for(const item of forecast){
    const weekday=weekdays.indexOf(english(item.name)),day=english(item.value);
    const offset=(weekday-issuedWeekday+7)%7;
    if(weekday>=0&&offset>=2&&offset<=4&&day)periods.push({date:offsetDay(issueDay,offset),day});
  }
  return {kind:'extended',location:regular.location,source:regular.source,issuedAt,
    expiresAt:new Date(issued+12*hour).toISOString(),periods};
}
function validBulletin(b,now){
  return Date.parse(b.issuedAt)<=now&&Date.parse(b.expiresAt)>now&&Array.isArray(b.periods);
}
function forecastLines(b,start,end){
  const periods=[];
  for(const p of b.periods){
    if(!cleanDate(p.date)||!(p.day||p.night))continue;
    // Older cached HTML issues repeated one explicitly dated bulletin on each day.
    const legacy=b.kind==='marine'&&!p.night&&!p.through&&/^\w{3} \d{2}(?: to \w{3} \d{2})? bulletin: /i.exec(p.day||'');
    const last=periods[periods.length-1];
    if(legacy&&last?.original===p.day&&offsetDay(last.through||last.date,1)===p.date)last.through=p.date;
    else periods.push(legacy?{...p,original:p.day,day:p.day.slice(legacy[0].length)}:{...p});
  }
  return periods.filter(p=>(p.through||p.date)>=start&&p.date<=end)
    .map(p=>({date:p.date,through:p.through,text:pretty(p.date)+(p.through&&p.through!==p.date?' through '+pretty(p.through):'')+'. '+[p.day,p.night?'Overnight. '+p.night:''].filter(Boolean).join(' ')}));
}
// Reuse the plotted grid's own interpolation, units and coverage at the requested point.
function offshoreGrid(place,start,end,now,pack,weather){
  if(!pack?.frames||typeof weather?.sampleWeather!=='function')return null;
  const lines=[],sources=[],dates=new Set();
  for(const layer of ['wind','waves']){
    const candidates=pack.frames.filter(f=>f.layer===layer&&f.grid&&f.kind==='grid forecast'&&
      Date.parse(f.issue)<=now&&now-Date.parse(f.issue)<=48*hour&&Date.parse(f.valid)>=now&&pacificDay(f.valid)>=start&&pacificDay(f.valid)<=end)
      .sort((a,b)=>a.valid.localeCompare(b.valid));
    for(const f of candidates){
      const point=weather.sampleWeather(pack,layer,f.valid,place.lon,place.lat,{mode:'grid'});
      if(!point||point.kind!=='grid forecast'||!Number.isFinite(point.value)||Date.parse(point.issue)>now||now-Date.parse(point.issue)>48*hour)continue;
      const source=candidates.find(x=>x.valid===f.valid&&x.source===point.source&&x.issue===point.issue);
      if(!source)continue;
      const label=layer==='wind'?'wind '+Math.round(point.value)+' knots':'significant wave height '+point.value.toFixed(1)+' m';
      lines.push('For '+issueTime(f.valid)+', '+label+' ('+point.source+', issued '+issueTime(point.issue)+').');
      dates.add(pacificDay(f.valid));sources.push({name:point.source,url:source.url});break;
    }
  }
  return lines.length?{lines,sources,dates}:null;
}
async function weatherAnswer({place,start,end,now=new Date(),request=globalThis.fetch,signal,
  bulletins=globalThis.BC_WEATHER_BULLETINS,pack=globalThis.BC_SNAPSHOT?.weather_map,weather=globalThis.BC?.weather,insideArea=globalThis.BC?.map?.insideArea,timeoutMs=4500}={}){
  const current=+new Date(now),today=pacificDay(now);
  if(signal?.aborted)throw signal.reason||new Error('Cancelled');
  const reply=(answer,sources=[],spoken=answer)=>({answer,spoken,sources});
  if(!place?.name||!Number.isFinite(place.lon)||!Number.isFinite(place.lat))
    return reply('Which harbour, fishing ground or coastal community should I check?');
  start=start||today;end=end||start;
  if(!cleanDate(start)||!cleanDate(end)||end<start)return reply('Which dates should I check for '+place.name+'?');
  const saved=(Array.isArray(bulletins)?bulletins:bulletins?.bulletins||[]).filter(b=>relevantBulletin(b,place)).sort((a,b)=>Date.parse(b.issuedAt)-Date.parse(a.issuedAt));
  const marine=saved.find(b=>b.kind==='marine');
  const marineSource={name:marine?'ECCC marine forecast and warnings · '+marine.location:'ECCC marine forecasts and warnings',url:marine?.source||marineIndex};
  if(end<today||start>offsetDay(today,7))
    return reply('The current short-range forecasts do not cover '+pretty(start)+' for '+place.name+'.',[marineSource]);
  const from=start<today?today:start,valid=saved.filter(b=>validBulletin(b,current));
  const fetchRows=async url=>typeof request==='function'?publicFeatures(url,request,signal,timeoutMs).catch(()=>[]):[];
  const [coast,sea]=await Promise.all([/^offshore_/.test(place.region||'')?[]:fetchRows(cityURL(place)),fetchRows(marineURL(place,marine))]);
  const cities=coast.map(f=>cityBulletin(f,place)).filter(Boolean);
  if(signal?.aborted)throw signal.reason||new Error('Cancelled');
  const nearest=cities.filter(b=>validBulletin(b,current)&&forecastLines(b,from,end).length).sort((a,b)=>a.km-b.km)[0];
  const savedShore=valid.find(b=>b.kind==='shore'&&forecastLines(b,from,end).length);
  const shore=nearest&&(!savedShore||Date.parse(nearest.issuedAt)>=Date.parse(savedShore.issuedAt))?nearest:savedShore;
  const marineProducts=sea.flatMap(f=>{
    const regular=marineBulletin(f,place,marine,insideArea);
    return regular?[regular,extendedBulletin(f.properties.extendedForecast,regular)]:[];
  }).filter(b=>b&&validBulletin(b,current)&&forecastLines(b,from,end).length)
    .sort((a,b)=>Date.parse(b.issuedAt)-Date.parse(a.issuedAt));
  const latestWater=marineProducts.find(b=>b.kind==='marine');
  const savedWater=valid.find(b=>b.kind==='marine'&&forecastLines(b,from,end).length);
  // The packaged bulletin has manually dated day/night periods. Prefer it only for its own issue.
  const useSavedWater=savedWater&&(!latestWater||Date.parse(savedWater.issuedAt)>=Date.parse(latestWater.issuedAt));
  let water=useSavedWater?savedWater:latestWater;
  if(useSavedWater&&latestWater&&Date.parse(savedWater.issuedAt)===Date.parse(latestWater.issuedAt)){
    water={...savedWater,warnings:latestWater.warnings,warningsAt:latestWater.warningsAt};
  }
  const extended=marineProducts.find(b=>b.kind==='extended'&&(!water||norm(water.location)===norm(b.location)));
  // Older saved bulletins may combine both products. Prefer separately dated
  // live extended winds when rendered beside that saved issue.
  if(useSavedWater&&extended){
    const issuedDates=new Set(extended.periods.map(p=>p.date));
    water={...water,periods:water.periods.filter(p=>p.through||!issuedDates.has(p.date))};
    if(!forecastLines(water,from,end).length)water=null;
  }
  const hasMarine=water||extended;
  const paragraphs=[],sources=[],spoken=[],dates=new Set();
  for(const b of [water,extended,shore].filter(Boolean)){
    const lines=forecastLines(b,from,end).filter(p=>b!==extended||!dates.has(p.date));
    if(!lines.length)continue;
    const distance=b.km??(Number.isFinite(b.lat)&&Number.isFinite(b.lon)?distanceKm(place.lat,place.lon,b.lat,b.lon):0);
    const prefix={extended:'Extended marine wind forecast',marine:'Marine forecast',shore:'Shore forecast'}[b.kind];
    const title=prefix+' for '+b.location+(b.kind==='shore'&&distance>=1?', about '+Math.round(distance)+' km from the selected spot':'');
    paragraphs.push(title+' (ECCC, issued '+issueTime(b.issuedAt)+').',...lines.map(p=>p.text));
    if(b.kind!=='shore'||!hasMarine)spoken.push(title+'. '+lines[0].text);
    for(const p of lines)for(let date=p.date;date<=(p.through||p.date);date=offsetDay(date,1))if(date>=from&&date<=end)dates.add(date);
    if(b.kind==='marine'&&b.warnings?.length){
      const warnings=(b.warningsAt?'Marine warning in the bulletin updated ':'Marine warning at issue time, ')+issueTime(b.warningsAt||b.issuedAt)+'. '+b.warnings.join(' ');
      paragraphs.push(warnings);spoken.push(warnings);
    }
    sources.push({name:'ECCC · '+b.location+' '+b.kind+' forecast',url:b.source});
  }
  if(!hasMarine){
    const grid=offshoreGrid(place,from,end,current,pack,weather);
    if(grid){paragraphs.push('Map model forecast at '+place.name+'.',...grid.lines);spoken.push(grid.lines.join(' '));sources.push(...grid.sources);grid.dates.forEach(d=>dates.add(d));}
  }
  const expired=marine&&Date.parse(marine.expiresAt)<=current;
  const marineGap=expired?'The saved marine bulletin for '+marine.location+' expired '+issueTime(marine.expiresAt)+'.':
    'I could not verify an ECCC marine bulletin for these waters for '+pretty(from)+(end===from?'':' through '+pretty(end))+'.';
  if(!shore&&!hasMarine&&!dates.size){
    const coastLink={name:'Environment Canada · local weather',url:'https://weather.gc.ca/en/location/index.html?coords='+place.lat.toFixed(3)+','+place.lon.toFixed(3)};
    return reply('I could not verify a current forecast for '+place.name+' for '+pretty(start)+'. '+(expired?marineGap+' ':'')+'The latest Environment Canada forecasts and marine warnings are linked below.',[marineSource,coastLink]);
  }
  if(!hasMarine){paragraphs.push(marineGap);spoken.push(marineGap);}
  if(start!==end){
    const span=(Date.parse(end)-Date.parse(start))/day+1;
    if(dates.size<span)paragraphs.push('Forecasts are available for only part of the requested range. Dates shown have published data.');
  }
  const unique=[...new Map([...sources,marineSource].filter(s=>s.url?.startsWith('https://')).map(s=>[s.url,s])).values()];
  return reply('Weather near '+place.name+'.\n'+paragraphs.join('\n'),unique,'Near '+place.name+'. '+spoken.join(' '));
}

return {weatherAnswer};
})();window.BC.pageGuide=(()=>{
const destinations={
  home:['map','home','home map','fishing map'],records:['records','historical records'],
  history:['catch history','catch records','historical catch data'],groundfish:['groundfish records'],
  validation:['archipelago','archipelago validation','validation records','archipelago validation records'],
  vintages:['outlook archive','issued outlooks'],outlook:['outlook','fishing outlook'],
  news:['news','fishery news'],economics:['economics','trip economics','profit calculator','trip profit calculator','trip costs'],
  access:['access','fishery access','licences','licenses','quota'],logbook:['logbook','my logbook','uploads'],
  sources:['map sources','sources'],restrictions:['restrictions','closures','closures and protected waters'],
  membership:['membership','saved trips'],science:['marine research','marine research and stations','marine science'],
  nations:['band navigator','first nations'],protections:['protection proposals','proposals and ticket support','ticket support']
};
function requestedGuidePage(text){
  if(typeof text!=='string')return null;
  const target=text.toLowerCase().replace(/[?!.,]+$/,'').trim().replace(/^(?:please\s+)?(?:(?:could|can|would) you\s+)?(?:please\s+)?(?:take me to|go to|navigate to|open|bring up|visit|show me)\s+(?:the\s+)?/,'');
  // Only a complete, unambiguous navigation request should bypass map evaluation.
  const name=target.replace(/\s+page$/,'').replace(/\s+/g,' ').trim();
  return Object.keys(destinations).find(page=>destinations[page].includes(name))||null;
}


function mountPageGuide({paths,handoff,voiceFactory,composerFactory,platform=globalThis}){
  const doc=platform.document;
  const byId=key=>doc.getElementById('section-agent-'+key);
  const status=byId('status'),log=byId('log'),settings=byId('settings');
  const cloudOption=byId('cloud-option'),cloud=byId('cloud'),read=byId('read');
  const continuation=handoff.consumeVoiceContinuation(platform);
  const localServer=doc.documentElement?.dataset.runtime==='local'&&['localhost','127.0.0.1','[::1]'].includes(platform.location.hostname);
  let revision=0,leaving=false,lastReply='';
  const selection=byId('selection'),params=new URL(platform.location.href).searchParams;
  const fish=params.get('species'),area=params.get('pfma');
  const context=[];
  if(fish&&/^[a-z][a-z_0-9-]{0,48}$/.test(fish))context.push(fish.replace(/[_-]/g,' ').replace(/^./,c=>c.toUpperCase()));
  if(area&&/^[1-9]\d{0,2}$/.test(area))context.push('DFO Area '+area);
  const start=params.get('start'),end=params.get('end');
  if(/^\d{4}-\d{2}-\d{2}$/.test(start||''))context.push(start+(/^\d{4}-\d{2}-\d{2}$/.test(end||'')&&end!==start?' to '+end:''));
  selection.textContent=context.join(' · ');selection.hidden=!context.length;

  function line(who,text){
    const turn=doc.createElement('div'),name=doc.createElement('strong'),message=doc.createElement('p');
    name.textContent=who;message.textContent=text;
    turn.append(name,message);log.append(turn);
    while(log.children.length>8)log.firstElementChild.remove();
    log.scrollTop=log.scrollHeight;
  }
  function submit(raw,{handsFree=false,dictated=false}={}){
    const text=raw.trim().slice(0,1000);if(!text||doc.hidden||leaving)return '';
    status.textContent='';
    line('You',text);
    const page=requestedGuidePage(text);
    if(/^(?:close|hide|collapse) (?:the )?(?:(?:fishing )?agent(?: panel)?|panel|chat)[.!? ]*$/i.test(text)){
      platform.fishingAgentPanel.setOpen(false);return '';
    }
    let reply='';
    if(page===doc.body.dataset.page){
      reply='You’re already on this page.';
    }else if(handoff.isVoiceCheck(text)){
      reply=handsFree||dictated?'Yes, I heard you. Ask a fishing question or tell me which page to open.'
        :'Tap the microphone, say “Can you hear me?”, then tap the up arrow.';
    }else if(handoff.isGreeting(text)){
      reply=handsFree?'Hello. I’m listening. Ask a fishing question or tell me which page to open.'
        :'Hello. Ask a fishing question or tell me which page to open.';
    }else if(/^(?:repeat(?: that| the answer)?|read (?:that|the last answer)(?: again)?)[.!? ]*$/i.test(text)){
      reply=lastReply||'Ask about a fishing trip or tell me which page to open.';
    }
    if(reply){
      lastReply=reply;line('Fishing agent',reply);
      return reply;
    }
    const url=page?handoff.pageGuideURL(page,paths,platform):handoff.prepareMapQuestion(text,paths,platform,Date.now(),handsFree&&read.checked);
    if(handsFree)handoff.prepareVoiceContinuation(url,platform,{cloudAudio:cloud.checked,readAloud:read.checked});
    leaving=true;
    status.textContent=page?'Opening the selected page…':'Opening the fishing map…';
    voice.stop(status.textContent);
    platform.location.assign(url.href);
    return '';
  }
  const composer=composerFactory({
    platform,prefix:'section-agent',start:startVoice,
    stop:()=>{revision++;voice.stop();},
    finish:()=>voice.finishTurn(),canFinish:()=>voice.canFinishTurn,
    mute:value=>voice.setMuted(value),
    send:(text,{dictated=false}={})=>{
      revision++;
      voice.stop();
      if(read.checked)voice.primePlayback?.();
      const reply=submit(text,{dictated});
      if(reply&&read.checked)void voice.speak(reply);
    }
  });
  const voice=voiceFactory({
    platform,
    onState:(phase,message)=>composer.setPhase(phase,message),
    onTranscript:text=>composer.transcript(text),
    onDictation:text=>composer.dictationDone(text),
    onPrompt:async(text,{signal})=>signal.aborted||composer.mode!=='voice'?'':submit(text,{handsFree:true})
  });
  voice.bindReplySettings?.(byId('reply-voice'),byId('voice-note'));
  byId('voice-preview').disabled=!voice.canSpeak;
  byId('voice-preview').onclick=()=>voice.speak('Let’s check the tides near Tofino. Which day are you planning to fish?',{preview:true});
  read.disabled=!voice.canSpeak;read.checked=voice.canSpeak&&(continuation?.readAloud??true);
  voice.setReadAloud(read.checked);
  read.onchange=()=>voice.setReadAloud(read.checked);
  function showAvailability(){
    if(composer.mode!=='idle'||voice.running||leaving)return;
    status.textContent=voice.supported?'':platform.location.protocol==='file:'
      ?'For private voice input on this Mac, open Open Fishing Map.command in Finder.'
      :cloudOption.hidden?'Speech input is unavailable in this browser. You can type your question.':'Open More options to enable voice transcription, or type a question.';
  }
  function close(){
    revision++;
    voice.stop();
    composer.reset();
  }
  platform.fishingAgentPanel.onClose(close);
  let capabilities,servicesChecked=false;
  function checkServices(){
    if(doc.documentElement.dataset.runtime==='static'||!voice.canRecord||!/^https?:$/.test(platform.location.protocol))return Promise.resolve();
    if(!capabilities)capabilities=(async()=>{
      try{
        const response=await platform.fetch('/api/assistant',{credentials:'same-origin',signal:platform.AbortSignal?.timeout?.(5000)});
        if(!response.ok)throw Error('Speech capabilities unavailable');
        const info=await response.json();
        voice.setLocalAudioAvailable(localServer&&info.localAudio===true);
        cloudOption.hidden=info.audio!==true||(localServer&&info.localAudio===true);
        servicesChecked=true;
        showAvailability();
      }catch{capabilities=null;}
    })();
    return capabilities;
  }
  settings.ontoggle=()=>{if(settings.open)return checkServices();};
  cloud.onchange=()=>{voice.setCloudAudioEnabled(cloud.checked);showAvailability();};
  function startVoice(mode){
    if(mode==='voice')settings.open=false;
    const current=++revision;
    function listen(){
      if(current!==revision||leaving)return false;
      if(doc.hidden){close();return false;}
      const started=voice.start({handsFree:mode==='voice'});
      if(!started){
        composer.reset();
        showAvailability();
      }
      return started;
    }
    if(localServer&&voice.canRecord&&!servicesChecked){
      composer.setPhase('requesting','Checking local speech recognition…');
      return checkServices().then(listen);
    }
    return listen();
  }
  showAvailability();
  if(continuation){
    platform.fishingAgentPanel.setOpen(true,false);
    const current=revision;
    const resume=async()=>{
      if(current!==revision||doc.hidden||leaving)return;
      const permitted=await voice.canResumeWithoutPrompt();
      if(current!==revision||doc.hidden||leaving)return;
      if(continuation.cloudAudio&&!cloudOption.hidden){cloud.checked=true;voice.setCloudAudioEnabled(true);}
      if(!permitted){status.textContent='Microphone paused. Open More options to continue hands-free.';return;}
      composer.beginVoice();
    };
    if(localServer||continuation.cloudAudio)void checkServices().then(resume);else resume();
  }else void checkServices();
  platform.addEventListener?.('pagehide',()=>{
    byId('question').value='';
    close();
    cloud.checked=false;
    voice.setCloudAudioEnabled(false);
  });
  platform.addEventListener?.('pageshow',()=>{leaving=false;});
}

return {requestedGuidePage,mountPageGuide};
})();window.BC.assistantHandoff=(()=>{
// Transfer only what the skipper entered in the assistant. Keep the question
// out of HTTP requests, referrers and analytics query strings.
const storageKey='bc-map-question-v1';
const maxAge=120000;
const ticketName='guideTurn';
const hashKey='map-question';
const publicFilters='region pfma species period start end layer flow marine basemap bathymetry pin gma ground groundsOn majorOn habitat forage'.split(' ');

function isGreeting(text){
  if(typeof text!=='string')return false;
  const words=text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  return /^(?:hi|hello|hey|good morning|good afternoon|good evening)(?: there| (?:fishing )?agent)?$/.test(words);
}
function isVoiceCheck(text){
  if(typeof text!=='string')return false;
  const words=text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
    .replace(/^(?:hi|hey|hello)(?: (?:fishing )?agent)? /,'');
  if(/^(?:can you hear me(?: now| okay| ok)?|are you listening|(?:mic|microphone|voice|sound) check|testing(?: testing| one two three| 1 2 3)?)$/.test(words))return true;
  const device='(?:hands free|voice|speech|microphone|mic)(?: (?:service|mode|input|recognition))?';
  return new RegExp('^(?:is (?:my |the )?'+device+' working|this is (?:just )?a test(?: of (?:the |my )?'+device+')?(?: is (?:this|it) working)?)$').test(words);
}

function pageGuideURL(page,paths,platform=globalThis,keepTrip=page!=='home'){
  if(!Object.hasOwn(paths,page))throw Error('Unknown fishing atlas page');
  const here=new URL(platform.location.href),file=true;
  const url=new URL(file?(paths[page]||'index')+'.html':'/'+paths[page],here);
  if(!keepTrip)return url;
  for(const key of publicFilters){
    const value=here.searchParams.get(key);
    if(value&&value.length<=160)url.searchParams.set(key,value);
  }
  return url;
}

function prepareMapQuestion(question,paths,platform=globalThis,now=Date.now(),readAloud=false){
  const url=pageGuideURL('home',paths,platform,true);
  url.searchParams.set('guide','open');
  const text=typeof question==='string'?question.trim().slice(0,1000):'';
  if(!text)return url;
  const token=platform.crypto?.randomUUID?.()||now.toString(36)+Math.random().toString(36).slice(2);
  const payload=JSON.stringify({token,time:now,text,readAloud:readAloud===true});
  // file: origins can isolate sessionStorage by HTML file even in one tab.
  if(url.protocol!=='file:'){
    try{
      platform.sessionStorage.setItem(storageKey,payload);
      url.searchParams.set(ticketName,token);
      return url;
    }catch{}
  }
  url.hash=new URLSearchParams({[hashKey]:payload}).toString();
  return url;
}

function consumeMapTurn(platform=globalThis,now=Date.now()){
  const url=new URL(platform.location.href),token=url.searchParams.get(ticketName);
  const params=new URLSearchParams(url.hash.slice(1));
  const fragment=params.get(hashKey);
  if(!token&&!fragment)return null;
  url.searchParams.delete(ticketName);
  params.delete(hashKey);
  url.hash=params.toString();
  // Scrub fallback text before showing content or updating ordinary map filters.
  try{platform.history.replaceState(platform.history.state,'',url.href);}catch{
    // A browser that cannot erase the fragment must not replay the request.
    if(fragment)return null;
  }
  let raw=fragment;
  try{
    if(token){
      raw=platform.sessionStorage.getItem(storageKey);
      if(!raw||raw.length>6200)return null;
      const saved=JSON.parse(raw);
      if(saved.token!==token)return null;
      platform.sessionStorage.removeItem(storageKey);
    }
    if(!raw||raw.length>6200)return null;
    const entry=JSON.parse(raw);
    if(typeof entry.text!=='string'||!entry.text.trim()||entry.text.length>1000||
      !Number.isSafeInteger(entry.time)||entry.time>now||now-entry.time>maxAge)return null;
    return {question:entry.text.trim(),readAloud:entry.readAloud===true};
  }catch{return null;}
}

function consumeMapQuestion(platform=globalThis,now=Date.now()){
  return consumeMapTurn(platform,now)?.question||'';
}

// A public map link can carry a question. Resuming the microphone also needs
// a matching, short-lived record left by this tab's active voice session.
const continuationKey='bc-active-voice-navigation';
const continuationHash='voice-turn';
function prepareVoiceContinuation(target,platform=globalThis,options={},now=Date.now()){
  const from=new URL(platform.location.href);
  if(!/^https?:$/.test(from.protocol)||target.origin!==from.origin)return;
  const token=platform.crypto?.randomUUID?.();
  if(!token)return;
  const fragment=new URLSearchParams(target.hash.slice(1));
  try{
    platform.sessionStorage.setItem(continuationKey,JSON.stringify({
      token,path:target.pathname,time:now,cloudAudio:options.cloudAudio===true,readAloud:options.readAloud!==false
    }));
    fragment.set(continuationHash,token);target.hash=fragment.toString();
  }catch{}
}
function consumeVoiceContinuation(platform=globalThis,now=Date.now()){
  const url=new URL(platform.location.href),fragment=new URLSearchParams(url.hash.slice(1));
  const token=fragment.get(continuationHash);
  if(!token||!/^https?:$/.test(url.protocol))return null;
  fragment.delete(continuationHash);url.hash=fragment.toString();
  try{
    platform.history.replaceState(platform.history.state,'',url.href);
    const saved=JSON.parse(platform.sessionStorage.getItem(continuationKey)||'null');
    if(!saved||saved.token!==token)return null;
    platform.sessionStorage.removeItem(continuationKey);
    if(saved.path!==url.pathname||!Number.isSafeInteger(saved.time)||saved.time>now||now-saved.time>maxAge||platform.document?.hidden)return null;
    return {cloudAudio:saved.cloudAudio===true,readAloud:saved.readAloud!==false};
  }catch{return null;}
}

return {isGreeting,isVoiceCheck,pageGuideURL,prepareMapQuestion,consumeMapTurn,consumeMapQuestion,prepareVoiceContinuation,consumeVoiceContinuation};
})();window.BC.assistantVoice=(()=>{
const {createReplySpeaker} = (()=>{
// The visible reply stays verbatim. Expanding chart abbreviations and ending an
// utterance at punctuation helps speech engines read the same numbers naturally.
function spokenSentences(value){
  const text=String(value||'').slice(0,4096).replace(/https?:\/\/\S+/g,'')
    .replace(/\bB\.C\.(?=\s|$)/g,'British Columbia').replace(/\bDFO\b/g,'D F O')
    .replace(/(\d)\s*°\s*C\b/g,'$1 degrees Celsius').replace(/(\d)\s*kg\b/g,'$1 kilograms')
    .replace(/(\d)\s*kt(?:s)?\b/gi,'$1 knots').replace(/(\d)\s*NM\b/g,'$1 nautical miles')
    .replace(/(\d)\s*[–—]\s*(?=\d)/g,'$1 to ').replace(/\s*·\s*/g,'. ').trim();
  if(!text)return [];
  const sentences=typeof Intl.Segmenter==='function'
    ?Array.from(new Intl.Segmenter('en',{granularity:'sentence'}).segment(text),part=>part.segment.trim())
    :text.split(/(?<=[.!?])\s+/);
  const chunks=[];
  for(let sentence of sentences){
    while(sentence.length>230){
      const prefix=sentence.slice(0,230);
      const clause=Math.max(prefix.lastIndexOf(', '),prefix.lastIndexOf('; '),prefix.lastIndexOf(': '));
      const cut=clause>=75?clause+1:Math.max(1,prefix.lastIndexOf(' ')>0?prefix.lastIndexOf(' '):230);
      chunks.push(sentence.slice(0,cut).trim());sentence=sentence.slice(cut).trim();
    }
    if(sentence)chunks.push(sentence);
  }
  return chunks;
}

const novelty=/\b(?:Albert|Bad News|Bells|Boing|Bubbles|Cellos|Good News|Jester|Junior|Organ|Trinoids|Whisper|Wobble|Zarvox)\b/i;
function voiceScore(voice,locale){
  const quality=voice.name+' '+voice.voiceURI,lang=voice.lang.toLowerCase().replaceAll('_','-');
  let score=lang===locale.toLowerCase()?8:lang==='en-us'?5:0;
  if(/premium|neural|natural|siri/i.test(quality))score+=60;
  else if(/enhanced/i.test(quality))score+=45;
  if(/compact|espeak|eloquence/i.test(quality))score-=15;
  return score+(voice.default?9:0)+(voice.localService?2:0);
}
function englishVoices(synthesis,locale){
  return (synthesis?.getVoices?.()||[]).filter(v=>/^en(?:[-_]|$)/i.test(v.lang)&&!novelty.test(v.name))
    .sort((a,b)=>voiceScore(b,locale)-voiceScore(a,locale)||a.name.localeCompare(b.name));
}
const voiceId=v=>v.voiceURI||v.name+'|'+v.lang;
const prefKey='bc-fishing-reply-voice-v1';
function createReplySpeaker(platform,locale){
  const synthesis=platform.speechSynthesis,Utterance=platform.SpeechSynthesisUtterance;
  const AudioContext=platform.AudioContext||platform.webkitAudioContext;
  const deviceSupported=Boolean(synthesis&&Utterance);
  const neuralSupported=Boolean(AudioContext&&typeof platform.Worker==='function'&&/^https?:$/.test(platform.location?.protocol||'')&&platform.isSecureContext);
  const canSpeak=deviceSupported||neuralSupported;
  const clock=platform.setTimeout?.bind(platform)||setTimeout,clear=platform.clearTimeout?.bind(platform)||clearTimeout;
  const initial=neuralSupported?'neural':'auto';
  let mode=initial,cancelCurrent=null,controls=null,worker=null,request=null,sequence=0,context=null;
  let modelReady=false,disposeTimer=0;
  try{mode=platform.localStorage?.getItem(prefKey)||initial;}catch{}
  if(!neuralSupported&&mode==='neural')mode='auto';
  function note(message){if(controls?.notice)controls.notice.textContent=message;}
  function showMode(){
    note(mode==='neural'?(modelReady?'Natural English is ready.':'First use downloads 8 MB. Replies are spoken on this device.'):'');
  }
  function automatic(voices){return voices.find(v=>v.localService!==false)||voices.find(v=>v.default)||voices[0];}
  function refreshControls(){
    if(!controls)return;
    const {select}=controls,voices=englishVoices(synthesis,locale),best=automatic(voices);
    const online=v=>v?.localService===false?' · online':'';
    const items=[['auto','Browser default'+(best?' · '+best.name+online(best):'')],...voices.map(v=>[voiceId(v),v.name+' · '+v.lang+online(v)])];
    if(neuralSupported)items.unshift(['neural','Natural English']);
    const nodes=items.map(([value,label])=>{const option=platform.document.createElement('option');option.value=value;option.textContent=label;return option;});
    select.replaceChildren(...nodes);select.value=items.some(item=>item[0]===mode)?mode:'auto';
  }
  function stop(){cancelCurrent?.();}
  function deviceSpeech(parts,preferred){
    if(!deviceSupported||!parts.length)return Promise.resolve();
    const voices=englishVoices(synthesis,locale),choice=preferred||voices.find(v=>voiceId(v)===mode)||automatic(voices);
    return new Promise(resolve=>{
      let timer=0,active,done=false;
      function finish(cancel){
        if(done)return;done=true;clear(timer);cancelCurrent=null;
        if(active){active.onend=null;active.onerror=null;}
        if(cancel)try{synthesis.cancel();}catch{}
        resolve();
      }
      cancelCurrent=()=>finish(true);
      function next(){
        if(done)return;clear(timer);const part=parts.shift();if(!part){finish(false);return;}
        active=new Utterance(part);active.lang=choice?.lang||locale;if(choice)active.voice=choice;
        active.onend=next;active.onerror=()=>finish(true);
        timer=clock(()=>finish(true),32000);
        try{synthesis.speak(active);}catch{finish(true);}
      }
      next();
    });
  }
  // Unlock audio during the actual user gesture, before fetching or generating samples.
  function prime(){
    if(mode!=='neural'||!neuralSupported)return;
    try{
      if(!context||context.state==='closed')context=new AudioContext();
      if(context.state!=='running')void context.resume().catch(()=>{});
    }catch{}
  }
  function retire(){
    clear(disposeTimer);worker?.terminate();worker=null;modelReady=false;
    if(request){request.reject(new Error('Voice stopped'));request=null;}
  }
  function job(type,text){
    clear(disposeTimer);
    if(!worker){
      worker=new platform.Worker('./assets/neural-voice.js');
      worker.onmessage=({data})=>{
        if(!request||data.id!==request.id)return;
        if(data.type==='progress')return;
        if(data.type==='ready'||data.type==='audio')request.resolve(data);
        else request.reject(new Error('Natural voice could not generate speech'));
        request=null;
      };
      const current=worker;
      worker.onerror=()=>{if(current===worker)retire();};
    }
    const id=++sequence;
    return new Promise((resolve,reject)=>{
      const timeout=clock(()=>{if(request?.id===id)retire();},type==='install'?90000:45000);
      request={id,resolve:data=>{clear(timeout);resolve(data);},reject:err=>{clear(timeout);reject(err);}};
      try{worker.postMessage({type,id,...(type==='speak'?{text}:{})});}catch{retire();}
    });
  }
  function idle(){
    clear(disposeTimer);disposeTimer=clock(()=>{retire();if(context){void context.close().catch(()=>{});context=null;}},60000);
  }
  async function play(text){
    stop();const chunks=spokenSentences(text);
    if(!canSpeak||!chunks.length)return;
    if(mode!=='neural'||!neuralSupported)return deviceSpeech(chunks);
    let active=true,source=null,release=null,index=0;
    const cancel=()=>{
      active=false;
      if(request)retire();
      if(source){try{source.stop();}catch{}source.disconnect();}
      release?.();idle();
      if(cancelCurrent===cancel)cancelCurrent=null;
    };
    cancelCurrent=cancel;
    try{
      clear(disposeTimer);prime();
      if(context?.state!=='running'){
        // Safari can defer resume indefinitely without a fresh tap.
        await new Promise(resolve=>{
          const timer=clock(resolve,1000);
          if(context)void context.resume().then(()=>{clear(timer);resolve();},()=>{clear(timer);resolve();});
        });
      }
      if(!active)return;
      if(context?.state!=='running')throw new Error('Audio is paused');
      if(!modelReady){note('Preparing the natural voice…');await job('install');if(!active)return;modelReady=true;showMode();}
      // Generate one sentence ahead while the previous sentence is playing.
      // A canceled or failed job can settle before the audio ends.
      const prepare=async part=>{
        try{return {audio:await job('speak',part)};}catch(error){return {error};}
      };
      let buffered=prepare(chunks[0]);
      while(active&&index<chunks.length){
        const {audio,error}=await buffered;
        if(!active)return;
        if(error)throw error;
        if(!(audio.samples instanceof Float32Array)||!audio.samples.length||audio.sampleRate!==24000)throw new Error('Invalid voice audio');
        const buffer=context.createBuffer(1,audio.samples.length,audio.sampleRate);buffer.copyToChannel(audio.samples,0);
        source=context.createBufferSource();source.buffer=buffer;source.connect(context.destination);
        await new Promise((resolve,reject)=>{
          const timer=clock(()=>{try{source.stop();}catch{}reject(new Error('Audio playback interrupted'));},Math.ceil(buffer.duration*1000)+6000);
          release=()=>{clear(timer);resolve();};source.onended=release;
          try{
            source.start();index++;
            if(index<chunks.length)buffered=prepare(chunks[index]);
          }catch(error){clear(timer);reject(error);}
        });
        if(source){source.onended=null;source.disconnect();source=null;}release=null;
      }
    }catch{
      if(active){
        retire();
        const localVoice=englishVoices(synthesis,locale).find(v=>v.localService===true);
        note(deviceSupported&&localVoice?'Natural voice unavailable. Using the device voice.':'Natural voice unavailable. Tap Hear sample to retry or choose another voice.');
        if(source){try{source.stop();}catch{}source.disconnect();}
        if(deviceSupported&&localVoice&&index<chunks.length)await deviceSpeech(chunks.slice(index),localVoice);
      }
    }finally{if(cancelCurrent===cancel)cancelCurrent=null;if(active&&!request)idle();}
  }
  function bind(select,notice){
    if(!select?.replaceChildren)return;
    controls={select,notice};select.disabled=!canSpeak;refreshControls();showMode();synthesis?.addEventListener?.('voiceschanged',refreshControls);
    select.onchange=()=>{
      stop();mode=select.value||'auto';try{platform.localStorage?.setItem(prefKey,mode);}catch{}
      if(mode!=='neural')retire();else prime();showMode();
    };
  }
  return {canSpeak,play,stop,bind,prime,dispose(){stop();retire();if(context){void context.close().catch(()=>{});context=null;}synthesis?.removeEventListener?.('voiceschanged',refreshControls);}};
}

return {spokenSentences,englishVoices,createReplySpeaker};
})();

// Each tap can acquire the microphone once. A conversation reuses its input
// between turns and shuts it down on stop, mute, close or backgrounding.
const STOP_COMMAND=/^(?:(?:please|assistant)[, ]+)*(?:stop(?: listening| the microphone)?|mute(?: the)? mic(?:rophone)?|turn (?:the )?microphone off|end (?:the )?(?:conversation|voice session))[.!? ]*$/i;
const TURN_PAUSE_MS=3000;
const SEND_COMMAND=/(?:^|[\s,.;!?]+)send (?:it|(?:my |the )?question)[.!?\s]*$/i;
function unfinished(text){
  const tail=text.toLowerCase().replace(/[.!?,;:…\s]+$/,'').trim();
  if(/\b(?:zoom|move|check|log|sign) in$/.test(tail))return false;
  if(/\b(?:what|where|how|which|when) (?:is|are|should|would|will|can|could)(?: (?:i|we|you))?$/.test(tail))return true;
  if(/\b(?:i(?:'d| would) like to know|can you (?:find|show me)|where (?:can|should) (?:i|we) find|dfo area)$/.test(tail))return true;
  return /\b(?:can i|could i|should i|can we|could we|should we|in|and|or|but|near|around|between|with|from|to|of|for|about|than|at|the|a|an|my|uh|um|umm|erm|can you|could you|i mean|let me think|hold on|hang on)$/.test(tail);
}
const readableErrors={
  'not-allowed':'Microphone access was denied. Enable it in your browser settings, or type your question.',
  'service-not-allowed':'The browser speech service is unavailable. You can type your question.',
  'audio-capture':'No microphone is available. Check the input device or type a question.',
  'network':'The speech service could not connect. You can type your question.',
  'language-not-supported':'The speech service does not support the selected language.'
};
function createAssistantVoice({onPrompt,onState=()=>{},onTranscript=()=>{},onDictation=()=>{},locale='en-CA',platform=globalThis}){
  const Recognition=platform.SpeechRecognition||platform.webkitSpeechRecognition;
  const synthesis=platform.speechSynthesis,speaker=createReplySpeaker(platform,locale);
  const nativeSupported=typeof Recognition==='function',canSpeak=speaker.canSpeak;
  const canRecord=Boolean(platform.navigator?.mediaDevices?.getUserMedia&&platform.MediaRecorder);
  const clock=platform.setTimeout?.bind(platform)||setTimeout,clear=platform.clearTimeout?.bind(platform)||clearTimeout;
  let mode='idle',session=0,controller=null,endInput=null,pendingTimer=0,endSpeech=null;
  let handsFree=true,cloudAudio=false,localAudio=false,inputMode='browser',readAloud=true;
  let nativeSession=null,acquired=false,browserFailed=false,answerPending=false,deferredNativeError='';
  let conversationStream=null,pendingMicrophone=null;
  let spokenWords='',echoUntil=0,playback=0,sessionAudio=null;
  let confirmed='',partial='',displayed='',quietTimer=0,lastActivity=0,unconfirmed=false,sendRequested=false,recording=null,muted=false;
  const now=()=>platform.performance?.now?.()??Date.now();
  const draft=()=>[confirmed,partial].filter(Boolean).join(' ').trim();
  function publish(){
    const value=draft();if(value===displayed)return;
    displayed=value;onTranscript(value,false);
  }
  function touch(){
    lastActivity=now();clear(quietTimer);quietTimer=0;
  }
  function clearDraft(){
    touch();confirmed='';partial='';unconfirmed=false;sendRequested=false;publish();
  }
  function canFinish(){
    return Boolean(controller)&&!answerPending&&!endSpeech&&!sendRequested&&Boolean(draft()||recording?.hasAudio());
  }
  function waitForQuiet(key){
    clear(quietTimer);quietTimer=0;
    if(!handsFree||muted||!live(key)||!confirmed||partial||unconfirmed||unfinished(confirmed)||recording?.busy())return;
    if(mode!=='listening')return;
    quietTimer=clock(()=>{
      quietTimer=0;
      if(!live(key)||mode!=='listening'||muted||partial||unconfirmed||recording?.busy())return;
      if(recording?.soundNow()){touch();waitForQuiet(key);return;}
      commit(key);
    },Math.max(0,TURN_PAUSE_MS-(now()-lastActivity)));
  }
  function commit(key){
    if(!live(key))return false;
    const text=draft();if(!text){sendRequested=false;return false;}
    clearDraft();
    if(!handsFree||text.length>1000){stop('Dictation ready.');onDictation(text);return true;}
    void complete(text,key);return true;
  }
  function finishTurn(){
    if(!handsFree&&nativeSession&&controller&&!sendRequested){nativeSession.finish();return true;}
    if(!canFinish())return false;
    if(recording){sendRequested=true;recording.finish();return true;}
    return commit(session);
  }
  function receive(text,remainder,key){
    const segment=text.trim();
    if(handsFree&&!muted&&segment&&!remainder&&STOP_COMMAND.test(segment)){stop();return;}
    const send=handsFree&&segment&&!remainder&&SEND_COMMAND.test(segment);
    const addition=send?segment.replace(SEND_COMMAND,'').trim():segment;
    if(addition){
      if(unfinished(confirmed))confirmed=confirmed.replace(/[.!?,;:…]+$/,'');
      confirmed=[confirmed,addition].filter(Boolean).join(' ');
    }
    partial=remainder;unconfirmed=muted;publish();
    if(send&&!muted){if(!recording?.overlapping())commit(key);return;}
    waitForQuiet(key);
  }
  function review(message){
    cancelInput();releaseStream();clear(pendingTimer);pendingTimer=0;sendRequested=false;touch();
    if(draft())status('review',message);else stop(message);
  }
  const words=text=>String(text).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  function echoesReply(text){
    const phrase=words(text);
    return Date.now()<echoUntil&&phrase.split(' ').length>=3&&spokenWords.includes(' '+phrase+' ');
  }
  function status(phase,message){mode=phase;onState(phase,message);}
  function live(key){return key===session&&Boolean(controller)&&!controller.signal.aborted;}
  function cancelInput(keepStream=false){const cancel=endInput;endInput=null;if(cancel)cancel(keepStream);}
  function releaseStream(){conversationStream?.getTracks().forEach(track=>track.stop());conversationStream=null;}
  function preservePartial(){
    if(partial){confirmed=draft();partial='';unconfirmed=true;publish();}
  }
  function setMuted(value){
    if(!controller)return false;
    if(muted===Boolean(value))return true;
    muted=Boolean(value);touch();clear(pendingTimer);pendingTimer=0;
    if(muted){
      if(recording)recording.setMuted(true);else{preservePartial();cancelInput();releaseStream();}
      if(draft())unconfirmed=true;
      if(!answerPending&&!endSpeech)status('muted','Microphone muted.');
      return true;
    }
    // Unmute is an explicit user gesture, including for Chrome's file permissions.
    acquired=false;
    if(!answerPending&&!endSpeech){
      if(recording)recording.setMuted(false);else listen(session);
    }
    return true;
  }
  function stop(message='Microphone off.'){
    session++;controller?.abort();controller=null;clear(pendingTimer);pendingTimer=0;
    cancelInput();releaseStream();endSpeech?.();muted=false;answerPending=false;echoUntil=0;clearDraft();
    if(sessionAudio){void sessionAudio.close().catch(()=>{});sessionAudio=null;}
    status('idle',message);
  }
  function fail(message){
    if(draft()&&controller){review(message+' Your words are saved in this turn.');return;}
    stop(message);status('error',message);
  }
  async function read(text,preview=false){
    endSpeech?.();
    if(!canSpeak||(!readAloud&&!preview)||!text)return;
    spokenWords=' '+words(text)+' ';
    const cancel=()=>{if(endSpeech===cancel)endSpeech=null;speaker.stop();};
    endSpeech=cancel;
    try{await speaker.play(text);}finally{
      if(endSpeech===cancel){endSpeech=null;echoUntil=Date.now()+1800;}
    }
  }
  async function speak(text,{preview=false}={}){
    if(!text||!canSpeak||(!readAloud&&!preview))return;
    const key=session,reading=++playback;
    if(controller){clear(pendingTimer);pauseInput();}
    status('speaking','Reading reply…');
    await read(text,preview);
    if(key!==session||reading!==playback)return;
    if(live(key)&&handsFree)schedule(key);else stop();
  }
  function schedule(key,delay=120){
    if(!live(key)||answerPending||endSpeech)return;
    if(muted){status('muted','Microphone muted.');return;}
    clear(pendingTimer);
    pendingTimer=clock(()=>{pendingTimer=0;if(live(key))listen(key);},delay);
  }
  function noSpeech(key){
    if(!live(key))return;
    cancelInput();touch();
    // An ended recognizer cannot hear a continuation during the quiet window.
    // Save even a final-looking sentence until more speech or explicit completion.
    preservePartial();if(confirmed)unconfirmed=true;
    review(draft()?'Microphone paused. Finish your message or resume speaking.':'Microphone paused. Select the microphone to resume.');
  }
  async function complete(text,key){
    if(!live(key))return;
    pauseInput();
    text=String(text||'').trim();
    if(!text){noSpeech(key);return;}
    answerPending=true;status('processing','Checking the map…');
    try{
      const answer=await onPrompt(text,{signal:controller.signal});
      if(!live(key))return;
      answerPending=false;
      if(readAloud&&canSpeak&&typeof answer==='string'&&answer){
        status('speaking','Reading reply…');await read(answer);
      }
      if(!live(key))return;
      if(handsFree)schedule(key);else stop();
    }catch{
      if(live(key))fail('Could not complete the voice request. Try typing it.');
    }
  }
  function pauseInput(){
    touch();if(draft())unconfirmed=true;
    if(nativeSession)nativeSession.pause();else cancelInput(true);
  }
  function browserUnavailable(key,message){
    if(!live(key))return;
    cancelInput();preservePartial();touch();if(draft())unconfirmed=true;
    browserFailed=true;
    fail(canRecord&&(localAudio||cloudAudio)?'Browser speech stopped. Tap the microphone to use the enabled recording service.':message);
  }
  function browserInput(key){
    const recognition=new Recognition(),ignored=new Set();
    let accepting=true,interim='',nextFinal=0,startupTimer=0,drainTimer=0,speechBeganMuted=false;
    recognition.lang=locale;recognition.continuous=true;recognition.interimResults=true;recognition.maxAlternatives=1;
    const turn={
      pause(){accepting=false;interim='';},
      finish(){
        sendRequested=true;touch();status('processing','Finishing dictation…');
        // stop() flushes words still being recognized. abort() would drop the tail.
        if(typeof recognition.stop!=='function'){finishDictation();return;}
        drainTimer=clock(finishDictation,2500);
        try{recognition.stop();}catch{finishDictation();}
      },
      resume(){accepting=true;status('listening','Listening…');waitForQuiet(key);}
    };
    nativeSession=turn;
    function detach(){
      clear(startupTimer);clear(drainTimer);
      recognition.onresult=recognition.onerror=recognition.onend=recognition.onstart=recognition.onspeechstart=recognition.onspeechend=recognition.onsoundend=recognition.onsoundstart=null;
      nativeSession=null;endInput=null;
    }
    endInput=()=>{
      detach();
      try{recognition.abort();}catch{}
    };
    function finishDictation(){
      if(!live(key))return;
      cancelInput();if(!commit(key))stop('No speech heard.');
    }
    recognition.onstart=()=>{
      clear(startupTimer);
      if(live(key)&&accepting&&!sendRequested){status('listening','Listening…');waitForQuiet(key);}
    };
    let speaking=false;
    recognition.onspeechstart=recognition.onsoundstart=()=>{
      speechBeganMuted=!accepting;speaking=true;if(accepting)touch();
    };
    recognition.onspeechend=recognition.onsoundend=()=>{
      speaking=false;if(accepting){touch();waitForQuiet(key);}
    };
    recognition.onresult=event=>{
      if(!live(key))return;
      clear(startupTimer);
      const final=[],partial=[],results=event.results||[];
      // Continuous engines include all earlier finals with each update.
      // Mark muted interim indexes too: their final text can arrive after TTS.
      for(let i=Math.max(nextFinal,event.resultIndex||0);i<results.length;i++){
        const r=results[i],text=String(r[0]?.transcript||'').trim();
        if(!accepting||speechBeganMuted)ignored.add(i);
        if(!ignored.has(i)&&text)(r.isFinal?final:partial).push(text);
        if(r.isFinal){nextFinal=i+1;ignored.delete(i);}
      }
      if(nextFinal===results.length)speechBeganMuted=false;
      if(!accepting)return;
      const phrase=final.join(' ');
      if(phrase&&echoesReply(phrase)&&!STOP_COMMAND.test(phrase))return;
      interim=partial.join(' ');if(echoesReply(interim))interim='';
      if(!phrase&&!interim)return;
      touch();receive(phrase,interim,key);
      // A recognizer may produce final subphrases while speech is ongoing.
      // Hold the deadline until its acoustic speech-end event in that case.
      if(speaking){clear(quietTimer);quietTimer=0;}
    };
    recognition.onerror=event=>{
      if(!live(key))return;
      if(!handsFree&&sendRequested){finishDictation();return;}
      const awaitingTurn=!accepting;touch();cancelInput();
      if(event.error==='no-speech'){if(!awaitingTurn)noSpeech(key);return;}
      if(['network','service-not-allowed','language-not-supported'].includes(event.error)){
        if(awaitingTurn){deferredNativeError=readableErrors[event.error];return;}
        browserUnavailable(key,readableErrors[event.error]);return;
      }
      fail(readableErrors[event.error]||'Speech input stopped. Tap the microphone to retry or type your question.');
    };
    recognition.onend=()=>{
      if(!live(key))return;
      if(!handsFree&&sendRequested){finishDictation();return;}
      detach();
      if(!accepting)return; // The outstanding answer resumes listening when it finishes.
      noSpeech(key);
    };
    startupTimer=clock(()=>browserUnavailable(key,'Speech recognition did not start. Check the microphone permission and try again.'),25000);
    recognition.start();
  }
  async function recordInput(key){
    if(!live(key))return;
    const local=inputMode==='local';
    if(local?!localAudio:!cloudAudio)return;
    const Recorder=platform.MediaRecorder,context=sessionAudio;
    let stream,recorder,source,timeout=0,sampleTimer=0,closed=false;
    let chunks=[],bytes=0,heard=false,heardAt=0,analyser=null,samples=null,started=0;
    let pending=0,queue=Promise.resolve(),flushing=false,holding=false,rotating=false,resumeRequested=false;
    // The same microphone stream stays live while completed clips are decoded.
    // Only publish a turn when all older clips are back and no newer speech is in flight.
    const decoder=new AbortController();
    const capture={
      soundNow,
      overlapping:()=>Boolean(pending||heard||rotating),
      busy:()=>Boolean(pending||heard||rotating||flushing||holding||!metered()),
      hasAudio:()=>Boolean(pending||heard||(!metered()&&recorder?.state==='recording')),
      setMuted(value){
        if(value){
          resumeRequested=false;
          stream?.getTracks().forEach(track=>{track.enabled=false;});
          clear(sampleTimer);
          if(recorder?.state==='recording')rotate();
          releaseStream();
        }else{
          resumeRequested=true;resumeAfterMute();
        }
      },
      finish(){
        flushing=true;touch();status('processing','Finishing your words…');
        if(recorder?.state==='recording')rotate();else if(!rotating&&!pending)finishFlush();
      }
    };
    function metered(){return Boolean(analyser&&context?.state==='running');}
    function soundNow(){
      if(!metered())return false;
      analyser.getByteTimeDomainData(samples);
      let power=0;
      for(const value of samples)power+=((value-128)/128)**2;
      return Math.sqrt(power/samples.length)>.012;
    }
    function current(){return live(key)&&!closed&&recording===capture;}
    function releaseDevice(keepStream=false){
      clear(timeout);clear(sampleTimer);
      if(recorder){recorder.onstop=recorder.ondataavailable=recorder.onerror=null;try{if(recorder.state==='recording')recorder.stop();}catch{}}
      if(keepStream)stream?.getTracks().forEach(track=>{track.enabled=false;});
      else if(stream&&conversationStream===stream)releaseStream();
      stream=null;
      source?.disconnect();source=null;
    }
    endInput=keepStream=>{closed=true;decoder.abort();releaseDevice(keepStream);if(recording===capture)recording=null;};
    recording=capture;
    function resumeAfterMute(){
      if(!resumeRequested||rotating||pending||!current())return;
      if(draft())unconfirmed=true;
      touch();
      cancelInput();listen(key);
    }
    function finishFlush(){
      if(!current())return;
      if(holding){review('Microphone paused. Finish your message or resume speaking.');return;}
      if(!commit(key)){stop('No speech heard.');}
    }
    function rotate(){
      if(rotating||recorder?.state!=='recording')return;
      rotating=true;recorder.stop();
    }
    async function transcribe(blob){
      if(!current())return;
      const path=local?'/api/assistant/local-transcribe':'/api/assistant/transcribe';
      // Each reused capture has its own abort signal, including on close or stop.
      const deadline=clock(()=>decoder.abort(),30000);
      try{
        const response=await platform.fetch(path,{method:'POST',credentials:'same-origin',
          headers:{'content-type':blob.type,'x-assistant-audio':'1'},body:blob,signal:decoder.signal});
        if(!response.ok)throw Error('transcription');
        return String((await response.json()).text||'').trim();
      }finally{clear(deadline);}
    }
    function enqueue(blob){
      pending++;
      queue=queue.then(async()=>{
        const text=await transcribe(blob);
        if(!current())return;
        pending--;
        if(text)receive(text,'',key);
        if(!current())return;
        if((flushing||holding)&&!pending&&!rotating)finishFlush();
        else if(resumeRequested)resumeAfterMute();else waitForQuiet(key);
      }).catch(()=>{if(current())fail(local?'Local transcription is unavailable. Try again.':'Cloud transcription is unavailable. Try again.');});
    }
    function newClip(){
      bytes=0;chunks=[];heard=false;started=now();
      recorder.start(250);
    }
    function onClip(){
      if(!current())return;
      const mime=(recorder.mimeType||'').split(';')[0];
      const clip=new Blob(chunks,{type:mime});
      const decode=heard||!metered();
      rotating=false;
      if(flushing||holding)releaseDevice(flushing&&handsFree&&!holding);else if(!muted&&!resumeRequested)newClip();else heard=false;
      if(decode&&clip.size)enqueue(clip);
      else if((flushing||holding)&&!pending)finishFlush();
      else if(resumeRequested)resumeAfterMute();else waitForQuiet(key);
    }
    try{
      stream=conversationStream;
      if(!stream){
        status('requesting','Allow microphone access in your browser.');
        timeout=clock(()=>{if(current())fail('No microphone response. Check the microphone permission and try again.');},30000);
        // The browser's permission sheet cannot be cancelled by the page. A
        // second tap while it is open waits for the same decision.
        const request=pendingMicrophone||{grant:platform.navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false})};
        pendingMicrophone=request;request.owner=capture;
        try{stream=await request.grant;}finally{if(pendingMicrophone===request)pendingMicrophone=null;}
        if(!current()){
          if(request.owner===capture)stream.getTracks().forEach(track=>track.stop());
          return;
        }
        clear(timeout);
        conversationStream=stream;
      }
      if(muted){releaseStream();return;}
      stream.getTracks().forEach(track=>{track.enabled=true;});
      const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(t=>Recorder.isTypeSupported?.(t));
      recorder=new Recorder(stream,type?{mimeType:type}:{});
      recorder.ondataavailable=e=>{
        if(!e.data?.size)return;
        bytes+=e.data.size;
        if(bytes>2*1024*1024){if(current())fail('This recording is too large. Ask a shorter question.');return;}
        chunks.push(e.data);
      };
      recorder.onerror=()=>{if(current())fail('The microphone recording failed. Try again.');};
      recorder.onstop=onClip;
      if(context){
        analyser=context.createAnalyser();analyser.fftSize=1024;
        source=context.createMediaStreamSource(stream);source.connect(analyser);
        samples=new Uint8Array(analyser.fftSize);
      }
      if(!muted){newClip();status('listening','Listening…');}
      const opened=now();
      function level(){
        if(!current()||flushing||holding||muted)return;
        if(metered()){
          if(soundNow()){
            const first=!heard;heard=true;heardAt=now();touch();
            if(first)status('listening','Listening…');
          }
          // Transcribing a phrase early keeps the live transcript responsive. It
          // is not a submission boundary: newer audio still cancels the quiet timer.
          if(heard&&now()-heardAt>=850)rotate();
        }
        if(now()-Math.max(opened,lastActivity)>90000||pending>=5){
          holding=true;rotate();return;
        }
        if(now()-started>=(metered()?18000:8000))rotate();
        sampleTimer=clock(level,100);
      }
      level();
    }catch(e){
      if(current())fail(e?.name==='NotAllowedError'?readableErrors['not-allowed']:readableErrors['audio-capture']);
    }
  }
  function listen(key){
    if(!live(key)||muted)return;
    if(nativeSession){nativeSession.resume();return;}
    if(recording)return;
    if(deferredNativeError){
      const message=deferredNativeError;deferredNativeError='';browserUnavailable(key,message);return;
    }
    if(conversationStream?.getTracks().every(track=>track.readyState==='ended'))releaseStream();
    if(acquired&&!conversationStream){noSpeech(key);return;}
    acquired=true;
    if(inputMode!=='browser'){void recordInput(key);return;}
    status('requesting','Allow microphone access in your browser.');
    try{browserInput(key);}catch(error){
      if(error?.name==='NotAllowedError'||error?.name==='SecurityError')fail(readableErrors['not-allowed']);
      else browserUnavailable(key,'Speech recognition could not start. Check the microphone and try again.');
    }
  }
  function start(options={}){
    const nextMode=options.handsFree!==false;
    if(platform.document?.hidden)return false;
    if(controller&&mode==='requesting'&&handsFree===nextMode)return true;
    const saved=mode==='review'&&handsFree===nextMode?draft():'';
    stop();handsFree=nextMode;if(saved){confirmed=saved;unconfirmed=true;publish();}acquired=false;deferredNativeError='';
    if(!nativeSupported&&!(canRecord&&(localAudio||cloudAudio))){fail('Speech input is unavailable in this browser.');return false;}
    inputMode=localAudio&&canRecord?'local':nativeSupported&&!(browserFailed&&cloudAudio&&canRecord)?'browser':'cloud';
    // Some mobile browsers only unlock Web Audio during this initial tap.
    // Reuse the context and microphone stream for this hands-free conversation.
    const Audio=platform.AudioContext||platform.webkitAudioContext;
    if(canRecord&&(localAudio||cloudAudio)&&Audio)try{
      sessionAudio=new Audio();void sessionAudio.resume().catch(()=>{});
    }catch{sessionAudio=null;}
    if(handsFree&&readAloud)speaker.prime();
    if(synthesis?.paused)try{synthesis.resume();}catch{}
    controller=new AbortController();listen(session);return true;
  }
  const visibility=()=>{if(platform.document?.hidden&&(controller||endSpeech))stop('Microphone off while the map is in the background.');};
  platform.document?.addEventListener?.('visibilitychange',visibility);
  const pageHide=()=>stop();platform.addEventListener?.('pagehide',pageHide);
  async function canResumeWithoutPrompt(){
    if(platform.location?.protocol==='file:'||!platform.navigator?.permissions?.query)return false;
    try{return (await platform.navigator.permissions.query({name:'microphone'})).state==='granted';}
    catch{return false;}
  }
  return {start,stop,speak,bindReplySettings:speaker.bind,primePlayback:speaker.prime,finishTurn,setMuted,canResumeWithoutPrompt,get muted(){return muted;},get canFinishTurn(){return canFinish();},nativeSupported,canRecord,canSpeak,get phase(){return mode;},get running(){return Boolean(controller)&&mode!=='review';},
    get supported(){return nativeSupported||(canRecord&&(localAudio||cloudAudio));},
    setReadAloud(value){readAloud=Boolean(value);if(!readAloud)endSpeech?.();},
    setLocalAudioAvailable(value){localAudio=value===true;if(!localAudio&&inputMode==='local'&&controller)stop();},
    setCloudAudioEnabled(value){cloudAudio=value===true;if(!cloudAudio&&inputMode==='cloud'&&controller)stop();},
    dispose(){stop();speaker.dispose();platform.document?.removeEventListener?.('visibilitychange',visibility);platform.removeEventListener?.('pagehide',pageHide);}
  };
}

return {createAssistantVoice};
})();window.BC.assistantComposer=(()=>{
// The map and reading pages share one composer and one owner for each recorded turn.
function composerMarkup(prefix){
  const input=prefix+(prefix==='assistant'?'-input':'-question');
  const icons={
    mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3"/>',
    send:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
    stop:'<rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor" stroke="none"/>'
  };
  function button(id,icon,label,hidden=false){
    const type=id==='send'?'submit':'button';
    return `<button type="${type}" id="${prefix}-${id}" class="composer-button${id==='send'?' composer-primary':''}" aria-label="${label}" title="${label}"${hidden?' hidden':''} disabled><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[icon]}</svg></button>`;
  }
  return `<form id="${prefix}-form" class="fishing-composer" data-mode="idle">
    <label class="composer-label" for="${input}">Message</label>
    <textarea id="${input}" rows="2" maxlength="1000" enterkeyhint="send" placeholder="Ask about fishing…"></textarea>
    <p class="composer-preview" id="${prefix}-preview" hidden></p>
    <div class="composer-buttons">
      ${button('mic','mic','Record a message')}
      ${button('resume','mic','Resume microphone',true)}
      ${button('done','stop','Stop recording and edit',true)}
      ${button('send','send','Send message')}
      ${button('mute','mic','Mute microphone',true)}
      ${button('end-voice','stop','End hands-free conversation',true)}
    </div>
  </form><output class="composer-status" id="${prefix}-status" role="status" aria-live="polite"></output>`;
}

function bindVoiceComposer({platform=globalThis,prefix,start,stop,finish,canFinish=()=>false,mute,send}){
  const el=id=>platform.document.getElementById(prefix+'-'+id);
  const field=el(prefix==='assistant'?'input':'question'),form=el('form'),status=el('status'),preview=el('preview');
  let mode='idle',phase='idle',muted=false,starting=false,revision=0;
  let spoken='',dictatedDraft=false,finishAction='';
  const join=(first,second)=>[first.trimEnd(),second.trim()].filter(Boolean).join(' ');
  function render(){
    const idle=mode==='idle',dictating=mode==='dictation',review=phase==='review';
    const visible=idle?['mic','send']:dictating?['done','send']:
      review?['resume','done','end-voice']:['mute','end-voice'];
    for(const id of ['mic','send','done','resume','mute','end-voice']){
      const button=el(id);button.hidden=!visible.includes(id);button.disabled=button.hidden;
    }
    const text=dictating?join(field.value,spoken):field.value.trim();
    const ready=idle?Boolean(text):dictating&&phase!=='requesting'&&Boolean(spoken||canFinish());
    el('send').disabled=!ready||text.length>1000||Boolean(finishAction);
    el('voice').hidden=!idle;el('voice').disabled=!idle;
    form.dataset.mode=mode;
    field.readOnly=!idle;field.hidden=!idle;
    preview.hidden=idle;preview.textContent=dictating?text:spoken;
    el('mic').setAttribute('aria-pressed',String(dictating));
    const muteLabel=muted?'Unmute microphone':'Mute microphone';
    el('mute').setAttribute('aria-pressed',String(muted));
    el('mute').setAttribute('aria-label',muteLabel);el('mute').title=muteLabel;
    el('mute').disabled=el('mute').hidden||phase==='requesting';
    const finishLabel=dictating?'Stop recording and edit':'Finish voice message';
    el('done').setAttribute('aria-label',finishLabel);el('done').title=finishLabel;
    el('done').disabled=el('done').hidden||Boolean(finishAction)||phase==='processing';
  }
  function reset(){
    revision++;mode='idle';muted=false;starting=false;phase='idle';spoken='';finishAction='';
    status.textContent='';render();
  }
  async function begin(next,resuming=false){
    const attempt=++revision;
    if(!resuming)spoken='';
    finishAction='';mode=next;muted=false;phase='requesting';starting=true;
    status.textContent='Preparing microphone…';render();
    el(next==='dictation'?'done':'end-voice').focus({preventScroll:true});
    try{
      const ok=await start(next);
      if(ok===false&&revision===attempt){const message=status.textContent;reset();status.textContent=message;}
    }catch{
      if(revision===attempt){reset();status.textContent='Could not start the microphone. You can still type a message.';}
    }finally{if(revision===attempt)starting=false;}
  }
  function setPhase(next,message=''){
    if(next==='idle'&&starting)return;
    // The speech engine may close the microphone and deliver the transcript
    // in the same turn. Let that delivery consume the action before clearing it.
    if(next==='idle'&&finishAction){
      const attempt=revision;
      Promise.resolve().then(()=>{
        if(revision===attempt){reset();status.textContent=message;}
      });
      return;
    }
    if(next==='review'&&mode==='dictation'&&spoken&&!finishAction){
      // A browser can close its microphone mid-sentence. Return the captured
      // words to the editor so that tapping the mic again appends to that draft.
      finishRecording('edit');
      return;
    }
    if(next==='idle'||next==='error')reset();
    phase=next;status.textContent=message;render();
  }
  function transcript(text){spoken=String(text||'');render();}
  async function submitDraft(){
    const text=field.value.trim();if(!text||text.length>1000)return;
    const dictated=dictatedDraft;dictatedDraft=false;field.value='';render();
    if(platform.matchMedia?.('(pointer: coarse)').matches)field.blur();
    await send(text,{dictated});
  }
  function dictationDone(text){
    const sendNow=finishAction==='send',words=String(text||'').trim();
    const message=join(field.value,words);
    reset();field.value=message;dictatedDraft=dictatedDraft||Boolean(words);render();
    if(sendNow&&message.length<=1000){void submitDraft();return;}
    if(message.length>1000)status.textContent='Shorten your message to 1,000 characters to send it.';
    field.focus();field.setSelectionRange?.(message.length,message.length);
  }
  function finishRecording(action){
    if(finishAction)return;
    finishAction=action;render();
    if(finish()===false){
      // No audio was captured, or access is still being requested.
      stop();reset();field.focus();
    }
  }
  el('mic').onclick=()=>begin('dictation');
  el('voice').onclick=()=>begin('voice');
  el('done').onclick=()=>mode==='dictation'?finishRecording('edit'):finish();
  el('resume').onclick=()=>begin(mode,true);
  el('end-voice').onclick=()=>{stop();reset();field.focus();};
  el('mute').onclick=()=>{
    const next=!muted;
    if(mute(next)===false)return;
    muted=next;render();
  };
  form.onsubmit=async event=>{
    event.preventDefault();
    if(mode==='dictation'&&!el('send').disabled){finishRecording('send');return;}
    if(mode==='idle')await submitDraft();
  };
  field.oninput=()=>{
    if(!field.value.trim())dictatedDraft=false;
    render();
    if(mode==='idle')status.textContent=field.value.trim().length>1000?'Shorten your message to 1,000 characters to send it.':'';
  };
  field.onkeydown=event=>{
    if(event.key!=='Enter'||event.shiftKey||event.isComposing)return;
    event.preventDefault();
    if(mode==='idle'&&field.value.trim()&&field.value.trim().length<=1000)form.requestSubmit();
  };
  render();
  return {setPhase,transcript,dictationDone,reset,beginVoice:()=>begin('voice'),get mode(){return mode;}};
}

return {composerMarkup,bindVoiceComposer};
})();window.BC.pageRoutes={"home":"","records":"historical-records","history":"catch-records","groundfish":"groundfish-records","vintages":"outlook-archive","outlook":"fishing-outlook","news":"news","economics":"trip-economics","access":"fishery-access","logbook":"logbook","sources":"map-sources","restrictions":"restrictions","validation":"validation-records","membership":"membership","science":"marine-research","nations":"band-navigator","protections":"protection-proposals"};