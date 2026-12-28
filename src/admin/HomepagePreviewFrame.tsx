import { GlobalCopyProvider } from '../components/content/GlobalCopy';
import { useEffect, useState } from 'react';
import { HomepageLayout } from '../App';
import { HomeCopyPreviewProvider } from '../components/content/HomeCopyContext';
import { PREVIEW_CHANNEL, isPreviewMessage, parseHomePreview, sectionAnchors } from '../components/content/homePreview';
import type { HomePreviewSnapshot } from '../components/content/homePreview';

const origin=window.location.origin;
function embeddedInStudio(){
  if(window.parent===window)return false;
  try{return window.parent.location.origin===origin&&/^\/admin(?:\/|$)/.test(window.parent.location.pathname)&&!window.parent.location.pathname.startsWith('/admin/homepage-preview');}
  catch{return false;}
}
function tellParent(type:string){window.parent.postMessage({channel:PREVIEW_CHANNEL,type},origin);}
function scrollToSection(id:string){
  const target=document.getElementById(id);
  if(target)window.scrollTo({top:Math.max(0,target.getBoundingClientRect().top+window.scrollY-76),behavior:'instant'});
}
export default function HomepagePreviewFrame(){
  const [snapshot,setSnapshot]=useState<HomePreviewSnapshot|null>(null);
  const embedded=embeddedInStudio();
  useEffect(()=>{
    if(!embedded)return;
    function onMessage(event:MessageEvent){
      if(event.origin!==origin||event.source!==window.parent)return;
      if(isPreviewMessage(event.data,'ping'))tellParent('ready');
      if(isPreviewMessage(event.data,'snapshot')){
        const parsed=parseHomePreview(event.data.snapshot);
        if(parsed){setSnapshot(parsed);tellParent('accepted');}
      }
    }
    window.addEventListener('message',onMessage);
    tellParent('ready');
    // Keep the preview within its own frame. Anchor navigation works; real links,
    // form submissions, and external navigation are intentionally not performed.
    function onLink(event:MouseEvent){
      if(!(event.target instanceof Element))return;
      const link=event.target.closest('a[href]');
      if(!link)return;
      event.preventDefault();
      if(event.type==='auxclick')return;
      const href=link.getAttribute('href')||'';
      if(href.startsWith('#')||href.startsWith('/#')){
        try{scrollToSection(decodeURIComponent(href.slice(href.indexOf('#')+1)));}catch{/* invalid fragment */}
      }
    }
    function onSubmit(event:Event){event.preventDefault();event.stopImmediatePropagation();}
    window.addEventListener('click',onLink,true);
    window.addEventListener('auxclick',onLink,true);
    window.addEventListener('submit',onSubmit,true);
    return()=>{window.removeEventListener('message',onMessage);window.removeEventListener('click',onLink,true);window.removeEventListener('auxclick',onLink,true);window.removeEventListener('submit',onSubmit,true);};
  },[embedded]);
  useEffect(()=>{
    if(!snapshot)return;
    let second=0;
    const first=requestAnimationFrame(()=>{second=requestAnimationFrame(()=>scrollToSection(sectionAnchors[snapshot.sectionId]||'top'));});
    return()=>{cancelAnimationFrame(first);cancelAnimationFrame(second);};
  },[snapshot]);
  if(!embedded)return <main style={{padding:32,fontFamily:'system-ui',color:'#174c38'}}><h1>Homepage preview</h1><p>Open a preview from Content Studio. No draft is available at this address.</p><a href="/admin">Return to Content Studio</a></main>;
  if(!snapshot)return <p role="status" style={{padding:24,fontFamily:'system-ui'}}>Waiting for draft preview…</p>;
  return <HomeCopyPreviewProvider page={snapshot.page}><GlobalCopyProvider><HomepageLayout /></GlobalCopyProvider></HomeCopyPreviewProvider>;
}
