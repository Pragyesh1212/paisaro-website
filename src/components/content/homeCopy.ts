// Fixed layout copy. Public content may override only these known fields.
export type HomeField = { key:string; label:string; default:string; maxLength:number };
export type HomeSection = { id:string; label:string; fields:HomeField[] };
export const HOME_SECTIONS: HomeSection[] = [
  {
    "id": "hero",
    "label": "Hero",
    "fields": [
      {
        "key": "intro",
        "label": "Introduction",
        "default": "A clearer picture of your money. A calmer way to live.",
        "maxLength": 300
      },
      {
        "key": "description",
        "label": "Description",
        "default": "Understand your spending, plan what comes next and build better financial habits — all in one intelligent money management app.",
        "maxLength": 900
      },
      {
        "key": "eyebrow",
        "label": "Eyebrow",
        "default": "BUILT FOR EVERYDAY INDIA",
        "maxLength": 100
      },
      {
        "key": "headline",
        "label": "Headline, first line",
        "default": "Make every",
        "maxLength": 55
      },
      {
        "key": "accent",
        "label": "Highlighted word",
        "default": "paisa",
        "maxLength": 35
      },
      {
        "key": "ending",
        "label": "Headline ending",
        "default": "count.",
        "maxLength": 55
      },
      {
        "key": "primary",
        "label": "Primary button",
        "default": "Get early access",
        "maxLength": 60
      },
      {
        "key": "secondary",
        "label": "Secondary button",
        "default": "Explore the app",
        "maxLength": 60
      }
    ]
  },
  {
    "id": "problem",
    "label": "Everyday money problems",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Eyebrow",
        "default": "Everyday financial friction",
        "maxLength": 120
      },
      {
        "key": "heading",
        "label": "Heading",
        "default": "Money shouldn't be complicated.",
        "maxLength": 180
      },
      {
        "key": "intro",
        "label": "Introduction",
        "default": "From UPI payments and cash expenses to monthly bills and savings goals, managing everyday money often feels like piecing together a puzzle every single week.",
        "maxLength": 1200
      },
      {
        "key": "card1Title",
        "label": "Card 1 title",
        "default": "Where did my salary go?",
        "maxLength": 180
      },
      {
        "key": "card1Text",
        "label": "Card 1 description",
        "default": "Small daily UPI scans and pocket cash spends disappear silently until half your monthly balance feels unaccounted for.",
        "maxLength": 1200
      },
      {
        "key": "card2Title",
        "label": "Card 2 title",
        "default": "Can I afford this before payday?",
        "maxLength": 180
      },
      {
        "key": "card2Text",
        "label": "Card 2 description",
        "default": "Your bank balance looks healthy—until rent, electricity, and a forgotten renewal claim most of it days later.",
        "maxLength": 1200
      },
      {
        "key": "card3Title",
        "label": "Card 3 title",
        "default": "How much am I actually saving?",
        "maxLength": 180
      },
      {
        "key": "card3Text",
        "label": "Card 3 description",
        "default": "With money split across salary accounts, cash in your wallet, and credit cards, it is hard to know your real net progress.",
        "maxLength": 1200
      },
      {
        "key": "closingTitle",
        "label": "Closing heading",
        "default": "From scattered numbers to one clear picture",
        "maxLength": 180
      },
      {
        "key": "closingText",
        "label": "Closing text",
        "default": "Paisaro brings clarity to your everyday money.",
        "maxLength": 300
      }
    ]
  },
  {
    "id": "experience",
    "label": "Product experience",
    "fields": [
      {
        "key": "intro",
        "label": "Introduction",
        "default": "One place to make sense of everyday money. Explore the planned Paisaro experience with an interactive sample ledger.",
        "maxLength": 900
      },
      {
        "key": "eyebrow",
        "label": "Eyebrow",
        "default": "THE PRODUCT EXPERIENCE",
        "maxLength": 100
      },
      {
        "key": "heading",
        "label": "First line",
        "default": "Your money.",
        "maxLength": 80
      },
      {
        "key": "accent",
        "label": "Highlighted line",
        "default": "In focus.",
        "maxLength": 80
      }
    ]
  },
  {
    "id": "features",
    "label": "Features",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Eyebrow",
        "default": "Planned core capabilities · Pre-launch preview",
        "maxLength": 120
      },
      {
        "key": "heading",
        "label": "Heading",
        "default": "Everything your money needs.",
        "maxLength": 180
      },
      {
        "key": "intro",
        "label": "Introduction",
        "default": "Less confusion. More clarity. Better decisions.",
        "maxLength": 1200
      },
      {
        "key": "card1Title",
        "label": "Card 1 title",
        "default": "Know what you can spend",
        "maxLength": 180
      },
      {
        "key": "card1Text",
        "label": "Card 1 description",
        "default": "See a realistic daily spending allowance calculated after Paisaro reserves money for upcoming bills, card dues, emergency buffer, and monthly savings goals.",
        "maxLength": 1200
      },
      {
        "key": "card2Title",
        "label": "Card 2 title",
        "default": "Track every paisa",
        "maxLength": 180
      },
      {
        "key": "card2Text",
        "label": "Card 2 description",
        "default": "Realistic merchant categorization across food, rent, commute, and everyday shopping.",
        "maxLength": 1200
      },
      {
        "key": "card3Title",
        "label": "Card 3 title",
        "default": "Budget without the stress",
        "maxLength": 180
      },
      {
        "key": "card3Text",
        "label": "Card 3 description",
        "default": "Clear progress bars show category limits, current pace, and remaining allowance at a glance.",
        "maxLength": 1200
      },
      {
        "key": "card4Title",
        "label": "Card 4 title",
        "default": "Understand your spending",
        "maxLength": 180
      },
      {
        "key": "card4Text",
        "label": "Card 4 description",
        "default": "Hover or tap any category to see how your monthly outflow divides across essentials and discretionary spends.",
        "maxLength": 1200
      },
      {
        "key": "card5Title",
        "label": "Card 5 title",
        "default": "Make your goals happen",
        "maxLength": 180
      },
      {
        "key": "card5Text",
        "label": "Card 5 description",
        "default": "Ring-fence progress toward an emergency buffer, a new laptop, or travel milestones with clear completion percentages.",
        "maxLength": 1200
      },
      {
        "key": "card6Title",
        "label": "Card 6 title",
        "default": "Never miss a bill",
        "maxLength": 180
      },
      {
        "key": "card6Text",
        "label": "Card 6 description",
        "default": "Spot recurring rent, broadband, electricity, and postpaid due dates on a clean monthly calendar. Tap a highlighted bill below.",
        "maxLength": 1200
      }
    ]
  },
  {
    "id": "safe-to-spend",
    "label": "Safe-to-spend calculator",
    "fields": [
      {
        "key": "heading",
        "label": "Heading",
        "default": "Can you afford that extra coffee?",
        "maxLength": 180
      },
      {
        "key": "intro",
        "label": "Introduction",
        "default": "Know how much you can comfortably spend without compromising upcoming bills or savings goals. Adjust the values below to experience Paisaro's safe-to-spend logic live.",
        "maxLength": 1200
      }
    ]
  },
  {
    "id": "how-it-works",
    "label": "How it works",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Eyebrow",
        "default": "Three clear steps",
        "maxLength": 120
      },
      {
        "key": "heading",
        "label": "Heading",
        "default": "Better money habits start here.",
        "maxLength": 180
      },
      {
        "key": "card1Title",
        "label": "Card 1 title",
        "default": "Organize your money",
        "maxLength": 180
      },
      {
        "key": "card1Text",
        "label": "Card 1 description",
        "default": "Bring your bank accounts, pocket cash, and credit cards into one calm workspace — with zero banking passwords or UPI PINs.",
        "maxLength": 1200
      },
      {
        "key": "card2Title",
        "label": "Card 2 title",
        "default": "Understand your spending",
        "maxLength": 180
      },
      {
        "key": "card2Text",
        "label": "Card 2 description",
        "default": "Categorize everyday transactions and immediately spot monthly patterns across groceries, rent, travel, and bills.",
        "maxLength": 1200
      },
      {
        "key": "card3Title",
        "label": "Card 3 title",
        "default": "Plan your next move",
        "maxLength": 180
      },
      {
        "key": "card3Text",
        "label": "Card 3 description",
        "default": "Set realistic budgets, grow savings goals, and rely on your daily safe-to-spend number before every purchase.",
        "maxLength": 1200
      }
    ]
  },
  {
    "id": "ai",
    "label": "Paisaro AI",
    "fields": [
      {
        "key": "heading",
        "label": "Heading",
        "default": "Meet the future of smarter money management.",
        "maxLength": 180
      },
      {
        "key": "intro",
        "label": "Introduction",
        "default": "Instead of sorting through rows of raw statements, future versions of Paisaro aim to answer plain-language questions about your spending patterns, upcoming bills, and savings pace.",
        "maxLength": 1200
      }
    ]
  },
  {
    "id": "privacy",
    "label": "Privacy principles",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Eyebrow",
        "default": "Intended privacy principles",
        "maxLength": 120
      },
      {
        "key": "heading",
        "label": "Heading",
        "default": "Your money is personal. So is your data.",
        "maxLength": 180
      },
      {
        "key": "intro",
        "label": "Introduction",
        "default": "Trust in personal finance is built through restraint—never asking for banking passwords, explaining every permission plainly, and giving you control over your records.",
        "maxLength": 1200
      }
    ]
  },
  {
    "id": "india",
    "label": "Built for India",
    "fields": [
      {
        "key": "heading",
        "label": "Heading",
        "default": "Made for the way India manages money.",
        "maxLength": 180
      },
      {
        "key": "tagline",
        "label": "Tagline",
        "default": "Har paise ka hisaab.",
        "maxLength": 180
      },
      {
        "key": "intro",
        "label": "Introduction",
        "default": "Everyday money in India moves across ₹20 roadside chai in cash, ₹60 metro rides, ₹850 UPI grocery runs, monthly salaries, rent, and supporting family back home. Paisaro is being shaped specifically for that real rhythm—not borrowed Western templates.",
        "maxLength": 1200
      }
    ]
  },
  {
    "id": "vision",
    "label": "Future vision",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Eyebrow",
        "default": "Long-term Paisaro ecosystem",
        "maxLength": 120
      },
      {
        "key": "heading",
        "label": "Heading",
        "default": "Money is just the beginning.",
        "maxLength": 180
      },
      {
        "key": "intro",
        "label": "Introduction",
        "default": "Our immediate focus is crafting a dependable personal money management app. Over time, we envision Paisaro growing into a calm Personal Life Operating System.",
        "maxLength": 1200
      }
    ]
  },
  {
    "id": "founder",
    "label": "Founder fallback",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Eyebrow",
        "default": "The person behind Paisaro",
        "maxLength": 120
      },
      {
        "key": "role",
        "label": "Role",
        "default": "Founder & Developer, Paisaro",
        "maxLength": 180
      },
      {
        "key": "bio",
        "label": "Biography",
        "default": "Pragyesh Kumar Behera founded Paisaro to make everyday money management simpler and more accessible for people in India. As founder and developer, he is building the product around easy expense tracking and privacy-conscious financial management.",
        "maxLength": 1500
      }
    ]
  },
  {
    "id": "team",
    "label": "Team collection",
    "fields": [
      {
        "key": "heading",
        "label": "Heading",
        "default": "Meet the Paisaro team",
        "maxLength": 180
      },
      {
        "key": "link",
        "label": "Link label",
        "default": "View the full team",
        "maxLength": 180
      }
    ]
  },
  {
    "id": "blog",
    "label": "Blog collection",
    "fields": [
      {
        "key": "heading",
        "label": "Heading",
        "default": "The Paisaro blog",
        "maxLength": 180
      },
      {
        "key": "intro",
        "label": "Introduction",
        "default": "Money management, product updates and stories from Paisaro.",
        "maxLength": 500
      },
      {
        "key": "link",
        "label": "Link label",
        "default": "View all articles",
        "maxLength": 180
      }
    ]
  },
  {
    "id": "faq",
    "label": "Frequently asked questions",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Eyebrow",
        "default": "Frequently asked questions",
        "maxLength": 120
      },
      {
        "key": "heading",
        "label": "Heading",
        "default": "Straightforward answers before launch.",
        "maxLength": 180
      },
      {
        "key": "intro",
        "label": "Introduction",
        "default": "Everything you should know about what Paisaro is building—and what it is not.",
        "maxLength": 1200
      },
      {
        "key": "question0",
        "label": "Question 1",
        "default": "What is Paisaro?",
        "maxLength": 200
      },
      {
        "key": "answer0",
        "label": "Answer 1",
        "default": "Paisaro (पैसारो) is an upcoming India-first personal money management application currently in pre-launch development. It is designed to help ordinary people track income and expenses, stay ahead of monthly bills, understand their safe-to-spend amount, and build steady savings habits in one clear place.",
        "maxLength": 1800
      },
      {
        "key": "question1",
        "label": "Question 2",
        "default": "Who is the founder of Paisaro?",
        "maxLength": 200
      },
      {
        "key": "answer1",
        "label": "Answer 2",
        "default": "Pragyesh Kumar Behera is the founder and developer of Paisaro, an upcoming India-first personal money management application designed to simplify everyday expense tracking and budgeting.",
        "maxLength": 1800
      },
      {
        "key": "question2",
        "label": "Question 3",
        "default": "Is Paisaro a bank or payment application?",
        "maxLength": 200
      },
      {
        "key": "answer2",
        "label": "Answer 3",
        "default": "No. Paisaro is strictly an independent personal finance management tool. It is not a bank, UPI payment gateway, lending platform, stock broker, or investment advisory service. Your money stays safely in your own bank accounts and wallets.",
        "maxLength": 1800
      },
      {
        "key": "question3",
        "label": "Question 4",
        "default": "When will Paisaro launch?",
        "maxLength": 200
      },
      {
        "key": "answer3",
        "label": "Answer 4",
        "default": "Paisaro is currently in active pre-launch design and development. We have not announced a fixed public release date yet because we want the first version to feel fast, accurate, and genuinely dependable before opening it broadly.",
        "maxLength": 1800
      },
      {
        "key": "question4",
        "label": "Question 5",
        "default": "Will Paisaro be free?",
        "maxLength": 200
      },
      {
        "key": "answer4",
        "label": "Answer 5",
        "default": "Final pricing has not been finalized yet. Our goal is to make core everyday money tracking accessible for Indian students, salaried professionals, and households, while exploring fair and transparent ways to sustain long-term product development without selling user data.",
        "maxLength": 1800
      },
      {
        "key": "question5",
        "label": "Question 6",
        "default": "Can I track cash and UPI expenses?",
        "maxLength": 200
      },
      {
        "key": "answer5",
        "label": "Answer 6",
        "default": "Yes—supporting both digital expenses (like UPI, cards, and bank transfers) and everyday cash spending is a core design priority for Paisaro, along with planned bank statement imports and reconciliation so nothing falls through the cracks.",
        "maxLength": 1800
      },
      {
        "key": "question6",
        "label": "Question 7",
        "default": "Will Paisaro support Android and iOS?",
        "maxLength": 200
      },
      {
        "key": "answer6",
        "label": "Answer 7",
        "default": "Android is our planned initial launch platform so we can serve the majority of everyday users in India first. Support for iOS and additional platforms will be considered in later stages after the core Android experience is established.",
        "maxLength": 1800
      },
      {
        "key": "question7",
        "label": "Question 8",
        "default": "How will Paisaro protect my financial information?",
        "maxLength": 200
      },
      {
        "key": "answer7",
        "label": "Answer 8",
        "default": "Paisaro is being designed around privacy-conscious principles: never asking for banking passwords or UPI PINs, keeping permissions transparent, committing not to sell personal financial data, and planning clear options to export or permanently delete your data.",
        "maxLength": 1800
      },
      {
        "key": "question8",
        "label": "Question 9",
        "default": "Will Paisaro automatically connect to my bank?",
        "maxLength": 200
      },
      {
        "key": "answer8",
        "label": "Answer 9",
        "default": "Paisaro does not currently have direct connections to UPI or banking networks. At launch, we plan to focus on fast manual entry and statement-based imports, while carefully evaluating compliant, opt-in automatic transaction detection options for a future release.",
        "maxLength": 1800
      },
      {
        "key": "question9",
        "label": "Question 10",
        "default": "Does Paisaro provide investment advice?",
        "maxLength": 200
      },
      {
        "key": "answer9",
        "label": "Answer 10",
        "default": "No. Paisaro does not offer stock tips, mutual fund recommendations, loan brokerage, or licensed investment advisory services. Its focus is helping you understand your cash flow, everyday spending, budgets, bills, and personal savings targets.",
        "maxLength": 1800
      }
    ]
  },
  {
    "id": "early-access",
    "label": "Early access",
    "fields": [
      {
        "key": "heading",
        "label": "Heading",
        "default": "A better relationship with money starts today.",
        "maxLength": 180
      },
      {
        "key": "intro",
        "label": "Introduction",
        "default": "Be among the first to experience a simpler, smarter way to manage your money.",
        "maxLength": 500
      }
    ]
  }
];
export const LAYOUT_TYPE = 'paisaro-layout';
export const layoutKey = (id:string) => 'paisaro-layout-' + id;
type Obj = Record<string,unknown>;
function object(value:unknown): value is Obj { return typeof value === 'object' && value !== null && !Array.isArray(value); }
export function isLayoutSection(value:unknown): boolean { return object(value) && value.sectionType === LAYOUT_TYPE && typeof value.sectionKey === 'string' && value.sectionKey.startsWith('paisaro-layout-'); }
export function defaultCopy(section:HomeSection): Record<string,string> { return Object.fromEntries(section.fields.map(f=>[f.key,f.default])); }
export function resolveCopy(section:HomeSection, sections: unknown): Record<string,string> {
  const result=defaultCopy(section);
  if(!Array.isArray(sections)) return result;
  const candidates=sections.filter(s=>object(s)&&s.sectionKey===layoutKey(section.id));
  if(candidates.length!==1) return result;
  const entry=candidates[0];
  if(!isLayoutSection(entry)||entry.isVisible===false||!object(entry.content)||entry.content.version!==1||!object(entry.content.fields)) return result;
  for(const f of section.fields){
    const value=entry.content.fields[f.key];
    if(typeof value==='string'&&value.trim()&&value.length<=f.maxLength) result[f.key]=value.trim();
  }
  return result;
}
export function copyEnvelope(section:HomeSection, values:Record<string,string>) {
  const fields:Record<string,string>={};
  for(const f of section.fields){
    const v=values[f.key]?.trim();
    if(!v||v.length>f.maxLength) throw new Error(f.label+' must contain 1–'+f.maxLength+' characters.');
    if(v!==f.default) fields[f.key]=v;
  }
  return {version:1,fields};
}
