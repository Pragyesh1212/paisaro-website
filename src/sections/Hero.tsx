import { ArrowDown, ArrowRight, ShieldCheck } from 'lucide-react';
import { ImmersiveStage } from '../components/experience/ImmersiveStage';
import { HeroPhoneMockup } from '../components/product-preview/HeroPhoneMockup';

export const Hero = () => (
  <section id="top" className="premium-hero">
    <div className="premium-container">
      <div className="premium-hero-grid">
        <div className="premium-hero-copy">
          <p className="premium-kicker"><span/> BUILT FOR EVERYDAY INDIA</p>
          <h1>Make every<br/><em>paisa</em> count.</h1>
          <p className="premium-hero-intro">A clearer picture of your money. A calmer way to live.</p>
          <p className="premium-hero-description">Understand your spending, plan what comes next and build better financial habits — all in one intelligent money management app.</p>
          <div className="premium-hero-actions">
            <a href="#early-access" className="premium-primary">Get early access <ArrowRight size={20}/></a>
            <a href="#product-preview" className="premium-secondary">Explore the app <ArrowDown size={17}/></a>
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
