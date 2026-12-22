window.BC.science=(()=>{
const scienceMarkup=`<header class="page-head"><h1>Marine research &amp; stations</h1><p>Look up the sampled waters, gear, dates and units behind the fishing outlook.</p></header>
<div class="panel record-tools"><label class="field">Area<select id="science-region"></select></label><label class="field">Provider<select id="science-provider"></select></label><label class="field">Station, species or measurement<input type="search" id="science-search" placeholder="e.g. QU39, krill or Skeena"></label></div><p id="science-count" role="status"></p><div id="science-rows"></div>`;
function setupScience(model,ctx){
  const rows=model.research||[],$=id=>document.getElementById(id);
  const region=$('science-region'),provider=$('science-provider'),q=$('science-search'),host=$('science-rows');
  const opts=(el,all,values)=>el.replaceChildren(new Option(all,''),...values.map(([v,name])=>new Option(name,v)));
  opts(region,'All waters',[...new Set(rows.map(s=>s.area))].sort().map(v=>[v,ctx.regionLabel(v)]));
  opts(provider,'All providers',[...new Set(rows.map(s=>s.institution))].sort().map(v=>[v,v]));
  if(rows.some(s=>s.area===ctx.params.get('region')))region.value=ctx.params.get('region');
  const add=(node,tag,txt)=>{const el=document.createElement(tag);el.textContent=txt;node.append(el);return el;};
  function render(){
    const filtered=rows.filter(s=>(!region.value||s.area===region.value)&&(!provider.value||s.institution===provider.value)&&
      (!q.value||[s.name,s.metric,s.location,s.institution,s.species,s.id].join(' ').toLowerCase().includes(q.value.toLowerCase().trim())));
    $('science-count').textContent=filtered.length+' series · '+filtered.reduce((n,s)=>n+s.observations.length,0).toLocaleString('en-CA')+' dated values';
    host.replaceChildren();
    for(const s of filtered){
      const card=add(host,'article','');card.className='reader-card';add(card,'h2',s.name);
      add(card,'p',s.institution+' · '+s.location+' · '+(s.field==='model'?'Model output':'Research observations'));
      const last=s.observations.at(-1);add(card,'strong',last[0]+(last[1]!==last[0]?' to '+last[1]:'')+' · '+Number(last[2]).toLocaleString('en-CA',{maximumSignificantDigits:5})+' '+s.unit);
      const d=add(card,'details','');add(d,'summary','Methods and '+s.observations.length.toLocaleString('en-CA')+' values');
      add(d,'p',s.method);if(s.limitations)add(d,'p',s.limitations);
      add(d,'p',(s.attribution?s.attribution+' · ':'')+s.licence);
      d.ontoggle=()=>{if(!d.open||d.dataset.loaded)return;d.dataset.loaded='1';const list=add(d,'ul','');
        const effort=new Map((s.effort_observations||[]).map(([a,b,n])=>[a+'/'+b,n]));
        for(const [a,b,v] of s.observations.slice().reverse()){
          const n=effort.get(a+'/'+b);
          add(list,'li',a+(a===b?'':' to '+b)+' · '+Number(v).toLocaleString('en-CA',{maximumSignificantDigits:6})+' '+s.unit+(n===undefined?'':' · '+n+' '+s.effort_unit));
        }};
      const link=add(card,'a','Original dataset ↗');link.href=s.source;link.target='_blank';link.rel='noopener noreferrer';
    }
  }
  region.onchange=provider.onchange=q.oninput=render;render();
}

return {scienceMarkup,setupScience};
})();window.BC.nations=(()=>{
const nationsMarkup = `
<section class="reader-page" aria-labelledby="nations-title">
  <header class="page-head"><span class="eyebrow">Beta</span><h1 id="nations-title">First Nations (Band) Navigator</h1>
    <p>Find a Nation’s official profile, territory statements, treaty maps and fisheries instruments. Regional links identify selected public sources. Other Nations may also have interests in the same waters.</p>
  </header>
  <div class="record-toolbar">
    <label>Nation, place or band number<input id="nation-query" type="search" placeholder="Try Triangle Island, Maa-nulth or 632"></label>
    <label>Browse by region<select id="nation-region"><option value="">All B.C. profiles</option></select></label>
  </div>
  <p id="nation-count" aria-live="polite"></p><div id="nation-cards" class="reading-list"></div>
  <button id="nation-more" type="button" hidden>Show more profiles</button>
  <section class="reader-card" aria-labelledby="nation-maps-title"><h2 id="nation-maps-title">Which map answers your question?</h2>
    <p>For a Nation’s account of its territory, start with its own publication. Use survey records and treaty schedules to identify particular land parcels. B.C.’s consultation service identifies Nations for follow-up. Title comes from the applicable agreement or judgment.</p>
    <p>For a fishing trip, check the licence holder, vessel, species, gear, dates and current area notices. Treaty fishing rights have specific beneficiaries and conditions. Landing, anchoring and entering a protected area can require separate authorizations.</p>
    <div id="nation-maps"></div>
  </section>
  <section aria-labelledby="nation-watch-title"><h2 id="nation-watch-title">Rules and proposals to track</h2>
    <p>For Triangle Island, check the federal marine-area regulations, the provincial ecological reserve and the fishery’s orders. DFO’s forward plan describes a proposed biodiversity measure. A published Gazette notice supplies its comment dates.</p>
    <p id="nation-freshness"></p><div id="nation-notices" aria-live="polite"></div>
    <label>Source topic<select id="nation-topic"><option value="">All source topics</option></select></label>
    <div id="nation-watch" class="reading-list"></div>
  </section>
  <p id="nation-credit"></p>
</section>`;

const regionNames = {
  wcvi_north:'West coast Vancouver Island, north',wcvi_south:'West coast Vancouver Island, south',
  offshore_north:'Offshore, north',offshore_south:'Offshore, south',haida_gwaii:'Haida Gwaii',
  north_coast:'North Coast',central_coast:'Central Coast',queen_charlotte_strait:'Queen Charlotte Strait',
  johnstone_strait:'Johnstone Strait',strait_georgia:'Strait of Georgia',juan_de_fuca:'Strait of Juan de Fuca'
};
function norm(value) {
  return String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/[’'ʼʔ:]/g,'').replace(/[‐‑–—-]/g,' ').replace(/\s+/g,' ').trim();
}
function filterNations(rows, query, region) {
  const words=norm(query).split(' ').filter(Boolean);
  return rows.filter(row => {
    if(region && !(row.regions || []).includes(region)) return false;
    const content=norm([row.number,row.name,row.display,row.places,...(row.regions || []).map(k=>regionNames[k])].filter(Boolean).join(' '));
    return words.every(word=>content.includes(word));
  }).sort((a,b)=>{
    const priority = n => [632,633].includes(n.number) ? 0 : n.sources?.length ? 1 : 2;
    return priority(a)-priority(b) || (a.display||a.name).localeCompare(b.display||b.name,'en-CA');
  });
}
const defaultMaps = [
  {id:'maps',title:'ISC public maps and Indigenous lands registries',url:'https://geo.sac-isc.gc.ca/Collection_de_cartes-Map_room/index_en.html'},
  {id:'clss',title:'Canada Lands Survey System',url:'https://clss.nrcan-rncan.gc.ca/map-carte-eng.php'},
  {id:'bc-cad',title:'B.C. consultation map guidance',url:'https://delivery.maps.gov.bc.ca/ess/rest/sites/cadb/viewers/cadb/VirtualDirectory/Resources/docs/Public_CAD-User_Overview_FAQ.pdf'}
];
function setupNations(context = {}) {
  const dataset=context.model?.governance || context.governance || {};
  const sources=dataset.sources || [], rows=dataset.nations || [], params=context.params || new URLSearchParams(globalThis.location?.search||'');
  const byId=new Map(sources.map(s=>[s.id,s]));
  const get=id=>document.getElementById(id);
  const el=(host,tag,value)=>{const item=document.createElement(tag);if(value!=null)item.textContent=value;host.append(item);return item;};
  const link=(host,title,url)=>{
    let parsed;
    try {parsed=new URL(url);} catch {return;}
    if(parsed.protocol!=='https:')return;
    const node=el(host,'a',title);node.href=parsed.href;node.rel='noopener noreferrer';node.target='_blank';return node;
  };
  const showSource=(host,item)=>{const li=el(host,'li');link(li,item.title,item.url);};
  const query=get('nation-query'),region=get('nation-region'),topic=get('nation-topic'),more=get('nation-more');
  if(!query||!region||!topic||!more)return;
  const select=(node,items)=>{for(const [value,title] of items){const op=el(node,'option',title);op.value=value;}};
  select(region,Object.entries(regionNames));
  select(topic,[...new Set(sources.map(s=>s.category))].sort().map(k=>[k,k]));
  const initial=params.get('region') || params.get('area');
  if(regionNames[initial])region.value=initial;
  query.value=params.get('q')||'';
  let limit=10;
  function renderDirectory(){
    const cards=get('nation-cards');cards.replaceChildren();
    const matches=filterNations(rows,query.value,region.value);
    const label=matches.length===1?'profile':'profiles';
    get('nation-count').textContent=rows.length ? matches.length+' '+label+' found. '+Math.min(limit,matches.length)+' shown.'
      : 'The directory snapshot is unavailable for this date. The official map links below remain available.';
    if(!matches.length&&rows.length){
      el(cards,'p',region.value?'No indexed profile matches these filters. Check the federal and provincial services below for this area, or select all B.C. profiles.':'No profile matches this search. Try another spelling or an ISC organization number.');
    }
    for(const n of matches.slice(0,limit)){
      const card=el(cards,'article');card.className='reader-card';
      el(card,'h3',n.display||n.name);
      const subtitle=['ISC '+n.number];
      if(n.name!==n.display && n.display)subtitle.push('Listed by ISC as '+n.name);
      if(n.places)subtitle.push(n.places);
      el(card,'p',subtitle.join(' · '));link(card,'Official federal profile',n.profile);
      const docs=(n.sources||[]).map(k=>byId.get(k)).filter(Boolean);
      if(docs.length){
        const section=el(card,'details');el(section,'summary','Territory, governance and local sources ('+docs.length+')');
        const ul=el(section,'ul');
        for(const doc of docs){const li=el(ul,'li');link(li,doc.title,doc.url);el(li,'p',doc.detail);}
      }
    }
    more.hidden=limit>=matches.length;
  }
  function renderWatch(){
    const host=get('nation-watch');host.replaceChildren();
    const rank=['reg','triangle','scott','scott-permit','dfo-plan','gaz1','gaz2','comment','open-comment'];
    const order=x=>rank.includes(x.id)?rank.indexOf(x.id):rank.length;
    const ordered=[...sources].filter(s=>!topic.value||s.category===topic.value).sort((a,b)=>order(a)-order(b)||a.title.localeCompare(b.title));
    for(const s of ordered){
      const card=el(host,'details');card.className='reader-card';
      el(card,'summary',s.title);
      el(card,'p',s.category+' · '+s.publisher);el(card,'p',s.detail);
      const meta=['Source selection reviewed '+(dataset.reviewed||'date unavailable')];
      if(s.checked)meta.push('HTTP check '+s.checked+' · '+s.status+(s.http?' ('+s.http+')':''));
      if(s.last_retrieved)meta.push('Last successful retrieval '+s.last_retrieved);
      if(!s.checked)meta.push('No automated HTTP check recorded');
      el(card,'p',meta.join('. ')+'.');
      if(s.history?.length)el(card,'p','Recorded source versions: '+s.history.map(v=>v.day+' ('+v.digest+')').join(', '));
      link(card,'Read the source',s.url);
      if(s.map_url){card.append(document.createTextNode(' · '));link(card,'Open the public map',s.map_url);}
    }
  }
  const maps=get('nation-maps');maps.replaceChildren();const ul=el(maps,'ul');
  for(const m of defaultMaps)showSource(ul,byId.get(m.id)||m);
  if(byId.has('atris'))showSource(ul,byId.get('atris'));
  get('nation-freshness').textContent=dataset.reviewed?'Source selection reviewed '+dataset.reviewed+'. The monitor records document changes and failed requests. Confirm the latest legal text and its effective date with the publisher.':'Read current instruments at the publishing agency.';
  const news=get('nation-notices');news.replaceChildren();
  const notices=dataset.notices||[],ed=dataset.editions||{};
  el(news,'p','Gazette issue indexes checked successfully: '+(ed.p1||0)+' in Part I and '+(ed.p2||0)+' in Part II. '+(notices.length?notices.length+' matching references.':'No matching references recorded in that coverage.'));
  if(notices.length){
    const list=el(news,'ul');
    for(const notice of notices){const li=el(list,'li');link(li,notice.issue_day+' · '+(notice.part==='p1'?'Part I':'Part II')+' · '+notice.title,notice.url);}
  }
  const credit=get('nation-credit');credit.replaceChildren();
  credit.append(document.createTextNode('Contains information licensed under the '));
  link(credit,'Open Government Licence – Canada','https://open.canada.ca/en/open-government-licence-canada');
  credit.append(document.createTextNode('. Directory attributes from Indigenous Services Canada and Crown-Indigenous Relations and Northern Affairs Canada'+(dataset.directory_as_of?' · '+dataset.directory_as_of:'')+'. Nation maps and documents are linked at their publishers.'));
  query.oninput=region.onchange=()=>{limit=10;renderDirectory();};
  more.onclick=()=>{limit+=20;renderDirectory();};topic.onchange=renderWatch;
  renderDirectory();renderWatch();
}

return {nationsMarkup,filterNations,setupNations};
})();window.BC.protections=(()=>{
const references = {
  plan: 'https://www.dfo-mpo.gc.ca/acts-lois/initiatives/rule-reglement-eng.htm',
  gazette: 'https://gazette.gc.ca/consult/consult1-eng.html',
  open: 'https://gazette.gc.ca/consult/consult2-eng.html',
  pacific: 'https://www.pac.dfo-mpo.gc.ca/consultation/index-eng.html',
  parksConsult: 'https://engage.gov.bc.ca/govtogetherbc/bc-parks-hub/',
  law: 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-2018-119/FullText.html',
  gazette2018: 'https://gazette.gc.ca/rp-pr/p2/2018/2018-06-27/html/sor-dors119-eng.html',
  bc: 'https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/196_2023',
  park: 'https://bcparks.ca/anne-vallee-triangle-island-ecological-reserve/',
  court: 'https://provincialcourt.bc.ca/navigating-court-case/traffic-ticket-bylaw/getting-ready-traffic-ticket-and-bylaw-court',
  federalTicket: 'https://www2.gov.bc.ca/assets/gov/law-crime-and-justice/courthouse-services/court-files-records/court-forms/traffic/ptr815.pdf',
};
const external = (name, key) =>
  '<a href="' + references[key] + '" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">' + name + '</a>';

const fields = {
  comment: [
    ['proposal','Proposal title or file number','text'],
    ['agency','Responsible agency','text'],
    ['citation','Official notice or provision','text'],
    ['deadline','Published deadline and time zone','text'],
    ['grounds','Grounds and waters affected','textarea','Use a general area, DFO subarea or named ground you are comfortable identifying.'],
    ['impact','Navigation, storm shelter or fishery impacts','textarea','Describe when the route or shelter matters, who relies on it and the impact of the proposed wording.'],
    ['evidence','Local observations and supporting evidence','textarea','Distinguish your observations from records. Cite public weather, chart or survey sources where possible.'],
    ['alternatives','Alternatives and conservation benefits','textarea','Consider seasonal limits, marked transit routes, habitat buffers or other workable safeguards.'],
    ['request','Requested change and reason','textarea','Identify the boundary, wording, implementation step or further analysis you are requesting.'],
  ],
  ticket: [
    ['notice','Issuing authority and notice type','text'],
    ['provision','Alleged offence and exact section','text'],
    ['served','Issue or service date, deadline and time zone','text'],
    ['route','Response route printed on the notice','text'],
    ['facts','Dated chronology and vessel particulars','textarea','Record local time, positions or distance to the low-water mark, activity and registered gross tonnage where relevant.'],
    ['safety','Conditions, decisions and alternatives','textarea','Record conditions you observed, available shelters or routes, decisions taken and when conditions changed.'],
    ['evidence','Documents and witnesses to review privately','textarea','Inventory original logs, chart tracks, vessel certificate, weather bulletins, photographs and witness accounts. Keep originals separately.'],
    ['questions','Questions for counsel or the registry','textarea','Record uncertainties about the applicable provision, date, evidence or procedure.'],
  ],
};
const headings = {comment:'Consultation comment',ticket:'Private ticket review notes'};
const byId = id => document.getElementById(id);

function workspace(kind) {
  const lines = fields[kind].map(([id, label, type, hint]) => {
    const base = 'protect-' + kind + '-' + id;
    const attributes = ' id="' + base + '" maxlength="9000" autocomplete="off"' + (hint?' aria-describedby="'+base+'-hint"':'');
    const entry = type === 'textarea' ? '<textarea rows="3"' + attributes + '></textarea>' : '<input type="text"' + attributes + '>';
    return '<div class="protect-entry"><label class="field" for="' + base + '">' + label + '</label>' +
      (hint ? '<small id="' + base + '-hint">' + hint + '</small>' : '') + entry +
      '<label class="protect-consent"><input type="checkbox" id="' + base + '-include"> Include <span class="protect-visually-hidden">' +
      label + ' </span>in text file</label></div>';
  }).join('');
  return '<div id="protect-' + kind + '-space" class="protect-space"><div class="protect-fields">' + lines +
    '</div><h3>Review selected text</h3><p>Only checked fields appear in the plain-text file.</p><pre id="protect-' + kind +
    '-preview" tabindex="0"></pre><div class="membership-actions"><button type="button" id="protect-' + kind +
    '-download" disabled>Download selected text</button><button type="button" id="protect-' + kind +
    '-save">Save private draft on this device</button><button type="button" id="protect-' + kind +
    '-restore" hidden>Restore saved draft</button><button type="button" id="protect-' + kind +
    '-forget" hidden>Delete saved copy</button></div><p role="status" aria-live="polite" id="protect-' + kind + '-status"></p></div>';
}

const protectionsMarkup = `<style>
.protect-sources,.protect-links{display:flex;flex-wrap:wrap;gap:.5rem 1.2rem}.protect-links{margin:1rem 0}
.protect-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:1.15rem 1.5rem}
.protect-entry{display:flex;flex-direction:column;align-items:stretch;min-width:0}.protect-entry .field{margin:0;font-weight:650}
.protect-entry input[type=text],.protect-entry textarea{box-sizing:border-box;width:100%;padding:.6rem;border:1px solid var(--line,#a5b7b5);border-radius:.25rem;font:inherit;margin-top:.35rem}
.protect-entry textarea{resize:vertical}.protect-entry small,.protect-consent{font-size:.92rem}.protect-consent{display:flex;align-items:center;gap:.4rem;margin-top:.3rem}
.protect-consent input{width:1rem;height:1rem}.protect-space pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#edf3ed;color:#1b3438;border-left:3px solid #227078;padding:1rem;font:inherit;min-height:3rem}
.protect-visually-hidden{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.protect-page details{margin:1rem 0;padding:1rem;border:1px solid var(--line,#a5b7b5);border-radius:.4rem;background:#fff}.protect-page summary{cursor:pointer;font-size:1.2rem;font-weight:700}
.protect-page li{margin:.5rem 0}.protect-page [hidden]{display:none!important}
</style><section class="page-head"><h1>Marine protections &amp; public input</h1><p>Check what applies on the water, follow proposed protections and prepare a comment or private ticket review.</p></section>
<div class="protect-page"><section class="reader-card"><h2>Scott Islands proposal watch</h2>
<p><strong>Regulatory planning stage · checked December 2, 2026</strong></p>
<p>DFO’s 2026–2028 plan anticipates a ministerial order for biodiversity protection in the Scott Islands Protected Marine Area. It describes a 30-day comment period after publication in the <i>Canada Gazette</i>, Part I. We could not verify a published opening date or deadline for this proposal.</p>
<p>Check the notice for its boundary, affected fishing activities, closing date and submission instructions. The Gazette says it publishes submitted comments, including those sent by email, subject to its terms.</p>
<p class="protect-sources">${external('DFO forward regulatory plan','plan')} ${external('Current Gazette consultations and deadlines','open')} ${external('Gazette commenting guide','gazette')} ${external('DFO Pacific consultations','pacific')} ${external('BC Parks engagement','parksConsult')}</p>
<button type="button" id="protect-use-scott">Start a comment about the Scott Islands plan</button></section>
<section class="reader-card"><h2>Triangle Island rules in force</h2>
<p>Three different boundaries matter near Triangle Island, west of Cape Scott. The chart can locate them. The federal rule measures distance from each island’s low-water mark.</p>
<ul><li><strong>Approach distance.</strong> Federal section 2(1)(e) prohibits being within 300 m of the low-water mark of Triangle, Sartine or Beresford islands. This applies regardless of vessel tonnage, subject to the regulation’s exceptions and permit provisions.</li>
<li><strong>Anchoring.</strong> Section 2(1)(f) prohibits anchoring vessels over 400 gross tonnes within one nautical mile (1,852 m) of the low-water mark of those same islands. A vessel of 400 gross tonnes or less is still subject to the 300 m rule.</li>
<li><strong>Safety and emergencies.</strong> Section 3 exempts section 2 activities carried out for public safety, national security or in response to an emergency. Applying it to a particular decision depends on what happened. The fishing and navigation exception in section 5 concerns paragraphs 2(1)(a) and (b) only.</li>
<li><strong>Provincial reserve.</strong> BC Parks identifies Anne Vallée (Triangle Island) Ecological Reserve as closed to the public. It is listed in the schedule to B.C. Reg. 196/2023. Section 2 requires a permit for entry, use or occupation and excludes scheduled reserves from ordinary access by foot or non-motorized boat.</li></ul>
<p>The federal regulation took effect June 27, 2018. The two distance rules above apply year-round. The provincial regulation took effect July 18, 2023. For an earlier event, check the legislation that applied on that date.</p>
<p class="protect-links"><a id="protect-anchor-map">Triangle Island anchoring reference</a><a id="protect-reserve-map">Provincial reserve boundary</a><a id="protect-federal-map">Federal wildlife area boundary</a></p>
<p class="protect-sources">${external('Federal regulation, sections 2–5','law')} ${external('Canada Gazette enactment','gazette2018')} ${external('B.C. regulation and schedule','bc')} ${external('BC Parks reserve information','park')}</p></section>
<section class="reader-card"><h2>Private preparation</h2><p>Your entries stay in this browser. Save a draft on this device only if you want to keep every field for later. The text download includes only the fields you individually select. A saved draft can be read by someone using this browser profile.</p>
<details id="protect-comment-details" open><summary>Prepare a consultation comment</summary><p>Use the official proposal and name the change you want. Review your selected text, then submit it yourself through the channel in the published notice. Remove names, exact fishing positions and other sensitive details unless you intend to make them public.</p>${workspace('comment')}</details>
<details id="protect-ticket-details"><summary>Prepare a private ticket review</summary><p>Use the exact notice you received to identify the issuing authority, response deadline and filing method. Preparing or downloading these notes does not file a dispute or extend a deadline. Confirm the correct procedure with the registry or a legal adviser before acting.</p>
<p class="protect-sources">${external('B.C. Provincial Court preparation guide','court')} ${external('B.C. federal contraventions notice of dispute form','federalTicket')}</p>${workspace('ticket')}</details></section></div>`;

function reviewedText(kind, draft) {
  const selected = fields[kind].flatMap(([key,label]) => {
    const value = typeof draft[key]?.value === 'string' ? draft[key].value.trim() : '';
    return value && draft[key].include === true ? [label + '\n' + value] : [];
  });
  return selected.length ? [headings[kind], ...selected].join('\n\n') + '\n' : '';
}

function setupProtections(ctx) {
  for (const [id, zone] of Object.entries({'anchor-map':'scott-triangle','reserve-map':'cpcad-592003013','federal-map':'cpcad-730060010'})) {
    byId('protect-' + id).href = ctx.link('home', {zone});
  }
  for (const kind of Object.keys(fields)) {
    const prefix = 'protect-' + kind + '-';
    const node = suffix => byId(prefix + suffix);
    const storageKey = 'bc-fishing.protections.v1.' + kind;
    const status = text => { node('status').textContent = text; };
    const inputs = fields[kind].map(([id]) => [id,node(id),node(id + '-include')]);
    const state = () => Object.fromEntries(inputs.map(([id,input,tick]) => [id,{value:input.value,include:tick.checked}]));
    function refresh() {
      const preview = reviewedText(kind, state());
      node('preview').textContent = preview || 'Select a completed field to preview its text.';
      node('download').disabled = !preview;
    }
    function savedButtons() {
      let saved = false;
      try { saved = localStorage.getItem(storageKey) !== null; } catch { /* Private browsing may disable device storage. */ }
      node('restore').hidden = !saved;
      node('forget').hidden = !saved;
    }
    for (const [,input,tick] of inputs) {
      input.addEventListener('input',refresh);
      tick.addEventListener('change',refresh);
    }
    node('download').onclick = () => {
      const text = reviewedText(kind,state());
      if (!text) return;
      const href = URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
      const a = document.createElement('a');
      a.href = href;
      a.download = kind === 'comment' ? 'marine-protection-comment.txt' : 'private-ticket-review.txt';
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(href),1000);
      status('Prepared the selected text for download.');
    };
    node('save').onclick = () => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(state()));
        savedButtons();
        status('Saved this workspace in this browser profile.');
      } catch { status('Device storage is unavailable. Download the selected text to keep it.'); }
    };
    node('restore').onclick = () => {
      if (inputs.some(([,input,tick]) => input.value || tick.checked) && !window.confirm('Replace the entries shown here with the saved draft?')) return;
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (!saved || typeof saved !== 'object' || Array.isArray(saved)) throw new Error('Invalid draft');
        for (const [id,input,tick] of inputs) {
          input.value = typeof saved[id]?.value === 'string' ? saved[id].value.slice(0,9000) : '';
          tick.checked = saved[id]?.include === true;
        }
        refresh(); status('Restored the private draft.');
      } catch { status('This saved draft could not be read.'); }
    };
    node('forget').onclick = () => {
      try {
        localStorage.removeItem(storageKey);
        savedButtons();
        status('Deleted the saved copy. Entries on this page will clear when you leave.');
      } catch { status('Device storage is unavailable.'); }
    };
    savedButtons(); refresh();
  }
  byId('protect-use-scott').onclick = () => {
    const entries = {proposal:'Scott Islands biodiversity protection regulations (forward regulatory plan)',agency:'Fisheries and Oceans Canada',citation:references.plan};
    for (const [id,value] of Object.entries(entries)) {
      const field = byId('protect-comment-' + id);
      if (!field.value.trim()) {
        field.value = value;
        field.dispatchEvent(new Event('input'));
      }
    }
    byId('protect-comment-details').open = true;
    byId('protect-comment-proposal').focus();
    byId('protect-comment-status').textContent = 'Added the planning reference to empty fields. Confirm the published notice before filing.';
  };
}

return {protectionsMarkup,reviewedText,setupProtections};
})();