import { decodeRich, inlinePieces, safeRichUrl } from './richText';
import type { RichBlock } from './richText';
function Inline({text,interactive}:{text:string;interactive:boolean}) {
  return <>{inlinePieces(text).map((piece,i) => piece.kind==='boldItalic' ? <strong key={i}><em>{piece.text}</em></strong> : piece.kind==='bold' ? <strong key={i}>{piece.text}</strong> :
    piece.kind==='italic' ? <em key={i}>{piece.text}</em> : piece.kind==='link' ?
    (interactive ? <a key={i} href={piece.url} target="_blank" rel="noopener noreferrer">{piece.text}</a> : <span key={i} className="cms-rich-link">{piece.text}</span>) : <span key={i}>{piece.text}</span>)}</>;
}
export function RichBlocks({blocks,interactive=false}:{blocks:RichBlock[];interactive?:boolean}) {
  return <div className="cms-rich-content">{blocks.map(block => {
    if (block.kind==='image') {
      const url=safeRichUrl(block.url);
      return url ? <figure key={block.id}><img src={url} alt={block.alt || ''} loading="lazy" referrerPolicy="no-referrer"/>{block.text && <figcaption>{block.text}</figcaption>}</figure> : null;
    }
    if (!block.text.trim()) return null;
    const inside=<Inline text={block.text} interactive={interactive}/>;
    if(block.kind==='heading') return <h2 key={block.id}>{inside}</h2>;
    if(block.kind==='subheading') return <h3 key={block.id}>{inside}</h3>;
    if(block.kind==='quote') return <blockquote key={block.id}>{inside}</blockquote>;
    if(block.kind==='bullets'||block.kind==='numbered') {
      const Tag=block.kind==='bullets'?'ul':'ol';
      return <Tag key={block.id}>{block.text.split('\n').filter(line=>line.trim()).map((line,i)=><li key={i}><Inline text={line} interactive={interactive}/></li>)}</Tag>;
    }
    return <p key={block.id}>{inside}</p>;
  })}</div>;
}
export function RichContent({value,legacyText,interactive=false}:{value:unknown;legacyText:string;interactive?:boolean}) {
  const blocks=decodeRich(value);
  return blocks ? <RichBlocks blocks={blocks} interactive={interactive}/> : <div className="cms-site-body">{legacyText}</div>;
}
