import test from 'node:test';
import assert from 'node:assert/strict';
import {handleRequest} from '../worker/seo-worker.mjs';
const base='https://paisaro.co.in';
const shell='<!doctype html><html><head><title>Old title</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell,{headers:{'Content-Type':'text/html'}})}};
const article={slug:'where-did-your-money-go',title:'Where did your money go?',authorName:'Paisaro',excerpt:'Small expenses',publishedAt:'2026-12-27T08:12:07Z'};
const call=(route,fetcher)=>handleRequest(new Request(base+route),env,fetcher);

test('Rich blog articles expose headings, lists and safe contextual links in raw HTML',async()=>{
 const rich={...article,content:'PAISARO_RICH_TEXT_V1\n'+JSON.stringify([
  {kind:'heading',text:'How to track expenses'},
  {kind:'bullets',text:'Record cash\nRecord UPI'},
  {kind:'paragraph',text:'Try the [calculator](https://paisaro.co.in/#safe-to-spend) or [unsafe](javascript:bad). <script>bad()</script>'},
 ])};
 const r=await call('/blog/where-did-your-money-go',async()=>Response.json(rich));
 const html=await r.text();
 assert.equal(r.status,200);
 assert.match(html,/<h2[^>]*>How to track expenses<\/h2>/);
 assert.match(html,/<li>Record cash<\/li><li>Record UPI<\/li>/);
 assert.match(html,/href="https:\/\/paisaro\.co\.in\/#safe-to-spend"/);
 assert.doesNotMatch(html,/href="javascript:|<script>bad\(\)<\/script>/);
 assert.match(html,/&lt;script&gt;bad\(\)&lt;\/script&gt;/);
});
