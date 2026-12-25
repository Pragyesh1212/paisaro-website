import { useEffect, useState } from 'react';
import { Copy, MailPlus, RefreshCw, ShieldCheck, UsersRound } from 'lucide-react';
import { formatDate, initials, StatusPill } from './StudioUI';
import type { CmsRequest } from './InlineImage';

type Role = { id:string; code:string; name:string; isActive:boolean };
type Administrator = { id:string; email:string; fullName:string; status:string; roles:{role:Role}[] };
type Invitation = { id:string; email:string; role:Role; status:string; expiresAt:string };
type AccessData = { administrators:Administrator[]; invitations:Invitation[]; roles:Role[] };
type Issued = { code:string; invitation:Invitation };
const message = (err:unknown) => err instanceof Error ? err.message : 'Request failed';

export function InvitationAcceptance({ request, onAccepted }: {request:CmsRequest; onAccepted:()=>void}) {
  const [open,setOpen]=useState(false);
  const [code,setCode]=useState('');
  const [fullName,setFullName]=useState('');
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  if(!open) return <button type="button" className="cms-secondary" onClick={()=>setOpen(true)}>Have an invitation?</button>;
  return <form className="cms-invitation-accept" onSubmit={async e=>{
    e.preventDefault(); if(busy)return;
    setError('');setBusy(true);
    try{await request('access/invitations/accept','POST',{code:code.trim(),fullName:fullName.trim()});setCode('');onAccepted();}
    catch(err){setError(message(err));}finally{setBusy(false);}
  }}>
    <h2>Accept an invitation</h2>
    <p>Sign in with the verified email that your administrator invited.</p>
    <label>Full name<input required minLength={2} maxLength={150} autoComplete="name" value={fullName} onChange={e=>setFullName(e.target.value)}/></label>
    <label>Invitation code<input required autoComplete="off" spellCheck={false} minLength={43} maxLength={43} value={code} onChange={e=>setCode(e.target.value)}/></label>
    {error&&<p className="cms-error" role="alert">{error}</p>}
    <button className="cms-primary" disabled={busy}>{busy?'Accepting…':'Accept invitation'}</button>
    <button className="cms-secondary" type="button" disabled={busy} onClick={()=>{setOpen(false);setCode('');setError('');}}>Cancel</button>
  </form>;
}

export default function AdminAccessManager({currentAdminId,permissions,roles,request}:{currentAdminId:string;permissions:string[];roles:string[];request:CmsRequest}){
  const [data,setData]=useState<AccessData|null>(null);
  const [busy,setBusy]=useState(true);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [email,setEmail]=useState('');
  const [roleId,setRoleId]=useState('');
  const [formOpen,setFormOpen]=useState(false);
  const [issued,setIssued]=useState<Issued|null>(null);
  const superAdmin=roles.includes('SUPER_ADMIN');
  const can=(permission:string)=>superAdmin&&permissions.includes(permission);
  async function refresh(){setData(await request('access') as AccessData);}
  useEffect(()=>{
    let active=true;
    request('access').then(value=>{if(active)setData(value as AccessData);}).catch(err=>{if(active)setError(message(err));}).finally(()=>{if(active)setBusy(false);});
    return()=>{active=false;};
  },[request]);
  async function mutate(action:()=>Promise<unknown>, success:string){
    if(busy)return;
    setBusy(true);setError('');setNotice('');
    try{await action();setNotice(success);await refresh();}
    catch(err){setError(message(err));}finally{setBusy(false);}
  }
  function roleName(role:Role){return role.name+(role.isActive?'':' (inactive)');}
  return <div className="cms-access">
    <div className="cms-toolbar">
      <div><strong>Manage workspace access</strong><p className="cms-muted">Website administrators, not public team profiles.</p></div>
      <div className="cms-actions">
        <button className="cms-secondary" disabled={busy} onClick={()=>void mutate(async()=>{},'Access list refreshed.')}><RefreshCw size={16}/>Refresh</button>
        {can('admins.invite')&&<button className="cms-primary" disabled={busy} onClick={()=>{setFormOpen(v=>!v);setEmail('');setRoleId('');}}><MailPlus size={17}/>Invite administrator</button>}
      </div>
    </div>
    {error&&<p className="cms-error" role="alert">{error}</p>}
    {notice&&<p className="cms-success" role="status">{notice}</p>}
    {formOpen&&can('admins.invite')&&<section className="cms-surface cms-access-card">
      <h2>New invitation</h2><p className="cms-muted">Create a one-time code valid for 72 hours. The recipient must have a verified Auth0 account in your CMS connection.</p>
      <form className="cms-access-form" onSubmit={e=>{e.preventDefault();if(!roleId||busy)return;void mutate(async()=>{
        const result=await request('access/invitations','POST',{email:email.trim(),roleId}) as Issued;
        setIssued(result);setFormOpen(false);setEmail('');setRoleId('');
      },'Invitation created. Share its code privately.');}}>
        <label>Email address<input type="email" required maxLength={320} value={email} onChange={e=>setEmail(e.target.value)}/></label>
        <label>Role<select required value={roleId} onChange={e=>setRoleId(e.target.value)}><option value="">Choose a role</option>{data?.roles.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
        <button className="cms-primary" disabled={busy||!roleId}>Create invitation</button>
      </form>
    </section>}
    {issued&&<section className="cms-surface cms-access-card">
      <h2>Invitation code</h2><p className="cms-muted">For {issued.invitation.email} · {issued.invitation.role.name}. Copy this code now; it cannot be retrieved again. Share only with the intended recipient.</p>
      <div className="cms-access-code"><input aria-label="One-time invitation code" readOnly value={issued.code} onFocus={e=>e.target.select()}/><button className="cms-secondary" onClick={async()=>{try{await navigator.clipboard.writeText(issued.code);setNotice('Invitation code copied.');}catch{setError('Clipboard unavailable. Select and copy the code manually.');}}}><Copy size={16}/>Copy code</button></div>
      <p className="cms-muted">Create the recipient in your dedicated Auth0 CMS database connection, let them verify their email, then send them the code and <strong>{window.location.origin}/admin</strong>. They sign in first and select “Have an invitation?”.</p>
      <button className="cms-secondary" onClick={()=>setIssued(null)}>Hide code</button>
    </section>}
    <section className="cms-surface cms-access-card">
      <div className="cms-access-title"><UsersRound size={20}/><h2>Administrators</h2></div>
      {!superAdmin&&<p className="cms-muted">Only Super Admins can change workspace access.</p>}
      {busy&&!data?<p role="status">Loading administrators…</p>:data?.administrators.length===0?<p className="cms-muted">No administrators found.</p>:data?.administrators.map(a=>{
        const protectedAccount=a.id===currentAdminId||a.roles.some(r=>r.role.code==='SUPER_ADMIN');
        const manageable=!protectedAccount&&['ACTIVE','SUSPENDED'].includes(a.status);
        return <div className="cms-access-row" key={a.id}>
          <span className="cms-record-avatar cms-record-avatar-person">{initials(a.fullName)}</span>
          <div className="cms-access-person"><strong>{a.fullName}{a.id===currentAdminId?' (you)':''}</strong><small>{a.email}</small><small>{a.roles.map(r=>roleName(r.role)).join(', ')||'No role'}</small></div>
          <StatusPill status={a.status}/>
          <div className="cms-actions">
            {protectedAccount?<span className="cms-muted cms-access-protected"><ShieldCheck size={15}/>Protected</span>:manageable&&<>
              {can('admins.assign_roles')&&<select aria-label={'Change role for '+a.fullName} disabled={busy} value="" onChange={e=>{const id=e.target.value;const role=data.roles.find(r=>r.id===id);if(role&&window.confirm('Replace all roles for '+a.fullName+' with '+role.name+'?'))void mutate(()=>request('access/administrators/'+a.id+'/role','PATCH',{roleId:id}),'Role updated.');}}><option value="">Change role</option>{data.roles.map(r=><option key={r.id} value={r.id}>{r.name}</option>)}</select>}
              {can('admins.suspend')&&<button className="cms-secondary" disabled={busy} onClick={()=>{const status=a.status==='ACTIVE'?'SUSPENDED':'ACTIVE';if(window.confirm((status==='SUSPENDED'?'Suspend':'Restore')+' access for '+a.fullName+'?'))void mutate(()=>request('access/administrators/'+a.id+'/status','PATCH',{status}),'Access updated.');}}>{a.status==='ACTIVE'?'Suspend':'Restore'}</button>}
            </>}
          </div>
        </div>;
      })}
    </section>
    <section className="cms-surface cms-access-card">
      <div className="cms-access-title"><MailPlus size={20}/><h2>Invitations</h2></div>
      {busy&&!data?<p role="status">Loading invitations…</p>:data?.invitations.length===0?<p className="cms-muted">No invitations yet.</p>:data?.invitations.map(i=><div className="cms-access-row" key={i.id}>
        <span className="cms-record-avatar"><MailPlus size={18}/></span><div className="cms-access-person"><strong>{i.email}</strong><small>{i.role.name} · Expires {formatDate(i.expiresAt)}</small></div><StatusPill status={i.status}/>
        <div className="cms-actions">{i.status==='PENDING'&&can('admins.invite')&&<button className="cms-secondary" disabled={busy} onClick={()=>{if(window.confirm('Revoke this invitation?'))void mutate(async()=>{await request('access/invitations/'+i.id+'/revoke','POST');if(issued?.invitation.id===i.id)setIssued(null);},'Invitation revoked.');}}>Revoke</button>}</div>
      </div>)}
    </section>
    <p className="cms-muted">Shows up to 200 most recently created administrators and invitations.</p>
  </div>;
}
