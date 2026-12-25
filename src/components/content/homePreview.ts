// Draft snapshots stay in memory and are transferred only to the authenticated studio's
// same-origin preview iframe. No token, public draft API or persistent storage is needed.
import { HOME_SECTIONS, LAYOUT_TYPE, layoutKey, copyEnvelope } from './homeCopy.ts';
import type { HomeSection } from './homeCopy.ts';
import type { PublicPage } from '../../services/publicCms';
export const PREVIEW_ROUTE='/admin/homepage-preview';
export const PREVIEW_CHANNEL='paisaro.homepage.preview.v1';
export const PREVIEW_DEVICES={desktop:{label:'Desktop',width:1440,height:900},tablet:{label:'Tablet',width:768,height:1024},mobile:{label:'Mobile',width:390,height:844}} as const;
export type PreviewDevice=keyof typeof PREVIEW_DEVICES;
export type HomePreviewSnapshot={page:PublicPage;sectionId:string};
type Obj=Record<string,unknown>;
function object(value:unknown):value is Obj{return typeof value==='object'&&value!==null&&!Array.isArray(value);}
export function previewSections(sections:unknown):Obj[]{
  if(!Array.isArray(sections))return [];
  return sections.filter(s=>object(s)&&s.isVisible!==false&&typeof s.sectionKey==='string'&&typeof s.sectionType==='string'&&object(s.content))
    .map(s=>({sectionKey:s.sectionKey,sectionType:s.sectionType,title:typeof s.title==='string'?s.title:null,content:structuredClone(s.content),isVisible:true,sortOrder:typeof s.sortOrder==='number'&&Number.isFinite(s.sortOrder)?s.sortOrder:0}));
}
export function createHomePreview(pageId:string,sections:unknown,selected:HomeSection,unsaved?:Record<string,string>):HomePreviewSnapshot{
  let records=previewSections(sections);
  if(unsaved){
    const key=layoutKey(selected.id);
    // The editor will not overwrite an incompatible reserved key.
    const original=Array.isArray(sections)?sections.filter(s=>object(s)&&s.sectionKey===key):[];
    if(original.length>1||original.some(s=>s.sectionType!==LAYOUT_TYPE||!object(s.content)||s.content.version!==1))throw new Error('This section contains incompatible saved content.');
    records=records.filter(s=>s.sectionKey!==key);
    records.push({sectionKey:key,sectionType:LAYOUT_TYPE,title:selected.label,content:copyEnvelope(selected,unsaved),isVisible:true,sortOrder:HOME_SECTIONS.indexOf(selected)});
  }
  return {page:{id:pageId,slug:'home',title:'Homepage',sections:records},sectionId:selected.id};
}
export function parseHomePreview(value:unknown):HomePreviewSnapshot|null{
  if(!object(value)||!object(value.page)||typeof value.page.id!=='string'||value.page.slug!=='home'||!Array.isArray(value.page.sections)||typeof value.sectionId!=='string'||!HOME_SECTIONS.some(s=>s.id===value.sectionId))return null;
  return {page:{id:value.page.id,slug:'home',title:'Homepage',sections:previewSections(value.page.sections)},sectionId:value.sectionId};
}
export function isPreviewMessage(data:unknown,type:string):data is Obj{return object(data)&&data.channel===PREVIEW_CHANNEL&&data.type===type;}
export function previewScale(availableWidth:number,device:PreviewDevice){return Math.max(0,Math.min(1,availableWidth/PREVIEW_DEVICES[device].width));}
export const sectionAnchors:Record<string,string>={hero:'top',problem:'why-paisaro',experience:'product-preview',features:'features','safe-to-spend':'safe-to-spend','how-it-works':'how-it-works',ai:'paisaro-ai',privacy:'privacy',india:'built-for-india',vision:'vision',founder:'team',team:'team',blog:'blog',faq:'faq','early-access':'early-access'};
