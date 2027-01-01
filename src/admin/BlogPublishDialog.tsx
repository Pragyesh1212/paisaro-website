import { useEffect, useRef, useState } from 'react';
import { CalendarClock, Globe2, X } from 'lucide-react';
import { fromISTInput, toISTInput, formatScheduleIST } from './blogSchedule';
import './blog-publish-dialog.css';

type Props = {
  title: string; scheduledAt?: string | null; hasLiveVersion: boolean;
  canSchedule: boolean; busy: boolean; onClose: () => void;
  onSubmit: (action: 'publish' | 'schedule' | 'cancel-schedule', scheduledAt?: string) => Promise<void>;
};
export default function BlogPublishDialog({title, scheduledAt, hasLiveVersion, canSchedule, busy, onClose, onSubmit}: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode,setMode] = useState<'now'|'schedule'>(scheduledAt && canSchedule ? 'schedule' : 'now');
  const [when,setWhen] = useState(scheduledAt ? toISTInput(scheduledAt) : toISTInput(new Date(Date.now()+60*60_000)));
  const [error,setError] = useState('');
  const inFlight=useRef(false);
  useEffect(()=>{
    const element=dialog.current;
    if(element && !element.open)element.showModal();
    return ()=>{if(element?.open)element.close();};
  },[]);
  async function run(action: 'publish'|'schedule'|'cancel-schedule') {
    if(busy || inFlight.current)return;
    setError('');
    let timestamp: string | undefined;
    if(action!=='publish'&&!canSchedule)return;
    if(action==='schedule'){
      const parsed=fromISTInput(when);
      if(!parsed||Date.parse(parsed)<=Date.now()){setError('Select a valid future publication date and time in IST.');return;}
      timestamp=parsed;
    }
    inFlight.current=true;
    try {await onSubmit(action,timestamp);}
    catch(err){setError(err instanceof Error?err.message:'Publication action failed. Refresh and retry.');}
    finally{inFlight.current=false;}
  }
  return <dialog ref={dialog} className="cms-publish-dialog" aria-labelledby="cms-publish-title"
    onCancel={event=>{event.preventDefault();if(!busy&&!inFlight.current)onClose();}}>
    <header className="cms-publish-header">
      <div><h2 id="cms-publish-title">{scheduledAt?'Manage scheduled publication':'Publish blog post'}</h2><p>{title}</p></div>
      <button type="button" className="cms-icon-button" aria-label="Close publication options" disabled={busy} onClick={()=>{if(!inFlight.current)onClose();}}><X size={20}/></button>
    </header>
    <form onSubmit={e=>{e.preventDefault();void run(mode==='now'?'publish':'schedule');}}>
      {scheduledAt&&<p className="cms-publish-notice">Scheduled for {formatScheduleIST(scheduledAt)}</p>}
      <fieldset disabled={busy} className="cms-publish-options">
        <legend>Publication options</legend>
        <label className={'cms-publish-option'+(mode==='now'?' selected':'')}>
          <input type="radio" name="publication-mode" checked={mode==='now'} onChange={()=>{setMode('now');setError('');}}/>
          <Globe2 size={20}/><span><strong>Publish now</strong><small>Make the approved article publicly available.</small></span>
        </label>
        {canSchedule&&<label className={'cms-publish-option'+(mode==='schedule'?' selected':'')}>
          <input type="radio" name="publication-mode" checked={mode==='schedule'} onChange={()=>{setMode('schedule');setError('');}}/>
          <CalendarClock size={20}/><span><strong>Schedule for later</strong><small>Automatically publish the approved article at your selected time.</small></span>
        </label>}
        {canSchedule&&mode==='schedule'&&<div className="cms-publish-time">
          <label htmlFor="cms-publish-time">Publication date and time (IST)</label>
          <input id="cms-publish-time" type="datetime-local" required value={when} min={toISTInput(new Date())} onChange={e=>setWhen(e.target.value)}/>
          <small>Asia/Kolkata (UTC+05:30). If the backend is asleep, publication resumes when it wakes.</small>
        </div>}
      </fieldset>
      {hasLiveVersion&&<p className="cms-publish-notice">The currently published version stays live until the new approved version is published.</p>}
      {error&&<p role="alert" className="cms-publish-error">{error}</p>}
      <footer className="cms-publish-actions">
        {scheduledAt&&canSchedule&&<button type="button" className="cms-secondary cms-cancel-schedule" disabled={busy} onClick={()=>void run('cancel-schedule')}>Cancel schedule</button>}
        <button type="button" className="cms-secondary" disabled={busy} onClick={()=>{if(!inFlight.current)onClose();}}>Close</button>
        <button type="submit" className="cms-primary" disabled={busy}>{mode==='now'?<Globe2 size={16}/>:<CalendarClock size={16}/>}
          {busy?'Processing…':mode==='now'?'Publish now':scheduledAt?'Save schedule':'Schedule publication'}</button>
      </footer>
    </form>
  </dialog>;
}
