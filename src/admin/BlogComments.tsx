import { useEffect, useState } from 'react';
import type { CmsRequest } from './InlineImage';
type Comment={id:string;name:string;body:string;officialReply?:string|null;createdAt:string;status:string;post:{title:string;publishedSlug:string|null}};
type Result={items:Comment[];total:number};
type Blog={id:string;title:string;publishedSlug:string|null;_count:{comments:number}};
type BlogResult={items:Blog[];total:number};
const labels:Record<string,string>={ALL:'All comments',APPROVED:'Visible',HIDDEN:'Hidden',PENDING:'Pending (previous comments)',SPAM:'Spam'};
export default function BlogComments({request,permissions,roles}:{request:CmsRequest;permissions:string[];roles:string[]}){
  const [status,setStatus]=useState('ALL'),[offset,setOffset]=useState(0),[version,setVersion]=useState(0);
  const [blog,setBlog]=useState<Blog|null>(null),[blogOffset,setBlogOffset]=useState(0),[blogs,setBlogs]=useState<BlogResult|null>(null);
  const [result,setResult]=useState<Result|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
  const [reply,setReply]=useState<{id:string;body:string}|null>(null);
  const canModerate=roles.some(role=>role==='ADMIN'||role==='SUPER_ADMIN')&&permissions.includes('blogs.update')&&permissions.includes('content.publish');
  useEffect(()=>{let alive=true;setBusy(true);setError('');setResult(null);
    if(!blog)setBlogs(null);
    const path=blog?'blog/comments?postId='+encodeURIComponent(blog.id)+'&status='+status+'&offset='+offset:'blog/comments/posts?offset='+blogOffset;
    request(path).then(data=>{if(!alive)return;if(blog)setResult(data);else setBlogs(data);}).catch(e=>{if(alive)setError(e.message||'Cannot load comments');}).finally(()=>{if(alive)setBusy(false);});
    return()=>{alive=false;};},[request,blog,status,offset,blogOffset,version]);
  async function action(path:string,method:string,body?:unknown){
    setBusy(true);setError('');
    try{await request('blog/comments/'+path,method,body);setReply(null);setVersion(v=>v+1);}
    catch(e){setError(e instanceof Error?e.message:'Action failed');setBusy(false);}
  }
  return <section className="cms-surface cms-editor-card">
    {!blog?<div className="cms-toolbar" style={{flexWrap:'wrap'}}><p className="cms-muted">Select a blog to view and manage its comments.</p><button className="cms-secondary" disabled={busy} onClick={()=>setVersion(v=>v+1)}>Refresh</button></div>:<>
      <button type="button" className="cms-secondary" disabled={busy} onClick={()=>{setBlog(null);setReply(null);setOffset(0);setStatus('ALL');}}>← All blogs</button>
      <h2 style={{margin:'16px 0'}}>{blog.title}</h2>
      <div className="cms-toolbar" style={{flexWrap:'wrap'}}><label className="cms-field">Status<select disabled={busy} value={status} onChange={e=>{setStatus(e.target.value);setOffset(0);setReply(null);}}>{Object.entries(labels).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label><button className="cms-secondary" disabled={busy} onClick={()=>setVersion(v=>v+1)}>Refresh</button></div>
    </>}
    {error&&<p role="alert" className="cms-error">{error}</p>}
    {busy&&<p role="status">Loading…</p>}
    {!blog&&blogs&&<div>
      {blogs.items.map(item=><div key={item.id} style={{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'space-between',gap:12,padding:'16px 0',borderBottom:'1px solid #dce5de'}}><div><strong>{item.title}</strong><p className="cms-muted">{item._count.comments} {item._count.comments===1?'comment':'comments'}{!item.publishedSlug?' · Unpublished':''}</p></div><button className="cms-secondary" disabled={busy} onClick={()=>{setBlog(item);setOffset(0);setStatus('ALL');setReply(null);}}>Manage comments</button></div>)}
      {!blogs.items.length&&<p className="cms-muted">No blogs with published content or comments on this page.</p>}
      <div className="cms-actions" style={{marginTop:16}}><button className="cms-secondary" disabled={busy||blogOffset===0} onClick={()=>setBlogOffset(n=>Math.max(0,n-30))}>Previous</button><button className="cms-secondary" disabled={busy||blogOffset+30>=blogs.total||blogOffset>=10000} onClick={()=>setBlogOffset(n=>n+30)}>Next</button></div>
    </div>}
    {blog&&result&&<p className="cms-muted">{result.total} matching comments{result.total===0?' · No comments with this status.':''}</p>}
    {blog&&result?.items.map(c=><article key={c.id} style={{padding:'16px 0',borderBottom:'1px solid #dce5de',overflowWrap:'anywhere'}}>
      <strong>{c.name}</strong><p className="cms-muted">{new Date(c.createdAt).toLocaleDateString('en-IN')} · {labels[c.status]||c.status}</p><p style={{whiteSpace:'pre-wrap',margin:'12px 0'}}>{c.body}</p>
      {c.officialReply&&<p style={{whiteSpace:'pre-wrap'}}>Paisaro: {c.officialReply}</p>}
      {canModerate&&<div className="cms-actions" style={{flexWrap:'wrap',justifyContent:'flex-start'}}>
        {c.status!=='APPROVED'&&<button className="cms-primary" disabled={busy} onClick={()=>void action(c.id,'PATCH',{status:'APPROVED'})}>{c.status==='PENDING'?'Approve':'Make visible'}</button>}
        {c.status!=='HIDDEN'&&<button className="cms-secondary" disabled={busy} onClick={()=>void action(c.id,'PATCH',{status:'HIDDEN'})}>Hide</button>}
        {c.status!=='SPAM'&&<button className="cms-secondary" disabled={busy} onClick={()=>void action(c.id,'PATCH',{status:'SPAM'})}>Spam</button>}
        {c.status==='APPROVED'&&<button className="cms-secondary" disabled={busy} onClick={()=>setReply({id:c.id,body:c.officialReply||''})}>Official reply</button>}
        <button className="cms-secondary" disabled={busy} onClick={()=>{if(window.confirm('Permanently delete this comment?'))void action(c.id,'DELETE');}}>Delete</button>
      </div>}
      {reply?.id===c.id&&<form className="cms-field" onSubmit={e=>{e.preventDefault();void action(c.id+'/reply','PATCH',{body:reply.body});}}><label htmlFor={'reply-'+c.id}>Reply as Paisaro (blank removes reply)</label><textarea id={'reply-'+c.id} rows={3} maxLength={2000} value={reply.body} onChange={e=>setReply({id:c.id,body:e.target.value})}/><button className="cms-primary" disabled={busy}>Save reply</button><button type="button" className="cms-secondary" onClick={()=>setReply(null)}>Cancel</button></form>}
    </article>)}
    {blog&&<div className="cms-actions" style={{marginTop:16}}><button className="cms-secondary" disabled={busy||offset===0} onClick={()=>setOffset(n=>Math.max(0,n-30))}>Previous</button><button className="cms-secondary" disabled={busy||!result||offset+30>=result.total||offset>=10000} onClick={()=>setOffset(n=>n+30)}>Next</button></div>}
  </section>;
}
