import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock3, FileText, LayoutGrid, RefreshCw, type LucideIcon } from 'lucide-react';
import { formatDate, recordName, recordStatus, RecordAvatar, StatusPill } from './StudioUI';
import type { StudioModule, StudioRecord } from './StudioUI';
import type { CmsRequest } from './InlineImage';

type Result = { data: StudioRecord[]; error: boolean };
const primaryPaths = ['blog/posts','pages','team'];
export default function StudioDashboard({ name, modules, request, onOpen }: { name:string; modules:StudioModule[]; request:CmsRequest; onOpen:(path:string)=>void }) {
  const primary = modules.filter(m => primaryPaths.includes(m.path));
  const key = primary.map(m=>m.path).join(',');
  const [results,setResults] = useState<Record<string,Result>>({});
  const [busy,setBusy] = useState(true);
  const [retry,setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    setBusy(true);
    Promise.all(key.split(',').filter(Boolean).map(async path => {
      try {
        const response = await request(path);
        if (!Array.isArray(response)) throw new Error('Unexpected response');
        return [path,{data:response,error:false}] as const;
      } catch { return [path,{data:[],error:true}] as const; }
    })).then(entries => { if(active) setResults(Object.fromEntries(entries)); }).finally(()=>{ if(active) setBusy(false); });
    return ()=>{ active=false; };
  },[key,request,retry]);
  const all = primary.flatMap(m=>(results[m.path]?.data || []).map(record=>({record,module:m})));
  const failed = primary.some(m=>results[m.path]?.error);
  const published = all.filter(x=>x.record.publishedAt || recordStatus(x.record)==='PUBLISHED').length;
  const drafts = all.filter(x=>recordStatus(x.record)==='DRAFT').length;
  const reviewing = all.filter(x=>recordStatus(x.record)==='IN_REVIEW').length;
  const approved = all.filter(x=>recordStatus(x.record)==='APPROVED').length;
  const recent = [...all].sort((a,b)=>(Date.parse(b.record.updatedAt || b.record.createdAt || '')||0)-(Date.parse(a.record.updatedAt || a.record.createdAt || '')||0)).slice(0,5);
  const counts: {label:string;value:number;icon:LucideIcon; color:string}[] = [
    {label:'Live content',value:published,icon:CheckCircle2,color:'green'},
    {label:'Drafts',value:drafts,icon:FileText,color:'neutral'},
    {label:'In review',value:reviewing,icon:Clock3,color:'amber'},
    {label:'Ready to publish',value:approved,icon:CheckCircle2,color:'blue'},
  ];
  return <div className="cms-dashboard">
    <div className="cms-dashboard-heading">
      <div><h1>Good to see you, {name.trim().split(/\s+/)[0] || 'there'}.</h1><p>Manage your website content and keep track of what is ready to publish.</p></div>
      <button className="cms-secondary" disabled={busy} onClick={()=>setRetry(n=>n+1)}><RefreshCw size={16} className={busy?'cms-spin':''}/> Refresh</button>
    </div>
    {failed && <p className="cms-error" role="alert">Some content could not be loaded. The dashboard shows available data only.</p>}
    {primary.length>0 && <div className="cms-stat-grid">
      {counts.map(({label,value,icon:Icon,color})=><div className="cms-stat-card" key={label}><div className={'cms-stat-icon cms-icon-'+color}><Icon size={20} aria-hidden="true"/></div><div className="cms-stat-value">{busy?'—':value}</div><div className="cms-stat-label">{label}</div></div>)}
    </div>}
    <div className="cms-dashboard-body">
      <section className="cms-surface cms-collection-panel">
        <div className="cms-surface-title"><div><h2>Content collections</h2><p>Manage your published and draft content.</p></div><LayoutGrid size={20} aria-hidden="true"/></div>
        {modules.length===0 && <p className="cms-muted">No content collections are available for your role.</p>}
        {modules.map(module=>{ const Icon=module.icon; const result=results[module.path]; return <button key={module.path} type="button" className="cms-collection-row" onClick={()=>onOpen(module.path)}>
          <span className="cms-collection-icon"><Icon size={20} aria-hidden="true"/></span><span className="cms-collection-info"><strong>{module.name}</strong><small>{module.description}</small></span>
          {primaryPaths.includes(module.path)&&<span className="cms-collection-count">{busy||result?.error?'—':result?.data.length??0}</span>}
          <ArrowRight size={17} aria-hidden="true" className="cms-collection-arrow"/>
        </button>; })}
      </section>
      <section className="cms-surface cms-recent-panel">
        <div className="cms-surface-title"><div><h2>Recently updated</h2><p>Latest changes across your content.</p></div><Clock3 size={20} aria-hidden="true"/></div>
        {busy ? <div className="cms-recent-loading" role="status">Loading recent content…</div> : recent.length ? recent.map(({record,module})=><button type="button" className="cms-recent-row" key={module.path+record.id} onClick={()=>onOpen(module.path)}>
          <RecordAvatar record={record} type={module.path}/><span className="cms-recent-info"><strong>{recordName(record)}</strong><small>{module.short} · {formatDate(record.updatedAt||record.createdAt)}</small><StatusPill status={recordStatus(record)}/></span><ArrowUpRight size={16} className="cms-collection-arrow" aria-hidden="true"/>
        </button>) : <div className="cms-empty cms-empty-small"><span className="cms-empty-icon"><FileText size={24}/></span><h3>No recent content</h3><p>Create your first record in a collection.</p></div>}
        <div className="cms-workflow-note"><span className="cms-workflow-icon"><CheckCircle2 size={21}/></span><div><strong>Publishing workflow</strong><p>Save a draft, submit it for review, approve it and publish when ready.</p></div></div>
      </section>
    </div>
  </div>;
}
