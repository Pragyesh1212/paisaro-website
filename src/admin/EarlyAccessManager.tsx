import { useEffect, useState } from 'react';
import { CalendarDays, Download, MailCheck, RefreshCw, Search, ShieldCheck, UsersRound, ChevronLeft, ChevronRight } from 'lucide-react';
import { StatusPill } from './StudioUI';
import type { CmsRequest } from './InlineImage';
import './early-access.css';

type Filter = { search:string; consent:string; status:string; from:string; to:string };
type Entry = { id:string; name:string; email:string; marketingConsent:boolean; consentAt:string|null; emailStatus:string; emailAttempts:number; source:string|null; utmSource:string|null; utmMedium:string|null; utmCampaign:string|null; createdAt:string };
type Result = { items:Entry[]; total:number; stats:{total:number; today:number; week:number; month:number; consent:number; accepted:number}; page:number; limit:number };
const blank:Filter={search:'',consent:'',status:'',from:'',to:''};
const number=(value:number|undefined)=>value===undefined?'—':value.toLocaleString('en-IN');
function date(value:string|null){return value?new Date(value).toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'}):'—';}
export default function EarlyAccessManager({request,permissions}:{request:CmsRequest;permissions:string[]}) {
  const [draft,setDraft]=useState<Filter>(blank);
  const [filters,setFilters]=useState<Filter>(blank);
  const [page,setPage]=useState(1),[limit,setLimit]=useState(25),[retry,setRetry]=useState(0);
  const [data,setData]=useState<Result|null>(null),[busy,setBusy]=useState(true),[error,setError]=useState('');
  const [exporting,setExporting]=useState(false),[exportError,setExportError]=useState('');
  const [selected,setSelected]=useState<Entry|null>(null);
  const canExport=permissions.includes('waitlist.export');
  useEffect(()=>{
    let active=true;
    setBusy(true);setError('');setData(null);setSelected(null);setExportError('');
    request('waitlist/query','POST',{...filters,page,limit}).then((result:Result)=>{
      if(active){if(!Array.isArray(result?.items)||!result.stats)throw new Error('Unexpected response');setData(result);}
    }).catch(e=>{if(active)setError(e instanceof Error?e.message:'Unable to load registrations');}).finally(()=>{if(active)setBusy(false);});
    return ()=>{active=false;};
  },[request,filters,page,limit,retry]);
  function field(key:keyof Filter,value:string){setDraft(old=>({...old,[key]:value}));}
  async function exportCsv(){
    if(!canExport||exporting||busy)return;
    setExporting(true);setExportError('');
    try {
      const result=await request('waitlist/export','POST',{...filters,page:1,limit});
      if(typeof result?.csv!=='string')throw new Error('Unexpected export response');
      const url=URL.createObjectURL(new Blob(['\uFEFF',result.csv],{type:'text/csv;charset=utf-8'}));
      const a=document.createElement('a');a.href=url;a.download='paisaro-early-access-'+new Date().toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch(e){setExportError(e instanceof Error?e.message:'Unable to export registrations');}
    finally{setExporting(false);}
  }
  const stats=data?.stats;
  const cards=[{label:'Total registrations',value:stats?.total,Icon:UsersRound},{label:'Today (IST)',value:stats?.today,Icon:CalendarDays},{label:'Last 7 days',value:stats?.week,Icon:CalendarDays},{label:'Last 30 days',value:stats?.month,Icon:CalendarDays},{label:'Marketing consent',value:stats?.consent,Icon:ShieldCheck},{label:'Emails accepted',value:stats?.accepted,Icon:MailCheck}];
  return <div className="ea-manager">
    <div className="ea-stats">{cards.map(({label,value,Icon})=><div className="cms-stat-card" key={label}><div className="cms-stat-icon cms-icon-green"><Icon size={19}/></div><div className="cms-stat-value">{number(value)}</div><div className="cms-stat-label">{label}</div></div>)}</div>
    <section className="cms-surface ea-panel">
      <div className="ea-header"><div><h2>Waitlist registrations</h2><p>Read-only access to the live registration database. Times are shown in IST.</p></div><div className="ea-actions"><button className="cms-secondary" disabled={busy} onClick={()=>setRetry(x=>x+1)}><RefreshCw size={16} className={busy?'cms-spin':''}/> Refresh</button>{canExport&&<button className="cms-primary" disabled={busy||exporting||!data?.total} onClick={()=>void exportCsv()}><Download size={16}/> {exporting?'Exporting…':'Export CSV'}</button>}</div></div>
      <form className="ea-filters" onSubmit={e=>{e.preventDefault();setPage(1);setFilters({...draft});}}>
        <label className="ea-search">Search<div><Search size={16}/><input value={draft.search} onChange={e=>field('search',e.target.value)} placeholder="Name or email" maxLength={100}/></div></label>
        <label>Consent<select value={draft.consent} onChange={e=>field('consent',e.target.value)}><option value="">All</option><option value="yes">Opted in</option><option value="no">Not opted in</option></select></label>
        <label>Email status<select value={draft.status} onChange={e=>field('status',e.target.value)}><option value="">All</option><option value="PENDING">Pending</option><option value="ACCEPTED">Accepted</option><option value="FAILED">Failed</option></select></label>
        <label>From<input type="date" value={draft.from} onChange={e=>field('from',e.target.value)}/></label>
        <label>To<input type="date" value={draft.to} onChange={e=>field('to',e.target.value)}/></label>
        <div className="ea-actions"><button type="submit" className="cms-primary">Filter</button><button type="button" className="cms-secondary" onClick={()=>{setDraft(blank);setFilters({...blank});setPage(1);}}>Clear</button></div>
      </form>
      {exportError&&<p className="cms-error" role="alert">{exportError}</p>}
      {error?<div className="cms-error" role="alert">{error} <button className="cms-secondary" onClick={()=>setRetry(x=>x+1)}>Retry</button></div>:busy?<p className="ea-empty" role="status">Loading registrations…</p>:data&&<><div className="ea-table-meta"><strong>{number(data.total)} registrations</strong><label>Rows <select value={limit} onChange={e=>{setLimit(Number(e.target.value));setPage(1);}}>{[10,25,50,100].map(n=><option key={n}>{n}</option>)}</select></label></div>
      {data.items.length?<div className="ea-scroll"><table className="ea-table"><thead><tr><th>Name / Email</th><th>Registered</th><th>Consent</th><th>Email status</th><th>Source</th><th>Details</th></tr></thead><tbody>{data.items.map(item=><tr key={item.id}><td><strong>{item.name}</strong><small>{item.email}</small></td><td>{date(item.createdAt)}</td><td><span className={'ea-consent '+(item.marketingConsent?'yes':'')}>{item.marketingConsent?'Opted in':'No'}</span></td><td><StatusPill status={item.emailStatus}/></td><td>{item.utmSource||item.source||'Not recorded'}</td><td><button className="cms-secondary" onClick={()=>setSelected(item)}>View</button></td></tr>)}</tbody></table></div>:<p className="ea-empty">No registrations match the filters.</p>}
      <div className="ea-pagination"><span>Page {page} of {Math.max(1,Math.ceil(data.total/limit))}</span><div className="ea-actions"><button aria-label="Previous page" className="cms-secondary" disabled={page<=1} onClick={()=>setPage(x=>x-1)}><ChevronLeft size={17}/></button><button aria-label="Next page" className="cms-secondary" disabled={page*limit>=data.total} onClick={()=>setPage(x=>x+1)}><ChevronRight size={17}/></button></div></div></>}
      {selected&&<div className="ea-detail"><div className="ea-header"><h3>Registration details</h3><button className="cms-secondary" onClick={()=>setSelected(null)}>Close</button></div><dl>{Object.entries({'Name':selected.name,'Email':selected.email,'Registered':date(selected.createdAt),'Marketing consent':selected.marketingConsent?'Yes':'No','Consent date':date(selected.consentAt),'Email status':selected.emailStatus,'Email attempts':selected.emailAttempts,'Source':selected.source,'UTM source':selected.utmSource,'UTM medium':selected.utmMedium,'UTM campaign':selected.utmCampaign}).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v??'—'}</dd></div>)}</dl></div>}
      <p className="ea-note"><ShieldCheck size={15}/> Registration information is private. Only use opted-in addresses for marketing. Accepted means the email provider accepted the request, not confirmed delivery.</p>
    </section>
  </div>;
}
