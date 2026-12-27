import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { Turnstile } from '@marsidev/react-turnstile';

type Comment = {id:string;name:string;body:string;createdAt:string;officialReply?:string|null};
type State = {liked:boolean;likeCount:number;commentsEnabled:boolean;commentCount:number;comments:Comment[]};
const key='paisaro-blog-visitor-v1';
function visitorId(){
  try{
    const old=localStorage.getItem(key);
    if(old&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(old))return old;
    const id=crypto.randomUUID();localStorage.setItem(key,id);return id;
  }catch{return crypto.randomUUID();}
}
async function send<T>(slug:string,path:string,data:unknown):Promise<T>{
  const base=String(import.meta.env.VITE_CMS_API_URL??'').trim().replace(/\/+$/,'')||(import.meta.env.DEV?'http://127.0.0.1:3100/api/v1':'');
  if(!base)throw new Error('Engagement is unavailable');
  const url=new URL(base+'/public/blogs/'+encodeURIComponent(slug)+'/engagement/'+path);
  if(url.protocol!=='https:'&&!(import.meta.env.DEV&&['localhost','127.0.0.1'].includes(url.hostname)))throw new Error('Engagement is unavailable');
  const res=await fetch(url,{method:'POST',credentials:'omit',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(25000)});
  if(!res.ok){const data=await res.json().catch(()=>null);throw new Error(typeof data?.message==='string'?data.message:'Please try again in a moment.');}
  return res.json() as Promise<T>;
}
const btn='inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#CAD9CF] px-4 py-2 text-sm font-semibold text-[#103E30] disabled:opacity-50';
const field='w-full rounded-lg border border-[#CAD9CF] bg-white px-3 py-3 text-[#103E30]';
export default function BlogEngagement({slug}:{slug:string}){
  const [visitor]=useState(visitorId);
  const [state,setState]=useState<State|null>(null);
  const [name,setName]=useState(''),[body,setBody]=useState('');
  const [composerOpen,setComposerOpen]=useState(false);
  const composerId=useId();
  const [commentAttempt,setCommentAttempt]=useState<{id:number;name:string;body:string}|null>(null);
  const [commentSaving,setCommentSaving]=useState(false);
  const commentAttemptRef=useRef<number|null>(null);
  const nextCommentAttempt=useRef(0);
  const [likeAttempt,setLikeAttempt]=useState<number|null>(null);
  const [likeSaving,setLikeSaving]=useState(false);
  const likeAttemptRef=useRef<number|null>(null);
  const nextLikeAttempt=useRef(0);
  const [busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('');
  const [offset,setOffset]=useState(0);
  const active=useRef(true);
  const pending=useRef(false);
  const siteKey=String(import.meta.env.VITE_BLOG_TURNSTILE_SITE_KEY||import.meta.env.VITE_TURNSTILE_SITE_KEY||'').trim();
  const load=useCallback(async(next=0)=>{
    if(pending.current||likeAttemptRef.current!==null)return;
    pending.current=true;setBusy(true);setError('');
    try{const result=await send<State>(slug,'state',{visitor,offset:next});if(active.current){setState(result);setOffset(next);}}
    catch{if(active.current)setError('Engagement is temporarily unavailable. Try again.');}
    finally{pending.current=false;if(active.current)setBusy(false);}
  },[slug,visitor]);
  useEffect(()=>{active.current=true;void load();return()=>{active.current=false;likeAttemptRef.current=null;commentAttemptRef.current=null;};},[load]);
  useEffect(()=>{
    function refresh(){if(!pending.current&&likeAttemptRef.current===null&&document.visibilityState==='visible')void load(offset);}
    window.addEventListener('focus',refresh);document.addEventListener('visibilitychange',refresh);
    return()=>{window.removeEventListener('focus',refresh);document.removeEventListener('visibilitychange',refresh);};
  },[load,offset]);
  useEffect(()=>{
    if(likeAttempt===null)return;
    const timer=window.setTimeout(()=>{
      if(active.current&&likeAttemptRef.current===likeAttempt){
        likeAttemptRef.current=null;setLikeAttempt(null);setError('Like verification timed out. Tap the heart to retry.');
      }
    },45000);
    return()=>window.clearTimeout(timer);
  },[likeAttempt]);
  function toggleLike(){
    if(!state||pending.current||likeAttemptRef.current!==null)return;
    setError('');
    if(state.liked){void like(false);return;}
    if(!siteKey){setError('Like verification is temporarily unavailable.');return;}
    const attempt=++nextLikeAttempt.current;
    likeAttemptRef.current=attempt;setLikeAttempt(attempt);
  }
  function failLikeVerification(attempt:number,message:string){
    if(!active.current||likeAttemptRef.current!==attempt)return;
    likeAttemptRef.current=null;setLikeAttempt(null);setError(message);
  }
  function finishLikeVerification(attempt:number,verification:string){
    if(!active.current||likeAttemptRef.current!==attempt)return;
    if(!verification){failLikeVerification(attempt,'Like verification failed. Tap the heart to retry.');return;}
    likeAttemptRef.current=null;setLikeAttempt(null);
    void like(true,verification);
  }
  async function like(liked:boolean,verification?:string){
    if(!active.current||!state||pending.current||(liked&&!verification))return;
    pending.current=true;setBusy(true);setLikeSaving(true);setError('');
    try{const result=await send<Pick<State,'liked'|'likeCount'>>(slug,'like',{visitor,liked,...(liked?{turnstileToken:verification}:{})});if(active.current)setState(s=>s?{...s,...result}:s);}
    catch(e){if(active.current)setError(e instanceof Error?e.message:'Could not update like');}
    finally{pending.current=false;if(active.current){setBusy(false);setLikeSaving(false);}}
  }
  useEffect(()=>{
    if(!commentAttempt)return;
    const timer=window.setTimeout(()=>{
      if(active.current&&commentAttemptRef.current===commentAttempt.id){
        commentAttemptRef.current=null;setCommentAttempt(null);
        pending.current=false;setBusy(false);setCommentSaving(false);
        setError('Comment verification timed out. Please try posting again.');
      }
    },45000);
    return()=>window.clearTimeout(timer);
  },[commentAttempt]);
  function submit(e:FormEvent){
    e.preventDefault();
    if(!name.trim()||!body.trim()||!state?.commentsEnabled||pending.current||likeAttemptRef.current!==null)return;
    if(!siteKey){setError('Comment submission is temporarily unavailable.');return;}
    const attempt={id:++nextCommentAttempt.current,name:name.trim(),body:body.trim()};
    pending.current=true;commentAttemptRef.current=attempt.id;
    setBusy(true);setCommentSaving(true);setError('');setNotice('');setCommentAttempt(attempt);
  }
  function failCommentVerification(id:number,message:string){
    if(!active.current||commentAttemptRef.current!==id)return;
    commentAttemptRef.current=null;setCommentAttempt(null);
    pending.current=false;setBusy(false);setCommentSaving(false);setError(message);
  }
  async function finishCommentVerification(attempt:{id:number;name:string;body:string},verification:string){
    if(!active.current||commentAttemptRef.current!==attempt.id)return;
    if(!verification){failCommentVerification(attempt.id,'Comment verification failed. Please try posting again.');return;}
    commentAttemptRef.current=null;setCommentAttempt(null);
    let published=false;
    try{
      const result=await send<{status:string}>(slug,'comments',{name:attempt.name,body:attempt.body,turnstileToken:verification});
      published=result.status==='APPROVED';
      if(active.current){setBody('');setComposerOpen(false);setNotice(published?'Your comment has been posted.':'Your comment is awaiting approval.');}
    }
    catch(e){if(active.current)setError(e instanceof Error?e.message:'Could not submit comment');}
    finally{pending.current=false;if(active.current){setBusy(false);setCommentSaving(false);}}
    if(published&&active.current)void load(0);
  }
  return <section aria-label="Article engagement" className="mx-auto mt-8 max-w-3xl rounded-xl border border-[#DCE5DE] bg-white p-5 sm:p-8">
    {error&&<p role="alert" className="mb-3 text-sm text-red-800">{error}</p>}
    {!state?<button type="button" className={btn} disabled={busy} onClick={()=>void load()}>{busy?'Loading engagement…':'Retry engagement'}</button>:<>
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" aria-pressed={state.liked} aria-busy={likeAttempt!==null||likeSaving} disabled={busy||likeAttempt!==null} className={btn+' '+(state.liked?'bg-[#FCE9EB] text-[#A52236]':'bg-white')} onClick={toggleLike}><Heart size={20} fill={state.liked?'currentColor':'none'}/>{likeAttempt!==null||likeSaving?(state.liked?'Removing like…':'Liking…'):`${state.likeCount} ${state.likeCount===1?'like':'likes'}`}</button>
        {state.commentsEnabled&&<button type="button" aria-expanded={composerOpen} aria-controls={composerId} aria-label={`${state.commentCount} ${state.commentCount===1?'comment':'comments'} — ${composerOpen?'Hide comment form':'Write a comment'}`} disabled={commentSaving} className={btn+' '+(composerOpen?'bg-[#E4EEE6]':'bg-white')} onClick={()=>setComposerOpen(open=>!open)}><MessageCircle size={18}/>{state.commentCount} {state.commentCount===1?'comment':'comments'}</button>}
      </div>
      {likeAttempt!==null&&<Turnstile key={likeAttempt} siteKey={siteKey} options={{action:'blog_like',size:'flexible',appearance:'interaction-only',execution:'render',retry:'never',refreshExpired:'never'}} onSuccess={v=>finishLikeVerification(likeAttempt,v)} onExpire={()=>failLikeVerification(likeAttempt,'Like verification expired. Tap the heart to retry.')} onTimeout={()=>failLikeVerification(likeAttempt,'Like verification timed out. Tap the heart to retry.')} onError={()=>failLikeVerification(likeAttempt,'Like verification failed. Tap the heart to retry.')}/>}
      {state.commentsEnabled&&<div className="mt-6 border-t border-[#DCE5DE] pt-6">
        <div id={composerId} hidden={!composerOpen}>
        {composerOpen&&<>
        <h2 className="text-xl font-semibold text-[#103E30]">Join the conversation</h2>
        <form className="mt-4 space-y-4" onSubmit={submit}>
          <label className="block text-sm font-semibold text-[#103E30]">Your name<input className={field+' mt-1'} required maxLength={80} disabled={commentSaving} value={name} onChange={e=>setName(e.target.value)} autoComplete="name"/></label>
          <label className="block text-sm font-semibold text-[#103E30]">Comment<textarea className={field+' mt-1'} rows={4} required maxLength={2000} disabled={commentSaving} value={body} onChange={e=>setBody(e.target.value)}/></label>
          {!siteKey&&<p className="text-sm text-[#4A5A51]">Comment submission is temporarily unavailable.</p>}
          {commentAttempt&&<Turnstile key={commentAttempt.id} siteKey={siteKey} options={{action:'blog_comment',size:'flexible',appearance:'interaction-only',execution:'render',retry:'never',refreshExpired:'never'}} onSuccess={v=>void finishCommentVerification(commentAttempt,v)} onExpire={()=>failCommentVerification(commentAttempt.id,'Comment verification expired. Please try posting again.')} onTimeout={()=>failCommentVerification(commentAttempt.id,'Comment verification timed out. Please try posting again.')} onError={()=>failCommentVerification(commentAttempt.id,'Comment verification failed. Please try posting again.')}/>}
          <button type="submit" className={btn+' !bg-[#103E30] !text-white'} aria-busy={commentSaving} disabled={busy||likeAttempt!==null||!name.trim()||!body.trim()||!siteKey}>{commentSaving?'Posting…':'Post comment'}</button>
          <p className="text-xs text-[#4A5A51]">Your name and comment will be public. Comments may be moderated. Avoid sharing personal financial details.</p>
        </form>
        </>}
        </div>
        {notice&&<p role="status" className="mb-4 text-sm text-[#103E30]">{notice}</p>}
        <div className={composerOpen?'mt-8 space-y-5':'space-y-5'}>
          {state.comments.map(c=><article key={c.id} className="border-t border-[#DCE5DE] pt-4"><div className="flex gap-3"><span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E4EEE6] font-semibold text-[#103E30]">{c.name.trim().split(/\s+/).slice(0,2).map(n=>Array.from(n)[0]).join('').toUpperCase()}</span><div className="min-w-0 flex-1"><strong className="break-words text-[#103E30]">{c.name}</strong><time className="ml-2 text-xs text-[#4A5A51]" dateTime={c.createdAt}>{new Date(c.createdAt).toLocaleDateString('en-IN')}</time><p className="mt-2 whitespace-pre-wrap break-words text-[#263C30]">{c.body}</p>{c.officialReply&&<div className="mt-3 rounded-lg bg-[#F6F8F4] p-3"><strong className="text-[#103E30]">Paisaro · Official reply</strong><p className="mt-1 whitespace-pre-wrap break-words">{c.officialReply}</p></div>}</div></div></article>)}
          {!state.comments.length&&<p className="text-sm text-[#4A5A51]">No approved comments yet.</p>}
          {(offset>0||offset+state.comments.length<state.commentCount)&&<div className="flex gap-2"><button className={btn} disabled={busy||likeAttempt!==null||offset===0} onClick={()=>void load(Math.max(0,offset-30))}>Previous</button><button className={btn} disabled={busy||likeAttempt!==null||offset+state.comments.length>=state.commentCount||offset>=10000} onClick={()=>void load(offset+30)}>Next</button></div>}
        </div>
      </div>}
    </>}
  </section>;
}
