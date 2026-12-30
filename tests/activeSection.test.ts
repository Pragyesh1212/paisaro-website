import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findActiveSection } from '../src/hooks/activeSection.ts';
import { restoreInitialWaitlistAnchor } from '../src/hooks/initialWaitlistAnchor.ts';

const positions = (features: number, why: number, how: number) => [
  { id: 'features', top: features, scrollMarginTop: 76 },
  { id: 'how-it-works', top: how, scrollMarginTop: 76 },
  { id: 'why-paisaro', top: why, scrollMarginTop: 76 },
];

test('features is active at its anchor despite navigation order', () => {
  assert.equal(findActiveSection(positions(76, -900, 1800), 1000), 'features');
});
test('tall features remains active until next anchor', () => {
  assert.equal(findActiveSection(positions(-1200, -2100, 79), 2400), 'features');
  assert.equal(findActiveSection(positions(-1200, -2100, 76), 2400), 'how-it-works');
});
test('scrolling back selects previous section', () => {
  assert.equal(findActiveSection(positions(300, -400, 2000), 700), 'why-paisaro');
});
test('top has no active section', () => {
  assert.equal(findActiveSection(positions(1500, 600, 2500), 0), '');
});

test('viewport size does not activate an anchored section before its landing line', () => {
  assert.equal(findActiveSection(positions(-1200, -2100, 120), 2400, 900), 'features');
});
test('sections without scroll margin use the viewport fallback', () => {
  assert.equal(findActiveSection([{id:'example',top:180,scrollMarginTop:0}], 600, 800), 'example');
});

function waitlistAnchorFixture(hash='#early-access',navigation='navigate') {
  let top=1800;
  let mounted=true;
  let calls=0;
  let serial=0;
  let disconnected=false;
  const timers=new Map<number,()=>void>();
  const frames=new Map<number,()=>void>();
  const listeners=new Map<string,()=>void>();
  let resize=()=>{};
  const target={
    getBoundingClientRect:()=>({top}),
    scrollIntoView:(options:ScrollIntoViewOptions)=>{
      assert.deepEqual(options,{block:'start',behavior:'instant'});
      calls++;
      top=76;
    },
  };
  const doc={getElementById:(id:string)=>id==='main-content'?{}:id==='early-access'&&mounted?target:null} as unknown as Document;
  const location={pathname:'/',hash};
  const win={
    location,
    performance:{getEntriesByType:()=>[{type:navigation}]},
    requestAnimationFrame:(cb:()=>void)=>{const id=++serial;frames.set(id,cb);return id;},
    cancelAnimationFrame:(id:number)=>frames.delete(id),
    setTimeout:(cb:()=>void)=>{const id=++serial;timers.set(id,cb);return id;},
    clearTimeout:(id:number)=>timers.delete(id),
    addEventListener:(name:string,cb:()=>void)=>listeners.set(name,cb),
    removeEventListener:(name:string)=>listeners.delete(name),
    getComputedStyle:()=>({scrollMarginTop:'76px'}),
    ResizeObserver:class {constructor(cb:()=>void){resize=cb;}observe(){}disconnect(){disconnected=true;}},
  } as unknown as Window & typeof globalThis;
  return {win,doc,location,listeners,timers,frames,
    get calls(){return calls;},get disconnected(){return disconnected;},
    setTop:(value:number)=>{top=value;},setMounted:(value:boolean)=>{mounted=value;},
    resize:()=>resize(),
    flush:()=>{for(const [id,cb] of [...frames]){frames.delete(id);cb();}},
  };
}

test('Initial waitlist link scrolls after React and realigns after a layout shift',()=>{
  const f=waitlistAnchorFixture();
  const stop=restoreInitialWaitlistAnchor(f.win,f.doc);
  f.flush();
  assert.equal(f.calls,1);
  f.resize();f.flush();
  assert.equal(f.calls,1); // No redundant scroll if already aligned.
  f.setTop(380);f.resize();f.flush();
  assert.equal(f.calls,2);
  stop?.();
  assert.equal(f.timers.size,0);
  assert.equal(f.frames.size,0);
  assert.equal(f.listeners.size,0);
  assert.equal(f.disconnected,true);
});
test('Initial waitlist scrolling retries if target mounts later',()=>{
  const f=waitlistAnchorFixture();
  f.setMounted(false);
  const stop=restoreInitialWaitlistAnchor(f.win,f.doc);
  f.flush();assert.equal(f.calls,0);
  f.setMounted(true);
  [...f.timers.values()][0]!();f.flush();
  assert.equal(f.calls,1);
  stop?.();
});
test('Initial waitlist alignment stops on user interaction or a hash change',()=>{
  for(const event of ['wheel','touchstart','pointerdown','keydown','hashchange','pagehide']){
    const f=waitlistAnchorFixture();
    restoreInitialWaitlistAnchor(f.win,f.doc);
    f.flush();assert.equal(f.calls,1);
    f.setTop(600);f.resize();
    f.listeners.get(event)!();f.flush();f.resize();f.flush();
    assert.equal(f.calls,1);
    assert.equal(f.timers.size,0);
    assert.equal(f.disconnected,true);
  }
});
test('Other links, routes and back/forward restoration are unaffected',()=>{
  for(const f of [waitlistAnchorFixture(''),waitlistAnchorFixture('#features'),waitlistAnchorFixture('#early-access','back_forward')]){
    assert.equal(restoreInitialWaitlistAnchor(f.win,f.doc),undefined);
    f.flush();assert.equal(f.calls,0);
    assert.equal(f.timers.size,0);
  }
  const f=waitlistAnchorFixture();
  f.location.pathname='/about/';
  assert.equal(restoreInitialWaitlistAnchor(f.win,f.doc),undefined);
});
