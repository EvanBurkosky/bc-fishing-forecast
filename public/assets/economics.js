window.BC.calc=(()=>{
/** Evaluate a private trip budget in CAD. All prices and quantities are user inputs. */
const costGroups = [
  ["trip","Trip and fuel",[
    ["days","Days at sea","days"],["runHours","Running hours","h"],["runBurn","Running fuel burn","L/h"],
    ["fishHours","Fishing hours","h"],["fishBurn","Fishing fuel burn","L/h"],["fuel","Fuel price","CAD/L"]]],
  ["handling","Landing and monitoring",[
    ["seaObserver","At-sea observer","CAD/trip"],["dockObserver","Dockside monitoring","CAD/trip"],
    ["em","Electronic monitoring","CAD/trip"],["landing","Landing fees","CAD/trip"],
    ["landingLb","Landing fees per pound","CAD/lb"],["offload","Fixed offload","CAD/trip"],
    ["offloadLb","Offload per landed pound","CAD/lb"],["freight","Freight","CAD/trip"]]],
  ["supplies","Crew supplies and operations",[
    ["ice","Ice","CAD/trip"],["bait","Bait","CAD/trip"],["maintenance","Maintenance allowance","CAD/trip"],
    ["other","Other trip costs","CAD/trip"]]],
  ["fixed","Annual allocations",[
    ["licenceAnnual","Annual licence expense","CAD/year"],["capitalAnnual","Annual vessel / capital charge","CAD/year"],
    ["annualDays","Planned fishing days per year","days/year"]]]
];
const lineFields=[
  ["species","Species"],["catchLow","Low catch (lb)"],["catch","Base catch (lb)"],["catchHigh","High catch (lb)"],
  ["priceLow","Low price (CAD/lb)"],["price","Base price (CAD/lb)"],["priceHigh","High price (CAD/lb)"]
];
const optionalCostIds=new Set(["seaObserver","dockObserver","em","landing","landingLb","offload","offloadLb","freight","ice","bait","maintenance","other","licenceAnnual","capitalAnnual"]);
const empty=value=>value===undefined||value===null||String(value).trim()==="";
const blankLine=(species="")=>({species,role:"target",quotaMode:"",quotaBasis:"landed"});
function newTrip(species=""){
  return {title:"",gear:"",area:"",crewMode:"",foodMode:"",costs:{},lines:[blankLine(species)],acceptZero:false};
}
function newLine(species=""){return blankLine(species);}
function assessTrip(s){
  const problems=new Set();
  const labelMap=new Map(costGroups.flatMap(g=>g[2].map(([k,l])=>[k,l])));
  function number(raw,label,{optional=false,positive=false}={}){
    if(empty(raw)){if(!optional)problems.add(label+" is missing");return 0;}
    const n=Number(raw);
    if(!Number.isFinite(n)||n<0||(positive&&n===0)){problems.add(label+(positive?" must be greater than zero":" must be a nonnegative number"));return 0;}
    return n;
  }
  const c=s.costs||{};
  const cost=k=>number(c[k],labelMap.get(k)||k,{optional:s.acceptZero===true&&optionalCostIds.has(k)});
  const seaDays=number(c.days,"Days at sea",{positive:true});
  const run=cost("runHours"),fish=cost("fishHours");
  const fuelLitres=run*number(c.runBurn,"Running fuel burn",{optional:run===0})+fish*number(c.fishBurn,"Fishing fuel burn",{optional:fish===0});
  const fuelCost=fuelLitres*number(c.fuel,"Fuel price",{optional:fuelLitres===0});
  if(seaDays>0&&run+fish>24*seaDays+1e-9)problems.add("Running and fishing hours exceed the time at sea");
  const fixedHandling=cost("landing")+cost("offload"),perPound=cost("landingLb")+cost("offloadLb");
  const monitoring=cost("seaObserver")+cost("dockObserver")+cost("em");
  const supplies=cost("ice")+cost("bait")+cost("freight")+cost("maintenance")+cost("other");
  let food=0;
  if(s.foodMode==="total")food=number(c.foodTotal,"Food total",{optional:s.acceptZero===true});
  else if(s.foodMode==="per_day")food=number(c.foodDay,"Food per person-day")*number(c.persons,"People provisioned",{positive:true})*seaDays;
  else problems.add("Choose how to calculate food");
  const licence=cost("licenceAnnual"),capital=cost("capitalAnnual");
  const annual=number(c.annualDays,"Annual fishing days",{optional:licence+capital===0,positive:licence+capital>0});
  const licenceAllocation=annual?licence*seaDays/annual:0,capitalAllocation=annual?capital*seaDays/annual:0;
  let fixedCrew=0,share=0;
  if(s.crewMode==="flat")fixedCrew=number(c.crewTotal,"Fixed crew wages");
  else if(s.crewMode==="day")fixedCrew=number(c.crewDay,"Daily wage per crew member")*number(c.paidCrew,"Paid crew count",{positive:true})*seaDays;
  else if(["gross","after_direct"].includes(s.crewMode)){share=number(c.share,"Crew share (%)")/100;if(share>1)problems.add("Crew share exceeds 100%");}
  else if(s.crewMode!=="none")problems.add("Choose how crew are paid");
  if(!s.gear?.trim())problems.add("Fishing gear is missing");
  const lines=s.lines||[];
  if(!lines.length)problems.add("Add at least one target or bycatch species");
  const speciesLines=lines.map((line,i)=>{
    const prefix="Line "+(i+1)+" ("+(line.species||"unnamed")+") ";
    if(!line.species?.trim())problems.add("Line "+(i+1)+" species is missing");
    const base=number(line.catch,prefix+"base catch");
    const pounds=[empty(line.catchLow)?base:number(line.catchLow,prefix+"low catch"),base,empty(line.catchHigh)?base:number(line.catchHigh,prefix+"high catch")];
    const price=number(line.price,prefix+"base price",{optional:!empty(line.catch)&&pounds.every(v=>v===0)});
    const prices=[empty(line.priceLow)?price:number(line.priceLow,prefix+"low price"),price,empty(line.priceHigh)?price:number(line.priceHigh,prefix+"high price")];
    if(pounds[0]>base||base>pounds[2]||prices[0]>price||price>prices[2])problems.add(prefix+"low/base/high inputs are out of order");
    let rate=0,opportunity=0,extra=0,reported=0;
    if(line.quotaMode==="lease")rate=number(line.quotaRate,prefix+"quota lease price");
    else if(line.quotaMode==="owned"){if(line.useOpportunity===true)opportunity=number(line.opportunity,prefix+"owned-quota opportunity rate");}
    else if(line.quotaMode!=="none")problems.add(prefix+"quota treatment is missing");
    if(line.quotaMode==="lease"||line.quotaMode==="owned"){
      if(line.quotaBasis==="dead")extra=number(line.dead,prefix+"additional dead discards (lb)");
      else if(line.quotaBasis==="reported")reported=number(line.reportedQuota,prefix+"reported or expected quota pounds");
      else if(line.quotaBasis!=="landed")problems.add(prefix+"quota calculation basis is missing");
    }
    return {name:line.species||"",role:line.role||"target",pounds,prices,rate,opportunity,quotaBasis:line.quotaBasis,reported,extra};
  });
  const calculations=["low","base","high"].map((level,index)=>{
    let revenue=0,lb=0,lease=0,opportunity=0;
    const breakdown=speciesLines.map(line=>{
      const pounds=line.pounds[index],price=line.prices[index],quotaPounds=line.quotaBasis==="reported"?line.reported:pounds+line.extra;
      const gross=pounds*price,fee=quotaPounds*line.rate,opp=quotaPounds*line.opportunity;
      lb+=pounds;revenue+=gross;lease+=fee;opportunity+=opp;
      return {name:line.name,role:line.role,pounds,price,revenue:gross,quotaPounds,lease:fee,opportunity:opp};
    });
    const handling=fixedHandling+lb*perPound;
    const direct=fuelCost+monitoring+handling+supplies+food+lease;
    const crew=fixedCrew+share*(s.crewMode==="after_direct"?Math.max(0,revenue-direct):Math.max(0,revenue));
    const cash=revenue-direct-crew;
    const allocated=licenceAllocation+capitalAllocation+opportunity;
    const net=cash-allocated;
    // At full-cost break-even, revenue covers direct costs and all nonnegative allocations.
    // Reimbursement of direct expenses precedes crew share only for the after-direct mode.
    let requiredRevenue=null;
    if(share<1)requiredRevenue=s.crewMode==="after_direct"?direct+(allocated+fixedCrew)/(1-share):(direct+allocated+fixedCrew)/(1-share);
    else if(s.crewMode==="after_direct"&&allocated+fixedCrew===0)requiredRevenue=direct;
    else if(direct+allocated+fixedCrew===0)requiredRevenue=0;
    return {level,lb,revenue,lease,opportunity,fuelLitres,fuelCost,monitoring,handling,supplies,food,direct,crew,cash,
      licenceAllocation,capitalAllocation,net,perDay:seaDays?net/seaDays:null,breakEven:lb&&requiredRevenue!==null?requiredRevenue/lb:null,breakdown};
  });
  return {complete:problems.size===0,missing:[...problems],scenarios:calculations};
}

const validDay=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d+"T12:00:00Z"))&&new Date(d+"T12:00:00Z").toISOString().slice(0,10)===d;
function tripEnd(trip){
  const days=Number(trip.costs?.days);
  if(!validDay(trip.start)||!Number.isFinite(days)||days<=0)return null;
  const end=new Date(Date.parse(trip.start+"T12:00:00Z")+(Math.ceil(days)-1)*86400000);
  return Number.isFinite(+end)?end.toISOString().slice(0,10):null;
}
function hasQuote(trip,end,today){
  return !!(trip.pricesChecked&&end&&validDay(trip.quoteAsOf)&&validDay(trip.quoteThrough)&&trip.quoteAsOf<=today&&trip.quoteAsOf<=trip.start&&trip.quoteAsOf<=trip.quoteThrough&&trip.quoteThrough>=end);
}

/** Re-price one target line against comparable public annual kg/event and a private boat budget. */
function compareGrounds(trip,{events,lineIndex,sector,grounds=[],fisheries=[],rules=null,today=new Date().toISOString().slice(0,10)}){
  const fail=message=>({message,rows:[],excluded:0});
  const base=assessTrip(trip),idx=Number(lineIndex),line=trip.lines[idx];
  if(!base.complete)return fail("Complete the private trip budget first.");
  if(!line||line.role==="bycatch"||Number(line.catch)<=0)return fail("Choose a target line with positive base landed pounds.");
  const count=Number(events);
  if(!Number.isInteger(count)||count<1)return fail("Enter a positive whole number of fishing events.");
  if(!hasQuote(trip,trip.start,today)||!validDay(trip.start))return fail("Check buyer prices for every retained species and enter a quote valid from the trip start.");
  if(!sector||!Array.isArray(rules))return fail("Choose a fishery sector with a current rules snapshot.");
  const norm=x=>String(x||"").trim().toLowerCase();
  const species=fisheries.find(f=>[f.name,f.id].some(n=>norm(n)===norm(line.species)));
  if(!species)return fail("Choose a species recognized by the fishery catalog.");
  const taxa=new Set(grounds.filter(g=>g.species===species.id).map(g=>norm(g.taxon)).filter(Boolean));
  if(taxa.size>1)return fail("This group combines multiple taxa. Choose a named target with its own buyer quote before comparing grounds.");
  const rows=[],routeIssues=[];let excluded=0;
  const checkedThrough=tripEnd(trip);
  for(const ground of grounds){
    if(ground.species!==species.id||norm(ground.gear)!==norm(trip.gear)||ground.sector!==sector||Number(ground.last)>=Number(trip.start.slice(0,4))||!ground.pfma||!(Number(ground.rate)>0))continue;
    const option=structuredClone(trip),target=option.lines[idx];
    const route=trip.groundRoutes?.[ground.pfma]||{};
    if(!empty(route.departurePort))option.departurePort=String(route.departurePort).trim();
    for(const key of ["runHours","runBurn","days"])if(!empty(route[key]))option.costs[key]=route[key];
    const end=tripEnd(option);
    const landed=count*Number(ground.rate)/.45359237;
    target.catch=Number(landed.toFixed(2));
    for(const key of ["catchLow","catchHigh"])if(!empty(line[key]))target[key]=Number((landed*Number(line[key])/Number(line.catch)).toFixed(2));
    option.area="PFMA "+ground.pfma;option.title=(trip.title||"Trip")+" · "+ground.taxon+" · PFMA "+ground.pfma;
    const subarea=norm(trip.area).replace(/^(pfma|subarea)\s*/,"");
    const noExtraQuota=Number(target.catch)<=Number(line.catch)&&Number(target.catchHigh??target.catch)<=Number(empty(line.catchHigh)?line.catch:line.catchHigh);
    option.accessChecked=trip.accessChecked===true&&subarea===norm(ground.pfma)&&noExtraQuota&&!!end&&end<=checkedThrough;
    delete option.candidate;
    const access=accessReview(option,fisheries,rules,today);
    if(access.group==="hypothetical"||access.reasons.some(t=>t.includes("Match this location against")||t.includes("falls under"))){excluded++;continue;}
    const budget=assessTrip(option);
    if(!budget.complete){routeIssues.push("PFMA "+ground.pfma+" · "+budget.missing.join(". "));continue;}
    if(!hasQuote(option,end,today)){routeIssues.push("PFMA "+ground.pfma+" · Buyer quotes must cover the return date "+end+".");continue;}
    const note="Historical comparison: "+ground.rate+" kg/event × "+count+" events for "+ground.taxon+" using "+ground.gear+" / "+ground.sector+" · PFMA "+ground.pfma+" · "+ground.years+" annual observations through "+ground.last+".";
    (option.applied??=[]).push(note);
    rows.push({ground,option,access,budget,end});
  }
  rows.sort((a,b)=>Number(b.access.group==="confirmed")-Number(a.access.group==="confirmed")||b.budget.scenarios[1].perDay-a.budget.scenarios[1].perDay);
  return {rows,excluded,routeIssues,message:rows.length||routeIssues.length?"":"No eligible historical grounds match this target, gear, sector and date."};
}

/** Classify an option separately from arithmetic; positive returns cannot grant fishing access. */
function accessReview(trip, fisheries=[], rules=[], today=new Date().toISOString().slice(0,10)) {
  const normalize=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"");
  const entryFor=v=>fisheries.find(f=>[f.id,f.name].some(s=>normalize(s)===normalize(v)));
  const hard=[],check=[];
  const statusOk=new Set(["established commercial","managed commercial catch"]);
  const start=trip.start,end=tripEnd(trip);
  if(!end||!trip.area?.trim()||!trip.gear?.trim())check.push("Verify fishing dates, gear and the planned subarea.");
  const gear=trip.gear||"",trawl=/trawl/i.test(gear),hook=/hook|long.?line|jig|troll|hand.?line|trap/i.test(gear);
  for(const line of trip.lines||[]){
    const entry=entryFor(line.species);
    if(!entry){check.push("Verify commercial status for "+(line.species||"the unnamed species")+".");continue;}
    if(!entry.status||/requires verification/i.test(entry.status)){check.push("Commercial access requires verification for "+entry.name+".");continue;}
    if(!statusOk.has(String(entry.status||"").toLowerCase())){hard.push(entry.name+" · "+entry.status);continue;}
    for(const r of rules||[]){
      const ruleSpecies=r.species||"",isBivalve=/bivalv|intertidal clams|scallops|oysters/i.test(entry.group||"")||/clam|geoduck|oyster|scallop|mussel|cockle/i.test(entry.name||"");
      const applies=ruleSpecies===entry.id||ruleSpecies==="bivalves"&&isBivalve||ruleSpecies==="rockfish"&&entry.group==="Rockfish"||ruleSpecies==="groundfish"&&["Rockfish","Groundfish"].includes(entry.group)||ruleSpecies==="salmon"&&entry.group==="Salmon";
      if(!applies||!/closed|closure|prohibited/i.test(r.effect||"")||!end||
          (r.start&&r.start>end)||(r.end&&r.end<start)||(r.issued&&r.issued>today))continue;
      const restriction=r.fishery||"",hookRule=/hook.?and.?line|longline|trap/i.test(restriction);
      if((hookRule&&trawl&&!hook)||(/trawl/i.test(restriction)&&hook&&!trawl))continue;
      if(!/^coastwide$/i.test(r.scope||"")){
        const specific=String(trip.area||"").match(/^(?:PFMA |subarea )?(\d{1,3}-\d{1,3})$/i)?.[1];
        const closed=String(r.scope||"").match(/^Subarea (\d{1,3}-\d{1,3})(?:[ ·]|$)/i)?.[1];
        if(specific&&closed&&specific!==closed)continue;
        check.push("Match this location against "+r.id+" ("+r.scope+").");continue;
      }
      if(hookRule&&!hook){check.push("Confirm whether the proposed gear falls under "+r.id+".");continue;}
      hard.push(entry.name+" · "+r.id+" · "+(r.detail||"commercial restriction"));
    }
  }
  if(!Array.isArray(rules))check.push("Current rules are unavailable in this snapshot.");
  if(!trip.accessChecked)check.push("Verify vessel licence, quota, retention, subarea and current opening for this trip.");
  if(!hasQuote(trip,end,today))
    check.push("Verify a buyer quote and its validity through the trip for every retained species.");
  if(hard.length)return {group:"hypothetical",label:"Illustrative scenario only",reasons:[...new Set([...hard,...check])]};
  if(check.length)return {group:"unverified",label:"Access or price needs verification",reasons:[...new Set(check)]};
  return {group:"confirmed",label:"Access and prices marked checked by you",reasons:["Vessel-specific access and quotes are owner-entered."]};
}

return {costGroups,lineFields,newTrip,newLine,assessTrip,compareGrounds,accessReview};
})();window.BC.profitUI=(()=>{
function setupProfit(calc, loadEconomics, getSelection) {
  const $=id=>document.getElementById(id);
  const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=String(text);if(cls)n.className=cls;return n;};
  const money=n=>Number(n).toLocaleString("en-CA",{style:"currency",currency:"CAD",maximumFractionDigits:0});
  const dec=(n,places=2)=>n==null?"—":Number(n).toLocaleString("en-CA",{maximumFractionDigits:places,minimumFractionDigits:places});
  const storedKey="bc-fishing-private-trips-v1";
  const initial=getSelection();
  let trip=Object.assign(calc.newTrip(initial.species),{start:initial.start||"",area:initial.area||""}),selectedId=null,known={},saved=[],candidateHost;
  try{const stored=JSON.parse(localStorage.getItem(storedKey)||"[]");if(Array.isArray(stored))saved=stored.filter(s=>s&&s.id&&s.trip?.costs&&Array.isArray(s.trip.lines));}catch{}
  function button(label,fn,primary=false){const b=make("button",label,"button "+(primary?"":"light"));b.type="button";b.onclick=fn;return b;}
  function field(obj,key,title,{choices=null,text=false,change=null,onEdit=null,unit="",placeholder=""}={}){
    const label=make("label",null,"field"),control=make(choices?"select":"input");
    label.append(make("span",title+(unit?" ("+unit+")":"")));
    if(choices){
      if(!choices.some(([v])=>v===""))control.append(new Option("Select…",""));
      for(const [value,name] of choices)control.append(new Option(name,value));
    }else{control.type=text?(["start","quoteAsOf","quoteThrough"].includes(key)?"date":"text"):"number";if(!text){control.step="any";control.min="0";control.inputMode="decimal";}if(placeholder)control.placeholder=placeholder;}
    control.value=obj[key]??"";
    control.addEventListener(choices?"change":"input",()=>{obj[key]=control.value;if(onEdit){onEdit();return;}if(["species","area","start","gear","days","quotaMode","role"].includes(key))trip.accessChecked=false;
      if(["species","price","priceLow","priceHigh","start","days"].includes(key))trip.pricesChecked=false;
      for(const check of $("profit-form").querySelectorAll("input[data-review-check]"))check.checked=trip[check.dataset.reviewCheck]===true;
      if(change)change();renderResults();});
    label.append(control);return label;
  }
  function checkbox(obj,key,label,onchange){
    const holder=make("label",null,"checkbox"),input=make("input");input.type="checkbox";input.checked=obj[key]===true;if(["accessChecked","pricesChecked"].includes(key))input.dataset.reviewCheck=key;
    input.onchange=()=>{obj[key]=input.checked;if(onchange)onchange();renderResults();};holder.append(input,make("span",label));return holder;
  }
  function fields(parent){const grid=make("div",null,"profit-fields");parent.append(grid);return grid;}
  function details(parent,title,open=false){const n=make("details",null,"budget-group");n.open=open;n.append(make("summary",title));parent.append(n);return n;}
  function notify(text){$("profit-status").textContent=text;}
  function catchLinesChanged(){
    trip.accessChecked=false;trip.pricesChecked=false;
    for(const check of $("profit-form").querySelectorAll("input[data-review-check]"))check.checked=false;
    if(candidateHost){candidateHost.replaceChildren();candidateInputs(candidateHost);}
    referenceList();
  }
  function lineControls(host){
    host.replaceChildren();
    trip.lines.forEach((line,i)=>{
      const box=make("fieldset",null,"record");box.append(make("legend","Catch line "+(i+1)));const grid=fields(box);
      grid.append(field(line,"species","Species",{text:true,change:catchLinesChanged}),field(line,"role","Catch type",{choices:[["target","Target"],["bycatch","Retained bycatch"]]}));
      for(const [k,title] of calc.lineFields.slice(1))grid.append(field(line,k,title));
      grid.append(field(line,"quotaMode","Quota treatment",{choices:[["lease","Lease quota"],["owned","Use owned quota"],["none","No quota charge"]],change:()=>lineControls(host)}));
      if(["lease","owned"].includes(line.quotaMode)){
        grid.append(field(line,"quotaBasis","Quota pounds",{choices:[["landed","Landed pounds"],["dead","Landed + dead discard pounds"],["reported","Enter quota pounds separately"]],change:()=>lineControls(host)}));
        if(line.quotaBasis==="dead")grid.append(field(line,"dead","Extra mortality / dead discards",{unit:"lb per trip"}));
        if(line.quotaBasis==="reported")grid.append(field(line,"reportedQuota","Quota charged",{unit:"lb per trip"}));
        if(line.quotaMode==="lease")grid.append(field(line,"quotaRate","Quota lease rate",{unit:"CAD/lb charged"}));
        if(line.quotaMode==="owned"){
          box.append(checkbox(line,"useOpportunity","Include forgone lease income on owned quota in full-cost return.",()=>lineControls(host)));
          if(line.useOpportunity)box.append(field(line,"opportunity","Owned quota opportunity rate",{unit:"CAD/lb charged"}));
        }
      }
      if(trip.lines.length>1)box.append(button("Remove line",()=>{trip.lines.splice(i,1);lineControls(host);catchLinesChanged();renderResults();}));
      host.append(box);
    });
  }
  function candidateInputs(parent){
    const g=trip.candidate;
    const box=details(parent,"Selected historical ground · PFMA "+g.pfma,true);
    const caption=make("p",g.taxon+" · "+g.sector+" · "+g.gear+" · "+g.rate+" kg/event from "+g.years+" annual observations through "+g.last+". "+g.price+" CAD/lb observed "+g.price_as_of+" ("+g.price_basis+").","note");
    addLink(caption,g.price_source);box.append(caption);
    const line=trip.lines.find(l=>l.species===g.species);
    const clear=button("Clear selected reference",()=>{delete trip.candidate;form();});
    if(!line){box.append(make("p","Select the matching species before applying a value.","note"),clear);return;}
    const row=fields(box),label=make("label",null,"field"),count=make("input");
    count.type="number";count.min="1";count.step="1";count.inputMode="numeric";
    label.append(make("span","Your expected fishing events"),count);row.append(label);
    function record(message){(trip.applied??=[]).push(message);form();notify(message);}
    row.append(button("Apply rate × my events",()=>{
      const events=Number(count.value);
      if(!Number.isInteger(events)||events<1){notify("Enter your own positive whole fishing event count.");return;}
      line.catch=Number((g.rate*events/.45359237).toFixed(2));
      record("Applied "+g.rate+" kg/event × "+events+" events = "+line.catch+" lb as a fleet-based assumption for "+g.taxon+" · PFMA "+g.pfma+" · "+g.gear+".");
    }));
    box.append(button("Use the "+g.price_as_of+" historical price in this option",()=>{
      line.price=g.price;trip.pricesChecked=false;
      record("Applied "+g.price+" CAD/lb (observed "+g.price_as_of+") to "+g.taxon+". A buyer quote for these dates still needs verification.");
    }),clear);
  }
  function form(){
    const target=$("profit-form");target.replaceChildren();
    candidateHost=trip.candidate?make("div"):null;
    if(candidateHost){target.append(candidateHost);candidateInputs(candidateHost);}
    const basic=details(target,"Trip and fuel",true),first=fields(basic);
    first.append(field(trip,"title","Option name",{text:true,placeholder:"Name this trip"}),field(trip,"gear","Gear",{text:true}),field(trip,"area","Fishing area",{text:true}));
    first.append(field(trip,"start","Start date",{text:true,placeholder:"YYYY-MM-DD"}),field(trip,"departurePort","Departure port",{text:true}));
    const cost=trip.costs;
    for(const [k,l,u] of calc.costGroups[0][2])first.append(field(cost,k,l,{unit:u}));
    const fish=details(target,"Target and retained bycatch",true);
    fish.append(make("p","Enter landed pounds and CAD per pound for each species. Blank low or high estimates inherit the base value. Extra dead or explicitly entered quota pounds stay fixed across the three cases.","note"));
    const lines=make("div",null,"rows");fish.append(lines);lineControls(lines);
    fish.append(button("＋ Add species",()=>{trip.lines.push(calc.newLine());lineControls(lines);catchLinesChanged();renderResults();}));
    const crew=details(target,"Crew pay and food"),crewBody=make("div");crew.append(crewBody);
    function crewFields(){
      crewBody.replaceChildren();const g=fields(crewBody);
      g.append(field(trip,"crewMode","Crew compensation",{choices:[["gross","Share of gross landing revenue"],["after_direct","Share after direct trip costs"],["day","Fixed wage per crew-day"],["flat","Fixed total wage per trip"],["none","No crew payment"]],change:crewFields}));
      if(["gross","after_direct"].includes(trip.crewMode))g.append(field(cost,"share","Total crew share",{unit:"%"}));
      if(trip.crewMode==="day")g.append(field(cost,"paidCrew","Paid crew"),field(cost,"crewDay","Daily wage per crew member",{unit:"CAD"}));
      if(trip.crewMode==="flat")g.append(field(cost,"crewTotal","Total crew wages",{unit:"CAD/trip"}));
      g.append(field(trip,"foodMode","Provisioning",{choices:[["total","Total food cost for this trip"],["per_day","Food per person per sea day"]],change:crewFields}));
      if(trip.foodMode==="total")g.append(field(cost,"foodTotal","Food",{unit:"CAD/trip"}));
      if(trip.foodMode==="per_day")g.append(field(cost,"persons","People provisioned"),field(cost,"foodDay","Food per person-day",{unit:"CAD"}));
    }
    crewFields();
    for(const [,title,items] of calc.costGroups.slice(1)){
      const sec=details(target,title);const g=fields(sec);
      for(const [k,l,u] of items)g.append(field(cost,k,l,{unit:u}));
    }
    target.append(checkbox(trip,"acceptZero","Count blank monitoring, handling, supplies and annual cost lines as zero in this option. Fuel, catch, quota and crew inputs still need a value when used."));
    const access=details(target,"Check commercial access and buyer prices");
    access.append(checkbox(trip,"accessChecked","I checked this vessel’s licence, quota, retention, gear, subarea and current opening for the trip dates."));
    access.append(checkbox(trip,"pricesChecked","I checked buyer prices for all retained species for these dates."));
    const aq=fields(access);aq.append(field(trip,"quoteAsOf","Buyer quote as of",{text:true,placeholder:"YYYY-MM-DD"}),field(trip,"quoteThrough","Buyer quote valid through",{text:true,placeholder:"YYYY-MM-DD"}));
    if(trip.applied?.length){const sec=details(target,"Reference values used");for(const item of trip.applied)sec.append(make("p",item,"note"));}
    referenceList();renderResults();
  }
  const compareChoice={line:0,sector:"",events:"",routeArea:""};
  function routeInputs(host,areas,output){
    if(!areas.length)return;
    const editor=details(host,"Steaming costs by ground");
    const selector=make("label",null,"field"),pick=make("select");
    selector.append(make("span","Ground for route costs"),pick);editor.append(selector);
    for(const area of areas)pick.append(new Option("PFMA "+area,area));
    if(!areas.includes(compareChoice.routeArea))compareChoice.routeArea=areas[0];
    pick.value=compareChoice.routeArea;
    editor.append(make("p","Blank fields use your trip budget. Enter total steaming hours out and back.","note"));
    const grid=fields(editor);
    function edit(){
      const area=pick.value;compareChoice.routeArea=area;grid.replaceChildren();
      const values={...trip.groundRoutes?.[area]};
      const onEdit=()=>{
        const route=Object.fromEntries(Object.entries(values).filter(([,v])=>String(v??"").trim()!==""));
        if(Object.keys(route).length)(trip.groundRoutes??={})[area]=route;
        else if(trip.groundRoutes)delete trip.groundRoutes[area];
        output.replaceChildren();
      };
      grid.append(field(values,"departurePort","Departure port for this ground",{text:true,onEdit,placeholder:trip.departurePort||""}),
        field(values,"runHours","Round-trip steaming hours",{unit:"h",onEdit,placeholder:String(trip.costs.runHours??"")}),
        field(values,"runBurn","Steaming fuel burn",{unit:"L/h",onEdit,placeholder:String(trip.costs.runBurn??"")}),
        field(values,"days","Total days at sea",{unit:"days",onEdit,placeholder:String(trip.costs.days??"")}));
    }
    pick.onchange=edit;edit();
  }
  function groundComparison(){
    const host=$("ground-comparison");if(!host)return;host.replaceChildren();
    const grid=fields(host),targets=trip.lines.map((l,i)=>[i,l]).filter(([,l])=>l.role!=="bycatch");
    const norm=s=>String(s||"").trim().toLowerCase();
    const pick=(label,options,value,change)=>{
      const wrap=make("label",null,"field"),n=make("select");wrap.append(make("span",label),n);grid.append(wrap);
      for(const [v,t] of options)n.append(new Option(t,String(v)));n.value=String(value??"");n.onchange=()=>change(n.value);
    };
    if(!targets.some(([i])=>i===compareChoice.line))compareChoice.line=targets[0]?.[0]??0;
    pick("Target line",targets.map(([i,l])=>[i,l.species||"Unnamed target"]),compareChoice.line,v=>{compareChoice.line=Number(v);compareChoice.sector="";groundComparison();});
    const target=trip.lines[compareChoice.line],set=getSelection().catalog||[];
    const species=set.find(f=>[f.id,f.name].some(n=>norm(n)===norm(target?.species)));
    const matches=(known.grounds||[]).filter(r=>r.species===species?.id&&norm(r.gear)===norm(trip.gear));
    const sectors=[...new Set(matches.map(r=>r.sector).filter(Boolean))].sort();
    if(!sectors.includes(compareChoice.sector))compareChoice.sector=sectors.includes(trip.candidate?.sector)?trip.candidate.sector:sectors[0]||"";
    pick("Compatible sector",sectors.map(sec=>[sec,sec]),compareChoice.sector,v=>{compareChoice.sector=v;groundComparison();});
    const lab=make("label",null,"field"),quantity=make("input");quantity.type="number";quantity.min="1";quantity.step="1";quantity.inputMode="numeric";quantity.value=compareChoice.events;
    const output=make("div");output.setAttribute("aria-live","polite");
    quantity.oninput=()=>{compareChoice.events=quantity.value;output.replaceChildren();};lab.append(make("span","Expected events on each trip"),quantity);grid.append(lab);
    const areas=[...new Set(matches.filter(r=>r.sector===compareChoice.sector&&r.pfma&&Number(r.last)<Number(trip.start?.slice(0,4))).map(r=>String(r.pfma)))].sort((a,b)=>a.localeCompare(b,"en",{numeric:true}));
    routeInputs(host,areas,output);
    if(!sectors.length)host.append(make("p","Select a ground from the historical screen, or enter its exact gear and target to see matching sectors.","subtle"));
    host.append(button("Calculate full-cost return by ground",()=>{
      output.replaceChildren();const report=calc.compareGrounds(trip,{events:compareChoice.events,lineIndex:compareChoice.line,sector:compareChoice.sector,grounds:known.grounds||[],fisheries:set,rules:known.rules||null});
      if(report.message)output.append(make("p",report.message,"note"));
      if(report.rows.length)output.append(make("p","Historical scenarios ranked by base full-cost CAD per sea day within each access group.","note"));
      let group="";
      for(const r of report.rows){
        if(r.access.group!==group){output.append(make("h4",r.access.label));group=r.access.group;}
        const g=r.ground,sc=r.budget.scenarios,box=make("div",null,"market-row");
        box.append(make("strong","PFMA "+g.pfma+" · "+g.taxon+" · "+money(sc[1].perDay)+"/day"),
          make("p","Full-cost trip return "+money(sc[0].net)+" low / "+money(sc[1].net)+" base / "+money(sc[2].net)+" high. "+dec(sc[1].lb,0)+" total landed lb. Target "+g.rate+" kg/event · "+g.years+" annual observations through "+g.last+".","note"));
        box.append(make("p",[r.option.departurePort&&"From "+r.option.departurePort,r.option.costs.runHours+" h steaming",r.option.costs.days+" days at sea","through "+r.end,"fuel "+money(sc[1].fuelCost)].filter(Boolean).join(" · "),"note"));
        box.append(button("Open as a new trip option",()=>{trip=structuredClone(r.option);selectedId=null;form();notify("Opened "+trip.title+" as an unsaved private scenario.");}));output.append(box);
      }
      if(report.excluded)output.append(make("p",report.excluded+" grounds excluded by access or area restrictions.","subtle"));
      if(report.routeIssues?.length){
        const issues=details(output,"Check dates or costs for "+report.routeIssues.length+" grounds",!report.rows.length);
        for(const message of report.routeIssues)issues.append(make("p",message,"note"));
      }
    }),output);
  }
  function renderResults(){
    groundComparison();
    const target=$("profit-results"),a=calc.assessTrip(trip);target.replaceChildren();
    const access=calc.accessReview(trip,getSelection().catalog,known.rules||null);
    const note=()=>{target.append(make("h4",access.label));for(const reason of access.reasons)target.append(make("p",reason,"subtle"));};
    if(!a.complete){
      target.append(make("h3","Budget incomplete"),make("p",a.missing.length+" inputs or choices need attention.","note"));
      const sec=details(target,"Show missing inputs");const ul=make("ul");
      for(const msg of a.missing)ul.append(make("li",msg));sec.append(ul);note();return;
    }
    target.append(make("h3","Expected trip return"),make("p","CAD · paired price and catch assumptions","subtle"));
    const scroller=make("div",null,"scroll-table");const table=make("table",null,"budget-table");scroller.append(table);target.append(scroller);
    const head=make("tr");for(const t of ["","Low","Base","High"])head.append(make("th",t));table.append(head);
    const metrics=[["Landed pounds","lb",n=>dec(n,0)],["Landing revenue","revenue",money],["Fuel","fuelCost",money],["Leased quota","lease",money],["Monitoring","monitoring",money],["Landing + offload","handling",money],["Supplies, freight + other","supplies",money],["Food","food",money],["Crew wages / share","crew",money],["Trip cash after direct costs + crew","cash",money],["Licence allocation","licenceAllocation",money],["Vessel / capital allocation","capitalAllocation",money],["Owned quota opportunity","opportunity",money],["Full-cost trip return","net",money],["Full-cost return / sea day","perDay",money],["Break-even blend (CAD/lb)","breakEven",n=>dec(n)]];
    for(const [name,key,fmt] of metrics){const row=make("tr");row.append(make("th",name));for(const entry of a.scenarios)row.append(make("td",fmt(entry[key])));if(["net","cash"].includes(key))row.className="total-row";table.append(row);}
    note();target.append(make("p","Break-even is the average landed price needed to cover direct expenses, crew compensation, annual allocations and any selected owned-quota opportunity cost. A dash means no finite per-pound result.","subtle"));
  }
  function loadTrip(row){selectedId=row.id;trip=structuredClone(row.trip);form();notify("Opened "+(trip.title||"trip option")+".");}
  function comparisons(){
    const host=$("profit-comparisons");host.replaceChildren();
    const groupRank={confirmed:0,unverified:1,hypothetical:2};
    const assessed=saved.map(r=>({...r,budget:calc.assessTrip(r.trip),access:calc.accessReview(r.trip,getSelection().catalog,known.rules||null)})).sort((a,b)=>{
      if(a.access.group!==b.access.group)return groupRank[a.access.group]-groupRank[b.access.group];
      if(a.budget.complete!==b.budget.complete)return Number(b.budget.complete)-Number(a.budget.complete);
      return b.budget.scenarios[1].net-a.budget.scenarios[1].net;
    });
    if(!assessed.length){host.append(make("p","Saved options appear by access and price verification status, then by base-case full-cost return.","note"));return;}
    let last="";
    for(const r of assessed){
      if(r.access.group!==last){host.append(make("h4",r.access.label));last=r.access.group;}
      const item=make("div",null,"option-row"),name=make("div");name.append(make("strong",r.trip.title||"Unnamed option"));
      if(r.trip.area||r.trip.gear)name.append(make("p",[r.trip.area,r.trip.gear].filter(Boolean).join(" · "),"subtle"));
      const all=r.budget.scenarios;
      const amount=r.budget.complete?money(all[1].net)+" base · "+money(all[1].perDay)+"/day":r.budget.missing.length+" unresolved inputs";
      item.append(name,make("span",amount,"note"),button("Open",()=>loadTrip(r)));host.append(item);
    }
  }
  function save(copy=false){
    if(!trip.title.trim()){notify("Give this trip an option name before saving.");return;}
    const id=copy||!selectedId?(globalThis.crypto?.randomUUID?.()||"trip-"+Date.now()+"-"+Math.random().toString(36).slice(2)):selectedId;
    const row={id,trip:structuredClone(trip)},next=saved.filter(x=>x.id!==id).concat(row);
    try{localStorage.setItem(storedKey,JSON.stringify(next));}catch{notify("This browser could not save the option. Local storage may be disabled.");return;}
    saved=next;selectedId=id;comparisons();notify("Saved "+trip.title+" in this browser.");
  }
  function applicable(b){
    const unit=String(b.unit||"").toLowerCase().replace(/\s+/g,""),kind=String(b.kind||"").toLowerCase();
    if(/^cad\/(lb|kg)$/.test(unit)&&/price|value|lease/.test(kind)&&!/purchase|licen[cs]e|quota_value/.test(kind)){
      const key=/lease/.test(kind)?"quotaRate":/land|price|ex.?vessel/.test(kind)?"price":null;
      if(key)return {line:true,key,rate:Number(b.value)*(unit==="cad/kg"?.45359237:1),unit:"CAD/lb"};
    }
    if(/fuel|diesel/.test(kind)&&unit==="cad/l")return {key:"fuel",rate:Number(b.value),unit:"CAD/L"};
    if(unit==="cad/trip"&&["offload","ice","bait","freight","sea_observer","dockside_observer","em"].includes(kind))return {key:({sea_observer:"seaObserver",dockside_observer:"dockObserver"})[kind]||kind,rate:Number(b.value),unit:"CAD/trip"};
    return null;
  }
  const marketChoice={gear:"",sector:"",scope:"all",limit:8};
  function marketScreen(){
    const host=$("market-results"),filters=$("market-filters");if(!host||!filters)return;
    host.replaceChildren();filters.replaceChildren();
    const grouping=getSelection(),fish=grouping.catalog||[],day=grouping.start||new Date().toISOString().slice(0,10);
    const span=Math.max(1,Math.round((Date.parse(grouping.end||day)-Date.parse(day))/86400000)+1);
    const now=new Date().toISOString().slice(0,10);
    const safe=(Array.isArray(known.rules)?known.opportunities||[]:[]).filter(g=>{
      if(!(Number(g.gross_per_event)>0&&Number(g.price)>0&&Number(g.rate)>0&&g.price_as_of&&g.price_source))return false;
      const f=fish.find(x=>x.id===g.species);
      if(!f||!["Established commercial","Managed commercial catch"].includes(f.status))return false;
      if(!g.gear||!g.sector||marketChoice.scope==="selected"&&g.species!==grouping.species)return false;
      if(g.price_as_of&&String(g.price_as_of).slice(0,10)>day||Number(g.last)>=Number(day.slice(0,4)))return false;
      const sample={start:day,area:g.pfma,gear:g.gear,costs:{days:span},lines:[{species:g.species}]};
      const screening=calc.accessReview(sample,fish,known.rules||null,now);
      return screening.group!=="hypothetical"&&!screening.reasons.some(text=>text.includes("Match this location against")||text.includes("falls under"));
    });
    function selector(key,name,choices){const label=make("label",null,"field"),pick=make("select");label.append(make("span",name),pick);
      for(const [v,t] of choices)pick.append(new Option(t,v));if(!choices.some(([v])=>v===marketChoice[key]))marketChoice[key]=choices[0]?.[0]||"";
      pick.value=marketChoice[key];pick.onchange=()=>{marketChoice[key]=pick.value;marketChoice.limit=8;marketScreen();};filters.append(label);}
    selector("scope","Candidate fisheries",[["all","All supported commercial fisheries"],["selected","Selected fishery only"]]);
    const options=values=>[...new Set(values.filter(Boolean))].sort().map(v=>[v,v]);
    selector("gear","Compare one gear",options(safe.map(g=>g.gear)));
    const gear=safe.filter(g=>g.gear===marketChoice.gear);
    selector("sector","Compare one sector",options(gear.map(g=>g.sector)));
    const items=gear.filter(g=>g.sector===marketChoice.sector).sort((a,b)=>b.gross_per_event-a.gross_per_event);
    if(!items.length){host.append(make("p","No compatible historical catch and price pair is available for this selection and date range.","note"));return;}
    host.append(make("p","Highest historical gross first · "+marketChoice.gear+" · "+marketChoice.sector+" · access and buyer price require verification.","subtle"));
    for(const g of items.slice(0,marketChoice.limit)){
      const box=make("div",null,"market-row");
      box.append(make("strong",g.taxon+" · PFMA "+g.pfma+" · "+money(g.gross_per_event)+"/event"),
        make("p",g.rate+" landed kg/event · "+dec(g.price,3)+" CAD/lb · price observed "+g.price_as_of+" · "+g.years+" years of catch history through "+g.last+" · "+g.events+" events.","note"));
      const basis=make("p",g.price_basis||"","subtle");addLink(basis,g.price_source);box.append(basis);
      box.append(button("Use ground in a private trip",()=>{
        $("profit-open").open=true;trip.area="PFMA "+g.pfma;trip.gear=g.gear;trip.start=day;trip.accessChecked=false;trip.pricesChecked=false;trip.candidate={...g};
        let target=trip.lines.find(l=>l.species===g.species);
        if(!target){target=trip.lines.length===1&&!trip.lines[0].catch&&!trip.lines[0].price?trip.lines[0]:calc.newLine();if(!trip.lines.includes(target))trip.lines.push(target);target.species=g.species;}
        (trip.applied??=[]).push("Candidate ground: "+g.taxon+" · PFMA "+g.pfma+" · "+g.gear+"/"+g.sector+" · historical gross "+money(g.gross_per_event)+"/event.");
        form();notify("Ground and gear selected. Confirm any historical catch or price input, or enter your own.");
        const setting=$("profit-open");setting.scrollIntoView({block:"start"});
      }));host.append(box);
    }
    if(items.length>marketChoice.limit)host.append(button("Show more historical grounds",()=>{marketChoice.limit+=8;marketScreen();}));
  }
  function referenceList(){
    const host=$("profit-ref");host.replaceChildren();
    const selected=getSelection().species||"",matches=(known.benchmarks||[]).filter(b=>{
      const sp=String(b.species||"").toLowerCase();
      return !sp||["all","general","multiple","coastwide","all species","all fisheries"].includes(sp)||sp===selected.toLowerCase()||trip.lines.some(l=>l.species?.toLowerCase()===sp);
    });
    const grounds=(known.grounds||[]).filter(b=>trip.lines.some(l=>l.species===b.species||String(l.species).toLowerCase()===String(b.taxon).toLowerCase())&&Number(b.rate)>0);
    if(grounds.length){
      const choice=details(host,"Build a catch assumption from historical grounds");
      choice.append(make("p","Choose a specific DFO subarea, taxon and gear. The annual fleet kg per fishing event includes other vessels. Applying it creates an illustrative landed-weight assumption for your budget.","note"));
      const pick=make("select");pick.setAttribute("aria-label","Historical catch per event");pick.append(new Option("Choose a historical ground",""));
      grounds.forEach((b,i)=>pick.append(new Option([b.taxon,b.gear,b.sector,"PFMA "+b.pfma,b.rate+" kg/event",b.years+" years through "+b.last].filter(Boolean).join(" · "),String(i))));
      const count=make("input");count.type="number";count.min="1";count.step="1";count.placeholder="Number of comparable events";count.setAttribute("aria-label","Expected number of comparable fishing events");const dest=make("select");dest.setAttribute("aria-label","Catch line to receive assumed pounds");trip.lines.forEach((l,i)=>dest.append(new Option((i+1)+". "+(l.species||"Unnamed"),String(i))));
      choice.append(pick,count,dest,button("Apply selected rate × events",()=>{
        const b=grounds[Number(pick.value)],n=Number(count.value),line=trip.lines[Number(dest.value)];
        if(!pick.value||!b||!Number.isInteger(n)||n<1){notify("Select a specific ground and a positive whole event count.");return;}
        if(b.species!==line.species&&String(line.species).toLowerCase()!==String(b.taxon).toLowerCase()){notify("Choose a catch line matching this DFO species or taxon.");return;}
        line.catch=Number((n*Number(b.rate)/.45359237).toFixed(2));trip.area="PFMA "+b.pfma;trip.gear=b.gear;trip.accessChecked=false;
        (trip.applied??=[]).push("Historical fleet assumption: "+b.taxon+" · "+b.gear+" · PFMA "+b.pfma+" · "+b.rate+" kg/event × "+n+" events → "+line.catch+" lb. "+b.years+" annual observations through "+b.last+".");
        form();notify("Landed pounds, gear and subarea now use the selected historical assumption.");
      }));
    }
    const rights=(known.access||[]).filter(x=>!x.species||x.species===selected||trip.lines.some(l=>l.species===x.species));
    for(const r of rights){const p=make("p",[r.species,r.licence,r.quota].filter(Boolean).join(" · "),"note");addLink(p,r.source);if(r.fee_source){p.append(make("span"," · DFO annual fee schedule"));addLink(p,r.fee_source);}host.append(p);}
    if(!matches.length){host.append(make("p","No published cost or price references are available for these species in this snapshot.","note"));return;}
    for(const b of matches){
      const box=make("div",null,"reference-row");
      const amount=Number(b.value);if(!Number.isFinite(amount))continue;
      box.append(make("strong",(b.species||"General")+" · "+String(b.kind).replaceAll("_"," ")),make("p",dec(amount)+" "+b.unit+" · "+(b.as_of||"date unspecified")));
      const p=make("p",[b.scope,b.basis].filter(Boolean).join(" · "),"subtle");addLink(p,b.source);box.append(p);
      const a=applicable(b);if(a){
        box.append(button("Review as an assumption",()=>{
          if(box.querySelector(".benchmark-confirm"))return;
          const div=make("div",null,"benchmark-confirm");div.append(make("p","Apply this published "+(b.as_of||"historical")+" value to this private scenario at "+dec(a.rate,3)+" "+a.unit+"? Check that the market, species, gear and units match.","note"));
          let slot=null;
          if(a.line){slot=make("select");slot.setAttribute("aria-label","Catch line for this assumption");for(const [i,l] of trip.lines.entries())slot.append(new Option((i+1)+". "+(l.species||"Unnamed species"),String(i)));div.append(slot);}
          div.append(button("Apply to this option",()=>{
            if(a.line){const l=trip.lines[Number(slot.value)];
              if(b.species&&!["all","general"].includes(String(b.species).toLowerCase())&&String(l.species).toLowerCase()!==String(b.species).toLowerCase()){notify("Choose a catch line matching this benchmark species.");return;}
              if(a.key==="price")trip.pricesChecked=false;l[a.key]=Number(a.rate.toFixed(5));if(a.key==="quotaRate"){l.quotaMode="lease";trip.accessChecked=false;}}
            else trip.costs[a.key]=Number(a.rate.toFixed(5));
            (trip.applied??=[]).push([b.kind,b.species,b.as_of,b.value+" "+b.unit,b.scope,b.source].filter(Boolean).join(" · "));form();notify("Reference applied as a scenario assumption. Verify its current price and applicability.");
          }),button("Cancel",()=>div.remove()));box.append(div);
        }));
      }
      host.append(box);
    }
  }
  function addLink(p,value){if(!value)return;try{const u=new URL(value);if(u.protocol!=="https:")return;const a=make("a"," Source");a.href=u.href;a.target="_blank";a.rel="noopener noreferrer";p.append(a);}catch{}}
  $("profit-new").onclick=()=>{const active=getSelection();trip=calc.newTrip(active.species);trip.area=active.area||"";trip.start=active.start||"";selectedId=null;form();notify("New option.");};
  $("profit-save").onclick=()=>save(false);$("profit-copy").onclick=()=>save(true);
  async function refreshRefs(){try{known=await loadEconomics();}catch{known={};}referenceList();marketScreen();renderResults();comparisons();}
  form();comparisons();refreshRefs();
  return {refreshRefs,updateSelection:()=>{referenceList();marketScreen();comparisons();},useGround(area,species,start){
    trip.area=area;trip.start=start;trip.accessChecked=false;trip.pricesChecked=false;delete trip.candidate;
    if(trip.lines.length===1&&!trip.lines[0].catch)trip.lines[0].species=species;
    form();notify("Using "+area+" for this option.");
  }};
}

return {setupProfit};
})();