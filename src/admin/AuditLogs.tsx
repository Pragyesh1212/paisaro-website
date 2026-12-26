import { useEffect, useState } from 'react';
import { Activity, ChevronDown, ChevronLeft, ChevronRight, Clock3, Filter, RefreshCw, Search, ShieldCheck } from 'lucide-react';
import type { CmsRequest } from './InlineImage';

type AuditRow = { id:string; action:string; entityType:string; entityId:string|null; createdAt:string; actor:{fullName:string}|null; details:Record<string,string|number|string[]> };
type AuditResult = { total:number; page:number; limit:number; items:AuditRow[] };
type Filters = { q:string; entity:string; from:string; to:string; limit:number };
const initial:Filters = {q:'',entity:'',from:'',to:'',limit:25};
const groups = [['','All modules'],['administrators','Administrators'],['blogs','Blog posts'],['pages','Website pages & sections'],['team','Team & organisation'],['taxonomy','Categories & tags'],['media','Media'],['waitlist','Early access'],['navigation','Navigation'],['settings','Settings']];
const entities:Record<string,string> = {
  AdminUser:'Administrator',AdminInvitation:'Invitation',BlogPost:'Blog post',BLOG_POST:'Blog post',
  WebsitePage:'Website page',WEBSITE_PAGE:'Website page',PageSection:'Page section',TeamMember:'Team member',TEAM_MEMBER:'Team member',
  Department:'Department',Designation:'Designation',BlogCategory:'Blog category',BlogTag:'Blog tag',MediaAsset:'Media asset',
  WaitlistEntry:'Waitlist registration',NavigationItem:'Navigation item',WebsiteSetting:'Website setting',
};
const labels:Record<string,string> = {
  'admin.bootstrap':'Initial administrator provisioned','admin.invite':'Invitation created','admin.invitation.accept':'Invitation accepted',
  'admin.invitation.revoke':'Invitation revoked','admin.invitation.resend':'Invitation resent','admin.invitation.email.accepted':'Invitation email accepted','admin.invitation.email.not_confirmed':'Invitation email not confirmed','admin.role.replace':'Administrator role changed','admin.status.change':'Administrator status changed',
  'content.submit':'Submitted for review','content.approve':'Content approved','content.publish':'Content published','content.unpublish':'Content unpublished',
  'waitlist.read':'Waitlist registrations viewed','waitlist.export':'Waitlist CSV exported',
  'content.restore':'Revision restored','media.upload':'Image uploaded',
};
function human(value:string) { return value.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[_.-]+/g,' ').replace(/^./,v=>v.toUpperCase()); }
function eventLabel(row:AuditRow) {
  if (labels[row.action]) return labels[row.action];
  const suffix=row.action.split('.').pop();
  const verbs:Record<string,string>={create:'created',update:'updated',delete:'deleted',archive:'archived',restore:'restored',submit:'submitted',approve:'approved',publish:'published',unpublish:'unpublished'};
  return suffix&&verbs[suffix]?(entities[row.entityType]||human(row.entityType))+' '+verbs[suffix]:human(row.action);
}
function dateTime(value:string) {
  const date=new Date(value);
  return Number.isNaN(date.valueOf())?'Unknown time':date.toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'});
}
function localBoundary(value:string,nextDay=false) {
  const date=new Date(value+'T00:00:00');
  if(nextDay)date.setDate(date.getDate()+1);
  return date.toISOString();
}
function buildQuery(filters:Filters,page:number) {
  const params=new URLSearchParams({page:String(page),limit:String(filters.limit)});
  if(filters.q.trim())params.set('q',filters.q.trim());
  if(filters.entity)params.set('entity',filters.entity);
  if(filters.from)params.set('from',localBoundary(filters.from));
  if(filters.to)params.set('to',localBoundary(filters.to,true));
  return 'audit-logs?'+params.toString();
}

export default function AuditLogs({request}:{request:CmsRequest}) {
  const [draft,setDraft]=useState<Filters>(initial);
  const [filters,setFilters]=useState<Filters>(initial);
  const [page,setPage]=useState(1);
  const [refresh,setRefresh]=useState(0);
  const [data,setData]=useState<AuditResult|null>(null);
  const [busy,setBusy]=useState(true);
  const [error,setError]=useState('');
  const [formError,setFormError]=useState('');
  const [expanded,setExpanded]=useState<string|null>(null);
  useEffect(()=>{
    let active=true;
    setBusy(true);setError('');setData(null);setExpanded(null);
    request(buildQuery(filters,page)).then((value:AuditResult)=>{
      if(!active)return;
      if(!value||!Array.isArray(value.items)||!Number.isFinite(value.total))throw new Error('Unexpected audit log response');
      setData(value);
    }).catch(err=>{if(active)setError(err instanceof Error?err.message:'Unable to load audit logs');}).finally(()=>{if(active)setBusy(false);});
    return()=>{active=false;};
  },[filters,page,refresh,request]);
  function update<K extends keyof Filters>(key:K,value:Filters[K]){setDraft(previous=>({...previous,[key]:value}));setFormError('');}
  const total=data?.total??0;
  const pageCount=Math.max(1,Math.ceil(total/filters.limit));
  const first=total&&data?.items.length?(page-1)*filters.limit+1:0;
  const last=data?.items.length?first+data.items.length-1:0;
  return <div className="cms-audit">
    <section className="cms-surface cms-audit-toolbar">
      <div className="cms-audit-title"><span className="cms-audit-icon"><ShieldCheck size={22}/></span><div><h2>Activity history</h2><p className="cms-muted">Recorded changes to content and administrator access. Read-only.</p></div><button type="button" className="cms-secondary cms-audit-refresh" onClick={()=>setRefresh(n=>n+1)} disabled={busy}><RefreshCw size={16}/> Refresh</button></div>
      <form className="cms-audit-filters" onSubmit={e=>{e.preventDefault();if(draft.from&&draft.to&&draft.from>draft.to){setFormError('End date must be on or after start date.');return;}setFilters({...draft});setPage(1);}}>
        <label className="cms-audit-search">Search activity<span className="cms-audit-search-field"><Search size={16}/><input value={draft.q} maxLength={120} onChange={e=>update('q',e.target.value)} placeholder="Action, administrator or entity ID"/></span></label>
        <label>Module<select value={draft.entity} onChange={e=>update('entity',e.target.value)}>{groups.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
        <label>From<input type="date" value={draft.from} onChange={e=>update('from',e.target.value)}/></label>
        <label>To<input type="date" value={draft.to} onChange={e=>update('to',e.target.value)}/></label>
        <div className="cms-actions"><button className="cms-primary" type="submit"><Filter size={15}/> Filter</button><button type="button" className="cms-secondary" onClick={()=>{setDraft({...initial});setFilters({...initial});setFormError('');setPage(1);}}>Clear</button></div>
      </form>
      {formError&&<p className="cms-error" role="alert">{formError}</p>}
    </section>
    <section className="cms-surface cms-audit-table">
      <div className="cms-audit-summary"><div><h2>Audit events</h2><p className="cms-muted">{busy?'Loading activity…':error?'Unable to load activity':total.toLocaleString('en-IN')+' matching events'} · Times shown in your local timezone</p></div><label>Rows <select value={filters.limit} onChange={e=>{const limit=Number(e.target.value);setDraft(d=>({...d,limit}));setFilters(f=>({...f,limit}));setPage(1);}}>{[25,50,100].map(n=><option key={n}>{n}</option>)}</select></label></div>
      {error?<div className="cms-audit-feedback"><p className="cms-error" role="alert">{error}</p><button className="cms-secondary" onClick={()=>setRefresh(n=>n+1)}>Try again</button></div>:busy?<div className="cms-audit-feedback" role="status">Loading audit events…</div>:!data?.items.length?<div className="cms-empty"><span className="cms-empty-icon"><Activity size={24}/></span><h3>No events found</h3><p>Try clearing filters or make a content change to create a new audit entry.</p></div>:<>
        <div className="cms-audit-scroll">
          <table><thead><tr><th scope="col">Activity</th><th scope="col">Administrator</th><th scope="col">Module</th><th scope="col">Date & time</th><th scope="col">Details</th></tr></thead><tbody>
            {data.items.map(row=><AuditEvent key={row.id} row={row} expanded={expanded===row.id} toggle={()=>setExpanded(id=>id===row.id?null:row.id)}/>)}
          </tbody></table>
        </div>
        <div className="cms-audit-pagination"><span>Showing {first}–{last} of {total.toLocaleString('en-IN')}</span><div className="cms-actions"><button className="cms-secondary" disabled={page<=1||busy} onClick={()=>setPage(n=>n-1)}><ChevronLeft size={15}/> Previous</button><span>Page {page} of {pageCount}</span><button className="cms-secondary" disabled={page>=pageCount||page>=1000||busy} onClick={()=>setPage(n=>n+1)}>Next <ChevronRight size={15}/></button></div></div>
        {page>=1000&&page<pageCount&&<p className="cms-muted cms-audit-feedback">Apply a narrower date range to browse older events.</p>}
      </>}
      {!busy&&!error&&data?.items.length===0&&page>1&&<div className="cms-audit-feedback"><button className="cms-secondary" onClick={()=>setPage(1)}>Return to first page</button></div>}
    </section>
  </div>;
}
function AuditEvent({row,expanded,toggle}:{row:AuditRow;expanded:boolean;toggle:()=>void}) {
  return <><tr><td><span className="cms-audit-event"><span className="cms-audit-event-icon">{row.action.startsWith('admin.')?<ShieldCheck size={16}/>:<Activity size={16}/>}</span><span><strong>{eventLabel(row)}</strong><small>{row.action}</small></span></span></td><td>{row.actor?.fullName||'System'}</td><td><span className="cms-audit-tag">{entities[row.entityType]||human(row.entityType)}</span></td><td><span className="cms-audit-time"><Clock3 size={14}/>{dateTime(row.createdAt)}</span></td><td><button className="cms-secondary cms-audit-detail-button" aria-expanded={expanded} onClick={toggle}> {expanded?'Hide':'View'} <ChevronDown size={15} className={expanded?'cms-audit-rotated':''}/></button></td></tr>
    {expanded&&<tr className="cms-audit-detail"><td colSpan={5}><dl><div><dt>Event ID</dt><dd>{row.id}</dd></div><div><dt>Entity ID</dt><dd>{row.entityId||'Not recorded'}</dd></div>{Object.entries(row.details).map(([key,value])=><div key={key}><dt>{human(key)}</dt><dd>{Array.isArray(value)?value.join(', ')||'None':String(value)}</dd></div>)}</dl></td></tr>}
  </>;
}
