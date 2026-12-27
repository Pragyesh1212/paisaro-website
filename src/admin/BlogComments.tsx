import { useEffect, useState } from 'react';
import type { CmsRequest } from './InlineImage';
type Comment={id:string;name:string;body:string;officialReply?:string|null;createdAt:string;status:string;post:{title:string;publishedSlug:string|null}};
type Result={items:Comment[];total:number};
export default function BlogComments({request,permissions}:{request:CmsRequest;permissions:string[]}){
  const [status,setStatus]=useState('PENDING'),[offset,setOffset]=useState(0),[version,setVersion]=useState(0);
  const [result,setResult]=useState<Result|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
  const [reply,setReply]=useState<{id:string;body:string}|null>(null);
  const canModerate=permissions.includes('blogs.update')&&permissions.includes('content.publish');
  useEffect(()=>{let alive=true;setBusy(true);setError('');setResult(null);
    request('blog/comments?status='+status+'&offset='+offset).then(data=>{if(alive)setResult(data);}).catch(e=>{if(alive)setError(e.message||'Cannot load comments');}).finally(()=>{if(alive)setBusy(false);});
    return()=>{alive=false;};},[request,status,offset,version]);
  async function action(path:string,method:string,body?:unknown){
    setBusy(true);setError('');
    try{await request('blog/comments/'+path,method,body);setReply(null);setVersion(v=>v+1);}
    catch(e){setError(e instanceof Error?e.message:'Action failed');setBusy(false);}
  }
  return <section className="cms-surface cms-editor-card">
    <div className="cms-toolbar" style={{flexWrap:'wrap'}}><label className="cms-field">Status<select disabled={busy} value={status} onChange={e=>{setStatus(e.target.value);setOffset(0);setReply(null);}}>{['PENDING','APPROVED','HIDDEN','SPAM','ALL'].map(s=><option key={s} value={s}>{s.toLowerCase()}</option>)}</select></label><button className="cms-secondary" disabled={busy} onClick={()=>setVersion(v=>v+1)}>Refresh</button></div>
    {error&&<p role="alert" className="cms-error">{error}</p>}
    {busy&&<p role="status">Loading…</p>}
    {result&&<p className="cms-muted">{result.total} matching comments</p>}
    {result?.items.map(c=><article key={c.id} style={{padding:'16px 0',borderBottom:'1px solid #dce5de',overflowWrap:'anywhere'}}>
      <strong>{c.name}</strong><p className="cms-muted">{c.post.title} · {new Date(c.createdAt).toLocaleDateString('en-IN')} · {c.status}</p><p style={{whiteSpace:'pre-wrap',margin:'12px 0'}}>{c.body}</p>
      {c.officialReply&&<p style={{whiteSpace:'pre-wrap'}}>Paisaro: {c.officialReply}</p>}
      {canModerate&&<div className="cms-actions" style={{flexWrap:'wrap',justifyContent:'flex-start'}}>
        {c.status!=='APPROVED'&&<button className="cms-primary" disabled={busy} onClick={()=>void action(c.id,'PATCH',{status:'APPROVED'})}>Approve</button>}
        {c.status!=='HIDDEN'&&<button className="cms-secondary" disabled={busy} onClick={()=>void action(c.id,'PATCH',{status:'HIDDEN'})}>Hide / reject</button>}
        {c.status!=='SPAM'&&<button className="cms-secondary" disabled={busy} onClick={()=>void action(c.id,'PATCH',{status:'SPAM'})}>Spam</button>}
        {c.status==='APPROVED'&&<button className="cms-secondary" disabled={busy} onClick={()=>setReply({id:c.id,body:c.officialReply||''})}>Official reply</button>}
        <button className="cms-secondary" disabled={busy} onClick={()=>{if(window.confirm('Permanently delete this comment?'))void action(c.id,'DELETE');}}>Delete</button>
      </div>}
      {reply?.id===c.id&&<form className="cms-field" onSubmit={e=>{e.preventDefault();void action(c.id+'/reply','PATCH',{body:reply.body});}}><label htmlFor={'reply-'+c.id}>Reply as Paisaro (blank removes reply)</label><textarea id={'reply-'+c.id} rows={3} maxLength={2000} value={reply.body} onChange={e=>setReply({id:c.id,body:e.target.value})}/><button className="cms-primary" disabled={busy}>Save reply</button><button type="button" className="cms-secondary" onClick={()=>setReply(null)}>Cancel</button></form>}
    </article>)}
    <div className="cms-actions" style={{marginTop:16}}><button className="cms-secondary" disabled={busy||offset===0} onClick={()=>setOffset(n=>Math.max(0,n-30))}>Previous</button><button className="cms-secondary" disabled={busy||!result||offset+30>=result.total||offset>=10000} onClick={()=>setOffset(n=>n+30)}>Next</button></div>
  </section>;
}
