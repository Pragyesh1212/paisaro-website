import { useEffect, useRef, useState } from 'react';
import { Monitor, Tablet, Smartphone, X, RefreshCw, ShieldCheck } from 'lucide-react';
import { PREVIEW_CHANNEL, PREVIEW_ROUTE, PREVIEW_DEVICES, isPreviewMessage, previewScale } from '../components/content/homePreview';
import type { HomePreviewSnapshot, PreviewDevice } from '../components/content/homePreview';
const devices=[{id:'desktop',Icon:Monitor},{id:'tablet',Icon:Tablet},{id:'mobile',Icon:Smartphone}] as const;
const origin=window.location.origin;
export default function HomepageVisualPreview({snapshot,onClose}:{snapshot:HomePreviewSnapshot;onClose:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null);
  const iframe=useRef<HTMLIFrameElement>(null);
  const stage=useRef<HTMLDivElement>(null);
  const [mode,setMode]=useState<PreviewDevice>('desktop');
  const [available,setAvailable]=useState(0);
  const [status,setStatus]=useState<'loading'|'ready'|'timeout'>('loading');
  const [generation,setGeneration]=useState(0);
  const dimensions=PREVIEW_DEVICES[mode];
  const scale=previewScale(available||dimensions.width,mode);
  useEffect(()=>{
    const el=dialog.current;
    if(el&&!el.open)el.showModal();
    return()=>{if(el?.open)el.close();};
  },[]);
  useEffect(()=>{
    if(!stage.current)return;
    const target=stage.current;
    const update=()=>setAvailable(target.clientWidth-24);
    update();
    const observer=new ResizeObserver(update);observer.observe(target);
    return()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    const timeout=window.setTimeout(()=>setStatus(s=>s==='ready'?s:'timeout'),12000);
    function onMessage(event:MessageEvent){
      if(event.origin!==origin||event.source!==iframe.current?.contentWindow)return;
      if(isPreviewMessage(event.data,'ready'))iframe.current?.contentWindow?.postMessage({channel:PREVIEW_CHANNEL,type:'snapshot',snapshot},origin);
      if(isPreviewMessage(event.data,'accepted')){setStatus('ready');window.clearTimeout(timeout);}
    }
    window.addEventListener('message',onMessage);
    // Also ping after the listener is attached in case a cached frame is already ready.
    iframe.current?.contentWindow?.postMessage({channel:PREVIEW_CHANNEL,type:'ping'},origin);
    return()=>{window.clearTimeout(timeout);window.removeEventListener('message',onMessage);};
  },[snapshot,generation]);
  return <dialog ref={dialog} className="cms-preview-dialog cms-home-visual-dialog" aria-labelledby="cms-home-preview-title" onCancel={e=>{e.preventDefault();onClose();}}>
    <header className="cms-preview-header cms-home-preview-header">
      <div><h2 id="cms-home-preview-title">Homepage preview</h2><p className="cms-muted"><ShieldCheck size={13}/> Draft only · not published</p></div>
      <div role="group" aria-label="Preview device" className="cms-preview-devices">{devices.map(({id,Icon})=><button key={id} type="button" aria-pressed={mode===id} onClick={()=>setMode(id)}><Icon size={17}/><span>{PREVIEW_DEVICES[id].label}</span></button>)}</div>
      <button type="button" className="cms-secondary" onClick={onClose}><X size={17}/> Close preview</button>
    </header>
    <div className="cms-preview-info"><span>{dimensions.width} × {dimensions.height} px · {Math.round(scale*100)}%</span><span>Scroll to explore the website; form submissions and external links are disabled.</span></div>
    <div ref={stage} className="cms-home-preview-stage">
      <div className="cms-preview-device" style={{width:dimensions.width*scale,height:dimensions.height*scale}}>
        <iframe key={generation} ref={iframe} title={'Homepage '+dimensions.label.toLowerCase()+' preview'} src={PREVIEW_ROUTE}
          sandbox="allow-scripts allow-same-origin" referrerPolicy="same-origin"
          onLoad={()=>iframe.current?.contentWindow?.postMessage({channel:PREVIEW_CHANNEL,type:'ping'},origin)}
          style={{width:dimensions.width,height:dimensions.height,transform:'scale('+scale+')',visibility:status==='ready'?'visible':'hidden'}}/>
        {status!=='ready'&&<div className="cms-preview-overlay" role="status">{status==='loading'?<p>Preparing website preview…</p>:<><p>The preview did not respond. Please retry.</p><button type="button" className="cms-secondary" onClick={()=>{setStatus('loading');setGeneration(n=>n+1);}}><RefreshCw size={15}/> Retry preview</button></>}</div>}
      </div>
    </div>
  </dialog>;
}
