# Paisaro — Landing Page

**Make every paisa count.**  
*Har paise ka hisaab.* · *Manage money. Live better.*

Landing page for **Paisaro** (पैसारो), an upcoming India-first intelligent personal money management application currently in pre-launch development.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Motion (`motion/react` — Framer Motion)** for purposeful, reduced-motion-safe animations
- **Lucide React** for icons
- Lightweight custom SVG financial visualizations

No external API keys, databases, or backend services are required to run this landing page.
## Prerequisites

- Node.js 24.x (verified development environment)
- npm
- Git

No environment variables or external API keys are required.
## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
# Type-check
npm run lint

# Create optimized production bundle in dist/
npm run build

# Preview the production build locally
npm run preview
```

## Project Structure

```text
src/
  components/
    calculator/        # Interactive Safe-to-Spend planning calculator
    common/            # PaisaroLogo mark & MotionPrimitives
    layout/            # Sticky Navbar and Footer
    product-preview/   # HeroPhoneMockup & 5-screen InteractivePhoneShowcase
  data/
    paisaroData.ts     # Centralized copy, illustrative demo figures, AI preview & FAQ
  hooks/
    useScrolled.ts     # Passive scroll hook for sticky navigation
  sections/
    Hero.tsx
    Problem.tsx
    Features.tsx
    SafeToSpend.tsx
    ProductShowcase.tsx
    HowItWorks.tsx
    PaisaroAI.tsx
    Privacy.tsx
    BuiltForIndia.tsx
    FutureVision.tsx
    FAQ.tsx
    EarlyAccess.tsx
  utils/
    currency.ts        # Indian Rupee (en-IN) formatting & safe-to-spend math
  App.tsx
  index.css
  main.tsx
```

## Notes

- All balances, transactions, budgets, goals, and AI insights displayed on the site are illustrative pre-launch previews using fictional sample data.
- The early access form (`src/sections/EarlyAccess.tsx`) runs as a local client-side demonstration with an isolated `submitEarlyAccessDemo` handler ready for future backend integration.
