import {decodeRich} from './richText.ts';
// Estimate only from actual article text, never from the title or excerpt alone.
export function readingMinutes(value:unknown):number|null{
  if(typeof value!=='string')return null;
  const blocks=decodeRich(value);
  const text=blocks?blocks.filter(b=>b.kind!=='image').map(b=>b.text).join(' '):value;
  const words=text.trim().split(/\s+/).filter(Boolean).length;
  return words?Math.max(1,Math.ceil(words/200)):null;
}
