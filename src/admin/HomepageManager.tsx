import GlobalFields, { GlobalPreview, validateGlobal } from './GlobalFields';
import HomepageVisualPreview from './HomepageVisualPreview';
import { createHomePreview } from '../components/content/homePreview';
import type { HomePreviewSnapshot } from '../components/content/homePreview';
import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Eye, Home, RotateCcw } from 'lucide-react';
import { HOME_SECTIONS, LAYOUT_TYPE, layoutKey, resolveCopy, defaultCopy, copyEnvelope, isLayoutSection } from '../components/content/homeCopy';
import type { HomeSection } from '../components/content/homeCopy';
import type { CmsRequest } from './InlineImage';
import { StatusPill, formatDate } from './StudioUI';

type Page={id:string;slug:string;title:string;status:string;publishedAt?:string;publishedSlug?:string|null};
type Section=Record<string,unknown> & {id:string;sectionKey:string;sectionType:string};
function sameCopy(a:Record<string,string>,b:Record<string,string>){return JSON.stringify(a)===JSON.stringify(b);}
export default function HomepageManager({permissions,request,onEditingChange,globalOnly=false}:{globalOnly?:boolean;permissions:string[];request:CmsRequest;onEditingChange:(dirty:boolean)=>void}){
  const available=HOME_SECTIONS.filter(s=>globalOnly?s.id.startsWith('global-'):!s.id.startsWith('global-')&&s.id!=='team'&&s.id!=='founder');
  const first=available[0]!;
  const slug=globalOnly?'website-global':'home';
  const title=globalOnly?'Website content':'Homepage';
  const [showGlobalPreview,setShowGlobalPreview]=useState(false);
  const [page,setPage]=useState<Page|null>(null);
  const [sections,setSections]=useState<Section[]>([]);
  const [selected,setSelected]=useState(first);
  const [values,setValues]=useState<Record<string,string>>(defaultCopy(first));
  const [loading,setLoading]=useState(true);
  const [loaded,setLoaded]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [preview,setPreview]=useState<HomePreviewSnapshot|null>(null);
  const can=(code:string)=>permissions.includes(code);
  const existing=sections.find(s=>s.sectionKey===layoutKey(selected.id));
  const incompatible=Boolean(existing&&(!isLayoutSection(existing)||!existing.content||typeof existing.content!=='object'||(existing.content as {version?:unknown}).version!==1));
  const editable=loaded&&!!page&&page.status!=='ARCHIVED'&&can('pages.update')&&!incompatible;
  const dirty=!sameCopy(values,resolveCopy(selected,sections));
  useEffect(()=>{onEditingChange(dirty);return()=>onEditingChange(false);},[dirty,onEditingChange]);
  const fetchHome=useCallback(async()=>{
    const all:unknown=await request('pages');
    if(!Array.isArray(all))throw new Error('Unexpected page list.');
    const home=all.find(p=>p.slug===slug) as Page|undefined;
    if(!home){
      if(globalOnly){const legacy=all.find(p=>p.slug==='home') as Page|undefined;if(legacy){const records=await request('pages/'+legacy.id+'/sections');if(Array.isArray(records)&&records.some(r=>typeof r.sectionKey==='string'&&r.sectionKey.startsWith('paisaro-layout-global-')))throw new Error('Existing global overrides need migration before enabling independent publishing. No records changed.');}}
      if(all.length>=100)throw new Error('Page list is full; find the home page in Website Pages first.');
      return {page:null,sections:[] as Section[]};
    }
    const records:unknown=await request('pages/'+home.id+'/sections');
    if(!Array.isArray(records))throw new Error('Unexpected section list.');
    return {page:home,sections:records as Section[]};
  },[request,slug,globalOnly]);
  useEffect(()=>{
    let active=true;setLoading(true);setLoaded(false);
    fetchHome().then(result=>{if(active){setPage(result.page);setSections(result.sections);setValues(resolveCopy(first,result.sections));setSelected(first);setLoaded(true);}}).catch(e=>{if(active)setError(e.message);}).finally(()=>{if(active)setLoading(false);});
    return()=>{active=false;};
  },[fetchHome]);
  async function reload(section=selected){
    const result=await fetchHome();setPage(result.page);setSections(result.sections);setValues(resolveCopy(section,result.sections));setLoaded(true);
  }
  async function perform(action:()=>Promise<void>){
    setBusy(true);setError('');setNotice('');
    try{await action();}catch(e){setError(e instanceof Error?e.message:'Request failed.');}finally{setBusy(false);}
  }
  function select(section:HomeSection){
    if(dirty&&!window.confirm('Discard unsaved changes to this section?'))return;
    setSelected(section);setValues(resolveCopy(section,sections));setPreview(null);setShowGlobalPreview(false);setError('');setNotice('');
  }
  function openPreview(){
    setError('');
    if(globalOnly){try{setValues(validateGlobal(selected,values));setShowGlobalPreview(true);}catch(e){setError(e instanceof Error?e.message:'Invalid content');}return;}
    try{setPreview(createHomePreview(page?.id||'local-homepage',sections,selected,dirty?values:undefined));}
    catch(e){setError(e instanceof Error?e.message:'Unable to prepare the preview.');}
  }
  const workflow=page?.status==='DRAFT'&&can('content.review')?['review','Submit for review']:page?.status==='IN_REVIEW'&&can('content.approve')?['approve','Approve '+title.toLowerCase()]:page?.status==='APPROVED'&&can('content.publish')?['publish','Publish '+title.toLowerCase()]:null;
  return <div className="cms-home-manager">
    {error&&<p role="alert" className="cms-error">{error}</p>}
    {notice&&<p role="status" className="cms-home-notice">{notice}</p>}
    <div className="cms-surface cms-home-workflow">
      <div><div className="cms-home-title"><Home size={20}/><h2>{globalOnly?'Website content':'Homepage'}</h2>{page&&<StatusPill status={page.status}/>}</div>
        <p className="cms-muted">{page?.publishedAt?'Last published '+formatDate(page.publishedAt):'The original website copy remains visible until overrides are published.'}</p></div>
      <div className="cms-actions">
        <button type="button" className="cms-secondary" disabled={!loaded||busy} onClick={openPreview}><Eye size={16}/> Preview {globalOnly?'section':'homepage'}</button>
        <a className="cms-secondary" href="/" target="_blank" rel="noopener noreferrer">View live homepage <ArrowUpRight size={15}/></a>
        {loaded&&!page&&can('pages.create')&&<button disabled={busy} className="cms-primary" onClick={()=>void perform(async()=>{await request('pages','POST',{title,slug,isIndexable:!globalOnly});await reload();setNotice(title+' draft created.');})}>Enable {title.toLowerCase()} editing</button>}
        {workflow&&<button className="cms-primary" disabled={busy||dirty||!loaded} onClick={()=>{if(!page||!window.confirm(workflow[1]+'? This applies to all saved sections of '+title+'.'))return;void perform(async()=>{await request('publishing/'+page.id+'/'+workflow[0],'POST',{entityType:'WEBSITE_PAGE'});await reload();setNotice(title+' publishing status updated.');});}}>{workflow[1]}</button>}
      </div>
    </div>
    {loading?<p className="cms-muted">Loading homepage…</p>:!loaded?<button className="cms-secondary" disabled={busy} onClick={()=>void perform(async()=>{await reload();})}>Retry</button>:<>
      {page?.status==='ARCHIVED'&&<p className="cms-error">This homepage has been archived. Restore it through your page workflow before editing.</p>}
      {page?.publishedSlug&&page.publishedSlug!==slug&&<p className="cms-error">This page was previously published under a different URL. Confirm before publishing.</p>}
      <div className="cms-home-grid">
        <nav className="cms-surface cms-home-nav" aria-label="Homepage sections"><h3>Sections</h3>{available.map(section=><button type="button" disabled={busy} key={section.id} aria-current={selected.id===section.id?'true':undefined} className={selected.id===section.id?'active':''} onClick={()=>select(section)}>{section.label}<span>{sections.some(s=>s.sectionKey===layoutKey(section.id)&&isLayoutSection(s))?'Custom':'Default'}</span></button>)}</nav>
        <section className="cms-surface cms-home-editor">
          <div className="cms-home-title"><h2>{selected.label}</h2>{dirty&&<span className="cms-muted">Unsaved changes</span>}</div>
          <p className="cms-muted">Edit the text in the existing layout. Illustrations, interactive demos and links stay in place.</p>
          {incompatible&&<p className="cms-error">This reserved section key already has incompatible content. It will not be overwritten.</p>}
          <form onSubmit={event=>{event.preventDefault();if(!page||!editable||!dirty)return;void perform(async()=>{
            const validatedValues=globalOnly?validateGlobal(selected,values):values;
            const content=copyEnvelope(selected,validatedValues);
            const base='pages/'+page.id+'/sections';
            if(existing)await request(base+'/'+existing.id,'PATCH',{content,isVisible:true});
            else await request(base,'POST',{sectionKey:layoutKey(selected.id),sectionType:LAYOUT_TYPE,title:selected.label,content,isVisible:true,sortOrder:HOME_SECTIONS.indexOf(selected)});
            await reload();setNotice('Section saved as a draft. Your published website is unchanged.');
          });}}>
            {globalOnly?<GlobalFields key={selected.id} section={selected} values={values} disabled={!editable||busy} onChange={(key,value)=>setValues(v=>({...v,[key]:value}))}/>:<div className="cms-home-fields">{selected.fields.map(f=><label className="cms-home-field" key={f.key}><span>{f.label}</span>{f.maxLength>300?<textarea rows={4} required disabled={!editable||busy} maxLength={f.maxLength} value={values[f.key]??''} onChange={e=>setValues(v=>({...v,[f.key]:e.target.value}))}/>:<input required disabled={!editable||busy} maxLength={f.maxLength} value={values[f.key]??''} onChange={e=>setValues(v=>({...v,[f.key]:e.target.value}))}/>}<small>{(values[f.key]??'').length} / {f.maxLength}</small></label>)}</div>}
            <div className="cms-home-actions cms-actions">
              <button type="button" className="cms-secondary" disabled={!editable||busy} onClick={()=>setValues(defaultCopy(selected))}><RotateCcw size={15}/> Reset to original</button>
              <button type="button" className="cms-secondary" disabled={busy} onClick={openPreview}><Eye size={16}/> Preview changes</button>
              <button type="submit" className="cms-primary" disabled={!editable||busy||!dirty}><Check size={16}/> Save draft</button>
            </div>
          </form>

        </section>
      </div>
    </>}
    {showGlobalPreview&&<GlobalPreview section={selected} values={values} onClose={()=>setShowGlobalPreview(false)}/>}
    {preview&&<HomepageVisualPreview snapshot={preview} onClose={()=>setPreview(null)}/>}
  </div>;
}
