import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Smartphone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SHOWCASE_TABS, type ShowcaseTabId } from '../../data/paisaroData';
import { InteractivePhoneShowcase } from '../product-preview/InteractivePhoneShowcase';
import './experience.css';

export function ScrollJourney() {
  const [active, setActive] = useState<ShowcaseTabId>('overview');
  const reduced = useReducedMotion();
  const index = Math.max(0, SHOWCASE_TABS.findIndex(tab => tab.id === active));
  const tab = SHOWCASE_TABS[index]!;
  const step = (delta: number) => setActive(SHOWCASE_TABS[(index + delta + SHOWCASE_TABS.length) % SHOWCASE_TABS.length]!.id);
  return (
    <section id="product-preview" className="premium-tour">
      <div className="premium-container">
        <div className="premium-tour-heading">
          <div>
            <p className="premium-kicker"><span/> THE PRODUCT EXPERIENCE</p>
            <h2>Your money.<br/><em>In focus.</em></h2>
          </div>
          <p>One place to make sense of everyday money. Explore the planned Paisaro experience with an interactive sample ledger.</p>
        </div>
        <div className="premium-tour-panel">
          <nav aria-label="Product preview chapters" className="premium-tour-tabs">
            {SHOWCASE_TABS.map((item,i)=><button key={item.id} type="button" aria-pressed={item.id===active} onClick={()=>setActive(item.id)}>
              <span>0{i+1}</span>{item.label}
            </button>)}
          </nav>
          <div className="premium-tour-grid">
            <div className="premium-tour-copy">
              <motion.div key={tab.id} initial={reduced?false:{y:12}} animate={{y:0}} transition={{duration:.3}}>
                <p className="premium-kicker"><span/> {tab.eyebrow}</p>
                <h3>{tab.title}</h3>
                <p>{tab.description}</p>
                <ul>{tab.highlights.map(item=><li key={item}><Check size={17}/><span>{item}</span></li>)}</ul>
              </motion.div>
              <div className="premium-tour-controls">
                <span>0{index+1} / 0{SHOWCASE_TABS.length}</span>
                <div className="premium-tour-meter" aria-hidden="true">{SHOWCASE_TABS.map(item=><i key={item.id} data-active={item.id===active}/>)}</div>
                <button type="button" aria-label="Previous preview" onClick={()=>step(-1)}><ArrowLeft size={19}/></button>
                <button type="button" aria-label="Next preview" onClick={()=>step(1)}><ArrowRight size={19}/></button>
              </div>
            </div>
            <div className="premium-tour-device">
              <div className="premium-tour-orbit" aria-hidden="true"/>
              <span className="premium-device-tag"><Smartphone size={14}/> INTERACTIVE PRODUCT DEMO</span>
              <InteractivePhoneShowcase activeTab={active} onTabChange={setActive}/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
