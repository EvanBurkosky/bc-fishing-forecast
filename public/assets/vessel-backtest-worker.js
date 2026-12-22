const {backtestVessel,forecastVessel} = (()=>{
/** Private, trip-balanced test of set-level catch productivity. No storage or network access. */
const SPAWNING_SOURCE='https://www.dfo-mpo.gc.ca/species-especes/profiles-profils/lingcod-morue-lingue-eng.html';
const text=value=>String(value??'').trim();
const key=value=>text(value).toLowerCase().replace(/[_-]+/g,' ').replace(/\s+/g,' ');
const yes=value=>['true','yes','1'].includes(key(value));
const number=value=>value!==null && value!==undefined && text(value)!=='' && Number.isFinite(Number(value))?Number(value):null;
const mean=xs=>xs.reduce((s,x)=>s+x,0)/xs.length;
const dateOK=value=>/^\d{4}-\d\d-\d\d$/.test(value)&&new Date(value+'T12:00:00Z').toJSON()?.slice(0,10)===value;
const normalizePhase=value=>({ebb:'Ebb',ebbing:'Ebb',flood:'Flood',flooding:'Flood',slack:'Slack','slack water':'Slack'})[key(value)]??null;
const seasonNames=['Winter','Spring','Summer','Autumn'];
function seriesParts(row){
  return [text(row.vessel),key(row.species),key(row.taxon||row.species),key(row.gear),key(row.effort_unit)];
}
function numeric(row,field,lo,hi,pre){
  let x=pre?number(row[field]):null;
  // The intake joins only independent observations available before setting.
  if(x===null && ['sst_c','chlorophyll_mg_m3','current_speed_kn'].includes(field)){
    const match=row.source_join_features?.[field];
    if(match?.source && match.known_before_set===true && match.observed && match.available)x=number(match.value);
  }
  return x!==null && lo<=x && x<=hi?x:null;
}
function sourceContext(matches){
  const out={};
  for(const field of ['sst_c','chlorophyll_mg_m3','krill_density','tide_phase','current_speed_kn']){
    const item=matches?.[field];
    const value=field==='tide_phase'?normalizePhase(item?.value):number(item?.value);
    if(!item?.source||value===null)continue;
    out[field]={value,source:text(item.source),url:text(item.url),directions:text(item.directions),
      observed:text(item.observed),available:text(item.available),distance_km:number(item.distance_km),
      known_before_set:item.known_before_set===true};
  }
  return out;
}
function setConditions(row,species,taxon,day,pre){
  const spawn=key(row.spawning_observed);
  const month=Number(day.slice(5,7));
  const category=Math.floor((month%12)/3);
  const location=text(row.area).replace(/\s+/g,' ')||null;
  const measured=pre?normalizePhase(row.tide_phase):null;
  const station=row.source_join_features?.tide_phase;
  const tide=measured??(station?.known_before_set===true&&station.source&&station.observed&&station.available?
    normalizePhase(station.value):null);
  const features={season:seasonNames[category],area:location,tide,
    sst_c:numeric(row,'sst_c',-3,35,pre),bottom_temperature_c:numeric(row,'bottom_temperature_c',-3,35,pre),
    chlorophyll_mg_m3:numeric(row,'chlorophyll_mg_m3',0,500,pre),current_speed_kn:numeric(row,'current_speed_kn',0,25,pre),
    spawningSeason:(species==='lingcod'||taxon==='lingcod'||taxon==='ophiodon elongatus')?
        ([12,1,2,3].includes(month)?'Dec–Mar':'Apr–Nov'):null,
    spawningObserved:pre && ['yes','true','no','false'].includes(spawn)?(yes(spawn)?'Observed':'Recorded absent'):null};
  const index=number(row.plankton_index),protocol=key(row.plankton_unit);
  // A numerical plankton index is comparable only within the reported unit / method.
  const plankton=pre && index!==null && index>=0 && protocol?{value:index,unit:protocol}:null;
  return {features,plankton};
}
function collect(rows,asOf){
  const all=new Map(),bounds=new Map();
  for(const row of rows??[]){
    if(!row || typeof row!=='object')continue;
    const day=text(row.date??row.day),parts=seriesParts(row),[vessel,species,taxon,gear,effortUnit]=parts;
    if(!dateOK(day))continue;
    const trip=text(row.trip),set=text(row.set_id),tripKey=JSON.stringify([vessel,trip]);
    if(trip && vessel){
      const b=bounds.get(tripKey)??[day,day];
      bounds.set(tripKey,[day<b[0]?day:b[0],day>b[1]?day:b[1]]);
    }
    if(day>asOf)continue;
    if(parts.some(v=>!v))continue;
    if(['rockfish','rockfishes','groundfish','fish','mixed catch','unknown'].includes(taxon))continue;
    const id=JSON.stringify(parts);
    if(!all.has(id))all.set(id,{id,vessel,species,taxon,gear,effortUnit,records:new Map(),excluded:0});
    const s=all.get(id),effort=number(row.effort),explicitKg=number(row.caught_kg);
    const unit=key(row.unit),mass=number(row.catch);
    const kg=explicitKg??(['kg','kgs','kilogram','kilograms'].includes(unit)?mass:
                   mass!==null&&['lb','lb.','lbs','pound','pounds'].includes(unit)?mass*0.45359237:null);
    if(!trip||!set||!yes(row.zero_inclusive_series)||kg===null||kg<0||effort===null||effort<=0){s.excluded++;continue;}
    const {features,plankton}=setConditions(row,species,taxon,day,yes(row.conditions_known_before_set));
    const location=features.area;
    const latitude=number(row.latitude),longitude=number(row.longitude);
    const record={trip,set,day,kg,effort,area:location,features,plankton,
      latitude:latitude!==null&&Math.abs(latitude)<=90?latitude:null,
      longitude:longitude!==null&&Math.abs(longitude)<=180?longitude:null,
      source_context:sourceContext(row.source_context),source_join_features:sourceContext(row.source_join_features)};
    const eventKey=JSON.stringify([trip,set]);
    if(s.records.has(eventKey)){
      const old=s.records.get(eventKey);
      if(old!==null && JSON.stringify(old)!==JSON.stringify(record)){s.records.set(eventKey,null);s.excluded++;}
      s.excluded++; continue;
    }
    s.records.set(eventKey,record);
  }
  return {all,bounds};
}
function metadata(series){
  const {id,vessel,species,taxon,gear,effortUnit}=series;
  const records=[...series.records.values()].filter(Boolean);
  return {id,vessel,species,taxon,gear,effortUnit,sets:records.length,trips:new Set(records.map(r=>r.trip)).size,
    label:[vessel,taxon,gear,'kg / '+effortUnit].join(' · ')};
}
function vesselSeries(rows, options={}){
  const asOf=options.asOf??new Date().toISOString().slice(0,10);
  return [...collect(rows,asOf).all.values()].map(metadata).filter(s=>s.sets>0).sort((a,b)=>a.label.localeCompare(b.label));
}
function rowsForVesselSeries(rows,seriesId){
  return rows.filter(r=>r&&JSON.stringify(seriesParts(r))===seriesId);
}
const mainDefs=[
  ['season','Time of year'],['area','Fishing ground'],['tide','Tide phase'],['sst_c','Surface temperature','°C'],
  ['bottom_temperature_c','Bottom temperature','°C'],['chlorophyll_mg_m3','Chlorophyll-a','mg/m³'],
  ['current_speed_kn','Current speed','kn'],['spawningSeason','Lingcod spawning season (calendar)'],
  ['spawningObserved','Recorded spawning activity'],['plankton_index','Recorded plankton index','index']
];
const pairDefs=[['tide','spawningSeason'],['tide','spawningObserved'],['tide','sst_c'],['tide','bottom_temperature_c'],
  ['tide','chlorophyll_mg_m3'],['tide','plankton_index'],['sst_c','chlorophyll_mg_m3'],
  ['bottom_temperature_c','chlorophyll_mg_m3'],['spawningSeason','bottom_temperature_c']];
const pairId=(a,b)=>a+'×'+b;
const countTrips=(items,group)=>{
  const counts=new Map();
  for(const item of items){
    const value=group(item);
    if(value===null||value===undefined)continue;
    if(!counts.has(value))counts.set(value,new Set());
    counts.get(value).add(item.trip);
  }
  return counts;
};
function measuredForPlan(row,required,protocol){
  return !required||required.every(id=>id==='plankton_index'?row.plankton?.unit===protocol:row.features[id]!=null);
}
function encoders(train,planktonMethod,allowed){
  const specs=[],columns=[];
  const add=(id,label,fn,levels,source)=>{
    const counts=countTrips(train,fn);
    const supported=levels.filter(level=>(counts.get(level)?.size??0)>=3);
    if(supported.length<2)return;
    const start=columns.length;
    const codes=supported.length===2?1:supported.length;
    for(let i=0;i<codes;i++)columns.push({id,uses:[id]});
    specs.push({id,label,source,start,codes,levels:supported,category:r=>{
      const v=fn(r);return supported.includes(v)?v:null;
    }});
  };
  for(const [id,label,unit] of mainDefs){
    if(allowed&&!allowed.has(id))continue;
    let get=r=>r.features[id];
    let method;
    if(id==='plankton_index'){
      method=planktonMethod;
      if(!method)continue;
      get=r=>r.plankton?.unit===method?r.plankton.value:null;
    }
    if(unit){
      const values=train.map(get).filter(Number.isFinite).sort((a,b)=>a-b);
      if(values.length<6 || values[0]===values.at(-1))continue;
      const middle=values[Math.floor((values.length-1)/2)],lo=values[0],hi=values.at(-1);
      const fn=r=>{const v=get(r);return !Number.isFinite(v)||v<lo||v>hi?null:v<=middle?'Lower':'Higher';};
      add(id,label,fn,['Lower','Higher'],method);
      if(specs.at(-1)?.id===id)specs.at(-1).cutoff=middle;
      continue;
    }
    const counts=countTrips(train,get);
    const levels=[...counts].sort((a,b)=>b[1].size-a[1].size||a[0].localeCompare(b[0])).slice(0,8).map(([v])=>v).sort();
    add(id,label,get,levels,id==='spawningSeason'?SPAWNING_SOURCE:undefined);
  }
  const pairs=[];
  for(const [a,b] of pairDefs){
    const sa=specs.find(s=>s.id===a),sb=specs.find(s=>s.id===b);if(!sa||!sb)continue;
    const category=r=>{
      const x=sa.category(r),y=sb.category(r);
      if(!x||!y||x==='Slack'||y==='Slack')return null;
      return [x,y].join(' + ');
    };
    const cells=[...countTrips(train,category)];
    if(cells.length!==4 || cells.some(([,trips])=>trips.size<3))continue;
    const id=pairId(a,b),levels=cells.map(([name])=>name).sort();
    pairs.push({id,uses:[a,b],label:sa.label+' × '+sb.label,levels,category,start:columns.length,
      // Centered 2 x 2 contrast. Main effects stay in the fit when testing this interaction.
      sign:r=>{const value=category(r);return !value?0:[levels[0],levels[3]].includes(value)?1:-1;}});
    columns.push({id,uses:[a,b]});
  }
  function encode(r){
    const x=Array(columns.length+1).fill(0);x[0]=1;
    for(const s of specs){
      const v=s.category(r);if(v===null)continue;
      if(s.codes===1)x[1+s.start]=v===s.levels[0]?-1:1;
      else x[1+s.start+s.levels.indexOf(v)]=1;
    }
    for(const s of pairs)x[1+s.start]=s.sign(r);
    return x;
  }
  return {specs,pairs,columns:[{id:'intercept',uses:[]},...columns],encode};
}
// Penalized least squares minimizes Brier loss on binary catches. Equal total
// weight per trip prevents one densely logged trip from dominating the model.
function fitMatrix(train,model,threshold){
  const n=model.columns.length;
  const matrix=Array.from({length:n},()=>new Float64Array(n));
  const rhs=new Float64Array(n);
  const counts=new Map();for(const r of train)counts.set(r.trip,1+(counts.get(r.trip)??0));
  for(const r of train){
    const x=model.encode(r),w=1/counts.get(r.trip),y=+(r.kg/r.effort>=threshold);
    const nonzero=[];for(let i=0;i<n;i++)if(x[i])nonzero.push(i);
    for(const i of nonzero){rhs[i]+=w*x[i]*y;for(const j of nonzero)matrix[i][j]+=w*x[i]*x[j];}
  }
  rhs[0]+=.5;
  for(let i=0;i<n;i++)matrix[i][i]+=i===0?1:model.columns[i].uses.length>1?4:2;
  return include=>{
    const ids=model.columns.flatMap((c,i)=>i===0||include(c)?[i]:[]);
    const m=ids.map(i=>Float64Array.from([...ids.map(j=>matrix[i][j]),rhs[i]]));
    // Ridge diagonal makes the normal equations positive definite.
    for(let k=0;k<ids.length;k++){
      for(let i=k+1;i<ids.length;i++){
        const v=m[i][k]/m[k][k];for(let j=k+1;j<=ids.length;j++)m[i][j]-=v*m[k][j];
      }
    }
    const weights=new Float64Array(n);
    for(let i=ids.length-1;i>=0;i--){
      let v=m[i][ids.length];for(let j=i+1;j<ids.length;j++)v-=m[i][j]*weights[ids[j]];
      weights[ids[i]]=v/m[i][i];
    }
    return x=>Math.max(.01,Math.min(.99,x.reduce((v,d,i)=>v+d*weights[i],0)));
  };
}
function band(rows,relative=false,tail=.025){
  if(rows.length<3)return [null,null];
  let state=187321;
  const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
  const block=Math.max(2,Math.round(Math.sqrt(rows.length))),samples=[];
  const prediction=[0],baseline=[0];
  // Prefix sums over a circular copy keep larger logbooks practical on a phone.
  for(let i=0;i<rows.length+block;i++){
    const row=rows[i%rows.length];
    prediction.push(prediction[i]+(relative?row.brier:row));
    baseline.push(baseline[i]+(relative?row.baselineBrier:1));
  }
  for(let b=0;b<1000;b++){
    let total=0,base=0;
    for(let k=0;k<rows.length;k+=block){
      const start=Math.floor(rand()*rows.length);
      const end=start+Math.min(block,rows.length-k);
      total+=prediction[end]-prediction[start];base+=baseline[end]-baseline[start];
    }
    const val=relative?1-total/base:total/base;if(Number.isFinite(val))samples.push(val);
  }
  if(!samples.length)return [null,null];
  samples.sort((a,b)=>a-b);
  return [samples[Math.floor(tail*(samples.length-1))],samples[Math.ceil((1-tail)*(samples.length-1))]];
}
function tripValues(rows){
  const trips=new Map();for(const row of rows){
    if(!trips.has(row.trip))trips.set(row.trip,[]);
    trips.get(row.trip).push(row);
  }
  return [...trips.values()];
}
function effects(id,label,items,validation,interaction=false){
  const groups=tripValues(items),supportTrips=groups.length,supportSets=items.length;
  const byLevel=new Map();
  for(const r of items){
    if(!byLevel.has(r.category))byLevel.set(r.category,[]);byLevel.get(r.category).push(r);
  }
  const categories=[...byLevel].map(([level,rows])=>({level,n:rows.length,trips:tripValues(rows).length,
    observedRate:mean(rows.map(r=>r.outcome))})).sort((a,b)=>a.level.localeCompare(b.level));
  const supportedLevels=categories.filter(c=>c.trips>=3);
  const delta=groups.map(rs=>mean(rs.map(r=>r.delta)));
  const deltaBrier=delta.length?mean(delta):null;
  const interval=band(delta,false,.025/(mainDefs.length+pairDefs.length));
  const successTrips=groups.filter(rs=>rs.some(r=>r.outcome===1)).length;
  const missTrips=groups.filter(rs=>rs.some(r=>r.outcome===0)).length;
  const enough=supportTrips>=8 && supportSets>=16 && Math.min(successTrips,missTrips)>=3 && supportedLevels.length>=(interaction?4:2);
  // In a purely seasonal fishery the full and season-only models can tie while
  // both beat a model omitting season. Test that specific comparison directly.
  const supported=Boolean(enough && (id==='season'||validation.skill>0) && interval[0]!==null && interval[0]>0);
  const pattern=categories.slice(0,8).map(c=>c.level+' '+Math.round(c.observedRate*100)+'% ('+c.n+' sets)').join(' · ');
  return {key:id,label,deltaBrier,interval,supportTrips,supportSets,supported,pattern,categories,
    reason:!enough?'Too few comparable held-out trips across conditions.':!supported?'No repeatable improvement established.':'Held-out predictions improved when this factor was included.'};
}
function backtestVessel(rows,{seriesId,threshold,allowed,required,planktonProtocol,asOf=new Date().toISOString().slice(0,10)}={}){
  threshold=number(threshold);
  const {all,bounds}=collect(rows,asOf),s=all.get(seriesId);
  const coverage={sets:0,trips:0,heldOutSets:0,heldOutTrips:0,excluded:s?.excluded??0};
  const incomplete=reason=>({status:'insufficient',reason,coverage,threshold,effortUnit:s?.effortUnit??null,predictions:[],drivers:[],interactions:[]});
  if(!dateOK(asOf))return incomplete('Use a valid analysis cutoff date.');
  if(threshold===null||threshold<=0)return incomplete('Enter a positive good-catch threshold in kg per effort unit.');
  if(!s)return incomplete('Choose a vessel, target species, gear and effort unit from confirmed records.');
  const records=[...s.records.values()].filter(r=>r&&measuredForPlan(r,required,planktonProtocol)),sets=tripValues(records);
  const trips=sets.map(events=>{
    const id=events[0].trip,[start,end]=bounds.get(JSON.stringify([s.vessel,id]));
    return {id,start,end,events};
  }).filter(t=>t.end<=asOf).sort((a,b)=>a.start.localeCompare(b.start)||a.end.localeCompare(b.end)||a.id.localeCompare(b.id));
  coverage.sets=trips.reduce((n,t)=>n+t.events.length,0);coverage.trips=trips.length;
  if(trips.length<14||coverage.sets<24)return incomplete('Need at least 14 identified trips and 24 comparable sets, including unsuccessful sets.');
  if(!trips.some(t=>t.events.some(r=>r.kg===0)))return incomplete('This series has no explicit zero-catch set. Include the complete set log with recorded zero catches.');
  const days=[...new Set(trips.map(t=>t.start))];
  const warm=Math.max(6,Math.floor(days.length*.35));
  if(days.length-warm<4)return incomplete('Need later trips on at least four distinct departure dates.');
  const step=Math.max(1,Math.ceil((days.length-warm)/5));
  const predictions=[],audit=new Map();
  let planktonMethod=planktonProtocol;
  const dimension=(id,x)=>{if(!audit.has(id))audit.set(id,[]);audit.get(id).push(x);};
  for(let i=warm;i<days.length;i+=step){
    const start=days[i],next=days[i+step]??'9999-12-31';
    const earlier=trips.filter(t=>t.end<start),train=earlier.flatMap(t=>t.events);
    if(earlier.length<6 || !train.some(r=>r.kg===0) || new Set(train.map(r=>r.kg/r.effort>=threshold)).size<2)continue;
    if(!planktonMethod){
      const methods=[...countTrips(train,r=>r.plankton?.unit)].filter(([,ids])=>ids.size>=3)
        .sort((a,b)=>b[1].size-a[1].size||a[0].localeCompare(b[0]));
      planktonMethod=methods[0]?.[0];
    }
    const model=encoders(train,planktonMethod,allowed),fit=fitMatrix(train,model,threshold),full=fit(()=>true),base=fit(c=>c.id==='season');
    const reduced=[...model.specs,...model.pairs].map(spec=>({spec,
       predict:fit(c=>c.id!==spec.id&&!c.uses.includes(spec.id))}));
    const trainingThrough=earlier.reduce((m,t)=>t.end>m?t.end:m,'');
    for(const trip of trips.filter(t=>t.start>=start && t.start<next)){
      const scored=trip.events.map(r=>{
        const x=model.encode(r),prob=full(x),baseline=base(x),outcome=+(r.kg/r.effort>=threshold);
        const brier=(prob-outcome)**2;
        let biggest=.02,mainFactor=null;
        for(const {spec,predict} of reduced){
          const category=spec.category(r);
          if(category!==null){
            const reducedProbability=predict(x),change=prob-reducedProbability;
            dimension(spec.id,{trip:trip.id,category,outcome,cutoff:spec.cutoff,delta:(reducedProbability-outcome)**2-brier});
            if(Math.abs(change)>biggest){
              biggest=Math.abs(change);
              mainFactor=spec.label+' ('+category+') '+(change>0?'raised':'lowered')+' the fitted estimate by '+
                Math.round(biggest*100)+' percentage points compared with omitting it.';
            }
          }
        }
        return {setId:r.set,date:r.day,area:r.area,latitude:r.latitude,longitude:r.longitude,
          probability:prob,baselineProbability:baseline,outcome,brier,baseLoss:(baseline-outcome)**2,
          actualKgPerEffort:r.kg/r.effort,mainFactor,source_context:r.source_context,source_join_features:r.source_join_features};
      });
      const areas=[...new Set(trip.events.map(r=>r.area).filter(Boolean))];
      predictions.push({trip:trip.id,date:trip.start,through:trip.end,trainingThrough,area:areas.join(', ')||null,
        sets:scored.length,setIds:trip.events.map(e=>e.set),setPredictions:scored,successes:scored.reduce((n,r)=>n+r.outcome,0),probability:mean(scored.map(r=>r.probability)),
        observedRate:mean(scored.map(r=>r.outcome)),baselineProbability:mean(scored.map(r=>r.baselineProbability)),
        brier:mean(scored.map(r=>r.brier)),baselineBrier:mean(scored.map(r=>r.baseLoss)),
        actualKgPerEffort:trip.events.reduce((n,r)=>n+r.kg,0)/trip.events.reduce((n,r)=>n+r.effort,0)});
    }
  }
  coverage.heldOutTrips=predictions.length;coverage.heldOutSets=predictions.reduce((n,r)=>n+r.sets,0);
  if(predictions.length<6||coverage.heldOutSets<10)return incomplete('Need more later trips with earlier examples on both sides of the threshold.');
  const skill=t=>1-mean(t.map(r=>r.brier))/mean(t.map(r=>r.baselineBrier));
  const validation={brier:mean(predictions.map(r=>r.brier)),baselineBrier:mean(predictions.map(r=>r.baselineBrier)),
    meanProbability:mean(predictions.map(r=>r.probability)),observedRate:mean(predictions.map(r=>r.observedRate)),
    skill:skill(predictions),skillInterval:band(predictions,true)};
  const drivers=mainDefs.map(([id,label,unit])=>{
    const items=audit.get(id)??[],res=effects(id,label,items,validation);
    const cuts=[...new Set(items.map(r=>r.cutoff).filter(Number.isFinite))].sort((a,b)=>a-b);
    if(cuts.length){
      const range=cuts.length===1?String(cuts[0]):cuts[0]+'–'+cuts.at(-1);
      const units=id==='plankton_index'?planktonMethod:unit;
      res.pattern+=' · Lower/higher split at the earlier trips’ median ('+range+' '+units+').';
    }
    return res;
  });
  const interactions=pairDefs.map(([a,b])=>{const id=pairId(a,b);
    return effects(id,mainDefs.find(d=>d[0]===a)[1]+' × '+mainDefs.find(d=>d[0]===b)[1],audit.get(id)??[],validation,true);});
  return {status:'ready',coverage,threshold,effortUnit:s.effortUnit,validation,predictions,drivers,interactions,
    grounds:[...new Set(trips.flatMap(t=>t.events.map(r=>r.area)).filter(Boolean))].sort(),
    sources:s.species==='lingcod'||s.taxon==='lingcod'?[SPAWNING_SOURCE]:[],
    limitations:['Tests predict the fraction of sets reaching your catch-rate threshold. Trips have equal weight in the reported error.',
      'Each held-out block uses earlier completed trips. Ocean measurements qualify only if available before fishing.',
      'Condition comparisons describe these sampled trips. They cannot establish what caused the catch.',
      'The lingcod calendar marks a typical spawning season. Recorded activity requires a separate pre-set observation.']};
}

/** Refit the private model on completed trips for the exact information in the proposed set. */
function forecastVessel(rows,{seriesId,threshold,asOf,plan}={}){
  const insufficient=(reason,details={})=>({status:'insufficient',reason,...details});
  if(!dateOK(asOf)||!dateOK(plan?.date)||plan.date<asOf)
    return insufficient('Choose a set date on or after the issue date.');
  if(!text(plan.area))return insufficient('Choose a fishing ground from your logbook.');
  const midnight=day=>Date.parse(day+'T00:00:00Z');
  const cutoff=new Date(midnight(asOf)-86400000).toISOString().slice(0,10);
  const {all,bounds}=collect(rows,cutoff),series=all.get(seriesId);
  if(!series)return insufficient('No earlier records match this boat, species, gear and unit of effort.');
  // A planned set has no catch or effort label. Only the skipper's dated scenario enters the model.
  const proposed=setConditions({...plan,source_join_features:null},series.species,series.taxon,plan.date,true);
  const allowed=new Set(['area','season']);
  if(proposed.features.spawningSeason)allowed.add('spawningSeason');
  const options={tide:'tide_phase',sst_c:'sst_c',bottom_temperature_c:'bottom_temperature_c',
    chlorophyll_mg_m3:'chlorophyll_mg_m3',current_speed_kn:'current_speed_kn',spawningObserved:'spawning_observed',
    plankton_index:'plankton_index'};
  for(const [id,field] of Object.entries(options)){
    if(!text(plan[field]))continue;
    const value=id==='plankton_index'?proposed.plankton:proposed.features[id];
    if(value==null)return insufficient('Check the value and units for '+mainDefs.find(d=>d[0]===id)[1]+'.');
    allowed.add(id);
  }
  // A set with unknown tide cannot validate odds conditional on an ebb or flood.
  // Both the model and its baseline see the identical, complete-input sample.
  const required=[...allowed].filter(id=>Object.hasOwn(options,id)),protocol=proposed.plankton?.unit;
  const train=[...series.records.values()].filter(r=>r&&bounds.get(JSON.stringify([series.vessel,r.trip]))[1]<=cutoff&&
    measuredForPlan(r,required,protocol));
  const test=backtestVessel(rows,{seriesId,threshold,asOf:cutoff,allowed,required,planktonProtocol:protocol});
  if(test.status!=='ready')return insufficient(test.reason,{coverage:test.coverage});
  const validation=test.validation;
  const trainingThrough=train.reduce((last,r)=>r.day>last?r.day:last,'');
  const trainingFrom=train.reduce((first,r)=>r.day<first?r.day:first,'9999');
  const gap=(a,b)=>Math.round((midnight(a)-midnight(b))/86400000);
  const longestTestedGap=Math.max(...test.predictions.map(t=>gap(t.through,t.trainingThrough)));
  const audit={issued:asOf,target:plan.date,ground:proposed.features.area,trainingFrom,trainingThrough,
    trainingSets:train.length,trainingTrips:new Set(train.map(r=>r.trip)).size,longestTestedGap,validation,
    threshold:Number(threshold),effortUnit:series.effortUnit,coverage:test.coverage};
  if(gap(plan.date,trainingThrough)>longestTestedGap)
    return insufficient('The planned set is further from the last logged trip than any interval tested. Add more recent trips.',audit);
  if(!(validation.skillInterval?.[0]>0))
    return insufficient('With the chosen inputs, the model has yet to beat a seasonal forecast reliably on later trips.',audit);
  const model=encoders(train,proposed.plankton?.unit,allowed);
  const given=model.specs.filter(s=>allowed.has(s.id)&&Object.hasOwn(options,s.id));
  const unsupported=[...allowed].filter(id=>Object.hasOwn(options,id)&&
    !given.some(s=>s.id===id&&s.category(proposed)!==null));
  if(unsupported.length)return insufficient('Your earlier trips do not cover the planned '+unsupported.map(id=>
    mainDefs.find(d=>d[0]===id)[1].toLowerCase()).join(', ')+'.',audit);
  const categories=given.map(s=>s.category(proposed));
  const analogues=train.filter(r=>r.area===proposed.features.area&&r.features.season===proposed.features.season&&
    given.every((s,i)=>s.category(r)===categories[i]));
  const comparableTrips=new Set(analogues.map(r=>r.trip)).size;
  if(comparableTrips<3)return insufficient('Fewer than three earlier trips sampled this ground and season under the selected conditions.',audit);
  if(new Set(train.map(r=>r.area)).size>1&&!model.specs.some(s=>s.id==='area'&&s.category(proposed)!==null))
    return insufficient('The selected ground has too little coverage in this fitted model.',audit);
  const matching=new Set(analogues.map(r=>JSON.stringify([r.trip,r.set])));
  const testedAnalogues=test.predictions.filter(trip=>
    trip.setPredictions.some(r=>matching.has(JSON.stringify([trip.trip,r.setId]))));
  if(testedAnalogues.length<3)return insufficient('Fewer than three held-out trips tested this ground, season and combination of conditions.',audit);
  const lastComparable=analogues.reduce((last,r)=>r.day>last?r.day:last,'');
  const fit=fitMatrix(train,model,Number(threshold));
  const x=model.encode(proposed),probability=fit(()=>true)(x),baseline=fit(c=>c.id==='season')(x);
  const bin=p=>Math.min(4,Math.floor(5*p));
  const matched=test.predictions.map(t=>t.setPredictions.filter(s=>bin(s.probability)===bin(probability))).filter(t=>t.length);
  return {...audit,status:'ready',probability,baseline,comparableTrips,comparableSets:analogues.length,
    testedComparableTrips:testedAnalogues.length,lastComparable,
    conditions:given.map((s,i)=>s.label+' · '+categories[i]),reliability:{sets:matched.reduce((n,t)=>n+t.length,0),
      trips:matched.length,observed:matched.length?mean(matched.map(t=>mean(t.map(s=>s.outcome)))):null}};
}

return {vesselSeries,rowsForVesselSeries,backtestVessel,forecastVessel};
})();

self.onmessage=({data})=>{
  try{
    const score=data.options?.plan?forecastVessel:backtestVessel;
    self.postMessage({result:score(data.rows,data.options)});
  }
  catch(error){self.postMessage({error:error.message||'The logbook test failed.'});}
};
