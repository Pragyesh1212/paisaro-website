import { useId, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Bold, Italic, Link2, Plus, Trash2, PenLine, Eye } from 'lucide-react';
import InlineImage from './InlineImage';
import type { CmsRequest } from './InlineImage';
import { RichBlocks } from '../components/content/RichContent';
import { decodeRich, encodeRich, hasRichContent, safeRichUrl } from '../components/content/richText';
import type { BlockKind, RichBlock } from '../components/content/richText';

const types: {kind:BlockKind;label:string}[] = [
  {kind:'paragraph',label:'Paragraph'}, {kind:'heading',label:'Heading'}, {kind:'subheading',label:'Subheading'},
  {kind:'bullets',label:'Bulleted list'}, {kind:'numbered',label:'Numbered list'}, {kind:'quote',label:'Quote'}, {kind:'image',label:'Image'}
];
function newBlock(kind:BlockKind='paragraph'):RichBlock { return {id:crypto.randomUUID(),kind,text:''}; }
type Props={value:unknown;label:string;required?:boolean;max:number;disabled:boolean;onChange:(value:string)=>void;onBusyChange:(busy:boolean)=>void;request:CmsRequest;permissions:string[]};
function TextBlock({block,disabled,change}:{block:RichBlock;disabled:boolean;change:(text:string)=>void}) {
  const ref=useRef<HTMLTextAreaElement>(null);
  const [link,setLink]=useState(false);
  const [url,setUrl]=useState('');
  const [linkError,setLinkError]=useState('');
  const selection=useRef<[number,number]>([0,0]);
  function insert(before:string,after:string,fallback:string,range?:[number,number]) {
    const el=ref.current;if(!el)return;
    const [start,end]=range ?? [el.selectionStart,el.selectionEnd];
    const selected=block.text.slice(start,end)||fallback;
    change(block.text.slice(0,start)+before+selected+after+block.text.slice(end));
    requestAnimationFrame(()=>{el.focus();el.setSelectionRange(start+before.length,start+before.length+selected.length);});
  }
  return <div className="cms-rich-text-block">
    <div className="cms-rich-format">
      <button type="button" disabled={disabled} title="Bold selected text" aria-label="Bold" onMouseDown={e=>e.preventDefault()} onClick={()=>insert('**','**','Bold text')}><Bold size={16}/></button>
      <button type="button" disabled={disabled} title="Italic selected text" aria-label="Italic" onMouseDown={e=>e.preventDefault()} onClick={()=>insert('*','*','Italic text')}><Italic size={16}/></button>
      <button type="button" disabled={disabled} title="Insert link" aria-label="Insert link" onClick={()=>{selection.current=[ref.current?.selectionStart??0,ref.current?.selectionEnd??0];setLink(!link);setLinkError('');}}><Link2 size={16}/></button>
    </div>
    {link&&<div className="cms-rich-link-input"><input aria-label="HTTPS link URL" placeholder="https://example.com" value={url} onChange={e=>setUrl(e.target.value)} disabled={disabled}/><button type="button" className="cms-secondary" disabled={disabled} onClick={()=>{const safe=safeRichUrl(url);if(!safe||/\)/.test(safe)){setLinkError('Enter a valid HTTPS URL without closing parentheses.');return;}insert('[',']('+safe+')','Link text',selection.current);setLink(false);setUrl('');}}>Insert</button>{linkError&&<small role="alert">{linkError}</small>}</div>}
    <textarea ref={ref} value={block.text} onChange={e=>change(e.target.value)} disabled={disabled} aria-label={types.find(t=>t.kind===block.kind)?.label||'Text'} rows={block.kind==='paragraph'?5:block.kind==='heading'||block.kind==='subheading'?2:4} placeholder={block.kind==='bullets'||block.kind==='numbered'?'One list item per line…':'Write here…'}/>
  </div>;
}
export default function RichTextEditor({value,label,required,max,disabled,onChange,onBusyChange,request,permissions}:Props) {
  const id=useId();
  const [blocks,setBlocks]=useState<RichBlock[]>(()=>decodeRich(value) ?? [{id:crypto.randomUUID(),kind:'paragraph',text:typeof value==='string'?value:''}]);
  const [preview,setPreview]=useState(false);
  const [adding,setAdding]=useState<BlockKind>('paragraph');
  const [uploading,setUploading]=useState(false);
  const [error,setError]=useState('');
  const locked=disabled||uploading;
  const length=typeof value==='string'?value.length:0;
  function update(next:RichBlock[]) {
    const formatted=hasRichContent(next)?encodeRich(next):'';
    if(formatted.length>max){setError('Content exceeds the saved length limit. Shorten it before adding more.');return;}
    setError('');setBlocks(next);onChange(formatted);
  }
  function replace(index:number,patch:Partial<RichBlock>){update(blocks.map((b,i)=>i===index?{...b,...patch}:b));}
  function move(index:number,step:number){const target=index+step;if(target<0||target>=blocks.length)return;const next=[...blocks];const a=next[index],b=next[target];if(a&&b){next[index]=b;next[target]=a;update(next);}}
  return <div className="cms-rich-editor cms-wide" aria-labelledby={id}>
    <div className="cms-rich-editor-header"><strong id={id}>{label}{required?' *':''}</strong><div className="cms-rich-mode"><button type="button" aria-pressed={!preview} onClick={()=>setPreview(false)}><PenLine size={15}/> Edit</button><button type="button" aria-pressed={preview} disabled={uploading} onClick={()=>setPreview(true)}><Eye size={15}/> Preview</button></div></div>
    {preview?<div className="cms-rich-preview">{hasRichContent(blocks)?<>{decodeRich(value)?<RichBlocks blocks={blocks}/>:<div className="cms-site-body">{typeof value==='string'?value:''}</div>}</>:<p className="cms-muted">Nothing to preview yet.</p>}</div>:<div className="cms-rich-blocks">
      {blocks.map((block,index)=><div className="cms-rich-block" key={block.id}>
        <div className="cms-rich-block-head"><select aria-label={'Block '+(index+1)+' type'} value={block.kind} disabled={locked} onChange={e=>{const kind=e.target.value as BlockKind;if(block.kind==='image'&&kind!=='image'&&block.url&&!window.confirm('Remove the image from this block?'))return;if(kind!==block.kind)replace(index,{kind,url:'',imageId:'',alt:''});}}>{types.filter(t=>t.kind!=='image'||permissions.includes('media.upload')||block.kind==='image').map(t=><option key={t.kind} value={t.kind}>{t.label}</option>)}</select>
          <div className="cms-rich-block-actions"><button type="button" disabled={locked||index===0} aria-label="Move block up" onClick={()=>move(index,-1)}><ArrowUp size={15}/></button><button type="button" disabled={locked||index===blocks.length-1} aria-label="Move block down" onClick={()=>move(index,1)}><ArrowDown size={15}/></button><button type="button" disabled={locked} aria-label="Remove block" onClick={()=>update(blocks.filter(b=>b.id!==block.id))}><Trash2 size={15}/></button></div>
        </div>
        {block.kind==='image'?<div className="cms-rich-image"><InlineImage asset={block.url?{id:block.imageId||'',publicUrl:block.url,altText:block.alt||''}:null} request={request} permissions={permissions} disabled={locked} onBusyChange={busy=>{setUploading(busy);onBusyChange(busy);}} onChange={asset=>replace(index,{url:asset?.publicUrl||'',alt:asset?.altText||'',imageId:asset?.id||''})} label="Content image"/><input aria-label="Image caption" placeholder="Image caption (optional)" value={block.text} disabled={locked} maxLength={500} onChange={e=>replace(index,{text:e.target.value})}/></div>:<TextBlock block={block} disabled={locked} change={text=>replace(index,{text})}/>}
      </div>)}
      <div className="cms-rich-add"><select aria-label="New block type" value={adding} disabled={locked} onChange={e=>setAdding(e.target.value as BlockKind)}>{types.filter(t=>t.kind!=='image'||permissions.includes('media.upload')).map(t=><option key={t.kind} value={t.kind}>{t.label}</option>)}</select><button type="button" className="cms-secondary" disabled={locked||blocks.length>=300} onClick={()=>update([...blocks,newBlock(adding)])}><Plus size={16}/> Add block</button></div>
    </div>}
    {error&&<p className="cms-error" role="alert">{error}</p>}
    <div className="cms-rich-help"><span>Use the formatting toolbar, then Preview to check your content.</span><span>{length.toLocaleString()} / {max.toLocaleString()}</span></div>
  </div>;
}
