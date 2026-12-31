import { lazy, Suspense } from 'react';
import EarlyAccessManager from './EarlyAccessManager';
import BlogComments from './BlogComments';
import AuditLogs from './AuditLogs';
import HomepageManager from './HomepageManager';
import AdminAccessManager, { InvitationAcceptance } from './AdminAccessManager';
import { Auth0Provider, useAuth0 } from '@auth0/auth0-react';
import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, ChevronRight, LayoutDashboard, LogOut, Menu, ShieldCheck, X, LockKeyhole, LoaderCircle } from 'lucide-react';
import ContentManager from './ContentManager';
import StudioDashboard from './StudioDashboard';
import { initials, studioModules } from './StudioUI';
import './admin.css';

const WebsiteAnalytics = lazy(() => import('./WebsiteAnalytics'));
const api = import.meta.env.VITE_CMS_API_URL;
function invitationFromHash(){const match=window.location.hash.match(/^#cms-invite=([A-Za-z0-9_-]{43})$/);return match?.[1]||'';}
type Admin = { id:string; fullName:string; email:string; permissions:string[]; roles:string[] };

function Studio() {
  const { isLoading,isAuthenticated,loginWithRedirect,logout,getAccessTokenSilently,error:authError } = useAuth0();
  const [admin,setAdmin] = useState<Admin|null>(null);
  const [selected,setSelected] = useState('');
  const [error,setError] = useState('');
  const [mobileOpen,setMobileOpen] = useState(false);
  const [checking,setChecking] = useState(false);
  const [dirty,setDirty] = useState(false);
  const [retry,setRetry] = useState(0);
  const [invitationCode,setInvitationCode] = useState(invitationFromHash);
  useEffect(()=>{if(!isLoading){const code=invitationFromHash();if(code){setInvitationCode(code);window.history.replaceState({},'',window.location.pathname+window.location.search);}}},[isLoading]);

  const load = useCallback(async (path:string,method='GET',body?:unknown)=>{
    const token=await getAccessTokenSilently();
    const isMultipart=body instanceof FormData;
    const response=await fetch(`${api}/admin/${path}`,{
      method,
      headers:{Authorization:`Bearer ${token}`,...(body!==undefined&&!isMultipart?{'Content-Type':'application/json'}:{})},
      ...(body!==undefined?{body:isMultipart?body as FormData:JSON.stringify(body)}:{})
    });
    if(!response.ok){
      const result=await response.json().catch(()=>null);
      const message=Array.isArray(result?.message)?result.message.join(', '):result?.message;
      throw new Error(message||`Request failed: ${response.status}`);
    }
    return response.status===204?null:response.json();
  },[getAccessTokenSilently]);

  useEffect(()=>{
    let active=true;
    if(isAuthenticated){setChecking(true);setError('');load('me').then(value=>{if(active)setAdmin(value);}).catch(err=>{if(active)setError(err.message);}).finally(()=>{if(active)setChecking(false);});}
    else setAdmin(null);
    return()=>{active=false;};
  },[isAuthenticated,load,retry]);

  useEffect(()=>{
    if(!mobileOpen)return;
    function close(e:KeyboardEvent){if(e.key==='Escape')setMobileOpen(false);}
    window.addEventListener('keydown',close);
    return()=>window.removeEventListener('keydown',close);
  },[mobileOpen]);

  useEffect(()=>{
    if(!dirty)return;
    const before=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue='';};
    window.addEventListener('beforeunload',before);return()=>window.removeEventListener('beforeunload',before);
  },[dirty]);

  const signOut=()=>{if(!dirty||window.confirm('Leave without saving your changes?'))void logout({logoutParams:{returnTo:window.location.origin+'/admin'}});};
  function openModule(path:string){
    if(path!==selected&&dirty&&!window.confirm('Leave this editor without saving?'))return;
    if(path!==selected)setDirty(false);
    setSelected(path);setError('');setMobileOpen(false);window.scrollTo({top:0,behavior:'instant'});
  }

  if(isLoading||isAuthenticated&&!admin&&checking)return <div className="cms-login"><div className="cms-loading-card"><img src="/paisaro-logo-rounded.png" alt="Paisaro"/><LoaderCircle className="cms-spin" size={24}/><p>Opening Content Studio…</p></div></div>;
  if(!isAuthenticated||!admin)return <div className="cms-login">
    <div className="cms-login-brand"><img src="/paisaro-logo-rounded.png" alt=""/><span>Paisaro <small>Content Studio</small></span></div>
    <div className="cms-login-card"><div className="cms-login-lock"><LockKeyhole size={25}/></div><h1>Welcome to Content Studio</h1><p>Sign in with your administrator account to manage Paisaro’s website.</p>
      {(error||authError)&&<p className="cms-error" role="alert">{error||authError?.message}</p>}{invitationCode&&<p>Invitation received. Sign in with the invited email address, then confirm your name.</p>}
      {!isAuthenticated?<button className="cms-primary" onClick={()=>void loginWithRedirect(invitationCode?{appState:{invitationCode}}:{})}>Sign in securely <ArrowUpRight size={17}/></button>:<><button className="cms-primary" onClick={()=>setRetry(n=>n+1)}>Retry verification</button><InvitationAcceptance request={load} initialCode={invitationCode} onAccepted={()=>{setInvitationCode('');setRetry(n=>n+1);}}/><button className="cms-secondary" onClick={signOut}>Sign out</button></>}
      <div className="cms-login-security"><ShieldCheck size={15}/> Protected administrator access</div>
      <a href="/">Return to Paisaro <ArrowUpRight size={14}/></a>
    </div>
  </div>;

  const modules=studioModules.filter(m=>admin.permissions?.includes(m.permission+'.read'));
  const current=modules.find(m=>m.path===selected);
  return <div className="cms-layout">
    {mobileOpen&&<button className="cms-mobile-shade" aria-label="Close navigation" onClick={()=>setMobileOpen(false)}/>}
    <aside className={'cms-sidebar'+(mobileOpen?' cms-sidebar-open':'')} aria-label="Content Studio navigation">
      <div className="cms-brand"><img src="/paisaro-logo-rounded.png" alt=""/><div><strong>Paisaro</strong><span>Content Studio</span></div><button className="cms-mobile-close" aria-label="Close navigation" onClick={()=>setMobileOpen(false)}><X size={20}/></button></div>
      <div className="cms-sidebar-scroll"><div className="cms-nav-label">Workspace</div>
        <button className={'cms-nav-item'+(!selected?' active':'')} aria-current={!selected?'page':undefined} onClick={()=>openModule('')}><LayoutDashboard size={19}/><span>Overview</span></button>
        {(['Content','Website Management','Growth','Organisation','Classification','Access'] as const).map(group=>modules.some(m=>m.group===group)&&<div className="cms-nav-group" key={group}><div className="cms-nav-label">{group}</div>{modules.filter(m=>m.group===group).map(m=><button key={m.path} className={'cms-nav-item'+(selected===m.path?' active':'')} aria-current={selected===m.path?'page':undefined} onClick={()=>openModule(m.path)}><m.icon size={19}/><span>{m.name}</span></button>)}</div>)}
      </div>
      <div className="cms-sidebar-bottom"><a href="/" target="_blank" rel="noopener noreferrer" className="cms-nav-item"><ArrowUpRight size={18}/><span>Visit website</span></a>
        <div className="cms-account"><span className="cms-account-avatar">{initials(admin.fullName)}</span><span className="cms-account-text"><strong>{admin.fullName}</strong><small>{admin.roles?.[0]?.replace(/_/g,' ').toLowerCase()||'Administrator'}</small></span><button aria-label="Sign out" title="Sign out" onClick={signOut}><LogOut size={19}/></button></div>
      </div>
    </aside>
    <div className="cms-workspace">
      <header className="cms-topbar"><div className="cms-breadcrumb"><button className="cms-menu-trigger" aria-label="Open navigation" aria-expanded={mobileOpen} onClick={()=>setMobileOpen(true)}><Menu size={22}/></button><button onClick={()=>openModule('')}>Workspace</button><ChevronRight size={15}/><strong>{current?.name||'Overview'}</strong></div><div className="cms-topbar-right"><span className="cms-secure-label"><ShieldCheck size={16}/> Admin workspace</span><a href="/" target="_blank" rel="noopener noreferrer" className="cms-secondary cms-site-button">View website <ArrowUpRight size={15}/></a></div></header>
      <main className="cms-main" id="cms-main">
        {error&&<p className="cms-error" role="alert">{error}</p>}
        {!selected?<StudioDashboard name={admin.fullName} modules={modules} request={load} onOpen={openModule}/>:current?<><div className="cms-page-heading"><div><h1>{current.name}</h1><p>{current.description}</p></div></div>{selected==='blog/comments'?<BlogComments request={load} permissions={admin.permissions} roles={admin.roles}/>:selected==='analytics'?<Suspense fallback={<p role="status">Loading website analytics…</p>}><WebsiteAnalytics request={load}/></Suspense>:selected==='waitlist'?<EarlyAccessManager request={load} permissions={admin.permissions}/>:selected==='audit-logs'?<AuditLogs request={load}/>:selected==='access'?<AdminAccessManager currentAdminId={admin.id} permissions={admin.permissions} roles={admin.roles} request={load}/>:(selected==='homepage-layout'||selected==='website-content')?<HomepageManager key={selected} globalOnly={selected==='website-content'} permissions={admin.permissions||[]} request={load} onEditingChange={setDirty}/>:<ContentManager key={selected} path={selected} permissions={admin.permissions||[]} request={load} onEditingChange={setDirty}/>}</>:<p className="cms-error">You do not have access to this collection.</p>}
      </main>
    </div>
  </div>;
}

export default function AdminApp(){
  return <Auth0Provider useRefreshTokens={import.meta.env.DEV} cacheLocation={import.meta.env.DEV ? 'localstorage' : 'memory'} domain={import.meta.env.VITE_CMS_AUTH0_DOMAIN} clientId={import.meta.env.VITE_CMS_AUTH0_CLIENT_ID}
    authorizationParams={{redirect_uri:window.location.origin+'/admin/callback',audience:import.meta.env.VITE_CMS_AUTH0_AUDIENCE,connection:'paisaro-cms-admins',scope:'openid profile email'}}
    onRedirectCallback={appState=>{const code=appState?.invitationCode;window.history.replaceState({},'','/admin'+(typeof code==='string'&&/^[A-Za-z0-9_-]{43}$/.test(code)?'#cms-invite='+code:''));}}><Studio/></Auth0Provider>;
}
