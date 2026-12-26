// Versioned text envelope keeps the existing string-only API and legacy plain text.
export const RICH_PREFIX = 'PAISARO_RICH_TEXT_V1\n';
export type BlockKind = 'paragraph' | 'heading' | 'subheading' | 'bullets' | 'numbered' | 'quote' | 'image';
export type RichBlock = { id: string; kind: BlockKind; text: string; url?: string; imageId?: string; alt?: string };

const kinds: BlockKind[] = ['paragraph','heading','subheading','bullets','numbered','quote','image'];
export function safeRichUrl(value: unknown): string {
  if (typeof value !== 'string' || value.length > 2048) return '';
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
}
export function decodeRich(value: unknown): RichBlock[] | null {
  if (typeof value !== 'string' || !value.startsWith(RICH_PREFIX)) return null;
  try {
    const raw: unknown = JSON.parse(value.slice(RICH_PREFIX.length));
    if (!Array.isArray(raw) || raw.length > 300) return null;
    const blocks: RichBlock[] = [];
    const used = new Set<string>();
    for (const block of raw) {
      if (!block || typeof block !== 'object' || typeof block.id !== 'string' || block.id.length > 80 ||
          used.has(block.id) || !kinds.includes(block.kind) || typeof block.text !== 'string') return null;
      used.add(block.id);
      const item: RichBlock = { id:block.id,kind:block.kind,text:block.text };
      if (block.kind === 'image') {
        item.url = safeRichUrl(block.url);
        item.alt = typeof block.alt === 'string' ? block.alt.slice(0,500) : '';
        item.imageId = typeof block.imageId === 'string' ? block.imageId : '';
      }
      blocks.push(item);
    }
    return blocks;
  } catch { return null; }
}
export function encodeRich(blocks: RichBlock[]): string {
  return RICH_PREFIX + JSON.stringify(blocks);
}
export function hasRichContent(blocks: RichBlock[]): boolean {
  return blocks.some(b => b.kind === 'image' ? Boolean(safeRichUrl(b.url)) : Boolean(b.text.trim()));
}
export type InlinePiece = { kind: 'text' | 'bold' | 'italic' | 'boldItalic' | 'link'; text: string; url?: string };
// Deliberately limited syntax; never parse HTML, scripts or arbitrary attributes.
export function inlinePieces(text: string): InlinePiece[] {
  const pieces: InlinePiece[] = [];
  const pattern = /\*\*\*([^*\n]+)\*\*\*|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|\[([^\]\n]+)\]\(([^)\s]+)\)/g;
  let from = 0;
  for (const match of text.matchAll(pattern)) {
    const at = match.index;
    if (at > from) pieces.push({kind:'text',text:text.slice(from,at)});
    if (match[1] !== undefined) pieces.push({kind:'boldItalic',text:match[1]});
    else if (match[2] !== undefined) pieces.push({kind:'bold',text:match[2]});
    else if (match[3] !== undefined) pieces.push({kind:'italic',text:match[3]});
    else {
      const url = safeRichUrl(match[5]);
      pieces.push(url ? {kind:'link',text:match[4] ?? '',url} : {kind:'text',text:match[0]});
    }
    from = at + match[0].length;
  }
  if (from < text.length) pieces.push({kind:'text',text:text.slice(from)});
  return pieces;
}
