import type { HomeSection, HomeField } from '../components/content/homeCopy';
export type FieldGroup={title:string;fields:HomeField[]};
export function groupFields(section:HomeSection):FieldGroup[]{
 const ranges:Record<string,[number,number,string][]>= {
 'global-footer':[[0,6,'Brand & introduction'],[7,17,'Product links'],[18,36,'About & trust'],[37,38,'Launch status'],[39,42,'Social media'],[43,49,'Contact information'],[50,51,'Call to action'],[52,58,'Legal & copyright']],
 'global-header':[[0,1,'Desktop & mobile calls to action']],
 'global-navigation':Array.from({length:6},(_,i)=>[i*2,i*2+1,'Navigation link '+(i+1)]),
 'global-legal-layout':[[0,4,'Header & effective date'],[5,12,'Footer links'],[13,14,'Copyright']],
 'global-cookie':[[0,2,'Banner copy'],[3,4,'Privacy link'],[5,6,'Consent button labels']],
 'global-about':[[0,4,'Introduction'],[5,6,'Mission'],[7,11,'Product vision'],[12,15,'Brand clarification'],[16,25,'Contact & social'],[26,31,'Footer'],[32,41,'Link destinations']],
 'global-founder':[[0,5,'Header & breadcrumb'],[6,16,'Vision & connections'],[17,24,'Footer'],[25,37,'Link destinations']]
 };
 if(section.id==='global-privacy'||section.id==='global-terms'){
 const result:FieldGroup[]=[{title:'Page introduction',fields:[]}];
 for(const f of section.fields){if(/^\d+\. /.test(f.default))result.push({title:f.default,fields:[]});result[result.length-1]!.fields.push(f);}return result;
 }
 return (ranges[section.id]??[[0,section.fields.length-1,'Content']]).map(([start,end,title])=>({title,fields:section.fields.slice(start,end+1)}));
}
export function fieldLabel(section:HomeSection,f:HomeField){
 const names:Record<string,string>={'f0':'Brand link','f1':'Primary tagline','f2':'Secondary tagline','f3':'Description opening','f4':'Hindi brand name','f5':'Description continuation','f6':'Financial disclaimer'};
 if(section.id==='global-footer'&&names[f.key])return names[f.key]!;
 if(f.kind==='url')return 'Destination · '+f.default;
 return f.default.length>90?'Text · '+f.default.slice(0,65)+'…':f.label;
}
export function validDestination(v:string){if(/^(?:\/(?![\/])|#)[^\\\s]*$/.test(v))return true;if(/^mailto:[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(v))return true;try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}}
// URL fields may contain mailto destinations; only standalone addresses use type=email.
export function isEmailAddressField(f:HomeField){return f.kind!=='url'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.default);}
export function normalizeGlobalField(f:HomeField,value:string){
  if(f.kind!=='url'||!/^mailto:/i.test(f.default))return value;
  const v=value.trim();
  return validDestination('mailto:'+v)?'mailto:'+v:v;
}
export function validateGlobal(section:HomeSection,values:Record<string,string>){
  const normalized={...values};
  for(const f of section.fields){
    const raw=values[f.key];
    const value=typeof raw==='string'?normalizeGlobalField(f,raw):'';
    const v=value.trim();
    if(!v||v.length>f.maxLength)throw Error(fieldLabel(section,f)+' is required and must fit the character limit.');
    if(f.kind==='url'&&!validDestination(v))throw Error(fieldLabel(section,f)+': use HTTPS, a site path, anchor or valid mailto link.');
    if(isEmailAddressField(f)&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))throw Error('Enter a valid email address.');
    normalized[f.key]=value;
  }
  return normalized;
}
