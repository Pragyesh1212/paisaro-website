import { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowDownToLine, ChevronDown, Eye, Globe2, RefreshCw, UsersRound } from 'lucide-react';
import World from '@svg-maps/world';
import './website-analytics.css';

type Range = '24h'|'7d'|'30d';
type Metric = 'pageViews'|'visits';
type Scope = 'all'|'public';
type Row = {label:string;pageViews:number;visits:number};
type Result={range:Range;scope?:Scope;start:string;end:string;generatedAt:string;total:{pageViews:number;visits:number};timeline:Row[];breakdowns:Record<string,Row[]>;source:string;botsExcluded:boolean};
type MapLocation={id:string;name:string;path:string};
const world=World as unknown as {viewBox:string;locations:MapLocation[]};
const fmt=(n:number)=>n.toLocaleString('en-IN',{maximumFractionDigits:0});
const dateFmt=(v:string)=>new Date(v).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:false});
const labels:Record<string,string>={'/':'Home','/admin':'Content Studio','/about/':'About Paisaro','/founder/':'Founder','/blog':'Blog','/team':'Team'};
const normalized=(v:string)=>v.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]/g,'');
const display=new Intl.DisplayNames(['en'],{type:'region'});
function countryLabel(value:string){if(!/^[a-z]{2}$/i.test(value))return value;try{return display.of(value.toUpperCase())||value;}catch{return value;}}
const aliases:Record<string,string>={us:'United States',gb:'United Kingdom',kr:'South Korea',ru:'Russia',cz:'Czechia',vn:'Vietnam',tz:'Tanzania',bo:'Bolivia',ir:'Iran',la:'Laos',tw:'Taiwan',cd:'Democratic Republic of the Congo',cg:'Congo',sy:'Syria',md:'Moldova',ps:'Palestine',ci:"Côte d’Ivoire"};
function keys(loc:MapLocation){let name='';try{name=display.of(loc.id.toUpperCase())||'';}catch{/* map id not ISO */}return [loc.id,loc.name,name,aliases[loc.id.toLowerCase()]||''].map(normalized).filter(Boolean);}
function TrafficMap({rows,metric}:{rows:Row[];metric:Metric}){
  const [active,setActive]=useState('');
  const byName=useMemo(()=>new Map(rows.map(r=>[normalized(r.label),r])),[rows]);
  const max=Math.max(1,...rows.map(r=>r[metric]));
  const match=(loc:MapLocation)=>keys(loc).map(k=>byName.get(k)).find(Boolean);
  const selected=rows.find(r=>r.label===active);
  return <section className="wa-panel wa-map-panel"><div className="wa-panel-head"><div><h2>Audience geography</h2><p>Country-level distribution</p></div><Globe2 size={20}/></div>
    <div className="wa-map-grid"><div className="wa-map-area"><svg viewBox={world.viewBox} aria-label="Website traffic by country" role="img">
      {world.locations.map(loc=>{const value=match(loc);const amount=value?.[metric]??0;const chosen=value?.label===active;return <path key={loc.id} d={loc.path} fill={amount?'#397c5c':'#e1e8e2'} fillOpacity={amount?0.35+0.65*Math.sqrt(amount/max):1} stroke={chosen?'#123b2d':'#fff'} strokeWidth={chosen?2:0.4} tabIndex={value?0:undefined} role={value?'button':undefined} aria-label={loc.name+': '+fmt(amount)} onClick={()=>setActive(value?.label??'')} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setActive(value?.label??'');}}}><title>{loc.name}: {fmt(amount)} {metric==='pageViews'?'page views':'visits'}</title></path>;})}
      </svg><div className="wa-map-caption"><span className="wa-legend"><i/> No recorded traffic <i/> Higher traffic</span><span>{selected?countryLabel(selected.label)+' · '+fmt(selected[metric]):'Select a country to inspect'}</span></div><small>Map: <a href="https://github.com/VictorCazanave/svg-maps" target="_blank" rel="noreferrer">SVG Maps / MapSVG</a> · CC BY 4.0. Boundaries are illustrative.</small></div>
      <div className="wa-country-list">{rows.length?rows.slice().sort((a,b)=>b[metric]-a[metric]).map((row,i)=><button key={row.label} className={active===row.label?'wa-country active':'wa-country'} onClick={()=>setActive(row.label)}><span>{i+1}</span><span>{countryLabel(row.label)}</span><strong>{fmt(row[metric])}</strong></button>):<p className="wa-empty">No recorded traffic for this period.</p>}</div></div>
    </section>;
}
function Trend({data,metric}:{data:Result;metric:Metric}){
  const points=useMemo(()=>{
    const first=Math.floor(Date.parse(data.start)/3600000)*3600000,last=Math.floor(Date.parse(data.end)/3600000)*3600000;
    const buckets=new Map<number,number>();for(const row of data.timeline){const t=Math.floor(Date.parse(row.label)/3600000)*3600000;buckets.set(t,(buckets.get(t)??0)+row[metric]);}
    const values:{time:number;value:number}[]=[];
    const step=data.range==='24h'?1:data.range==='7d'?6:24;
    for(let t=first;t<=last;t+=step*3600000){let value=0;for(let i=0;i<step;i++)value+=buckets.get(t+i*3600000)??0;values.push({time:t,value});}return values;
  },[data,metric]);
  const max=Math.max(1,...points.map(p=>p.value));const x=(i:number)=>52+i*815/Math.max(1,points.length-1);const y=(n:number)=>212-n/max*177;
  const line=points.map((p,i)=>x(i)+','+y(p.value)).join(' ');
  const [hover,setHover]=useState<number|null>(null);const selected=hover===null?null:points[hover];
  return <section className="wa-panel"><div className="wa-panel-head"><div><h2>{metric==='pageViews'?'Page view':'Visit'} trend</h2><p>{data.range==='24h'?'Hourly':data.range==='7d'?'6-hour':'24-hour'} intervals · IST labels</p></div><span className="wa-trend-count">{fmt(data.total[metric])}</span></div>
    <div className="wa-chart"><svg viewBox="0 0 900 250" role="img" aria-label="Traffic over time" onMouseLeave={()=>setHover(null)}>
      {[0,1,2,3,4].map(i=><g key={i}><line x1="52" x2="867" y1={y(max*i/4)} y2={y(max*i/4)} stroke="#e3e9e4" strokeDasharray="4 4"/><text x="43" y={y(max*i/4)+4} textAnchor="end" fontSize="11" fill="#64746a">{Math.round(max*i/4)}</text></g>)}
      <polygon points={'52,212 '+line+' 867,212'} fill="#dcefe2"/>
      <polyline points={line} fill="none" stroke="#2e7853" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
      {points.map((p,i)=><rect key={p.time} x={x(i)-Math.max(4,815/Math.max(1,points.length-1))/2} y="30" width={Math.max(4,815/Math.max(1,points.length-1))} height="182" fill="transparent" onMouseEnter={()=>setHover(i)}><title>{dateFmt(new Date(p.time).toISOString())}: {fmt(p.value)}</title></rect>)}
      {selected&&hover!==null&&<><line x1={x(hover)} x2={x(hover)} y1="32" y2="212" stroke="#789786" strokeDasharray="3 3"/><circle cx={x(hover)} cy={y(selected.value)} r="4" fill="#1d5a3c"/></>}
      {[0,Math.floor((points.length-1)/2),points.length-1].map((i,j)=>points[i]&&<text key={j} x={x(i)} y="239" textAnchor={j===0?'start':j===2?'end':'middle'} fontSize="11" fill="#64746a">{dateFmt(new Date(points[i]!.time).toISOString())}</text>)}
    </svg><p className="wa-chart-tooltip">{selected?dateFmt(new Date(selected.time).toISOString())+' · '+fmt(selected.value):'Hover over the chart for values.'}</p></div>
  </section>;
}
function Ranking({title,rows,metric,kind}:{title:string;rows:Row[];metric:Metric;kind?:string}){
  const [expanded,setExpanded]=useState(false);const sorted=rows.slice().sort((a,b)=>b[metric]-a[metric]);const max=Math.max(1,...sorted.map(r=>r[metric]));
  return <section className="wa-panel wa-ranking"><div className="wa-panel-head"><h2>{title}</h2><span>{metric==='pageViews'?'Views':'Visits'}</span></div><div className="wa-rank-list">{(expanded?sorted:sorted.slice(0,6)).map((r,i)=><div className="wa-rank" key={r.label}><span className="wa-rank-num">{i+1}</span><div className="wa-rank-body"><span title={r.label}>{kind==='pages'?(labels[r.label]||r.label):r.label}</span>{kind==='pages'&&labels[r.label]&&<small>{r.label}</small>}<div className="wa-rank-track"><div style={{width:(r[metric]/max*100)+'%'}}/></div></div><strong>{fmt(r[metric])}</strong></div>)}{!sorted.length&&<p className="wa-empty">No recorded data.</p>}</div>{sorted.length>6&&<button className="wa-more" onClick={()=>setExpanded(v=>!v)}>{expanded?'Show less':'Show more'} <ChevronDown size={15}/></button>}</section>;
}
function download(data:Result){const cells=(v:unknown)=>{const s=String(v??'');return '"'+(/^[=+@\-\t\r]/.test(s)?"'"+s:s).replace(/"/g,'""')+'"';};const lines=[['Section','Label','Page views','Visits'],['Total',data.scope==='public'?'Public paths (CMS entry and preview routes excluded)':'All paths',data.total.pageViews,data.total.visits],...Object.entries(data.breakdowns).flatMap(([key,rows])=>rows.map(r=>[key,r.label,r.pageViews,r.visits]))];const blob=new Blob(['\uFEFF'+lines.map(r=>r.map(cells).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='paisaro-analytics-'+(data.scope??'all')+'-'+data.range+'.csv';a.click();window.setTimeout(()=>URL.revokeObjectURL(url),1000);}
export default function WebsiteAnalytics({request}:{request:(path:string,method?:string,body?:unknown)=>Promise<unknown>}){
  const [range,setRange]=useState<Range>('24h'),[scope,setScope]=useState<Scope>('all'),[metric,setMetric]=useState<Metric>('pageViews'),[retry,setRetry]=useState(0),[data,setData]=useState<Result|null>(null),[busy,setBusy]=useState(true),[error,setError]=useState('');
  useEffect(()=>{let live=true;setBusy(true);setData(null);setError('');request('analytics?range='+range+'&scope='+scope).then(v=>{if(!live)return;const r=v as Result;if(!r?.total||!Array.isArray(r.timeline)||!r.breakdowns||r.range!==range||(r.scope??'all')!==scope)throw new Error('Unexpected analytics response');setData(r);}).catch(e=>{if(live)setError(e instanceof Error?e.message:'Analytics unavailable');}).finally(()=>{if(live)setBusy(false);});return()=>{live=false;};},[request,range,scope,retry]);
  const breakdown=(key:string)=>data?.breakdowns[key]??[];
  return <div className="wa-dashboard"><div className="wa-toolbar"><div className="wa-range" aria-label="Date range">{(['24h','7d','30d'] as const).map((r,i)=><button key={r} aria-pressed={range===r} className={range===r?'active':''} onClick={()=>setRange(r)}>{['24 hours','7 days','30 days'][i]}</button>)}</div><div className="wa-actions"><label className="wa-scope">Traffic <select value={scope} onChange={e=>setScope(e.target.value as Scope)}><option value="all">All traffic</option><option value="public">Exclude CMS entry and preview</option></select></label><button className="cms-secondary" onClick={()=>setRetry(x=>x+1)} disabled={busy}><RefreshCw size={16}/> Refresh</button><button className="cms-secondary" onClick={()=>data&&download(data)} disabled={!data||busy}><ArrowDownToLine size={16}/> Export CSV</button></div></div>
  {busy?<section className="wa-panel wa-empty" role="status">Loading website analytics…</section>:error?<section className="wa-panel"><p className="cms-error" role="alert">{error}</p><button className="cms-secondary" onClick={()=>setRetry(x=>x+1)}>Try again</button></section>:data&&<>
    <div className="wa-meta"><span>Cloudflare Web Analytics · Bots excluded · {scope==='public'?'CMS entry and preview routes excluded':'Includes Content Studio routes'}</span><span>Updated {dateFmt(data.generatedAt)} IST</span></div>
    <div className="wa-kpis">{[{label:'Page views',value:fmt(data.total.pageViews),Icon:Eye},{label:'Visits',value:fmt(data.total.visits),Icon:UsersRound},{label:'Views per visit',value:data.total.visits?(data.total.pageViews/data.total.visits).toFixed(2):'—',Icon:Activity},{label:'Countries',value:fmt(breakdown('countries').filter(r=>r.pageViews>0&&r.label!=='Unknown').length),Icon:Globe2}].map(({label,value,Icon})=><section className="wa-kpi" key={label}><div><span>{label}</span><Icon size={18}/></div><strong>{value}</strong></section>)}</div>
    <div className="wa-trend-region" data-analytics-region="trend"><div className="wa-metric" aria-label="Chart metric"><button aria-pressed={metric==='pageViews'} className={metric==='pageViews'?'active':''} onClick={()=>setMetric('pageViews')}>Page views</button><button aria-pressed={metric==='visits'} className={metric==='visits'?'active':''} onClick={()=>setMetric('visits')}>Visits</button></div>
    <Trend key={range+scope+metric} data={data} metric={metric}/></div><TrafficMap key={range+scope+metric} rows={breakdown('countries')} metric={metric}/>
    <div className="wa-rank-grid"><Ranking title="Top pages" rows={breakdown('pages')} metric={metric} kind="pages"/><Ranking title="Traffic referrers" rows={breakdown('referrers')} metric={metric}/><Ranking title="Device types" rows={breakdown('devices')} metric={metric}/><Ranking title="Browsers" rows={breakdown('browsers')} metric={metric}/><Ranking title="Operating systems" rows={breakdown('systems')} metric={metric}/></div>
    <p className="wa-note">Counts are Cloudflare aggregates and may be sampled. The CMS filter excludes the entry and homepage-preview paths (including trailing slashes), not staff visits to public pages. Visits are not unique people. Rankings show up to 100 pages and 30 entries per other breakdown; changing metric reorders the available rows. Google search impressions and custom button clicks are not included.</p>
  </>}</div>;
}
