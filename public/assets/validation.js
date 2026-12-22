window.BC.validation=(()=>{
const names={validated_landings:'Validated landings',reported_catch:'Reported catch',landing_count:'Landing events',em_count:'Electronic monitoring count',observer_count:'Observer count',logbook_count:'Logbook count',sample_count:'Sample count',coverage:'Monitoring coverage',estimate:'Published estimate',release_count:'Releases',allocation_utilization:'Quota utilization'};
const pretty=k=>names[k]||String(k||'').replaceAll('_',' ');
function matchingRecords(rows,fish='',kind='',term=''){
  const words=term.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return rows.filter(r=>{
    if(fish&&r.species!==fish||kind&&r.kind!==kind)return false;
    if(!words.length)return true;
    const text=[r.source,r.issuer,r.taxon,r.area_label,r.fishery,r.metric,r.page,r.role].join(' ').toLowerCase();
    return words.every(w=>text.includes(w));
  }).sort((a,b)=>b.end.localeCompare(a.end)||a.taxon.localeCompare(b.taxon)||a.id.localeCompare(b.id));
}
function csvReport(rows){
  const keys=['id','start','end','reported_on','date_precision','species','taxon','fishery','area','area_label','metric','value','unit','effort','effort_unit','vessels','vessel_basis','rounded_tonnes','lower_95','upper_95','aggregation','period_scope','kind','source','issuer','role','page','url','method_url','role_url','report_url','crosscheck_url','provenance','comparison_group'];
  const cell=value=>{let t=String(value??'');if(/^[=+@\t\r]/.test(t))t="'"+t;return '"'+t.replaceAll('"','""')+'"';};
  return [keys,...rows.map(r=>keys.map(k=>r[k]))].map(r=>r.map(cell).join(',')).join('\r\n');
}
function setupValidation(model,ctx){
  const rows=model.archipelago||[],$=id=>document.getElementById(id),catalog=new Map(model.fisheries.map(f=>[f.id,f.name]));
  const name=r=>catalog.get(r)||pretty(r);
  const list=(ctl,all,values,label)=>ctl.replaceChildren(new Option(all,''),...[...new Set(values)].sort((a,b)=>label(a).localeCompare(label(b))).map(k=>new Option(label(k),k)));
  const fish=$('validation-fish'),kind=$('validation-kind'),search=$('validation-search'),more=$('validation-more'),download=$('validation-download');
  list(fish,'All species',rows.map(r=>r.species),name);list(kind,'All measurements',rows.map(r=>r.kind),pretty);
  const initial=ctx.params.get('species');if(rows.some(r=>r.species===initial))fish.value=initial;
  search.value=ctx.params.get('q')||'';
  let limit=15,filtered=[];
  const add=(parent,tag,txt)=>{const n=document.createElement(tag);n.textContent=txt;parent.append(n);return n;};
  const render=()=>{
    filtered=matchingRecords(rows,fish.value,kind.value,search.value);const host=$('validation-items');host.replaceChildren();
    $('validation-count').textContent=filtered.length+' published records from '+new Set(filtered.map(r=>r.source)).size+' sources. Comparison methods can describe the same catch.';
    for(const r of filtered.slice(0,limit)){
      const card=add(host,'article','');card.className='reader-card';add(card,'h2',r.taxon+' · '+Number(r.value).toLocaleString('en-CA',{maximumFractionDigits:6})+' '+r.unit);
      add(card,'strong',r.metric);add(card,'p',r.start+(r.end!==r.start?' to '+r.end:'')+' · '+r.fishery+' · '+r.area_label);
      if(r.lower_95!=null&&r.upper_95!=null)add(card,'p','Published 95% interval · '+r.lower_95+'–'+r.upper_95+' '+r.unit);
      if(r.effort!=null)add(card,'p','Effort · '+r.effort+' '+(r.effort_unit||''));
      const details=add(card,'details','');add(details,'summary','Source, method and coverage');add(details,'p',r.role);add(details,'p',r.provenance);
      if(r.reported_on)add(details,'p','Reported on '+r.reported_on);
      if(r.vessels!=null)add(details,'p','Fleet coverage · '+r.vessels+' '+(r.vessel_basis||'vessels'));
      const links=new Set([r.url]);
      for(const [field,label] of [['method_url','Monitoring method'],['role_url','Archipelago’s role'],['report_url','Original publication'],['crosscheck_url','Supporting source']]){
        const url=r[field];if(!url||!url.startsWith('https://')||links.has(url))continue;
        links.add(url);const link=add(add(details,'p',''),'a',label);link.href=url;link.target='_blank';link.rel='noopener noreferrer';
      }
      const cite=add(card,'a',r.source+' · '+r.page);cite.href=r.url;cite.target='_blank';cite.rel='noopener noreferrer';
    }
    more.hidden=limit>=filtered.length;download.disabled=!filtered.length;
  };
  for(const input of [fish,kind,search])input.oninput=()=>{limit=15;render();};
  more.onclick=()=>{limit+=15;render();};download.onclick=()=>{const url=URL.createObjectURL(new Blob([csvReport(filtered)],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='bc-public-validation-records.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};render();
}

return {matchingRecords,csvReport,setupValidation};
})();