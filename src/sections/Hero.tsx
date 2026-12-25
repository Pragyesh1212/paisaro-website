import { useHomeCopy } from '../components/content/HomeCopyContext';
import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';
import { ImmersiveStage } from '../components/experience/ImmersiveStage';
import { HeroPhoneMockup } from '../components/product-preview/HeroPhoneMockup';

export const Hero = () => {
  const copy = useHomeCopy('hero');
  return (
  <section id="top" className="premium-hero">
    <div className="premium-container">
      <div className="premium-hero-grid">
        <div className="premium-hero-copy">
          <p className="premium-kicker"><span/> {copy.eyebrow}</p>
          <h1>{copy.headline}<br/><em>{copy.accent}</em>{' '}{copy.ending}</h1>
          <p className="premium-hero-intro">{copy.intro}</p>
          <p className="premium-hero-description">{copy.description}</p>
          <div className="premium-hero-actions">
            <a href="#early-access" className="premium-primary">{copy.primary} <ArrowRight size={20}/></a>
            <a href="#product-preview" className="premium-secondary">{copy.secondary} <ArrowDown size={17}/></a>
          </div>
          <p className="premium-hero-trust"><ShieldCheck size={17}/> Privacy-focused by design · Pre-launch preview</p>
        </div>
        <ImmersiveStage><HeroPhoneMockup /></ImmersiveStage>
      </div>
      <div className="premium-hero-footer">
        <span><strong>पैसारो</strong> · Har paise ka hisaab</span>
        <a href="#features">DISCOVER A BETTER WAY <ArrowDown size={15}/></a>
        <span>YOUR MONEY. YOUR CONTROL.</span>
      </div>
    </div>
  </section>
);
};
