window.BC.records=(()=>{
const styling=`<style>
.record-tools{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,185px),1fr));gap:0 16px}
.record-tools .field{margin:5px 0 12px}
.record-tools input,.record-tools select{width:100%}
.record-index{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));margin:18px 0 28px}
.record-index>a{display:block;text-decoration:none;padding:15px 17px;background:#fffef9;border:1px solid var(--line,#b7c7c1);border-radius:6px}
.record-index a:hover,.record-index a:focus-visible{border-color:var(--sea,#005c64)}.record-index strong,.record-index span{display:block}.record-index span{color:var(--muted,#455e66);margin-top:3px;font-size:16px}
.record-list{list-style:none;padding:0;margin:12px 0}.record-list>li{display:grid;grid-template-columns:minmax(145px,1fr) 4fr;gap:16px;padding:15px 0;border-top:1px solid var(--line,#b7c7c1)}
.record-list p,.record-list h3{margin:1px 0 6px}.record-list time,.record-date{font-size:17px;color:var(--muted,#455e66)}
.record-list h3{font-size:21px;line-height:1.25}.record-tag{font-weight:700}.record-meta{color:var(--muted,#455e66);font-size:16px}
.record-pager{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.record-pager button{background:#fffef9;color:var(--sea,#005c64);border:1px solid var(--line,#b7c7c1);border-radius:4px;padding:6px 15px}
@media(max-width:620px){.record-list>li{grid-template-columns:1fr;gap:3px}}
</style>`;
const recordsMarkup=styling+`<section class="page-head"><h1>Historical records</h1><p>Explore published catches, fishing effort and previously issued outlooks for B.C. fisheries.</p></section>
<div id="record-index-links" class="record-index"></div><p><a data-route="science">Explore marine research and station measurements →</a></p><section><h2>Catch and effort sources</h2><p id="index-coverage" role="status"></p><ul id="record-collections" class="record-list"></ul></section>
<section><h2>Past outlooks</h2><div id="past-outlooks"></div></section>`;
const historyMarkup=styling+`<section class="page-head"><h1>Catch records</h1><p>Find reported catches and survey observations by fishery, period and location. Published areas and units are preserved.</p></section>
<div class="panel record-tools"><label class="field">Fishery<select id="history-fish"></select></label><label class="field">Region<select id="history-area"></select></label><label class="field">DFO management area<select id="history-pfma"></select></label>
<label class="field">Record type<select id="history-kind"></select></label><label class="field">From<input id="history-from" type="date"></label>
<label class="field">Through<input id="history-to" type="date"></label><label class="field">Name, gear, source or area<input type="search" id="history-search" placeholder="e.g. PFMA 14"></label></div>
<p><a id="history-groundfish">Search the full DFO groundfish archive</a></p><p id="history-count" role="status" aria-live="polite"></p><ul id="history-list" class="record-list"></ul><div id="history-pager" class="record-pager"></div>`;
const newsMarkup=styling+`<section class="page-head"><h1>Fishery news</h1><p>DFO notices and dated public fishing reports, with their named waters, affected fisheries and original sources.</p></section>
<div class="panel record-tools"><label class="field">Feed<select id="news-kind"></select></label><label class="field">Fishery<select id="news-species"></select></label><label class="field">Notice, area or source<input type="search" id="news-search" placeholder="e.g. 17-14 or Chinook"></label></div>
<p><a data-route="protections">Protection proposals and consultation deadlines →</a></p><p id="news-count" role="status" aria-live="polite"></p><ul id="news-list" class="record-list"></ul><div id="news-pager" class="record-pager"></div>`;

const newsNotes={notice:'DFO notice',report:'Public fishing report',article:'Published article'};
const kinds={published:'Published catch or effort',commercial:'Commercial catch',survey:'Assessment or survey',
  recreational:'Recreational estimate',report:'Public fishing report',occurrence:'Species observation',baseline:'Historical commercial rate'};
const intl=new Intl.NumberFormat('en-CA',{maximumFractionDigits:3});
const byId=id=>document.getElementById(id);
function el(tag,txt,cls){const node=document.createElement(tag);if(txt!==undefined)node.textContent=String(txt);if(cls)node.className=cls;return node;}
function webURL(raw){try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}}
function webLink(label,url){const a=el('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function navLink(label,url){const a=el('a',label);a.href=url;return a;}
function select(node,all,items,value){
  node.replaceChildren(new Option(all,''));
  for(const [val,label] of items){if(val)node.append(new Option(label,val));}
  if([...node.options].some(o=>o.value===value))node.value=value;
}
function readable(id){return String(id||'').replaceAll('_',' ').replace(/^./,c=>c.toUpperCase());}
function nameOf(model){return new Map((model.fisheries||[]).map(f=>[f.id,f.name]));}
function regionName(id,regions){
  if (!id)return '';
  const record=regions?.[id],name=record?.name || (id==='coastwide'?'B.C. coastwide':readable(id));
  const ids=[...new Set(record?.areas||[])].map(Number).sort((a,b)=>a-b);
  if(!ids.length)return name;
  const groups=[];
  for(const code of ids){const last=groups.at(-1);if(last && last[1]===code-1)last[1]=code;else groups.push([code,code]);}
  return name+' · DFO '+(ids.length===1?'area ':'areas ')+groups.map(([a,b])=>a===b?a:a+'–'+b).join(', ');
}
function exactArea(text){
  const found=String(text||'').match(/^(?:PFMA\s+|DFO\s+(?:sub)?area\s+|Area\s+)(\d{1,3})(?:-(\d+))?\b/i);
  return found?found[1]+(found[2]?'-'+found[2]:''):'';
}
function matchesPFMA(row,query){
  const code=String(query||'').trim();if(!code)return true;
  return code.includes('-')?row.pfma===code:String(row.pfma||'').split('-')[0]===code;
}
function nativePlace(location,regions){
  const area=findNativeRegion(location,regions),pfma=exactArea(location);
  if(pfma)return {area,pfma,location:/^PFMA\s/i.test(location)?location:location+' · DFO area '+pfma};
  if(area){
    const official=regionName(area,regions);
    if(area==='coastwide')return {area,pfma:'',location:location+' · all B.C. DFO areas'};
    if(official.toLowerCase().startsWith(String(location).toLowerCase()+' ·'))return {area,pfma:'',location:official};
    return {area,pfma:'',location:location+' · regional reference: '+official};
  }
  let note='source region without a single DFO area';
  if(/block|offshore|pacific fleet/i.test(location))note='no DFO area assigned to this offshore record';
  if(/licence area|historical area/i.test(location))note='source licence designation, PFMA unspecified';
  return {area:'',pfma:'',location:location+' · '+note};
}
function range(a,b){return a===b?a:[a,b].filter(Boolean).join(' to ');}
function findNativeRegion(location,regions){
  const n=String(location||'').toLowerCase();
  if(n==='north coast' && regions?.north_coast)return 'north_coast';
  if(n==='area 12 blinkhorn'&&regions?.queen_charlotte_strait)return 'queen_charlotte_strait';
  if(n==='area 20 san juan'&&regions?.juan_de_fuca)return 'juan_de_fuca';
  if(n.startsWith('area 13 purse seine')&&regions?.johnstone_strait)return 'johnstone_strait';
  for(const [id,r] of Object.entries(regions||{}))if(n===id || n===String(r.name).toLowerCase())return id;
  if(/^(?:b\.c\. coastwide|canada coastwide|coastwide)$/.test(n))return 'coastwide';
  return '';
}
function parsePeriod(label){
  const s=String(label||'').trim();
  const monthCode={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12};
  const last=(y,m)=>new Date(Date.UTC(y,m,0)).toISOString().slice(0,10);
  const start=(y,m)=>y+'-'+String(m).padStart(2,'0')+'-01';
  let m=s.match(/^(\d{4})\s+Q([1-4])$/i);
  if(m){const q=Number(m[2]);return [start(m[1],(q-1)*3+1),last(+m[1],q*3)];}
  m=s.match(/^(\d{4})-(\d{2})$/);if(m)return [start(m[1],+m[2]),last(+m[1],+m[2])];
  m=s.match(/^(\d{4})$/);if(m)return [m[1]+'-01-01',m[1]+'-12-31'];
  m=s.match(/^(\d{4})[\/-](\d{4})$/);if(m)return [m[1]+'-01-01',m[2]+'-12-31'];
  const parts=s.split(/\s+(?:to|through|–)\s+|\s*→\s*/i);
  const convert=v=>{if(/^\d{4}-\d{2}-\d{2}$/.test(v))return v;const d=v.match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/);if(!d||!monthCode[d[2].toLowerCase()])return '';return d[3]+'-'+String(monthCode[d[2].toLowerCase()]).padStart(2,'0')+'-'+d[1].padStart(2,'0');};
  return [convert(parts[0]),convert(parts.at(-1))];
}
function pager(node,total,page,size,setPage){
  node.replaceChildren();if(total<=size)return;
  const prev=el('button','Previous'),next=el('button','Next');prev.type=next.type='button';
  prev.disabled=page===0;next.disabled=(page+1)*size>=total;
  prev.onclick=()=>setPage(page-1);next.onclick=()=>setPage(page+1);
  node.append(prev,el('span',(page+1)+' / '+Math.ceil(total/size)),next);
}
function article(list,{period,title,meta,detail,url,source}){
  const li=el('li');const left=el('div',period,'record-date');const right=el('div');
  right.append(el('h3',title));if(meta)right.append(el('p',meta,'record-meta'));if(detail)right.append(el('p',detail));
  if(webURL(url))right.append(webLink(source||'Read the source',webURL(url)));list.append(li);li.append(left,right);
}
function sourceName(url,model){
  if(!url)return 'Source';
  const source=(model.sources||[]).find(s=>s.url===url);
  if(source)return source.name;
  const host=new URL(webURL(url)||'https://example.invalid').hostname;
  if(host.includes('psc.org'))return 'Pacific Salmon Commission';
  if(/(?:dfo-mpo|open\.canada|gc\.ca)/.test(host))return 'Government of Canada';
  return host;
}
function catchRows(model,regions){
  const result=[],names=nameOf(model);
  for(const f of model.fisheries||[]){
    for(const row of f.archive?.rows||[]){
      const [period,location,detail,amount,unit,linkIndex]=row;
      const url=f.archive.links?.[linkIndex], [start,end]=parsePeriod(period);
      result.push({period,start,end,...nativePlace(location,regions),species:f.id,name:f.name,kind:'published',
        detail:detail||'',amount,unit,url,source:sourceName(url,model)});
    }
  }
  for(const r of model.historical_deliveries||[]){
    result.push({species:r.species,name:names.get(r.species)||readable(r.species),kind:'published',
      start:r.start,end:r.end,period:'Delivered '+range(r.start,r.end),area:r.area,location:r.location,pfma:'',
      detail:readable(r.gear)+'. '+r.detail,amount:r.amount,unit:r.unit,url:r.url,source:'DFO historical commercial catch statistics'});
  }
  for(const e of model.events||[]){
    result.push({period:range(e.start,e.end),start:e.start,end:e.end,area:e.area,location:regionName(e.area,regions),
      pfma:exactArea(e.precision)||exactArea(e.detail),species:e.species,name:names.get(e.species)||readable(e.species),kind:e.kind,detail:e.detail||'',amount:e.amount,unit:e.unit,url:e.url,source:e.source});
  }
  for(const b of model.bases||[]){
    result.push({period:'Through '+b.last,start:'',end:b.last+'-12-31',area:b.area,pfma:b.pfma,location:'PFMA '+b.pfma+' · '+regionName(b.area,regions),
      species:b.species,name:b.taxon||names.get(b.species),kind:'baseline',detail:[b.sector,b.gear].filter(Boolean).join(' / ')+'. '+intl.format(b.events)+' reported events across '+b.years+' years.',
      amount:b.rate,unit:'kg landed per event',url:b.url||(model.sources||[]).find(s=>s.name==='DFO commercial catch and effort')?.url,source:'DFO commercial catch and effort'});
  }
  return result.sort((a,b)=>(b.end||'').localeCompare(a.end||'')||String(a.name).localeCompare(String(b.name)));
}
const term=v=>String(v||'').toLowerCase();
function initHistory(model,ctx){
  const rows=catchRows(model,ctx.regions),names=nameOf(model),inputs=['fish','area','pfma','kind','from','to','search'].map(k=>byId('history-'+k));
  const [fish,area,pfma,kind,from,to,search]=inputs,p=ctx.params;
  const seenFish=new Set(rows.map(r=>r.species));select(fish,'All fisheries',[...seenFish].map(id=>[id,names.get(id)||readable(id)]).sort((a,b)=>a[1].localeCompare(b[1])),p.get('species')||p.get('fishery'));
  const regionIDs=[...new Set([...Object.keys(ctx.regions||{}),'coastwide'])];
  select(area,'All reporting areas',regionIDs.map(id=>[id,ctx.regionLabel?ctx.regionLabel(id):regionName(id,ctx.regions)]),p.get('region')||p.get('area'));
  const codes=[...new Set([...Object.values(ctx.regions||{}).flatMap(r=>r.areas||[]),...rows.map(r=>+String(r.pfma||'').split('-')[0]).filter(Boolean)])].map(Number).sort((a,b)=>a-b);
  select(pfma,'All or unspecified PFMA',codes.map(c=>[String(c),'DFO area '+c]),(p.get('pfma')||'').split('-')[0]);
  select(kind,'All record types',[['observations','All dated regional evidence'],...[...new Set(rows.map(r=>r.kind))].map(k=>[k,kinds[k]||readable(k)])],p.get('kind'));
  from.value=p.get('from')||'';to.value=p.get('to')||'';search.value=p.get('q')||((p.get('pfma')||'').includes('-')?'PFMA '+p.get('pfma'):'');
  let page=0;const render=()=>{
    const termQuery=term(search.value);
    const numbers=[...termQuery.matchAll(/\b(?:pfma|dfo(?:\s+(?:sub)?area)?)\s+(\d{1,3}(?:-\d+)?)\b/g)].map(m=>m[1]);
    const carry={};
    if(fish.value)carry.species=fish.value;
    if(area.value)carry.region=area.value;
    if(pfma.value)carry.pfma=pfma.value;
    if(numbers.length===1){
      const [areaNumber,sub]=numbers[0].split('-');
      if(!carry.pfma||carry.pfma===areaNumber){carry.pfma=areaNumber;if(sub)carry.sub=sub;}
    }
    if(from.value)carry.from=from.value.slice(0,4);
    if(to.value)carry.through=to.value.slice(0,4);
    byId('history-groundfish').href=ctx.link('groundfish',carry);
    const q=termQuery.replace(/\b(?:pfma|dfo(?:\s+(?:sub)?area)?)\s+\d{1,3}(?:-\d+)?\b/g,' ').trim().split(/\s+/).filter(Boolean),invalid=!!(from.value&&to.value&&from.value>to.value);
    const matches=invalid?[]:rows.filter(r=>{
      const withinSourcePFMA=area.value!=='coastwide' && !!r.pfma && (ctx.regions?.[area.value]?.areas||[]).includes(+String(r.pfma).split('-')[0]);
      if(!matchesPFMA(r,pfma.value) || !numbers.every(n=>matchesPFMA(r,n)))return false;
      if(fish.value&&r.species!==fish.value || area.value&&r.area!==area.value&&!withinSourcePFMA || kind.value&&(kind.value==='observations'?['published','baseline'].includes(r.kind):r.kind!==kind.value))return false;
      // Baselines preserve their last reporting year, not a fabricated first year.
      if(from.value&&(!r.end||r.end<from.value) || to.value&&(!(r.start||r.end)||(r.start||r.end)>to.value))return false;
      const hay=term([r.name,r.detail,r.location,r.period,r.source,r.kind,r.unit].join(' '));return q.every(word=>hay.includes(word));});
    const list=byId('history-list');list.replaceChildren();
    byId('history-count').textContent=invalid?'Choose an end date on or after the start date.':matches.length?
      intl.format(matches.length)+' matching published records. Showing '+(page*30+1)+'–'+Math.min((page+1)*30,matches.length)+'.':'No matching public records. Try a wider area or date range.';
    for(const r of matches.slice(page*30,(page+1)*30))article(list,{period:r.period,title:r.name+' · '+r.location,meta:kinds[r.kind]||readable(r.kind),
      detail:[typeof r.amount==='number'?intl.format(r.amount)+' '+(r.unit||''):'',r.detail].filter(Boolean).join('. '),url:r.url,source:r.source});
    pager(byId('history-pager'),matches.length,page,30,n=>{page=n;render();byId('history-count').scrollIntoView({block:'nearest'});});
  };for(const input of inputs)input.addEventListener('input',()=>{page=0;render();});render();
}
function newsRows(model,regions){
  const names=nameOf(model),rows=[];
  for(const r of model.rules||[])rows.push({date:r.issued,kind:'notice',species:String(r.species||''),title:r.id+' · '+r.effect,meta:[r.scope?'Published DFO scope · '+r.scope:'',r.fishery].filter(Boolean).join(' · '),
    detail:[r.start?'Effective '+(r.end?range(r.start,r.end):'from '+r.start)+'.':'',r.detail].filter(Boolean).join(' '),url:r.url,source:'Read the DFO notice'});
  const seen=new Set();
  for(const e of model.events||[]){
    if(e.kind!=='report'||!webURL(e.url))continue;
    const key=[e.url,e.area,e.start,e.end].join('|');if(seen.has(key))continue;seen.add(key);
    const related=(model.events||[]).filter(r=>r.kind==='report'&&[r.url,r.area,r.start,r.end].join('|')===key);
    const ids=[...new Set(related.map(r=>r.species))];
    const official=e.source==='DFO Pacific fishery notices';
    const description=official?related.map(r=>[r.detail,r.amount!=null?intl.format(r.amount)+' '+r.unit+'.':''].filter(Boolean).join(' ')).filter(Boolean).join(' '):'';
    rows.push({date:e.published||e.end,kind:official?'notice':'report',species:ids.join('|'),title:e.source,meta:regionName(e.area,regions)+' · '+ids.map(id=>names.get(id)||readable(id)).join(', '),
      detail:[description,'Reported observation '+range(e.start,e.end)+'.',e.published?'Published '+e.published+'.':'Publication date unavailable.'].filter(Boolean).join(' '),url:e.url,source:'Read the original report'});
  }
  for(const e of model.news||[])if(webURL(e.url)&&e.published)rows.push({date:e.published,kind:'article',species:Array.isArray(e.species)?e.species.join('|'):String(e.species||''),title:e.title,meta:[regionName(e.area,regions),e.source_name].filter(Boolean).join(' · '),detail:e.detail||'',url:e.url,source:'Read the original article'});
  return rows.filter(r=>/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&r.date<=model.as_of).sort((a,b)=>b.date.localeCompare(a.date));
}
function initNews(model,ctx){
  const rows=newsRows(model,ctx.regions),names=nameOf(model),p=ctx.params,kind=byId('news-kind'),fish=byId('news-species'),search=byId('news-search');
  select(kind,'All notices and reports',Object.entries(newsNotes),p.get('news_kind'));
  const ids=new Set(rows.flatMap(r=>r.species.split('|')).filter(Boolean));
  select(fish,'All fisheries',[...ids].map(id=>[id,names.get(id)||readable(id)]).sort((a,b)=>a[1].localeCompare(b[1])),p.get('news_species'));
  search.value=p.get('news_q')||'';let page=0;
  const render=()=>{
    const q=term(search.value).trim(), matches=rows.filter(r=>(!kind.value||r.kind===kind.value)&&(!fish.value||r.species.split('|').includes(fish.value))&&term([r.title,r.species,r.meta,r.detail,r.date].join(' ')).includes(q));
    const list=byId('news-list');list.replaceChildren();byId('news-count').textContent=matches.length?matches.length+' notices and reports in the selection. Updated '+model.as_of+'.':'No notices or reports match these filters.';
    for(const r of matches.slice(page*20,(page+1)*20))article(list,{...r,period:r.date,meta:newsNotes[r.kind]+' · '+r.meta});
    pager(byId('news-pager'),matches.length,page,20,n=>{page=n;render();byId('news-count').scrollIntoView({block:'nearest'});});
  };for(const field of [kind,fish,search])field.addEventListener('input',()=>{page=0;render();});render();
}
function initRecords(model,ctx){
  const rows=catchRows(model,ctx.regions),links=byId('record-index-links');
  const cards=[['Archipelago validation & monitoring','Inspect dockside weights, electronic monitoring counts and the source tables.','validation',{}],['Catch records','Search landed weights, survey catches and catch rates.','history',{}],['Full groundfish archive','Examine public catch and effort rows by taxon, gear and DFO area.','groundfish',{}],['Fishing map','View regions, DFO areas and historical catch blocks.','home',{}],['Weekly outlook','Explore available evidence for a selected week.','outlook',{}]];
  for(const [name,detail,page,params] of cards){const a=navLink('',ctx.link(page,params));a.append(el('strong',name),el('span',detail));links.append(a);}
  const types={};for(const r of rows){const group=r.kind==='published'?'published':r.kind==='baseline'?'baseline':'observations';types[group]=(types[group]||0)+1;}
  byId('index-coverage').textContent=intl.format(rows.length)+' records in this public search index as of '+model.as_of+'. The linked releases retain their original reporting periods and coverage.';
  const list=byId('record-collections');
  for(const [group,name,desc] of [['published','Catch and effort tables','Landed weights, survey catches and fleet totals in their published units.'],['observations','Dated regional evidence','Commercial, survey and recreational records with their original sources.'],['baseline','Historical commercial rates','DFO reported fishing events grouped by fishery, gear and management subarea.']]){
    if(!types[group])continue;const li=el('li');li.append(el('span',intl.format(types[group])+' records','record-date'));const body=el('div');const a=navLink(name,ctx.link('history',group==='observations'?{kind:'observations'}:{kind:group}));const h=el('h3');h.append(a);body.append(h,el('p',desc));li.append(body);list.append(li);
  }
  const past=byId('past-outlooks'),archive=ctx.outlookHistory||model.outlook_history||[];
  if(archive.length){const list=el('ul',undefined,'record-list');past.append(list);for(const item of [...archive].sort((a,b)=>b.as_of.localeCompare(a.as_of)).slice(0,26)){
    const li=el('li'),body=el('div');li.append(el('div',item.as_of,'record-date'),body);
    const h=el('h3');h.append(navLink('Issued outlook · '+range(item.start,item.through),ctx.link('vintages',{issue:item.as_of})));
    body.append(h);const context=[item.area?regionName(item.area,ctx.regions):'',item.species?nameOf(model).get(item.species)||readable(item.species):'',item.signal].filter(Boolean);if(context.length)body.append(el('p',context.join(' · ')));list.append(li);
  }}
  else {past.append(el('p','No previously issued outlook snapshots are listed in this release.'),navLink('Explore a historical date in the outlook',ctx.link('outlook',{})));}
}
function setupRecords(page,model,context={}){
  const ctx={...context,regions:context.regions||{},params:context.params||new URLSearchParams(),link:context.link||((p)=>p==='home'?'/':'/'+p)};
  if(page==='records')initRecords(model,ctx);if(page==='history')initHistory(model,ctx);if(page==='news')initNews(model,ctx);
}

return {recordsMarkup,historyMarkup,newsMarkup,matchesPFMA,catchRows,setupRecords};
})();