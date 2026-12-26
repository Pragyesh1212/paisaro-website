import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, CircleHelp, CreditCard, House, List, LockKeyhole, MessageCircle, PieChart, RotateCcw, ShieldCheck, ShoppingBasket, Target, UsersRound, Compass, Wallet } from 'lucide-react';
import { useHomeCopy, useIsHomepagePreview } from '../components/content/HomeCopyContext';
import { PaisaroLogo } from '../components/common/PaisaroLogo';
import { sampleOverview, SAMPLE_BUDGET, SAMPLE_EXPENSE } from '../data/homeDemo';
import { formatINR } from '../utils/currency';
import { SHOWCASE_TABS, PRIVACY_PRINCIPLES, type ShowcaseTabId } from '../data/paisaroData';
import { SafeToSpend } from './SafeToSpend';
import { PaisaroAI } from './PaisaroAI';
import { FutureVision } from './FutureVision';
import { EarlyAccess } from './EarlyAccess';
import { FAQ } from './FAQ';
import { BlogSection, HomeCmsSections } from './PublicCmsSections';
import './hybrid-home.css';

const InteractivePhoneShowcase = lazy(() => import('../components/product-preview/InteractivePhoneShowcase').then(m => ({default:m.InteractivePhoneShowcase})));

function PhoneNav({chat=false}:{chat?:boolean}) {
  return <div className="hy-phone-nav" aria-hidden="true">
    <span><House size={15}/>Home</span><span><List size={15}/>Activity</span>
    <span className={chat?'hy-phone-active':''}><MessageCircle size={15}/>Chat</span>
    <span><PieChart size={15}/>Insights</span>
  </div>;
}

function ProductPhones() {
  const [added,setAdded]=useState(false);
  const [screen,setScreen]=useState<'overview'|'chat'>('overview');
  const demo=sampleOverview(added);
  const icons=[ShoppingBasket,CreditCard,CalendarDays,Wallet];
  function addExpense(){setAdded(true);setScreen('chat');}
  function reset(){setAdded(false);setScreen('overview');}
  return <figure className="hy-product">
    <div className="hy-demo-top">
      <span>Interactive product concept</span><span>Sample data</span>
    </div>
    <div className="hy-screen-switch" role="group" aria-label="Select sample screen">
      <button type="button" aria-pressed={screen==='overview'} onClick={()=>setScreen('overview')}>Overview</button>
      <button type="button" aria-pressed={screen==='chat'} onClick={()=>setScreen('chat')}>Expense chat</button>
    </div>
    <div className="hy-devices" data-screen={screen} aria-label="Illustrative expense and conversational tracking app screens">
      <div className="hy-phone hy-overview">
        <div className="hy-phone-status" aria-hidden="true"><span>9:41</span><span>•• ▰</span></div>
        <div className="hy-phone-main">
          <PaisaroLogo size="xs"/>
          <div className="hy-phone-greeting">Your money this month</div>
          <div className="hy-phone-total"><small>Expenses so far</small><strong>{formatINR(demo.total)}</strong><span>Monthly budget {formatINR(SAMPLE_BUDGET)}</span><div className="hy-progress" aria-hidden="true"><i style={{width:demo.percent+'%'}}/></div><small>{formatINR(demo.remaining)} left in budget</small></div>
          <div className="hy-phone-chart"><div className="hy-donut" style={{background:'conic-gradient('+demo.chart+')'}} aria-hidden="true"/><div><small>Spending</small><strong>{formatINR(demo.total)}</strong><small>Across 4 categories</small></div></div>
          <div className="hy-phone-list">
            {demo.categories.map(({name,amount},i)=>{const Icon=icons[i] ?? Wallet;return <div key={name}><Icon size={15} aria-hidden="true"/><span>{name}</span><b>{formatINR(amount)}</b></div>;})}
          </div>
        </div>
        <PhoneNav/>
      </div>
      <div className="hy-phone hy-chat">
        <div className="hy-phone-status" aria-hidden="true"><span>9:41</span><span>•• ▰</span></div>
        <div className="hy-phone-main">
          <div className="hy-chat-heading"><PaisaroLogo size="xs"/><MessageCircle size={16} aria-hidden="true"/></div>
          <h3>Chat with Paisaro</h3>
          <div className="hy-chat-date">Today</div>
          <div className="hy-message hy-message-reply">Try recording a small expense in your own words.</div>
          <div className="hy-message hy-message-user">Add {formatINR(SAMPLE_EXPENSE)} for lunch today.</div>
          {added?<div className="hy-message hy-message-reply"><span><Check size={14}/> Sample expense added</span><strong>{formatINR(SAMPLE_EXPENSE)}</strong><small>Food &amp; groceries · Today</small></div>:<div className="hy-chat-help">Use the button below to see how this works.</div>}
          <div className="hy-chat-input"><span>{added?'Ready for your next expense':'Example transaction'}</span><MessageCircle size={15} aria-hidden="true"/></div>
        </div>
        <PhoneNav chat/>
      </div>
    </div>
    <div className="hy-demo-actions">
      <div className="hy-demo-note" aria-live="polite">{added?'Sample recorded. Your total is now '+formatINR(demo.total)+'.':'Explore how a simple message updates your spending.'}</div>
      {added?<button type="button" className="hy-demo-button" onClick={reset}><RotateCcw size={16}/>Reset example</button>:<button type="button" className="hy-demo-button" onClick={addExpense}>Try adding {formatINR(SAMPLE_EXPENSE)}<ArrowRight size={16}/></button>}
    </div>
    <figcaption>Illustrative preview only. No real expense is recorded.</figcaption>
  </figure>;
}

function HybridHero() {
  const copy=useHomeCopy('hero');
  return <section id="top" className="hy-hero">
    <div className="hy-wrap hy-hero-grid">
      <div className="hy-hero-copy">
        <p className="hy-label">{copy.eyebrow}</p>
        <h1>{copy.headline} <span>{copy.accent}</span> {copy.ending}</h1>
        <p className="hy-lead">{copy.intro}</p>
        <p className="hy-desc">{copy.description}</p>
        <div className="hy-actions">
          <a className="hy-primary" href="#early-access">{copy.primary}<ArrowRight size={18}/></a>
          <a className="hy-link" href="#product-preview">{copy.secondary}<ArrowRight size={16}/></a>
        </div>
      </div>
      <ProductPhones/>
    </div>
  </section>;
}

function EverydayLife() {
  const india=useHomeCopy('india');
  const problem=useHomeCopy('problem');
  const preview=useIsHomepagePreview();
  const [showProblem,setShowProblem]=useState(()=>window.location.hash==='#why-paisaro');
  useEffect(()=>{const open=()=>{if(window.location.hash==='#why-paisaro')setShowProblem(true);};window.addEventListener('hashchange',open);return()=>window.removeEventListener('hashchange',open);},[]);
  return <section id="built-for-india" className="hy-section hy-life">
    <div className="hy-wrap">
      <div className="hy-life-grid">
        <img className="hy-life-photo" src="/paisaro-everyday-life.webp" alt="Two people sharing a moment over a phone at a café" width={1200} height={800} loading="lazy" decoding="async"/>
        <div>
          <p className="hy-label">{india.tagline}</p><h2>{india.heading}</h2>
          <p>{india.intro}</p>
          <a className="hy-link" href="#features">Explore features <ArrowRight size={16}/></a>
        </div>
      </div>
      <details id="why-paisaro" className="hy-problem hy-problem-disclosure" open={preview || showProblem} onToggle={e=>setShowProblem(e.currentTarget.open)}>
        <summary><span>{problem.heading}</span><span className="hy-disclosure-link">Why Paisaro <ChevronDown size={18}/></span></summary>
        <div className="hy-problem-content"><p className="hy-label">{problem.eyebrow}</p><p>{problem.intro}</p>
        <div className="hy-columns">
          {[1,2,3].map((n)=><article key={n}><h3>{problem['card'+n+'Title']}</h3><p>{problem['card'+n+'Text']}</p></article>)}
        </div>
        <p className="hy-problem-closing"><strong>{problem.closingTitle}</strong> {problem.closingText}</p></div>
      </details>
    </div>
  </section>;
}

function FeatureExample({index}:{index:number}) {
  if(index===0)return <div className="hy-feature-example hy-feature-safe" aria-label="Example: 9,000 rupees available after 11,000 rupees reserved"><small>Available after commitments</small><strong>₹9,000</strong><div className="hy-mini-bar"><i style={{width:'45%'}}/></div><div className="hy-mini-labels"><span>₹11,000 set aside</span><span>₹20,000 total</span></div></div>;
  if(index===1)return <div className="hy-feature-example hy-example-transactions"><small>Example expenses</small><div><ShoppingBasket size={17}/><span>Groceries</span><b>₹620</b></div><div><CreditCard size={17}/><span>Metro</span><b>₹60</b></div><div><CalendarDays size={17}/><span>Internet bill</span><b>₹799</b></div></div>;
  if(index===2)return <div className="hy-feature-example hy-feature-budget"><small>Example category budget</small><div className="hy-mini-labels"><strong>Groceries</strong><span>₹3,000 / ₹5,000</span></div><div className="hy-mini-bar"><i style={{width:'60%'}}/></div><span className="hy-mini-remaining">₹2,000 remaining</span></div>;
  return null;
}

const featureIcons=[Wallet, ShoppingBasket, CreditCard, PieChart, Target, CalendarDays];
function ProductFeatures() {
  const copy=useHomeCopy('features');
  const experience=useHomeCopy('experience');
  const [active,setActive]=useState<ShowcaseTabId>('overview');
  const preview=useIsHomepagePreview();
  const [expanded,setExpanded]=useState(()=>preview || window.location.hash==='#product-preview');
  const featureTabs:ShowcaseTabId[]=['overview','transactions','budgets','overview','goals','calendar'];
  useEffect(()=>{const open=()=>{if(window.location.hash==='#product-preview')setExpanded(true);};window.addEventListener('hashchange',open);return()=>window.removeEventListener('hashchange',open);},[]);
  const selected=SHOWCASE_TABS.find(t=>t.id===active) ?? SHOWCASE_TABS[0]!;
  return <section id="features" className="hy-section hy-features">
    <div className="hy-wrap">
      <div className="hy-heading"><div><p className="hy-label">{copy.eyebrow}</p><h2>{copy.heading}</h2></div><p>{copy.intro}</p></div>
      <div className="hy-feature-grid">
        {featureIcons.map((Icon,i)=><article className={i<3?'hy-feature-primary':'hy-feature-secondary'} key={i}><Icon size={25} strokeWidth={1.7} aria-hidden="true"/><h3>{copy['card'+(i+1)+'Title']}</h3><p>{copy['card'+(i+1)+'Text']}</p>{i<3&&<FeatureExample index={i}/>}
          {i===0?<a className="hy-link" href="#safe-to-spend">Try the calculator <ArrowRight size={15}/></a>:<a className="hy-link" href="#product-preview" onClick={()=>{setActive(featureTabs[i] ?? 'overview');setExpanded(true);}}>See example <ArrowRight size={15}/></a>}</article>)}
      </div>
      <div id="product-preview" className="hy-tour">
        <div className="hy-tour-head"><div><p className="hy-label">{experience.eyebrow}</p><h2>{experience.heading} {experience.accent}</h2><p>{experience.intro}</p></div><button type="button" className="hy-primary" aria-expanded={expanded} aria-controls="hy-demo" onClick={()=>setExpanded(v=>!v)}>{expanded?'Close product demo':'Try interactive demo'}<ChevronDown size={18}/></button></div>
        <div id="hy-demo" hidden={!expanded}>
          {expanded&&<><div className="hy-tabs" aria-label="Product preview screens">{SHOWCASE_TABS.map(t=><button type="button" key={t.id} aria-pressed={active===t.id} onClick={()=>setActive(t.id)}>{t.label}</button>)}</div>
          <div className="hy-demo-grid"><div><h3>{selected.title}</h3><p>{selected.description}</p><ul>{selected.highlights.map(h=><li key={h}><Check size={17}/>{h}</li>)}</ul></div><Suspense fallback={<p role="status">Loading product preview…</p>}><InteractivePhoneShowcase activeTab={active} onTabChange={setActive}/></Suspense></div></>}
        </div>
      </div>
    </div>
  </section>;
}

function Steps() {
  const copy=useHomeCopy('how-it-works');
  const icons=[Wallet,PieChart,Target];
  return <section id="how-it-works" className="hy-section hy-steps"><div className="hy-wrap"><p className="hy-label">{copy.eyebrow}</p><h2>{copy.heading}</h2><div className="hy-columns">{icons.map((Icon,i)=><article key={i}><Icon size={26} strokeWidth={1.7}/><h3>{copy['card'+(i+1)+'Title']}</h3><p>{copy['card'+(i+1)+'Text']}</p></article>)}</div></div></section>;
}

function Trust() {
  const copy=useHomeCopy('privacy');
  return <section id="privacy" className="hy-section hy-trust"><div className="hy-wrap hy-trust-grid">
    <div><ShieldCheck size={38} strokeWidth={1.5}/><p className="hy-label">{copy.eyebrow}</p><h2>{copy.heading}</h2><p>{copy.intro}</p><a className="hy-link" href="/privacy">Read our privacy policy <ArrowUpRight size={16}/></a></div>
    <div className="hy-trust-list">{PRIVACY_PRINCIPLES.map((item,i)=><details key={item.title} className="hy-detail"><summary>{i===0?<LockKeyhole size={18}/>:<Check size={18}/>}<span>{item.title}</span><ChevronDown size={17}/></summary><p>{item.description}</p></details>)}</div>
  </div></section>;
}

function MoreAbout() {
  const ai=useHomeCopy('ai');
  const vision=useHomeCopy('vision');
  const team=useHomeCopy('team');
  const preview=useIsHomepagePreview();
  return <section className="hy-section hy-more"><div className="hy-wrap">
    <div className="hy-more-grid">
      <article id="team" className="hy-about-card"><UsersRound size={25} strokeWidth={1.7} aria-hidden="true"/><h2>{team.heading}</h2><p>Meet the people working to make everyday money management simpler in India.</p><a className="hy-link" href="/team">{team.link}<ArrowUpRight size={16}/></a></article>
      <article className="hy-about-card"><Compass size={25} strokeWidth={1.7} aria-hidden="true"/><h2>{vision.heading}</h2><p>{vision.intro}</p><a className="hy-link" href="/about/">About Paisaro<ArrowUpRight size={16}/></a></article>
    </div>
    <details className="hy-detail hy-extra" id="paisaro-ai" open={preview || undefined}><summary><MessageCircle size={20}/><span>{ai.heading}</span><ChevronDown size={18}/></summary><div className="hy-extra-content"><PaisaroAI sectionId="paisaro-ai-demo"/></div></details>
    <details className="hy-detail hy-extra" id="vision" open={preview || undefined}><summary><CircleHelp size={20}/><span>Explore the roadmap</span><ChevronDown size={18}/></summary><div className="hy-extra-content"><FutureVision sectionId="vision-roadmap"/></div></details>
  </div></section>;
}

export default function HybridHomepage() {
  return <div className="hy-home">
    <HybridHero/><EverydayLife/><ProductFeatures/><Steps/><SafeToSpend/><Trust/><MoreAbout/><HomeCmsSections/><BlogSection/><FAQ/><EarlyAccess/>
  </div>;
}
