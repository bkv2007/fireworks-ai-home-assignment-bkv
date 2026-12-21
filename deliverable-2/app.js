const CSV='data/northstar_flagship_30_day_metrics.csv';
const $=id=>document.getElementById(id), esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fields=['requests','input_tokens','output_tokens','total_tokens','spend_usd','p50_latency_ms','p95_latency_ms','error_rate_pct','availability_pct','tier1_tickets','automated_tier1_tickets','automation_rate_pct','avg_handle_time_min','csat_score','grounded_answer_rate_pct','quality_eval_pass_rate_pct','escalation_rate_pct'];
const fmt=(n,d=0)=>Number(n).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});const usd=(n,d=2)=>'$'+fmt(n,d);const pct=(n,d=2)=>fmt(n,d)+'%';const sum=(r,k)=>r.reduce((a,b)=>a+b[k],0);const avg=(r,k)=>sum(r,k)/r.length;const auto=r=>100*sum(r,'automated_tier1_tickets')/sum(r,'tier1_tickets');const cpr=r=>1000*sum(r,'spend_usd')/sum(r,'requests');const weighted=(r,k)=>r.reduce((s,x)=>s+x[k]*x.requests,0)/sum(r,'requests');
let data=[],tab='cx',chartSelections={},loadName='Supplied synthetic CSV';
function parseCSV(s){const rows=[];let r=[],v='',quoted=false; s=s.replace(/^\uFEFF/,'');for(let i=0;i<s.length;i++){let c=s[i];if(quoted){if(c==='"'&&s[i+1]==='"'){v+='"';i++;}else if(c==='"')quoted=false;else v+=c;}else if(c==='"')quoted=true;else if(c===','){r.push(v);v='';}else if(c==='\n'||c==='\r'){if(c==='\r'&&s[i+1]==='\n')i++;r.push(v);if(r.some(x=>x!==''))rows.push(r);r=[];v='';}else v+=c;}if(quoted)throw Error('Unclosed quoted CSV field');if(v||r.length){r.push(v);rows.push(r);}const headers=rows.shift();if(!headers||['date','deployment',...fields,'operational_note'].some(k=>!headers.includes(k)))throw Error('CSV is missing required columns. See README.');const out=rows.map((row,i)=>{if(row.length!==headers.length)throw Error('Invalid column count at row '+(i+2));const obj=Object.fromEntries(headers.map((k,j)=>[k,row[j]]));if(!/^\d{4}-\d{2}-\d{2}$/.test(obj.date)||!Number.isFinite(Date.parse(obj.date)))throw Error('Invalid date at row '+(i+2));for(const k of fields){if(obj[k].trim()===''||!Number.isFinite(Number(obj[k])))throw Error('Invalid '+k+' at row '+(i+2));obj[k]=Number(obj[k]);if(obj[k]<0)throw Error('Negative '+k+' at row '+(i+2));}if(!obj.requests||!obj.tier1_tickets||obj.automated_tier1_tickets>obj.tier1_tickets||fields.filter(k=>k.endsWith('_pct')).some(k=>obj[k]>100))throw Error('Invalid counts or rates at row '+(i+2));return obj;}).sort((a,b)=>a.date.localeCompare(b.date));if(!out.length||new Set(out.map(x=>x.date)).size!==out.length||new Set(out.map(x=>x.deployment)).size!==1)throw Error('Expected at least one row per unique date and a single deployment.');return out;}
function load(s,name){const next=parseCSV(s);data=next;loadName=name;for(const id of ['start','end']){$(id).max=data.length-1;$(id).min=0;} $('start').value=0;$('end').value=data.length-1;render();}
function rows(){return data.slice(+$('start').value,+$('end').value+1)}
function compare(r,k,method=avg){let n=Math.min(7,Math.floor(r.length/2));if(n<1)return null;return {a:method(r.slice(0,n),k),b:method(r.slice(-n),k),n}}
function delta(r,k,method=avg,mode='relative'){const x=compare(r,k,method);if(!x)return 'Select ≥2 days to compare';let d=mode==='relative'?(x.a?100*(x.b-x.a)/x.a:0):x.b-x.a;return `${d>=0?'+':''}${fmt(d,1)}${mode==='relative'?'%':' pp'} · first vs last ${x.n} days`;}
function table(headers,rs){return `<div class="tablewrap"><table><thead><tr>${headers.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${rs.map(row=>`<tr>${row.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
const cards=(label,value,note)=>`<div class="metric"><div class="label">${esc(label)}</div><strong>${esc(value)}</strong><span>${esc(note)}</span></div>`;
const metrics={requests:['Daily requests','count'],spend_usd:['Daily spend','usd'],total_tokens:['Daily tokens','count'],automation_rate_pct:['Daily automation rate','pct'],availability_pct:['Availability','pct3'],error_rate_pct:['Error rate','pct'],p50_latency_ms:['P50 latency','ms'],p95_latency_ms:['P95 latency','ms'],grounded_answer_rate_pct:['Grounded answers','pct'],quality_eval_pass_rate_pct:['Evaluation pass rate','pct'],escalation_rate_pct:['Escalation rate','pct'],avg_handle_time_min:['Average handle time','min'],csat_score:['CSAT score','points'],unit_cost:['Cost per 1k requests','usd']};
const val=(x,k)=>k==='unit_cost'?x.spend_usd/x.requests*1000:k==='automation_rate_pct'?100*x.automated_tier1_tickets/x.tier1_tickets:x[k];const formatMetric=(v,k)=>{const t=metrics[k][1];return t==='usd'?usd(v):t==='pct'?pct(v,1):t==='pct3'?pct(v,3):t==='ms'?fmt(v)+' ms':t==='min'?fmt(v,2)+' min':t==='points'?fmt(v,1):fmt(v)};
function chart(r,choices,i){let id=tab+'-'+i,key=chartSelections[id]||choices[0],vs=r.map(x=>val(x,key)),mi=Math.min(...vs),ma=Math.max(...vs),pad=(ma-mi||Math.max(Math.abs(ma)*.01,1))*.13,lo=Math.max(0,mi-pad),hi=ma+pad;if(metrics[key][1].startsWith('pct'))hi=Math.min(100,hi);if(hi<=lo)hi=lo+1;const W=340,H=160,L=59,R=10,T=14,B=30;const X=j=>L+(W-L-R)*(r.length===1?.5:j/(r.length-1));const Y=v=>T+(H-T-B)*(hi-v)/(hi-lo);const line=vs.map((v,j)=>`${j?'L':'M'} ${X(j).toFixed(2)} ${Y(v).toFixed(2)}`).join(' ');const ticks=[lo,(hi+lo)/2,hi];return `<article class="panel chart"><header><h3>${esc(metrics[key][0])}</h3><select aria-label="Chart metric ${i+1}" data-chart="${id}">${choices.map(k=>`<option value="${k}" ${key===k?'selected':''}>${esc(metrics[k][0])}</option>`).join('')}</select></header><div class="stat">${formatMetric(vs[vs.length-1],key)}</div><div class="legend">Last selected day · ${esc(r[r.length-1].date)}</div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(metrics[key][0])} daily trend">${ticks.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#d9e1e7"/><text x="${L-5}" y="${Y(v)+3}" text-anchor="end">${esc(formatMetric(v,key))}</text>`).join('')}<path d="${line}" fill="none" stroke="#146d75" stroke-width="2.3" stroke-linejoin="round"/>${vs.map((v,j)=>`<circle tabindex="0" cx="${X(j)}" cy="${Y(v)}" r="${r[j].operational_note?4:2.7}" fill="${r[j].operational_note?'#b45e22':'#146d75'}"><title>${esc(r[j].date)}: ${esc(formatMetric(v,key))}${r[j].operational_note?' · '+esc(r[j].operational_note):''}</title></circle>`).join('')}<text x="${L}" y="${H-7}">${esc(r[0].date.slice(5))}</text><text x="${W-R}" y="${H-7}" text-anchor="end">${esc(r[r.length-1].date.slice(5))}</text></svg><div class="legend">Orange markers = recorded operational notes · Y-axis zoomed to selected data.</div></article>`;}
const chartGroups={"cx":[["automation_rate_pct","requests","total_tokens"],["avg_handle_time_min","csat_score"],["csat_score","avg_handle_time_min"],["escalation_rate_pct","grounded_answer_rate_pct","quality_eval_pass_rate_pct"],["spend_usd","unit_cost"],["grounded_answer_rate_pct","quality_eval_pass_rate_pct","escalation_rate_pct"]],"engineering":[["availability_pct","error_rate_pct"],["requests","total_tokens","automation_rate_pct"],["p95_latency_ms","p50_latency_ms"],["p50_latency_ms","p95_latency_ms"],["grounded_answer_rate_pct","quality_eval_pass_rate_pct","escalation_rate_pct"],["error_rate_pct","availability_pct","spend_usd","unit_cost"]]};
const expansion=[["Willow & Thread · fashion",120000,"Size/color variants; friendly voice; 30-day unworn return policy; well-structured knowledge.","Optional pilot discovery: validate Zendesk integration, catalog and policy mapping.","Pilot"],["VoltEdge · electronics",90000,"Compatibility and warranty questions; technical voice; 15-day exceptions; extensive technical documentation.","Discovery: validate technical and warranty evaluation set.","Discovery"],["Haven & Hearth · home furnishings",60000,"Dimensions, materials, delivery and custom-item exclusions; consultative voice; partially structured knowledge.","Discovery: structure delivery and return knowledge.","Discovery"],["TrailForge · outdoor equipment",35000,"Sizing/specification guidance; approachable voice; 60-day unused returns; limited documentation.","Prepare knowledge base and evaluation examples before pilot.","Preparation"]];
const risks=[["Catalog freshness","Observed Aug 9","Catalog sync caused a latency and error spike; mitigated the same day.","Test isolated index refresh, rollback and return-policy regression checks."],["Promotion traffic","Observed Aug 21","Traffic burst during promotion; autoscaling threshold adjusted.","Jointly load-test burst traffic and agree monitoring thresholds."],["Cross-brand quality","Cross-brand consideration","Different catalogs, policy exceptions and brand voices may change answer quality.","Require brand-specific retrieval, test sets, human review and safe handoff before enabling traffic."]];
const actions=[["Assess current tool inventory and ownership costs","Northstar CX + Engineering + Fireworks","2026-09-10","Compare like-for-like costs, contract constraints on existing tools and non-overlapping savings; Northstar validates assumptions."],["Validate business baselines and survey counts","Northstar CX + Fireworks","2026-09-08","Agreed definitions for automation, handle time, CSAT and quality."],["Validate catalog refresh and safe rollback","Northstar Engineering + Fireworks","2026-09-04","Regression checks and rollback test documented."],["Agree burst-load test and service objectives","Northstar Engineering + Fireworks","2026-09-08","Load-test results and agreed monitoring targets."],["Agree monthly usage budget and alerts","Northstar CX + Fireworks","2026-09-08","Approved spend envelope and notification thresholds."],["Explore Willow & Thread pilot feasibility, if Northstar is interested","Northstar brand owner + Fireworks","2026-09-11","Catalog, policy, eligible intents and brand owner confirmed."],["Review value case and agree whether to proceed","Northstar CX + Engineering + Fireworks","2026-09-15","Validated cost and quality criteria; Northstar decision to proceed, iterate or defer."]];
function windowComparison(r,k,method=avg,kind="relative"){
  const x=compare(r,k,method);
  if(!x)return "Select at least two days for comparison.";
  const d=kind==="relative"?(x.a?100*(x.b-x.a)/x.a:0):x.b-x.a;
  const metric=kind==="points"?fmt(x.a,1)+" → "+fmt(x.b,1):formatMetric(x.a,k)+" → "+formatMetric(x.b,k);
  return metric+" ("+(d>=0?"+":"")+fmt(d,1)+(kind==="relative"?"%":" points")+") · first vs last "+x.n+" days.";
}

const tcoItems=[
  ['Overlapping AI tooling and licenses',1600,1200,'Consolidate overlapping capabilities where contracts allow; retain brand service desks.'],
  ['Integration and catalog upkeep',2400,1600,'Reuse connector patterns and catalog ingestion; retain brand-specific mappings.'],
  ['Evaluation and governance',2000,1400,'Reuse evaluation infrastructure and policy templates; retain separate brand test sets.'],
  ['Monitoring and operational workflows',1200,800,'Share telemetry and runbooks; retain brand-level alerts and ownership.']
];
const tcoState={costs:tcoItems.map(x=>[x[1],x[2]]),usage:2500,transition:8000};
function tcoValues(){
  const independent=tcoState.costs.reduce((s,x)=>s+x[0],0)+tcoState.usage;
  const shared=tcoState.costs.reduce((s,x)=>s+x[1],0)+tcoState.usage;
  const savings=independent-shared, annual=12*savings, firstYear=annual-tcoState.transition;
  return {independent,shared,savings,annual,firstYear,pct:independent?100*savings/independent:null,firstPct:independent?100*firstYear/(12*independent):null,payback:savings>0?tcoState.transition/savings:null};
}
function tcoSummary(){
 const t=tcoValues();
 return 'Illustrative equal-scope comparison: '+usd(t.independent)+' versus '+usd(t.shared)+' per month, '+(t.savings>=0?usd(t.savings)+' potential monthly savings':usd(-t.savings)+' additional monthly cost')+(t.pct===null?'':' ('+pct(Math.abs(t.pct),1)+(t.pct<0?' increase':' reduction')+')')+'. Validate actual tooling and operating costs together before drawing a conclusion.';
}
function updateTco(){
 const t=tcoValues();
 $('tcoResults').innerHTML='<div class="metric-grid tco-kpis">'+[
 cards('Independent brand deployments',usd(t.independent),'Monthly modeled cost'),
 cards('Shared AI foundation',usd(t.shared),'Monthly modeled cost'),
 cards(t.savings>=0?'Potential monthly savings':'Additional monthly cost',usd(Math.abs(t.savings)),t.pct===null?'No comparison baseline':pct(Math.abs(t.pct),1)+(t.pct>=0?' reduction':' increase')),
 cards('First-year net savings',usd(t.firstYear),t.firstPct===null?'After one-time transition':pct(t.firstPct,1)+' of independent annual cost'),
 cards('Annual recurring savings',usd(t.annual),'Before one-time transition'),
 cards('Simple payback',t.payback===null?'Not achieved':fmt(t.payback,1)+' months','Transition cost / positive monthly savings')
 ].join('')+'</div><p class="muted">First-year shared cost: '+usd(12*t.shared+tcoState.transition)+'; independent annual cost: '+usd(12*t.independent)+'. Equal usage allowance in both cases; no assumed inference discount or CX labor savings.</p>';
}
function initTco(){
 const host=$('tcoInputs');
 host.innerHTML='<div class="tablewrap"><table><thead><tr><th>Monthly cost category (four brands)</th><th>Independent deployments ($)</th><th>Shared foundation ($)</th><th>Opportunity to validate</th></tr></thead><tbody>'+tcoItems.map((x,i)=>'<tr><td>'+esc(x[0])+'</td>'+[0,1].map(j=>'<td><input class="tco-input" type="number" min="0" step="100" aria-label="'+esc(x[0]+' '+(j?'shared':'independent')+' monthly cost')+'" data-tco-row="'+i+'" data-tco-col="'+j+'" value="'+tcoState.costs[i][j]+'"></td>').join('')+'<td>'+esc(x[3])+'</td></tr>').join('')+'</tbody></table></div><div class="tco-extra"><label>Monthly inference usage allowance, both options ($)<input class="tco-input" type="number" min="0" step="100" id="tcoUsage" value="'+tcoState.usage+'"></label><label>One-time shared transition cost ($)<input class="tco-input" type="number" min="0" step="100" id="tcoTransition" value="'+tcoState.transition+'"></label></div>';
 host.querySelectorAll('[data-tco-row]').forEach(el=>el.addEventListener('input',()=>{const n=Number(el.value);if(el.value===''||!Number.isFinite(n)||n<0)return;tcoState.costs[+el.dataset.tcoRow][+el.dataset.tcoCol]=n;updateTco();if(data.length)renderPersona(rows())}));
 for(const [id,k] of [['tcoUsage','usage'],['tcoTransition','transition']])$(id).addEventListener('input',()=>{const el=$(id),n=Number(el.value);if(el.value===''||!Number.isFinite(n)||n<0)return;tcoState[k]=n;updateTco();if(data.length)renderPersona(rows())});
 updateTco();
}

function budgetContext(r){
  const input=$("monthlyBudget").value.trim();
  const budget=Number(input), actual=sum(r,"spend_usd"), run=avg(r,"spend_usd")*30;
  if(!input||!Number.isFinite(budget)||budget<=0)return "No approved budget supplied. Enter a proposed monthly usage budget to compare the normalized 30-day spend pace ("+usd(run)+").";
  return "Proposed monthly budget: "+usd(budget)+"; normalized 30-day spend pace: "+usd(run)+" ("+pct(run/budget*100,1)+" of budget; "+usd(Math.abs(budget-run))+(run<=budget?" headroom":" above budget")+"). Illustrative comparison, not actual billing or a forecast.";
}
function renderOverview(r){
  const orig=loadName==="Supplied synthetic CSV"||loadName==="Embedded synthetic CSV";
  const outcome=orig?"Reported first-month outcomes for the flagship deployment":"Original flagship case outcomes · not recalculated from the uploaded CSV";
  $("overview").innerHTML=`<section class="hero"><div class="eyebrow">Business outcomes · case narrative</div><h2>${esc(outcome)}</h2><div class="outcomes"><div><strong>70%</strong><span>Tier-1 support automation</span></div><div><strong>35%</strong><span>Lower average handle time</span></div><div><strong>+12 pts</strong><span>CSAT improvement</span></div></div><p>Reported outcomes; no pre-deployment baseline or survey counts were supplied. These figures are distinct from the CSV-derived metrics below and do not change with date filters.</p></section><div class="sectionhead kpihead"><div><div class="eyebrow">Selected reporting period · CSV</div><h2>Performance at a glance</h2></div><span class="tag">${r.length} reporting days</span></div><div class="metric-grid customer-kpis">${[
    cards("Tier-1 automation",pct(auto(r)),fmt(sum(r,"automated_tier1_tickets"))+" / "+fmt(sum(r,"tier1_tickets"))+" tickets"),
    cards("Average handle time",fmt(avg(r,"avg_handle_time_min"),2)+" min","Mean daily handle time"),
    cards("CSAT",fmt(avg(r,"csat_score"),1)+" pts","Mean daily score"),
    cards("Inference requests",fmt(sum(r,"requests")),delta(r,"requests")),
    cards("Availability",pct(avg(r,"availability_pct"),3),"Mean daily availability"),
    cards("Error rate",pct(weighted(r,"error_rate_pct")),"Request-weighted"),
    cards("P50 latency",fmt(avg(r,"p50_latency_ms"))+" ms","Mean daily P50"),
    cards("P95 latency",fmt(avg(r,"p95_latency_ms"))+" ms","Mean daily P95"),
    cards("Grounded answers",pct(avg(r,"grounded_answer_rate_pct")),"Mean daily grounding"),
    cards("Evaluation pass rate",pct(avg(r,"quality_eval_pass_rate_pct")),"Mean daily pass rate"),
    cards("Escalation rate",pct(avg(r,"escalation_rate_pct")),"Mean daily escalation"),
    cards("Inference spend",usd(sum(r,"spend_usd")),usd(cpr(r))+" / 1k requests")
  ].join("")}</div>`;
}
function customerInsights(r){
  const a=pct(auto(r)), spend=usd(sum(r,"spend_usd")), effort=fmt(avg(r,"avg_handle_time_min"),2), cs=fmt(avg(r,"csat_score"),1), av=pct(avg(r,"availability_pct"),3), er=pct(weighted(r,"error_rate_pct"));
  const autoChange=windowComparison(r,"automation_rate_pct",x=>auto(x),"points");
  const cChange=windowComparison(r,"csat_score",avg,"points");
  const budget=budgetContext(r);
  return (tab==="cx"?[
    ["Business value realization",`${a} of selected-period Tier-1 tickets automated (${fmt(sum(r,"automated_tier1_tickets"))} tickets). The original case reports 35% lower handle time and +12 CSAT points.`, "Agree pre-launch baseline definitions and survey denominators to validate the reported improvements."],
    ["Automation & adoption",`${fmt(sum(r,"requests"))} inference requests across ${r.length} reporting days. Automation: ${autoChange} Request volume: ${windowComparison(r,"requests")}`, "Review remaining high-volume Tier-1 intents and confirm which can safely be automated."],
    ["Customer experience",`Average handle time ${effort} minutes; CSAT ${cs} points. Handle time: ${windowComparison(r,"avg_handle_time_min")} CSAT: ${cChange}`, "Validate ticket mix and survey response counts; protect the human handoff experience."],
    ["Answer quality & escalations",`Grounding ${pct(avg(r,"grounded_answer_rate_pct"))}; evaluation pass ${pct(avg(r,"quality_eval_pass_rate_pct"))}; escalation ${pct(avg(r,"escalation_rate_pct"))}. Escalation: ${windowComparison(r,"escalation_rate_pct",avg,"points")} ${escalationFocus(r)}`, "Review sampled escalations and return-policy answers jointly; do not infer that every non-escalated answer was correct."],
    ["Spend & budget",`${spend} selected-period inference spend; ${usd(cpr(r))} per 1,000 requests. Daily spend: ${windowComparison(r,"spend_usd")} ${budget} ${tokenFocus(r)}`, "Agree a usage budget and alert threshold; jointly test input efficiency while protecting answer quality."],
    ["Value beyond the flagship","If Northstar wishes to explore a common AI foundation across its brands, shared tooling and reusable integrations may reduce duplicated effort while preserving brand autonomy. "+tcoSummary(),"Jointly assess the current tool inventory and cost baseline. If the value case is supported, consider a small Willow & Thread pilot at Northstar’s discretion."]
  ]:[
    ["Production reliability",`${av} mean daily availability; ${er} request-weighted errors. Availability: ${windowComparison(r,"availability_pct",avg,"points")} Error rate: ${windowComparison(r,"error_rate_pct",weighted,"points")}`, "Agree service-level objectives, alerting and measurement definitions; no contractual SLA was supplied."],
    ["Workload & scalability",`${fmt(sum(r,"requests"))} requests and ${fmt(sum(r,"total_tokens"))} tokens. Daily requests: ${windowComparison(r,"requests")} Peak selected-day requests: ${fmt(Math.max(...r.map(x=>x.requests)))}. ${tokenFocus(r)}`, "Test promotion traffic bursts, autoscaling and rollback; jointly test shorter prompts and relevant RAG context against quality and latency before rollout."],
    ["Latency performance",`Mean daily P50 ${fmt(avg(r,"p50_latency_ms"))} ms; P95 ${fmt(avg(r,"p95_latency_ms"))} ms. P50: ${windowComparison(r,"p50_latency_ms")} P95: ${windowComparison(r,"p95_latency_ms")}`, "Agree latency targets and validate with request-level histograms; mean daily percentiles are not pooled percentiles."],
    ["Grounding & evaluation",`Grounding ${pct(avg(r,"grounded_answer_rate_pct"))}; eval pass ${pct(avg(r,"quality_eval_pass_rate_pct"))}; escalation ${pct(avg(r,"escalation_rate_pct"))}. Grounding: ${windowComparison(r,"grounded_answer_rate_pct",avg,"points")} Evaluation: ${windowComparison(r,"quality_eval_pass_rate_pct",avg,"points")} ${escalationFocus(r)}`, "Expand brand-specific policy and catalog evaluations; confirm sample size, coverage and human review."],
    ["Operational risks & remediation",`${r.filter(x=>x.operational_note).length} recorded operational notes in the selected period. The original case includes a catalog-sync issue, promotion traffic burst and RAG refresh. Notes are not a complete incident log.`, "Validate refresh isolation, rollback, burst capacity and post-change quality checks; agree ownership and escalation procedures."],
    ["Shared foundation & brand autonomy","Explore reusable model serving, connector patterns, evaluation infrastructure and monitoring with separate brand prompts, retrieval scope, access controls and telemetry. "+tcoSummary(),"Together assess integration feasibility, isolation, quality and latency; retain existing service desks and brand-specific workflows unless Northstar elects to change them."]
  ]);
}
function renderPersona(r){
  const names={cx:"VP of Customer Experience",engineering:"VP of Engineering"};
  $("persona").innerHTML=`<div class="sectionhead"><div><div class="eyebrow">Executive perspective</div><h2>${names[tab]} · six actionable insights</h2></div><span class="tag">Selected period</span></div><div class="insights">${customerInsights(r).map((x,i)=>`<article class="panel"><div class="insight-num">INSIGHT 0${i+1}</div><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p><div class="next"><strong>Joint next step</strong><p>${esc(x[2])}</p></div></article>`).join("")}</div><div class="sectionhead kpihead"><div><div class="eyebrow">Daily performance</div><h2>Explore the trends</h2></div><span class="tag">Select any chart metric</span></div><div class="charts">${chartGroups[tab].map((g,i)=>chart(r,g,i)).join("")}</div><section class="section"><h2>Recorded operational notes</h2><p class="muted">Selected dates only · supplied observations, not a complete incident log.</p>${r.some(x=>x.operational_note)?table(["Date","Recorded note","P95 latency","Error rate"],r.filter(x=>x.operational_note).map(x=>[x.date,x.operational_note,fmt(x.p95_latency_ms)+" ms",pct(x.error_rate_pct)])):'<p class="empty">No operational notes in this selected range.</p>'}</section>`;
  $("persona").querySelectorAll("[data-chart]").forEach(el=>el.addEventListener("change",()=>{chartSelections[el.dataset.chart]=el.value;renderPersona(r);document.querySelector(`[data-chart="${el.dataset.chart}"]`)?.focus()}));
}
function renderExpansion(){
  const sel=$("brandFilter").value;
  $("pipeline").innerHTML=`<div class="callout"><strong>Explore at Northstar’s pace.</strong> If the joint value assessment supports a pilot, Willow &amp; Thread could be a useful starting point given its structured knowledge and assumed volume. The 305,000 monthly contacts are illustrative all-support volumes, not eligible automation, savings or a rollout commitment.</div>`+table(["Brand / segment","Monthly contacts","Customer experience considerations","Proposed next step"],expansion.filter(x=>sel==="all"||x[4]===sel).map(x=>[x[0],fmt(x[1]),x[2],x[3]]))+`<div class="pilot"><div><span class="step">01</span><strong>Discover</strong><p>Confirm owner, intents, baseline, catalog and policy.</p></div><div><span class="step">02</span><strong>Validate</strong><p>Test brand-scoped retrieval, voice, safety, latency and cost.</p></div><div><span class="step">03</span><strong>Pilot</strong><p>Limit traffic; monitor agreed gates and human handoff.</p></div><div><span class="step">04</span><strong>Review</strong><p>Northstar and Fireworks review measured value and jointly decide whether to continue, iterate or stop.</p></div></div>`;
}
function renderActions(){
  const f=$("ownerFilter").value;
  $("actions").innerHTML=table(["Next action","Proposed joint owner","Target date","Completion criteria"],actions.filter(x=>f==="all"||x[1]===f));
}
function renderShared(){
  $("risks").innerHTML=`<div class="risk-grid">${risks.map((x,i)=>`<article class="risk"><span class="tag">Joint priority ${i+1} · ${esc(x[1])}</span><h3>${esc(x[0])}</h3><p>${esc(x[2])}</p><p><strong>Recommended action:</strong> ${esc(x[3])}</p></article>`).join("")}</div>`;
  renderExpansion();renderActions();
  $("caveats").innerHTML=`<p><strong>Data source:</strong> supplied synthetic flagship daily CSV, August 1–31, 2026. Case narrative reports 70% Tier-1 coverage, 35% lower average handle time and +12 CSAT points; pre-launch baselines are not supplied. These original case claims are independent of filters and alternate uploads.</p><p>Requests, tokens, tickets and spend are summed. Automation = automated Tier-1 tickets ÷ Tier-1 tickets. Errors are weighted by daily requests (assumed denominator). Availability, latency, CSAT, handle time, grounding, evaluation pass and escalation use arithmetic means of daily summaries because underlying counts or distributions were not supplied. Daily P50/P95 averages are not period-wide percentiles. Quality rates do not establish correctness on every query. First/last comparisons use up to seven nonoverlapping days per window. Rate changes are percentage-point differences; other changes are relative unless marked points.</p><p>Inference spend is usage spend, not a complete customer cost. Unit cost = spend ÷ requests × 1,000. The 30-day spend pace = selected-day average spend × 30; it assumes constant usage and excludes taxes, additional services and discounts. Any entered budget is a proposed comparison only; actual budget and contractual SLA are not supplied.</p><p>The TCO comparison uses hypothetical four-brand costs for the same scope and usage. It includes modeled overlapping tools, integration upkeep, evaluation, monitoring, equal inference allowance and one-time transition; existing support-platform contracts, actual expenses, taxes and CX labor savings are not supplied or estimated. Values are editable planning assumptions, not measured savings. Negative savings are possible. </p><p>Brand profiles, support volumes, suggested deployment architecture, joint owners and dates are illustrative planning inputs. The expansion section and joint actions are fixed to the original case, even when another CSV is loaded. Operational notes are not a complete incident log.</p>`;
}
// Token counts and costs use the same selected CSV rows as the other KPIs.
function tokenStats(r){
  const input=sum(r,'input_tokens'),output=sum(r,'output_tokens'),total=sum(r,'total_tokens'),requests=sum(r,'requests'),spend=sum(r,'spend_usd');
  const mix=input+output, consistent=total===mix;
  return {input,output,total,requests,spend,mix,consistent,
    inputShare:mix?100*input/mix:null,outputShare:mix?100*output/mix:null,
    inputPer:requests?input/requests:null,outputPer:requests?output/requests:null,totalPer:requests?total/requests:null,
    cost:total?spend/total*1e6:null};
}
const tokenPct=(n,d=1)=>n===null?'N/A':pct(n,d);
const tokenNumber=(n,d=0)=>n===null?'N/A':fmt(n,d);
const tokenDollars=n=>n===null?'N/A':usd(n);
function tokenChange(r,metric){
  const n=Math.min(7,Math.floor(r.length/2));
  if(!n)return null;
  const first=tokenStats(r.slice(0,n)),last=tokenStats(r.slice(-n));
  const a=first[metric],b=last[metric];
  return a!==null&&b!==null&&a>0?100*(b-a)/a:null;
}
const tokenSigned=n=>n===null?'N/A':(n>=0?'+':'')+pct(n,1);
function tokenFocus(r){
  const t=tokenStats(r);
  return t.inputShare===null?'No token volume to assess in the selected period.':
    tokenPct(t.inputShare)+' of input/output token volume is input; '+tokenNumber(t.totalPer)+' tokens/request. '+(t.input>t.output?'Review prompt and retrieved context efficiency.':'Review prompt and response length together.');
}
function tokenTrend(r,key,title,units){
  const val=x=>key==='totalPer'?x.total_tokens/x.requests:x[key];
  const values=r.map(val),max=Math.max(...values,1),W=440,H=155,L=60,R=15,T=12,B=26;
  const X=j=>L+(W-L-R)*(r.length===1?.5:j/(r.length-1)),Y=v=>T+(H-T-B)*(1-v/max);
  const point=v=>units==='million'?fmt(v/1e6,1)+'M':fmt(v);
  const ticks=[0,max/2,max];
  return `<article class="panel token-trend"><h3>${title}</h3><strong>${point(values.at(-1))}</strong><div class="muted">Last selected day · ${esc(r.at(-1).date)}</div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title} from ${esc(r[0].date)} to ${esc(r.at(-1).date)}">${ticks.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#d9e1e7"/><text x="${L-6}" y="${Y(v)+3}" text-anchor="end">${point(v)}</text>`).join('')}<polyline points="${values.map((v,j)=>X(j)+','+Y(v)).join(' ')}" fill="none" stroke="#146d75" stroke-width="2.5" stroke-linejoin="round"/>${values.map((v,j)=>`<circle cx="${X(j)}" cy="${Y(v)}" r="3" fill="#146d75" tabindex="0" aria-label="${esc(r[j].date)}: ${fmt(v)}"><title>${esc(r[j].date)}: ${fmt(v)}</title></circle>`).join('')}<text x="${L}" y="${H-5}">${esc(r[0].date.slice(5))}</text><text x="${W-R}" y="${H-5}" text-anchor="end">${esc(r.at(-1).date.slice(5))}</text></svg></article>`;
}
function renderTokens(r){
  const t=tokenStats(r),n=Math.min(7,Math.floor(r.length/2));
  const growth=tokenChange(r,'total'),reqGrowth=tokenChange(r,'requests'),spendGrowth=tokenChange(r,'spend'),perChange=tokenChange(r,'totalPer');
  const comp=t.mix?`<div class="token-mix" role="img" aria-label="Input ${tokenPct(t.inputShare)}, output ${tokenPct(t.outputShare)}"><span style="width:${t.inputShare}%"></span><span style="width:${t.outputShare}%"></span></div><div class="token-mix-labels"><span><i></i> Input ${tokenPct(t.inputShare)}</span><span><i></i> Output ${tokenPct(t.outputShare)}</span></div>`:'<p class="muted">No token volume for a breakdown.</p>';
  const assessment=t.input>t.output?
    `Input tokens represent ${tokenPct(t.inputShare)} of the input/output mix. Review system prompts, conversation history and retrieved product/policy context first. A high input share is a signal to investigate, not proof that tokens are wasted.`:
    'Review both input and output length for efficiency; the token split alone does not establish waste.';
  const comparable=n&&[growth,reqGrowth,spendGrowth,perChange].every(v=>v!==null);
  const interpretation=comparable&&reqGrowth>0&&Math.abs(growth-reqGrowth)<=2&&Math.abs(perChange)<=2&&Math.abs(spendGrowth-growth)<=2?
    'In this selected period, token and spend growth broadly track request growth; tokens per request are nearly flat. Higher demand appears to be the main driver, not larger requests.':
    'Compare token volume, request volume, spend and tokens per request to distinguish workload growth from changes in request size or cost.';
  const optimization=t.consistent&&t.total>0&&t.input>0?`<div class="tablewrap"><table><thead><tr><th>Test scenario</th><th>Fewer input tokens</th><th>Total tokens reduced</th><th>New tokens/request</th></tr></thead><tbody>${[10,20].map(rate=>{const saved=t.input*rate/100;return `<tr><td>${rate}% shorter input</td><td>${fmt(saved)}</td><td>${pct(saved/t.total*100,1)}</td><td>${tokenNumber(t.requests?(t.total-saved)/t.requests:null)}</td></tr>`}).join('')}</tbody></table></div><p class="muted">Illustrative only: same request count, output length and quality. Input tokens saved = input × reduction; total reduction = saved ÷ total; new tokens/request = (total − saved) ÷ requests. These are not measured savings or promised targets. Actual dollar savings require input/output pricing and cache billing data, which are not supplied.</p>`:'<p class="muted">Input reduction scenarios require nonzero input counts and consistent total tokens.</p>';
  $('tokenUsage').innerHTML=`<div class="sectionhead"><div><h2>Token usage &amp; efficiency</h2></div><span class="tag">Selected reporting period</span></div>
    <p class="muted">Tokens are pieces of text processed by the model. Input includes prompts, conversation history and retrieved context; output is the model's generated answer.</p>
    ${!t.consistent?'<div class="callout">CSV check: input + output does not equal reported total. Mix uses input + output; total metrics use reported total. Optimization scenarios are unavailable.</div>':''}
    <div class="metric-grid token-grid">${[
      cards('Total tokens',fmt(t.total),'Reported token counts summed'),
      cards('Input tokens',fmt(t.input),tokenPct(t.inputShare)+' of input + output'),
      cards('Output tokens',fmt(t.output),tokenPct(t.outputShare)+' of input + output'),
      cards('Tokens per request',tokenNumber(t.totalPer),'Total tokens ÷ requests'),
      cards('Input / request',tokenNumber(t.inputPer),'Input tokens ÷ requests'),
      cards('Output / request',tokenNumber(t.outputPer),'Output tokens ÷ requests'),
      cards('Effective cost / 1M tokens',tokenDollars(t.cost),'Inference spend ÷ total tokens × 1M'),
      cards('Token volume change',tokenSigned(growth),n?'First vs last '+n+' selected days':'Select at least two days')
    ].join('')}</div>
    <div class="token-breakdown"><h3>Input and output mix</h3>${comp}</div>
    <div class="token-trends">${tokenTrend(r,'total_tokens','Daily token consumption','million')}${tokenTrend(r,'totalPer','Daily tokens per request','count')}</div>
    <div class="token-insights">
      <article class="panel"><h3>Demand &amp; cost insight</h3><p>${n?'First vs last '+n+' selected days: requests '+tokenSigned(reqGrowth)+', tokens '+tokenSigned(growth)+', spend '+tokenSigned(spendGrowth)+', tokens/request '+tokenSigned(perChange)+'.':'Select at least two days to compare trends.'}</p><p>${interpretation}</p></article>
      <article class="panel"><h3>Input optimization opportunity</h3><p>${assessment}</p><ul><li>Remove repeated instructions and examples; retain essential brand and safety rules.</li><li>Retrieve fewer, more relevant RAG passages; deduplicate and trim irrelevant context.</li><li>Summarize older conversation turns; preserve customer details and policy exceptions.</li><li>Evaluate prompt caching for repeated stable prefixes where supported. Caching may reduce billed work or latency, but does not itself shorten prompts.</li></ul></article>
    </div>
    <h3 class="token-subheading">Potential impact of shorter prompts and context</h3>${optimization}
    <div class="callout"><strong>Validation before rollout:</strong> Northstar and Fireworks should jointly test shorter prompts and relevant context, compare usage costs with agreed quality, grounding, escalation, customer satisfaction and latency targets, and only adopt changes that protect the customer experience.</div>
    <p class="muted">Counts come from the supplied CSV, and derived ratios use period totals (not averages of daily ratios). Cost per million is blended observed usage spend, not the price of input or output tokens. Token share is not spend share. The CSV has no per-intent or prompt-component breakdown; measure actual token reductions, cost and quality through a controlled test.</p>`;
}

// Reported daily escalation rates; count estimates require an explicit, unverified denominator.
function escalationStats(r){
  const tickets=sum(r,'tier1_tickets'),rate=avg(r,'escalation_rate_pct');
  const estimated=r.reduce((n,x)=>n+x.tier1_tickets*x.escalation_rate_pct/100,0);
  return {tickets,rate,estimated,weighted:tickets?100*estimated/tickets:null};
}
function escalationFocus(r){
  const s=escalationStats(r);
  return `Mean daily escalation ${pct(s.rate)}; estimated ${fmt(s.estimated)} escalations if the rate applies to Tier-1 tickets. Actual count and denominator not supplied. Monitor handoff reasons and protect safe escalation.`;
}
function escalationTrend(r,estimated){
  const title=estimated?'Estimated escalations per day · assumption':'Daily escalation rate · CSV';
  const values=r.map(x=>estimated?x.tier1_tickets*x.escalation_rate_pct/100:x.escalation_rate_pct);
  const max=Math.max(...values,1),W=440,H=155,L=60,R=15,T=12,B=26;
  const X=j=>L+(W-L-R)*(r.length===1?.5:j/(r.length-1)),Y=v=>T+(H-T-B)*(1-v/max);
  const value=v=>estimated?'~'+fmt(v):pct(v,1);
  const ticks=[0,max/2,max];
  return `<article class="panel token-trend"><h3>${title}</h3><strong>${value(values.at(-1))}</strong><div class="muted">Last selected day · ${esc(r.at(-1).date)}</div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title} from ${esc(r[0].date)} to ${esc(r.at(-1).date)}">${ticks.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#d9e1e7"/><text x="${L-6}" y="${Y(v)+3}" text-anchor="end">${value(v)}</text>`).join('')}<polyline points="${values.map((v,j)=>X(j)+','+Y(v)).join(' ')}" fill="none" stroke="#146d75" stroke-width="2.5" stroke-linejoin="round"/>${values.map((v,j)=>`<circle cx="${X(j)}" cy="${Y(v)}" r="3" fill="#146d75" tabindex="0" aria-label="${esc(r[j].date)}: ${value(v)}"><title>${esc(r[j].date)}: ${value(v)}</title></circle>`).join('')}<text x="${L}" y="${H-5}">${esc(r[0].date.slice(5))}</text><text x="${W-R}" y="${H-5}" text-anchor="end">${esc(r.at(-1).date.slice(5))}</text></svg></article>`;
}
function renderEscalations(r){
  const s=escalationStats(r),n=Math.min(7,Math.floor(r.length/2));
  const a=n?escalationStats(r.slice(0,n)):null,b=n?escalationStats(r.slice(-n)):null;
  const change=n?b.rate-a.rate:null, countChange=n&&a.estimated>0?100*(b.estimated-a.estimated)/a.estimated:null, volumeChange=n&&a.tickets>0?100*(b.tickets-a.tickets)/a.tickets:null;
  const sign=(v,suffix)=>v===null?'N/A':(v>=0?'+':'')+fmt(v,1)+suffix;
  const min=Math.min(...r.map(x=>x.escalation_rate_pct)),max=Math.max(...r.map(x=>x.escalation_rate_pct));
  const earliest=x=>r.find(y=>y.escalation_rate_pct===x).date;
  const assessment=n?((change<0?'The reported escalation rate fell. ':change>0?'The reported escalation rate rose. ':'The reported escalation rate was unchanged. ')+(change<0&&countChange!==null&&countChange<0&&volumeChange>0?'In the Tier-1 denominator scenario, estimated handoff workload also fell while ticket volume grew. ':'' )+'Validate actual handoff counts and reasons before attributing the change to model quality or automation.'):'Select at least two reporting days to compare escalation rates and the illustrative count.';
  $('escalationUsage').innerHTML=`<div class="sectionhead"><div><h2>Escalations &amp; human handoff</h2></div><span class="tag">Selected reporting period</span></div>
    <p class="muted">An escalation is a support interaction passed to a person or another support level. The CSV provides daily escalation rates, not the actual number of escalations or the population used to calculate the rate.</p>
    <div class="metric-grid token-grid">${[
      cards('Mean daily escalation rate',pct(s.rate),'CSV daily rates averaged equally'),
      cards('Escalation rate change',sign(change,' pp'),n?'First vs last '+n+' selected days':'Select at least two days'),
      cards('Highest daily rate',pct(max,1),earliest(max)),
      cards('Lowest daily rate',pct(min,1),earliest(min))
    ].join('')}</div>
    <div class="callout"><strong>Estimated counts · illustrative denominator:</strong> Assume each day's escalation rate applies to that day's Tier-1 tickets. The actual denominator and actual counts are unknown. This is a workload-planning example, not a measured ticket count. Escalations are not the same as all nonautomated tickets.</div>
    <div class="metric-grid token-grid">${[
      cards('Estimated escalations','~'+fmt(s.estimated),'Sum of daily Tier-1 tickets × daily rate ÷ 100'),
      cards('Tier-1 ticket volume',fmt(s.tickets),'Assumed count-estimation denominator'),
      cards('Estimated weighted rate',s.weighted===null?'N/A':pct(s.weighted),'Estimated escalations ÷ tickets × 100'),
      cards('Estimated count change',sign(countChange,'%'),n?'First vs last '+n+' selected days':'Select at least two days')
    ].join('')}</div>
    <div class="token-trends">${escalationTrend(r,false)}${escalationTrend(r,true)}</div>
    <h3 class="token-subheading">First vs last reporting window</h3>
    ${n?`<div class="tablewrap"><table><thead><tr><th>Metric</th><th>First ${n} days</th><th>Last ${n} days</th><th>Change</th></tr></thead><tbody>
      <tr><td>Mean daily escalation rate (CSV)</td><td>${pct(a.rate,2)}</td><td>${pct(b.rate,2)}</td><td>${sign(change,' pp')}</td></tr>
      <tr><td>Tier-1 tickets (CSV)</td><td>${fmt(a.tickets)}</td><td>${fmt(b.tickets)}</td><td>${sign(volumeChange,'%')}</td></tr>
      <tr><td>Estimated escalations (assumed denominator)</td><td>~${fmt(a.estimated)}</td><td>~${fmt(b.estimated)}</td><td>${sign(countChange,'%')}</td></tr>
    </tbody></table></div>`:'<p class="muted">Select at least two reporting days for a nonoverlapping comparison.</p>'}
    <div class="token-insights">
      <article class="panel"><h3>What the data suggests</h3><p>${assessment}</p><p>Lower handoff rates may indicate improved self-service, but do not prove that every customer received a correct resolution. Compare grounding, evaluation pass rate, CSAT and repeat contacts before interpreting fewer escalations as better outcomes.</p></article>
      <article class="panel"><h3>Reduce avoidable escalations, protect safe handoffs</h3><ul><li>Capture reason codes: missing product or policy knowledge, low confidence, complex exceptions, customer request and system failure.</li><li>Improve retrieval and prompt instructions for frequent, eligible intents; test with brand-specific examples.</li><li>Maintain human handoff for safety, exceptions and customer requests. Do not force automation merely to lower the escalation rate.</li><li>Track actual handoff counts, eligible interaction denominator, handoff latency, repeat contacts and post-handoff resolution.</li></ul></article>
    </div>
    <div class="callout"><strong>Validation before rollout:</strong> Northstar CX and Engineering should agree what counts as an escalation, validate actual count data, review sampled handoffs and jointly test improvements without degrading safe human support.</div>
    <p class="muted">Count estimate = sum of Tier-1 tickets × escalation rate / 100 for each selected daily row. Example for the first selected day: ${fmt(r[0].tier1_tickets)} × ${pct(r[0].escalation_rate_pct,1)} = approximately ${fmt(r[0].tier1_tickets*r[0].escalation_rate_pct/100)} escalations under the assumption. Round only for display. Percentage-point (pp) change = last mean rate minus first mean rate. Actual counts, reason codes and denominator are unavailable; no staffing, revenue or cost savings are inferred.</p>`;
}

function render(){
  if(!data.length)return;
  const r=rows();$("startLabel").textContent=r[0].date;$("endLabel").textContent=r.at(-1).date;
  $("status").textContent=`${loadName} · ${r.length} of ${data.length} reporting days · ${r[0].deployment}`;
  $("status").classList.remove("error");renderOverview(r);renderPersona(r);renderTokens(r);renderEscalations(r);renderShared();
}

$('start').addEventListener('input',()=>{if(+$('start').value>+$('end').value)$('end').value=$('start').value;render()});
$('end').addEventListener('input',()=>{if(+$('end').value<+$('start').value)$('start').value=$('end').value;render()});
document.querySelectorAll('[data-days]').forEach(b=>b.addEventListener('click',()=>{$('end').value=data.length-1;$('start').value=Math.max(0,data.length-Number(b.dataset.days));render()}));
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;document.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-selected',x===b));if(data.length)renderPersona(rows())}));
$('monthlyBudget').addEventListener('input',()=>{if(data.length)renderPersona(rows())});
initTco();$('brandFilter').addEventListener('change',renderExpansion);$('ownerFilter').addEventListener('change',renderActions);
for(const o of [...new Set(actions.map(x=>x[1]))])$('ownerFilter').append(new Option(o,o));
function fail(e){$('status').textContent='Unable to load CSV: '+e.message+' — start the local server or choose a valid CSV.';$('status').classList.add('error')}
$('csvFile').addEventListener('change',async e=>{const f=e.target.files[0];if(f)try{load(await f.text(),f.name)}catch(err){fail(err)}});
fetch(CSV).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.text()}).then(s=>load(s,'Supplied synthetic CSV')).catch(fail);
