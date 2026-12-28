// Fixed layout copy. Public content may override only these known fields.
export type HomeField = { key:string; label:string; default:string; maxLength:number; kind?:string };
export type HomeSection = { id:string; label:string; fields:HomeField[] };
export const HOME_SECTIONS: HomeSection[] = [
  {
    "id": "hero",
    "label": "Hero",
    "fields": [
      {
        "key": "intro",
        "label": "Introduction",
        "default": "Understand where your money goes and what you can spend.",
        "maxLength": 300
      },
      {
        "key": "description",
        "label": "Description",
        "default": "Track everyday expenses, plan upcoming bills and manage your money with confidence.",
        "maxLength": 900
      },
      {
        "key": "eyebrow",
        "label": "Eyebrow",
        "default": "Personal finance for everyday India",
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
        "default": "Cash, UPI, bills and savings can be hard to keep track of. Paisaro brings those everyday decisions together.",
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
        "default": "Product preview",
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
        "default": "Planned features",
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
        "default": "Explore the tools we are building to make everyday money management simpler.",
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
        "default": "Record daily spending and organize it by category.",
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
        "default": "See how much goes toward essentials and everyday purchases.",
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
        "default": "Keep recurring bills and due dates in view.",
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
        "default": "Built for your everyday life.",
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
        "default": "From UPI groceries and cash chai to monthly rent and sending money home, Paisaro is being built around the way India spends and saves.",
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
        "default": "Founder & CEO, Paisaro",
        "maxLength": 180
      },
      {
        "key": "bio",
        "label": "Biography",
        "default": "Pragyesh Kumar Behera founded Paisaro to make everyday money management simpler and more accessible for people in India. As founder and CEO, he is building the product around easy expense tracking and privacy-conscious financial management.",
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
        "default": "Pragyesh Kumar Behera is the founder and CEO of Paisaro, an upcoming India-first personal money management application designed to simplify everyday expense tracking and budgeting.",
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
// PAISARO_GLOBAL_COPY_V1
export const GLOBAL_SECTIONS: HomeSection[] = [
  {
    "id": "global-footer",
    "label": "Footer",
    "fields": [
      {
        "key": "f0",
        "label": "href: /#top",
        "default": "/#top",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f1",
        "label": "Har paise ka hisaab.",
        "default": "Har paise ka hisaab.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f2",
        "label": "Manage money. Live better.",
        "default": "Manage money. Live better.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f3",
        "label": "Paisaro (",
        "default": "Paisaro (",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f4",
        "label": "पैसारो",
        "default": "पैसारो",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f5",
        "label": ") is an upcoming India-first personal money management application built to bring everyday financial",
        "default": ") is an upcoming India-first personal money management application built to bring everyday financial clarity to salaried professionals, students, freelancers, and households.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f6",
        "label": "Paisaro is not a bank, payment gateway, lending platform, stock broker, or investment advisory servi",
        "default": "Paisaro is not a bank, payment gateway, lending platform, stock broker, or investment advisory service.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f7",
        "label": "Product",
        "default": "Product",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f8",
        "label": "href: /#features",
        "default": "/#features",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f9",
        "label": "Features",
        "default": "Features",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f10",
        "label": "href: /#safe-to-spend",
        "default": "/#safe-to-spend",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f11",
        "label": "Safe-to-Spend Calculator",
        "default": "Safe-to-Spend Calculator",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f12",
        "label": "href: /#product-preview",
        "default": "/#product-preview",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f13",
        "label": "App Preview",
        "default": "App Preview",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f14",
        "label": "href: /#how-it-works",
        "default": "/#how-it-works",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f15",
        "label": "How it works",
        "default": "How it works",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f16",
        "label": "href: /#paisaro-ai",
        "default": "/#paisaro-ai",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f17",
        "label": "Paisaro AI Concept",
        "default": "Paisaro AI Concept",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f18",
        "label": "About & Trust",
        "default": "About & Trust",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f19",
        "label": "href: /about/",
        "default": "/about/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f20",
        "label": "About Paisaro",
        "default": "About Paisaro",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f21",
        "label": "href: /team",
        "default": "/team",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f22",
        "label": "Team & Leadership",
        "default": "Team & Leadership",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f23",
        "label": "href: /blog",
        "default": "/blog",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f24",
        "label": "Blog",
        "default": "Blog",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f25",
        "label": "href: /founder/",
        "default": "/founder/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f26",
        "label": "Meet the founder",
        "default": "Meet the founder",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f27",
        "label": "href: /#why-paisaro",
        "default": "/#why-paisaro",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f28",
        "label": "Why Paisaro",
        "default": "Why Paisaro",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f29",
        "label": "href: /#privacy",
        "default": "/#privacy",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f30",
        "label": "Privacy Principles",
        "default": "Privacy Principles",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f31",
        "label": "href: /#built-for-india",
        "default": "/#built-for-india",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f32",
        "label": "Built for India",
        "default": "Built for India",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f33",
        "label": "href: /#vision",
        "default": "/#vision",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f34",
        "label": "Future Vision",
        "default": "Future Vision",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f35",
        "label": "href: /#faq",
        "default": "/#faq",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f36",
        "label": "FAQ",
        "default": "FAQ",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f37",
        "label": "Pre-Launch Status",
        "default": "Pre-Launch Status",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f38",
        "label": "Currently in pre-launch development with Android planned as the initial platform.",
        "default": "Currently in pre-launch development with Android planned as the initial platform.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f39",
        "label": "href: https://www.linkedin.com/company/paisaro/",
        "default": "https://www.linkedin.com/company/paisaro/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f40",
        "label": "Paisaro on LinkedIn",
        "default": "Paisaro on LinkedIn",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f41",
        "label": "href: https://www.instagram.com/paisaro.in/",
        "default": "https://www.instagram.com/paisaro.in/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f42",
        "label": "Paisaro on Instagram",
        "default": "Paisaro on Instagram",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f43",
        "label": "Get in touch",
        "default": "Get in touch",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f44",
        "label": "href: mailto:hello@paisaro.co.in",
        "default": "mailto:hello@paisaro.co.in",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f45",
        "label": "hello@paisaro.co.in",
        "default": "hello@paisaro.co.in",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f46",
        "label": "href: mailto:support@paisaro.co.in",
        "default": "mailto:support@paisaro.co.in",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f47",
        "label": "support@paisaro.co.in",
        "default": "support@paisaro.co.in",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f48",
        "label": "href: mailto:privacy@paisaro.co.in",
        "default": "mailto:privacy@paisaro.co.in",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f49",
        "label": "privacy@paisaro.co.in",
        "default": "privacy@paisaro.co.in",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f50",
        "label": "href: /#early-access",
        "default": "/#early-access",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f51",
        "label": "Join the waitlist →",
        "default": "Join the waitlist →",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f52",
        "label": "©",
        "default": "©",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f53",
        "label": "Paisaro. All rights reserved.",
        "default": "Paisaro. All rights reserved.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f54",
        "label": "href: /privacy",
        "default": "/privacy",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f55",
        "label": "Privacy Policy",
        "default": "Privacy Policy",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f56",
        "label": "href: /terms",
        "default": "/terms",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f57",
        "label": "Terms of Use",
        "default": "Terms of Use",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f58",
        "label": "Paisaro is an upcoming personal money management application. Product previews are illustrative.",
        "default": "Paisaro is an upcoming personal money management application. Product previews are illustrative.",
        "maxLength": 1200,
        "kind": "text"
      }
    ]
  },
  {
    "id": "global-header",
    "label": "Header",
    "fields": [
      {
        "key": "f0",
        "label": "Get early access",
        "default": "Get early access",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f1",
        "label": "Get early access",
        "default": "Get early access",
        "maxLength": 1200,
        "kind": "text"
      }
    ]
  },
  {
    "id": "global-navigation",
    "label": "Navigation links",
    "fields": [
      {
        "key": "f0",
        "label": "features label",
        "default": "Features",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f1",
        "label": "features link",
        "default": "#features",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f2",
        "label": "how-it-works label",
        "default": "How it works",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f3",
        "label": "how-it-works link",
        "default": "#how-it-works",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f4",
        "label": "safe-to-spend label",
        "default": "Tools",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f5",
        "label": "safe-to-spend link",
        "default": "#safe-to-spend",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f6",
        "label": "about label",
        "default": "About",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f7",
        "label": "about link",
        "default": "/about/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f8",
        "label": "team label",
        "default": "Team",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f9",
        "label": "team link",
        "default": "/team",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f10",
        "label": "blog label",
        "default": "Blog",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f11",
        "label": "blog link",
        "default": "/blog",
        "maxLength": 2048,
        "kind": "url"
      }
    ]
  },
  {
    "id": "global-legal-layout",
    "label": "Legal page shared layout",
    "fields": [
      {
        "key": "f0",
        "label": "href: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f1",
        "label": "href: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f2",
        "label": "Back to home",
        "default": "Back to home",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f3",
        "label": "Paisaro · Legal",
        "default": "Paisaro · Legal",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f4",
        "label": "Last updated: December 6, 2026",
        "default": "Last updated: December 6, 2026",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f5",
        "label": "href: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f6",
        "label": "Home",
        "default": "Home",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f7",
        "label": "href: /privacy",
        "default": "/privacy",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f8",
        "label": "Privacy Policy",
        "default": "Privacy Policy",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f9",
        "label": "href: /terms",
        "default": "/terms",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f10",
        "label": "Terms of Use",
        "default": "Terms of Use",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f11",
        "label": "href: mailto:hello@paisaro.co.in",
        "default": "mailto:hello@paisaro.co.in",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f12",
        "label": "Contact",
        "default": "Contact",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f13",
        "label": "©",
        "default": "©",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f14",
        "label": "Paisaro. All rights reserved.",
        "default": "Paisaro. All rights reserved.",
        "maxLength": 1200,
        "kind": "text"
      }
    ]
  },
  {
    "id": "global-privacy",
    "label": "Privacy Policy",
    "fields": [
      {
        "key": "f0",
        "label": "title: Privacy Policy",
        "default": "Privacy Policy",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f1",
        "label": "description: Understand what information Paisaro collects, why we collect it, and how you can manage",
        "default": "Understand what information Paisaro collects, why we collect it, and how you can manage your privacy.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f2",
        "label": "title: 1. Introduction",
        "default": "1. Introduction",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f3",
        "label": "Paisaro is an upcoming India-first personal money management application. This Privacy Policy applie",
        "default": "Paisaro is an upcoming India-first personal money management application. This Privacy Policy applies to our pre-launch website and early access registration services. Paisaro is independently owned and operated by an individual in India.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f4",
        "label": "It does not cover future mobile application features, bank integrations or financial account service",
        "default": "It does not cover future mobile application features, bank integrations or financial account services. Separate or updated privacy notices will be provided before those services become available.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f5",
        "label": "title: 2. Information we collect",
        "default": "2. Information we collect",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f6",
        "label": "When you register for early access, we may collect the following information:",
        "default": "When you register for early access, we may collect the following information:",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f7",
        "label": "Your name.",
        "default": "Your name.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f8",
        "label": "Your email address.",
        "default": "Your email address.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f9",
        "label": "Your optional marketing consent and consent date.",
        "default": "Your optional marketing consent and consent date.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f10",
        "label": "Your registration date and time.",
        "default": "Your registration date and time.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f11",
        "label": "Registration source and campaign tracking parameters.",
        "default": "Registration source and campaign tracking parameters.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f12",
        "label": "Welcome email processing and delivery-related records.",
        "default": "Welcome email processing and delivery-related records.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f13",
        "label": "Security and hosting providers may also process technical information, including IP addresses, brows",
        "default": "Security and hosting providers may also process technical information, including IP addresses, browser information and security verification signals.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f14",
        "label": "title: 3. Financial information",
        "default": "3. Financial information",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f15",
        "label": "Our current early access form does not request bank account details, passwords, UPI PINs, OTPs, card",
        "default": "Our current early access form does not request bank account details, passwords, UPI PINs, OTPs, card numbers or financial transaction histories.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f16",
        "label": "The website's interactive financial calculator performs calculations in your browser. Calculator inp",
        "default": "The website's interactive financial calculator performs calculations in your browser. Calculator inputs are not submitted to our waitlist API.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f17",
        "label": "title: 4. How we use your information",
        "default": "4. How we use your information",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f18",
        "label": "Manage your early access registration.",
        "default": "Manage your early access registration.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f19",
        "label": "Prevent duplicate registrations.",
        "default": "Prevent duplicate registrations.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f20",
        "label": "Send registration confirmations.",
        "default": "Send registration confirmations.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f21",
        "label": "Notify you about your early access invitation.",
        "default": "Notify you about your early access invitation.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f22",
        "label": "Prevent spam, abuse and automated registrations.",
        "default": "Prevent spam, abuse and automated registrations.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f23",
        "label": "Understand registration sources and campaign performance.",
        "default": "Understand registration sources and campaign performance.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f24",
        "label": "Send optional marketing communications when you consent.",
        "default": "Send optional marketing communications when you consent.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f25",
        "label": "title: 5. Marketing communications",
        "default": "5. Marketing communications",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f26",
        "label": "Marketing consent is optional and is not required to join the Paisaro waitlist.",
        "default": "Marketing consent is optional and is not required to join the Paisaro waitlist.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f27",
        "label": "You may withdraw your marketing consent at any time by emailing privacy@paisaro.co.in. Any future ma",
        "default": "You may withdraw your marketing consent at any time by emailing privacy@paisaro.co.in. Any future marketing emails will also include an unsubscribe mechanism.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f28",
        "label": "Registration confirmations and communications necessary to manage your early access request are sepa",
        "default": "Registration confirmations and communications necessary to manage your early access request are separate from optional marketing communications.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f29",
        "label": "title: 6. Third-party service providers",
        "default": "6. Third-party service providers",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f30",
        "label": "Paisaro uses external infrastructure and service providers to operate its website and waitlist. Thes",
        "default": "Paisaro uses external infrastructure and service providers to operate its website and waitlist. These may include:",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f31",
        "label": "Neon — PostgreSQL database hosting.",
        "default": "Neon — PostgreSQL database hosting.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f32",
        "label": "Resend — transactional email processing.",
        "default": "Resend — transactional email processing.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f33",
        "label": "Cloudflare Turnstile — security verification and automated abuse prevention.",
        "default": "Cloudflare Turnstile — security verification and automated abuse prevention.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f34",
        "label": "Cloudflare Workers — website hosting.",
        "default": "Cloudflare Workers — website hosting.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f35",
        "label": "Render — backend API hosting.",
        "default": "Render — backend API hosting.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f36",
        "label": "Google Analytics — optional website usage measurement when you consent.",
        "default": "Google Analytics — optional website usage measurement when you consent.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f37",
        "label": "Zoho Mail — customer communication and support.",
        "default": "Zoho Mail — customer communication and support.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f38",
        "label": "These providers may process information necessary to deliver their respective services, subject to t",
        "default": "These providers may process information necessary to deliver their respective services, subject to their applicable terms and privacy policies.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f39",
        "label": "Information may be processed in countries outside India, subject to applicable legal requirements.",
        "default": "Information may be processed in countries outside India, subject to applicable legal requirements.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f40",
        "label": "title: 7. Cookies and tracking",
        "default": "7. Cookies and tracking",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f41",
        "label": "Security services may use cookies, browser storage or other technical mechanisms to verify legitimat",
        "default": "Security services may use cookies, browser storage or other technical mechanisms to verify legitimate visitors and prevent abuse.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f42",
        "label": "Campaign parameters included in registration links may be stored with your registration to help us u",
        "default": "Campaign parameters included in registration links may be stored with your registration to help us understand how visitors discover Paisaro.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f43",
        "label": "With your permission, Google Analytics uses cookies and processes device, browser, and website usage",
        "default": "With your permission, Google Analytics uses cookies and processes device, browser, and website usage information to measure visits and feature interactions. We do not intentionally send your name, email or calculator financial values to Google Analytics. You can reject or withdraw optional analytics at any time using Cookie preferences. Your choice is stored in your browser and does not affect your ability to register. Withdrawal stops future analytics collection on this browser; it does not erase data already collected.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f44",
        "label": "title: 8. Data sharing",
        "default": "8. Data sharing",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f45",
        "label": "Paisaro does not sell waitlist registration information to advertisers or data brokers.",
        "default": "Paisaro does not sell waitlist registration information to advertisers or data brokers.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f46",
        "label": "Information may be shared with service providers necessary to operate our services, or where disclos",
        "default": "Information may be shared with service providers necessary to operate our services, or where disclosure is required by applicable law.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f47",
        "label": "title: 9. Data security",
        "default": "9. Data security",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f48",
        "label": "We use technical and organisational safeguards designed to protect registration information, includi",
        "default": "We use technical and organisational safeguards designed to protect registration information, including request validation, duplicate prevention, rate limiting and automated abuse protection.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f49",
        "label": "No online service can guarantee absolute security. We work to improve our safeguards as Paisaro deve",
        "default": "No online service can guarantee absolute security. We work to improve our safeguards as Paisaro develops.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f50",
        "label": "title: 10. Data retention",
        "default": "10. Data retention",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f51",
        "label": "Registration information is retained for as long as reasonably necessary to manage the early access ",
        "default": "Registration information is retained for as long as reasonably necessary to manage the early access programme, fulfil the purposes described in this policy and comply with applicable legal obligations.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f52",
        "label": "You may request removal from the waitlist and deletion of your personal information, subject to appl",
        "default": "You may request removal from the waitlist and deletion of your personal information, subject to applicable legal retention requirements.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f53",
        "label": "title: 11. Your privacy choices",
        "default": "11. Your privacy choices",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f54",
        "label": "Subject to applicable law, you may request access to your personal information, correction of inaccu",
        "default": "Subject to applicable law, you may request access to your personal information, correction of inaccurate information, deletion of information, withdrawal of consent or resolution of a privacy grievance.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f55",
        "label": "We may need to verify your identity before processing certain requests.",
        "default": "We may need to verify your identity before processing certain requests.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f56",
        "label": "title: 12. Children's privacy",
        "default": "12. Children's privacy",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f57",
        "label": "Our current early access programme is intended for individuals aged 18 years or older. We do not kno",
        "default": "Our current early access programme is intended for individuals aged 18 years or older. We do not knowingly seek registration information from children.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f58",
        "label": "title: 13. Changes to this policy",
        "default": "13. Changes to this policy",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f59",
        "label": "We may update this Privacy Policy as Paisaro develops. Updated versions will be published on this pa",
        "default": "We may update this Privacy Policy as Paisaro develops. Updated versions will be published on this page with a revised date. Additional notice or consent will be provided where required.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f60",
        "label": "title: 14. Contact and grievances",
        "default": "14. Contact and grievances",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f61",
        "label": "For privacy questions, correction requests, deletion requests or grievances, please contact the Pais",
        "default": "For privacy questions, correction requests, deletion requests or grievances, please contact the Paisaro team.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f62",
        "label": "Privacy and grievance contact:",
        "default": "Privacy and grievance contact:",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f63",
        "label": "href: mailto:privacy@paisaro.co.in",
        "default": "mailto:privacy@paisaro.co.in",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f64",
        "label": "privacy@paisaro.co.in",
        "default": "privacy@paisaro.co.in",
        "maxLength": 1200,
        "kind": "text"
      }
    ]
  },
  {
    "id": "global-terms",
    "label": "Terms of Use",
    "fields": [
      {
        "key": "f0",
        "label": "title: Terms of Use",
        "default": "Terms of Use",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f1",
        "label": "description: Terms governing your use of the Paisaro pre-launch website and early access programme.",
        "default": "Terms governing your use of the Paisaro pre-launch website and early access programme.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f2",
        "label": "title: 1. About Paisaro",
        "default": "1. About Paisaro",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f3",
        "label": "Paisaro is an upcoming personal money management application designed to help individuals understand",
        "default": "Paisaro is an upcoming personal money management application designed to help individuals understand, organise and plan their everyday finances.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f4",
        "label": "These terms apply to the pre-launch website, interactive demonstrations and early access registratio",
        "default": "These terms apply to the pre-launch website, interactive demonstrations and early access registration services. Paisaro is an independently owned and operated project based in India.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f5",
        "label": "title: 2. Eligibility",
        "default": "2. Eligibility",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f6",
        "label": "The current early access programme is intended for individuals aged 18 years or older. By registerin",
        "default": "The current early access programme is intended for individuals aged 18 years or older. By registering, you confirm that you meet this eligibility requirement.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f7",
        "label": "title: 3. Early access registration",
        "default": "3. Early access registration",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f8",
        "label": "Joining the waitlist is free and does not require payment or the purchase of any subscription.",
        "default": "Joining the waitlist is free and does not require payment or the purchase of any subscription.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f9",
        "label": "Registration does not guarantee immediate access, a specific release date, priority access or the av",
        "default": "Registration does not guarantee immediate access, a specific release date, priority access or the availability of any particular feature.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f10",
        "label": "You agree to provide accurate registration details and an email address that you are authorised to u",
        "default": "You agree to provide accurate registration details and an email address that you are authorised to use.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f11",
        "label": "title: 4. Pre-launch product information",
        "default": "4. Pre-launch product information",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f12",
        "label": "Product screenshots, interface demonstrations, financial scenarios and future feature descriptions a",
        "default": "Product screenshots, interface demonstrations, financial scenarios and future feature descriptions are illustrative and may change during development.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f13",
        "label": "Planned features, pricing, supported platforms and release schedules may be modified before launch.",
        "default": "Planned features, pricing, supported platforms and release schedules may be modified before launch.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f14",
        "label": "title: 5. Financial disclaimer",
        "default": "5. Financial disclaimer",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f15",
        "label": "Paisaro is not a bank, payment gateway, lending platform, stock broker or investment advisory servic",
        "default": "Paisaro is not a bank, payment gateway, lending platform, stock broker or investment advisory service.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f16",
        "label": "Information and calculator results provided on this website are intended for general informational a",
        "default": "Information and calculator results provided on this website are intended for general informational and budgeting purposes only.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f17",
        "label": "Calculator results are estimates based on the information entered by the visitor and should not be t",
        "default": "Calculator results are estimates based on the information entered by the visitor and should not be treated as guarantees of financial outcomes or personalised financial advice.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f18",
        "label": "title: 6. Acceptable use",
        "default": "6. Acceptable use",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f19",
        "label": "You must not use the website to:",
        "default": "You must not use the website to:",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f20",
        "label": "Submit fraudulent or unauthorised registrations.",
        "default": "Submit fraudulent or unauthorised registrations.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f21",
        "label": "Impersonate another individual.",
        "default": "Impersonate another individual.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f22",
        "label": "Send spam or automated abusive requests.",
        "default": "Send spam or automated abusive requests.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f23",
        "label": "Attempt to bypass security verification.",
        "default": "Attempt to bypass security verification.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f24",
        "label": "Access information without authorisation.",
        "default": "Access information without authorisation.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f25",
        "label": "Disrupt or damage the website or its infrastructure.",
        "default": "Disrupt or damage the website or its infrastructure.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f26",
        "label": "Engage in unlawful activity.",
        "default": "Engage in unlawful activity.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f27",
        "label": "title: 7. Intellectual property",
        "default": "7. Intellectual property",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f28",
        "label": "Paisaro branding, original website designs, written content and original product materials are prote",
        "default": "Paisaro branding, original website designs, written content and original product materials are protected by applicable intellectual property laws.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f29",
        "label": "Third-party materials remain subject to the rights and licences of their respective owners.",
        "default": "Third-party materials remain subject to the rights and licences of their respective owners.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f30",
        "label": "title: 8. Privacy and communications",
        "default": "8. Privacy and communications",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f31",
        "label": "Our handling of personal information is described in the",
        "default": "Our handling of personal information is described in the",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f32",
        "label": "href: /privacy",
        "default": "/privacy",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f33",
        "label": "Privacy Policy",
        "default": "Privacy Policy",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f34",
        "label": ".",
        "default": ".",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f35",
        "label": "Optional marketing communications are separate from communications required to manage your early acc",
        "default": "Optional marketing communications are separate from communications required to manage your early access registration.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f36",
        "label": "title: 9. Service availability",
        "default": "9. Service availability",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f37",
        "label": "The website and early access services may be updated, interrupted or temporarily unavailable during ",
        "default": "The website and early access services may be updated, interrupted or temporarily unavailable during development or maintenance.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f38",
        "label": "We do not guarantee uninterrupted availability or error-free operation.",
        "default": "We do not guarantee uninterrupted availability or error-free operation.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f39",
        "label": "title: 10. Limitation of liability",
        "default": "10. Limitation of liability",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f40",
        "label": "To the extent permitted by applicable law, Paisaro is not responsible for financial decisions made s",
        "default": "To the extent permitted by applicable law, Paisaro is not responsible for financial decisions made solely on the basis of illustrative website content or estimated calculator results.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f41",
        "label": "Nothing in these terms excludes rights or liabilities that cannot lawfully be excluded.",
        "default": "Nothing in these terms excludes rights or liabilities that cannot lawfully be excluded.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f42",
        "label": "title: 11. Applicable law",
        "default": "11. Applicable law",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f43",
        "label": "These terms are governed by applicable laws of India, without limiting any mandatory rights availabl",
        "default": "These terms are governed by applicable laws of India, without limiting any mandatory rights available to users under applicable law.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f44",
        "label": "title: 12. Changes to these terms",
        "default": "12. Changes to these terms",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f45",
        "label": "We may update these terms as the website and product develop. The latest version will be published o",
        "default": "We may update these terms as the website and product develop. The latest version will be published on this page.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f46",
        "label": "title: 13. Contact",
        "default": "13. Contact",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f47",
        "label": "For questions about these terms, please contact the Paisaro team.",
        "default": "For questions about these terms, please contact the Paisaro team.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f48",
        "label": "General enquiries:",
        "default": "General enquiries:",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f49",
        "label": "href: mailto:hello@paisaro.co.in",
        "default": "mailto:hello@paisaro.co.in",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f50",
        "label": "hello@paisaro.co.in",
        "default": "hello@paisaro.co.in",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f51",
        "label": "Support:",
        "default": "Support:",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f52",
        "label": "href: mailto:support@paisaro.co.in",
        "default": "mailto:support@paisaro.co.in",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f53",
        "label": "support@paisaro.co.in",
        "default": "support@paisaro.co.in",
        "maxLength": 1200,
        "kind": "text"
      }
    ]
  },
  {
    "id": "global-cookie",
    "label": "Cookie banner",
    "fields": [
      {
        "key": "f0",
        "label": "Cookie preferences",
        "default": "Cookie preferences",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f1",
        "label": "Your privacy choices",
        "default": "Your privacy choices",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f2",
        "label": "We use essential services to keep Paisaro working. With your permission, Google Analytics helps us u",
        "default": "We use essential services to keep Paisaro working. With your permission, Google Analytics helps us understand visits and feature usage. Optional analytics is not required to join the waitlist.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f3",
        "label": "href: /privacy",
        "default": "/privacy",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f4",
        "label": "Privacy Policy",
        "default": "Privacy Policy",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f5",
        "label": "Reject analytics",
        "default": "Reject analytics",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f6",
        "label": "Accept analytics",
        "default": "Accept analytics",
        "maxLength": 1200,
        "kind": "text"
      }
    ]
  },
  {
    "id": "global-about",
    "label": "About Paisaro",
    "fields": [
      {
        "key": "f0",
        "label": "paisaro",
        "default": "paisaro",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f1",
        "label": "Back to home",
        "default": "Back to home",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f2",
        "label": "Har paise ka hisaab",
        "default": "Har paise ka hisaab",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f3",
        "label": "About Paisaro",
        "default": "About Paisaro",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f4",
        "label": "Paisaro (पैसारो) is an independent, upcoming India-first personal finance and money management appli",
        "default": "Paisaro (पैसारो) is an independent, upcoming India-first personal finance and money management application founded by Pragyesh Kumar Behera. It is designed to help people understand and manage their everyday money.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f5",
        "label": "Our mission",
        "default": "Our mission",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f6",
        "label": "Make everyday money management simpler for salaried professionals, students, freelancers and househo",
        "default": "Make everyday money management simpler for salaried professionals, students, freelancers and households in India.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f7",
        "label": "What Paisaro is building",
        "default": "What Paisaro is building",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f8",
        "label": "Income and expense tracking",
        "default": "Income and expense tracking",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f9",
        "label": "Monthly budgeting and daily safe-to-spend insights",
        "default": "Monthly budgeting and daily safe-to-spend insights",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f10",
        "label": "Savings goals and financial insights",
        "default": "Savings goals and financial insights",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f11",
        "label": "Paisaro is currently in pre-launch development. Product previews are illustrative and features are p",
        "default": "Paisaro is currently in pre-launch development. Product previews are illustrative and features are planned, not a claim of current availability.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f12",
        "label": "What Paisaro is not",
        "default": "What Paisaro is not",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f13",
        "label": "Paisaro is not a bank, payment gateway, lender, stock broker or investment advisory service.",
        "default": "Paisaro is not a bank, payment gateway, lender, stock broker or investment advisory service.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f14",
        "label": "Is Paisaro the same as Paisalo Digital?",
        "default": "Is Paisaro the same as Paisalo Digital?",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f15",
        "label": "No. Paisaro (with an “r”) is the independent personal money management application at paisaro.co.in,",
        "default": "No. Paisaro (with an “r”) is the independent personal money management application at paisaro.co.in, founded by Pragyesh Kumar Behera. It is a distinct brand from Paisalo Digital.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f16",
        "label": "Connect with Paisaro",
        "default": "Connect with Paisaro",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f17",
        "label": "Official website:",
        "default": "Official website:",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f18",
        "label": "paisaro.co.in",
        "default": "paisaro.co.in",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f19",
        "label": "Official LinkedIn:",
        "default": "Official LinkedIn:",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f20",
        "label": "Paisaro on LinkedIn",
        "default": "Paisaro on LinkedIn",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f21",
        "label": "Official Instagram:",
        "default": "Official Instagram:",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f22",
        "label": "Paisaro on Instagram",
        "default": "Paisaro on Instagram",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f23",
        "label": "General enquiries:",
        "default": "General enquiries:",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f24",
        "label": "hello@paisaro.co.in",
        "default": "hello@paisaro.co.in",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f25",
        "label": "Join early access",
        "default": "Join early access",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f26",
        "label": "Home",
        "default": "Home",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f27",
        "label": "·",
        "default": "·",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f28",
        "label": "Privacy policy",
        "default": "Privacy policy",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f29",
        "label": "·",
        "default": "·",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f30",
        "label": "Terms of use",
        "default": "Terms of use",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f31",
        "label": "© Paisaro. All rights reserved.",
        "default": "© Paisaro. All rights reserved.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f32",
        "label": "Link: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f33",
        "label": "Link: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f34",
        "label": "Link: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f35",
        "label": "Link: https://www.linkedin.com/company/paisaro/",
        "default": "https://www.linkedin.com/company/paisaro/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f36",
        "label": "Link: https://www.instagram.com/paisaro.in/",
        "default": "https://www.instagram.com/paisaro.in/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f37",
        "label": "Link: mailto:hello@paisaro.co.in",
        "default": "mailto:hello@paisaro.co.in",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f38",
        "label": "Link: /#early-access",
        "default": "/#early-access",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f39",
        "label": "Link: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f40",
        "label": "Link: /privacy",
        "default": "/privacy",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f41",
        "label": "Link: /terms",
        "default": "/terms",
        "maxLength": 2048,
        "kind": "url"
      }
    ]
  },
  {
    "id": "global-founder",
    "label": "Founder page",
    "fields": [
      {
        "key": "f0",
        "label": "paisaro",
        "default": "paisaro",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f1",
        "label": "Back to home",
        "default": "Back to home",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f2",
        "label": "Home",
        "default": "Home",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f3",
        "label": "/",
        "default": "/",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f4",
        "label": "About Paisaro",
        "default": "About Paisaro",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f5",
        "label": "/ Founder",
        "default": "/ Founder",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f6",
        "label": "What we are building",
        "default": "What we are building",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f7",
        "label": "Paisaro is currently in pre-launch development. Planned capabilities include expense tracking, budge",
        "default": "Paisaro is currently in pre-launch development. Planned capabilities include expense tracking, budgeting, safe-to-spend insights and AI-assisted money management.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f8",
        "label": "Learn more about Paisaro",
        "default": "Learn more about Paisaro",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f9",
        "label": "Follow the founding journey on",
        "default": "Follow the founding journey on",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f10",
        "label": "Pragyesh Kumar Behera’s LinkedIn profile",
        "default": "Pragyesh Kumar Behera’s LinkedIn profile",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f11",
        "label": ",",
        "default": ",",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f12",
        "label": "Paisaro’s official LinkedIn page",
        "default": "Paisaro’s official LinkedIn page",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f13",
        "label": "and",
        "default": "and",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f14",
        "label": "Paisaro’s official Instagram account",
        "default": "Paisaro’s official Instagram account",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f15",
        "label": ".",
        "default": ".",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f16",
        "label": "Join early access",
        "default": "Join early access",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f17",
        "label": "Home",
        "default": "Home",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f18",
        "label": "·",
        "default": "·",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f19",
        "label": "About Paisaro",
        "default": "About Paisaro",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f20",
        "label": "·",
        "default": "·",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f21",
        "label": "Privacy policy",
        "default": "Privacy policy",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f22",
        "label": "·",
        "default": "·",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f23",
        "label": "Terms of use",
        "default": "Terms of use",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f24",
        "label": "© Paisaro. All rights reserved.",
        "default": "© Paisaro. All rights reserved.",
        "maxLength": 1200,
        "kind": "text"
      },
      {
        "key": "f25",
        "label": "Link: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f26",
        "label": "Link: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f27",
        "label": "Link: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f28",
        "label": "Link: /about/",
        "default": "/about/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f29",
        "label": "Link: /about/",
        "default": "/about/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f30",
        "label": "Link: https://www.linkedin.com/in/pragyesh-kumar-behera-4a7357200/",
        "default": "https://www.linkedin.com/in/pragyesh-kumar-behera-4a7357200/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f31",
        "label": "Link: https://www.linkedin.com/company/paisaro/",
        "default": "https://www.linkedin.com/company/paisaro/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f32",
        "label": "Link: https://www.instagram.com/paisaro.in/",
        "default": "https://www.instagram.com/paisaro.in/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f33",
        "label": "Link: /#early-access",
        "default": "/#early-access",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f34",
        "label": "Link: /",
        "default": "/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f35",
        "label": "Link: /about/",
        "default": "/about/",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f36",
        "label": "Link: /privacy",
        "default": "/privacy",
        "maxLength": 2048,
        "kind": "url"
      },
      {
        "key": "f37",
        "label": "Link: /terms",
        "default": "/terms",
        "maxLength": 2048,
        "kind": "url"
      }
    ]
  }
];
HOME_SECTIONS.push(...GLOBAL_SECTIONS);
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
