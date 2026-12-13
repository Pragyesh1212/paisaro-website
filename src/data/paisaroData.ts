export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'features', label: 'Features', href: '#features' },
  { id: 'how-it-works', label: 'How it works', href: '#how-it-works' },
  { id: 'why-paisaro', label: 'Why Paisaro', href: '#why-paisaro' },
  { id: 'vision', label: 'About', href: '#vision' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export interface HeroTransaction {
  id: string;
  merchant: string;
  category: 'Groceries' | 'Commute' | 'Food' | 'Bills';
  method: string;
  time: string;
  amount: number;
  type: 'expense' | 'income';
}

/**
 * Shared fictional "November Demo Ledger" used across Hero, Features, Product Showcase,
 * How It Works, and Paisaro AI so every figure representing the same demo account reconciles:
 * - Monthly income: ₹65,000
 * - Monthly expenses so far: ₹22,420 (Rent & Bills ₹9,720 + Food ₹6,420 + Shopping ₹3,630 + Travel ₹2,650)
 * - Total liquid balance: ₹42,580 (Salary Account ₹38,200 + Cash Wallet ₹4,380)
 * - Unbilled credit card: -₹6,450
 * - Safe-to-spend allocation (11 days remaining until payday):
 *   - Upcoming bills & card due reserved: ₹8,300 (₹6,450 card + ₹1,250 electricity + ₹600 mobile)
 *   - Monthly savings goals allocation: ₹8,500 (₹4,500 Emergency + ₹2,500 Laptop + ₹1,500 Goa Trip)
 *   - Untouched emergency buffer: ₹16,430
 *   - Total reserved: ₹33,230 -> Free to spend: ₹9,350 -> ₹850/day for 11 days
 * - Discretionary budget: ₹25,000 limit - ₹12,700 spent = ₹12,300 remaining
 */
export const DEMO_ACCOUNTS = {
  salaryAccount: 38200,
  cashWallet: 4380,
  creditCardUnbilled: -6450,
  liquidTotal: 42580,
};

export const DEMO_SAFE_TO_SPEND_BREAKDOWN = {
  daysRemaining: 11,
  upcomingBillsAndCard: 8300,
  monthlySavingsProtected: 8500,
  emergencyBuffer: 16430,
  totalReserved: 33230,
  availableToSpend: 9350,
  dailyAllowance: 850,
};

export const HERO_PREVIEW_DATA = {
  totalBalance: DEMO_ACCOUNTS.liquidTotal,
  monthlyIncome: 65000,
  monthlyExpenses: 22420,
  safeToSpendDaily: DEMO_SAFE_TO_SPEND_BREAKDOWN.dailyAllowance,
  monthlySavings: DEMO_SAFE_TO_SPEND_BREAKDOWN.monthlySavingsProtected,
  monthlySavingsTarget: 10000,
  monthlySavingsPct: 85,
  budgetLimit: 25000,
  budgetSpent: 12700,
  budgetRemaining: 12300,
  upcomingBillName: 'Electricity bill',
  upcomingBillAmount: 1250,
  upcomingBillDue: 'Due in 3 days',
  trendPoints: [
    { day: '1 Nov', value: 18 },
    { day: '5 Nov', value: 42 },
    { day: '9 Nov', value: 31 },
    { day: '13 Nov', value: 58 },
    { day: '17 Nov', value: 44 },
    { day: '21 Nov', value: 36 },
    { day: '25 Nov', value: 26 },
  ],
  recentTransactions: [
    {
      id: 't1',
      merchant: 'Fresh Basket Mart',
      category: 'Groceries',
      method: 'UPI',
      time: 'Today, 6:40 PM',
      amount: -640,
      type: 'expense',
    },
    {
      id: 't2',
      merchant: 'Metro Rail Card',
      category: 'Commute',
      method: 'UPI',
      time: 'Today, 9:15 AM',
      amount: -200,
      type: 'expense',
    },
    {
      id: 't3',
      merchant: 'Chai & Filter Coffee',
      category: 'Food',
      method: 'Cash',
      time: 'Yesterday',
      amount: -145,
      type: 'expense',
    },
  ] as HeroTransaction[],
};

interface FeatureCategory {
  name: string;
  amount: number;
  count: number;
  share: number;
  color: string;
}

export const FEATURE_CATEGORIES: readonly [
  FeatureCategory,
  FeatureCategory,
  FeatureCategory,
  FeatureCategory,
  ...FeatureCategory[]
] = [
  { name: 'Rent & Bills', amount: 9720, count: 4, share: 43, color: '#103E30' },
  { name: 'Food & Groceries', amount: 6420, count: 19, share: 29, color: '#278674' },
  { name: 'Shopping & Lifestyle', amount: 3630, count: 5, share: 16, color: '#589C81' },
  { name: 'Travel & Metro', amount: 2650, count: 14, share: 12, color: '#B8F47C' },
];

export const FEATURE_EXPENSE_FEED = [
  {
    merchant: 'Swiggy Instamart',
    category: 'Food & Groceries',
    mode: 'UPI',
    date: '16 Nov',
    amount: -850,
    iconKey: 'food' as const,
  },
  {
    merchant: 'House Rent',
    category: 'Rent & Bills',
    mode: 'Bank',
    date: '05 Nov',
    amount: -8000,
    iconKey: 'home' as const,
  },
  {
    merchant: 'Metro Rail Recharge',
    category: 'Travel & Metro',
    mode: 'UPI',
    date: '14 Nov',
    amount: -400,
    iconKey: 'travel' as const,
  },
  {
    merchant: 'Home Essentials Store',
    category: 'Shopping & Lifestyle',
    mode: 'Card',
    date: '12 Nov',
    amount: -1490,
    iconKey: 'shopping' as const,
  },
];

// Sum of spent = ₹12,700 | Sum of limit = ₹25,000 | Remaining = ₹12,300 (matches Hero & Overview)
export const FEATURE_BUDGETS = [
  { category: 'Food & Groceries', spent: 6420, limit: 11000, status: 'On pace' },
  { category: 'Shopping & Lifestyle', spent: 3630, limit: 8500, status: 'Comfortable' },
  { category: 'Travel & Metro', spent: 2650, limit: 5500, status: 'On pace' },
];

// Sum of planned monthly contributions = ₹8,500 (matches monthlySavings)
export const FEATURE_GOALS = [
  { name: 'Emergency Fund', saved: 68000, target: 100000, monthly: 4500, eta: '7 months left' },
  { name: 'New Laptop', saved: 55000, target: 75000, monthly: 2500, eta: '8 months left' },
  { name: 'Goa Winter Trip', saved: 19000, target: 25000, monthly: 1500, eta: '4 months left' },
];

interface CalendarBill {
  day: number;
  label: string;
  amount: number;
  status: string;
  cadence: string;
}

export const FEATURE_CALENDAR_BILLS: readonly [
  CalendarBill,
  CalendarBill,
  CalendarBill,
  ...CalendarBill[]
] = [
  { day: 5, label: 'House Rent', amount: 8000, status: 'Paid', cadence: 'Monthly' },
  { day: 12, label: 'Fiber Broadband', amount: 999, status: 'Paid', cadence: 'Monthly' },
  { day: 19, label: 'Electricity Bill', amount: 1250, status: 'Due in 3 days', cadence: 'Monthly' },
  { day: 25, label: 'Mobile Postpaid', amount: 600, status: 'Scheduled', cadence: 'Monthly' },
];
export type ShowcaseTabId = 'overview' | 'transactions' | 'budgets' | 'goals' | 'calendar';

export interface ShowcaseTab {
  id: ShowcaseTabId;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
}

export const SHOWCASE_TABS: readonly [
  ShowcaseTab,
  ...ShowcaseTab[]
] = [
  {
    id: 'overview',
    label: 'Overview',
    eyebrow: 'Daily command view',
    title: 'Your whole month, readable in three seconds.',
    description:
      'Open Paisaro to see your combined balance across bank, cash, and cards alongside your real daily safe-to-spend figure and cash-flow rhythm.',
    highlights: [
      'Unified balance across salary account, cash wallet, and credit cards',
      'Live daily allowance after reserving bills and savings',
      'Clear monthly income versus expense comparison',
    ],
  },
  {
    id: 'transactions',
    label: 'Transactions',
    eyebrow: 'Clean ledger',
    title: 'Every rupee neatly categorized without manual mess.',
    description:
      'Filter everyday UPI payments, cash spends, and card bills in one organized ledger shaped around real Indian merchants and spending habits.',
    highlights: [
      'Smart category organization for groceries, travel, dining, and bills',
      'Clear separation between UPI, bank transfer, card, and cash entries',
      'Planned bank statement import and reconciliation support',
    ],
  },
  {
    id: 'budgets',
    label: 'Budgets',
    eyebrow: 'Calm spending limits',
    title: 'Monthly budgets that guide instead of guilt.',
    description:
      'Set realistic caps for groceries, shopping, and commute—and see immediately how much room remains before the month closes.',
    highlights: [
      'Visual remaining allowances per spending category',
      'Early pace cues when a category trends ahead of schedule',
      'Flexible monthly resets aligned with your salary date',
    ],
  },
  {
    id: 'goals',
    label: 'Goals',
    eyebrow: 'Purposeful savings',
    title: 'Turn everyday discipline into milestones you care about.',
    description:
      'Track dedicated progress toward an emergency buffer, a new laptop, or family travel without mixing it into daily spending cash.',
    highlights: [
      'Dedicated progress tracking for short-term and rainy-day funds',
      'Estimated completion horizon based on monthly contributions',
      'Automatically factored into your safe-to-spend calculation',
    ],
  },
  {
    id: 'calendar',
    label: 'Calendar',
    eyebrow: 'Financial timeline',
    title: 'See every bill and recurring expense before it lands.',
    description:
      'Spot rent, EMIs, electricity, broadband, and subscription dates on one monthly calendar so payday surprises disappear.',
    highlights: [
      'At-a-glance monthly timeline of fixed commitments',
      'Planned pre-due reminders ahead of billing dates',
      'Clear distinction between paid and upcoming obligations',
    ],
  },
];

export const SHOWCASE_TRANSACTIONS = [
  {
    id: 'st1',
    merchant: 'Swiggy Instamart',
    category: 'Groceries',
    mode: 'UPI',
    date: '16 Nov',
    amount: -850,
    iconKey: 'food' as const,
  },
  {
    id: 'st2',
    merchant: 'Fiber Broadband',
    category: 'Bills',
    mode: 'UPI',
    date: '12 Nov',
    amount: -999,
    iconKey: 'bill' as const,
  },
  {
    id: 'st3',
    merchant: 'Morning Chai & Snacks',
    category: 'Food',
    mode: 'Cash',
    date: '15 Nov',
    amount: -45,
    iconKey: 'coffee' as const,
  },
  {
    id: 'st4',
    merchant: 'Metro Rail Travel',
    category: 'Commute',
    mode: 'UPI',
    date: '14 Nov',
    amount: -60,
    iconKey: 'travel' as const,
  },
  {
    id: 'st5',
    merchant: 'Home Essentials Store',
    category: 'Shopping',
    mode: 'Card',
    date: '12 Nov',
    amount: -1490,
    iconKey: 'food' as const,
  },
  {
    id: 'st6',
    merchant: 'Freelance Design Credit',
    category: 'Income',
    mode: 'Bank',
    date: '10 Nov',
    amount: 12000,
    iconKey: 'income' as const,
  },
];

export interface AIConversationItem {
  id: string;
  question: string;
  summary: string;
  answer: string;
  recommendation: string;
  bars: { label: string; amount: string; percent: number; accent?: boolean }[];
  metrics: { label: string; value: string }[];
  note: string;
}

export const AI_CONVERSATIONS: readonly [
  AIConversationItem,
  ...AIConversationItem[]
] = [
  {
    id: 'where-money-went',
    question: 'Where did most of my money go this month?',
    summary: 'Illustrative November breakdown · ₹22,420 spent',
    answer:
      'Your top three outflows this month are Rent & Bills (₹9,720), Food & Groceries (₹6,420), and Shopping & Lifestyle (₹3,630). Weekend food delivery climbed by ₹1,180 compared to October.',
    recommendation:
      'Illustrative tip: Capping weekend delivery at ₹800/week could free roughly ₹1,400 toward your New Laptop goal.',
    bars: [
      { label: 'Rent & Bills', amount: '₹9,720', percent: 86, accent: true },
      { label: 'Food & Groceries', amount: '₹6,420', percent: 57 },
      { label: 'Shopping & Lifestyle', amount: '₹3,630', percent: 32 },
    ],
    metrics: [
      { label: 'Rent & Bills share', value: '43% of spend' },
      { label: 'Dining vs Oct', value: '+₹1,180' },
      { label: 'Groceries budget', value: '₹4,580 left' },
    ],
    note: 'Example insight reconciled with the fictional November demo ledger.',
  },
  {
    id: 'spend-until-payday',
    question: 'How much can I spend until payday?',
    summary: 'Safe-to-spend estimate · 11 days left',
    answer:
      'From your ₹42,580 liquid balance, ₹8,300 is reserved for upcoming electricity, mobile, and card bills, ₹8,500 for monthly savings goals, and ₹16,430 as your emergency buffer. That leaves ₹9,350 free—₹850 per day until payday.',
    recommendation:
      'Illustrative pace: Staying within ₹850/day keeps every scheduled bill, card due, and savings goal untouched.',
    bars: [
      { label: 'Emergency buffer', amount: '₹16,430', percent: 68 },
      { label: 'Free to spend', amount: '₹9,350', percent: 42, accent: true },
      { label: 'Bills, card & savings', amount: '₹16,800', percent: 70 },
    ],
    metrics: [
      { label: 'Safe daily allowance', value: '₹850 / day' },
      { label: 'Reserved total', value: '₹33,230' },
      { label: 'Free to spend', value: '₹9,350' },
    ],
    note: 'Illustrative planning calculation based on the sample November ledger.',
  },
  {
    id: 'why-higher',
    question: 'Why are my expenses higher this month?',
    summary: 'Month-over-month comparison',
    answer:
      'Total spending (₹22,420) is ₹2,910 higher than October. Two non-routine purchases explain the increase: Home Essentials Store (₹1,490) and family gifting (₹1,850). Daily groceries actually dropped by ₹430.',
    recommendation:
      'Illustrative context: Excluding those two one-time items, your core recurring lifestyle spend is ₹430 lower than last month.',
    bars: [
      { label: 'Family gifting', amount: '+₹1,850', percent: 76, accent: true },
      { label: 'Home essentials', amount: '+₹1,490', percent: 62 },
      { label: 'Groceries delta', amount: '-₹430', percent: 24 },
    ],
    metrics: [
      { label: 'Net change vs Oct', value: '+₹2,910' },
      { label: 'One-time items', value: '₹3,340' },
      { label: 'Core routine spend', value: '-₹430' },
    ],
    note: 'Concept preview of future variance explanations.',
  },
  {
    id: 'savings-track',
    question: 'Am I on track to reach my savings goal?',
    summary: 'Emergency Fund, Laptop & Trip progress',
    answer:
      'You have saved ₹1,42,000 across three active goals, including 68% of your ₹1,00,000 Emergency Fund. Keeping your ₹4,500 monthly Emergency Fund contribution puts you on track to complete it in about 7 months.',
    recommendation:
      'Illustrative milestone: Redirecting ₹1,500 once your Goa Trip wraps up in 4 months would complete your Emergency Fund a month sooner.',
    bars: [
      { label: 'Goa Winter Trip', amount: '76%', percent: 76 },
      { label: 'New Laptop', amount: '73%', percent: 73 },
      { label: 'Emergency Fund', amount: '68%', percent: 68, accent: true },
    ],
    metrics: [
      { label: 'Emergency Fund', value: '₹68,000 / ₹1L' },
      { label: 'Monthly goal total', value: '₹8,500 / mo' },
      { label: 'Emergency ETA', value: '7 months' },
    ],
    note: 'Illustrative projection — not financial advice.',
  },
];

export const PRIVACY_PRINCIPLES = [
  {
    title: 'Zero banking passwords or UPI PINs',
    description:
      'Paisaro is designed so you never have to share net-banking credentials, ATM PINs, or UPI PINs.',
  },
  {
    title: 'User-controlled financial records',
    description:
      'You decide which accounts, statements, or manual cash entries to track and how your history is structured.',
  },
  {
    title: 'Transparent permissions first',
    description:
      'Any future optional feature requesting device or statement access will clearly explain what it reads and why.',
  },
  {
    title: 'Proposed commitment not to sell data',
    description:
      'Paisaro is committed to building without selling personal financial information to data brokers or loan spammers.',
  },
  {
    title: 'Privacy-conscious architecture',
    description:
      'Data minimization and clear consent boundaries are built into our engineering plans from the start.',
  },
  {
    title: 'Planned export and deletion controls',
    description:
      'Straightforward controls to export your personal records or permanently delete your account are planned at launch.',
  },
];

// Independent everyday-India illustrative moments (distinct from the ₹65,000 November demo ledger)
export const INDIA_DAILY_MOMENTS = [
  {
    title: 'Morning chai',
    amount: -20,
    mode: 'Cash',
    time: '8:15 AM',
    category: 'Daily tea',
    hindi: 'सुबह की चाय',
  },
  {
    title: 'Metro travel',
    amount: -60,
    mode: 'UPI',
    time: '9:10 AM',
    category: 'Commute',
    hindi: 'मेट्रो सफ़र',
  },
  {
    title: 'UPI grocery payment',
    amount: -850,
    mode: 'UPI',
    time: '7:20 PM',
    category: 'Kirana & essentials',
    hindi: 'राशन और सब्ज़ी',
  },
  {
    title: 'Electricity bill',
    amount: -1250,
    mode: 'Scheduled',
    time: '19th monthly',
    category: 'Home utilities',
    hindi: 'बिजली का बिल',
  },
  {
    title: 'House rent',
    amount: -12000,
    mode: 'Bank transfer',
    time: '5th monthly',
    category: 'Fixed obligation',
    hindi: 'घर का किराया',
  },
  {
    title: 'Monthly salary',
    amount: 45000,
    mode: 'Bank credit',
    time: '1st monthly',
    category: 'Primary income',
    hindi: 'महीने की सैलरी',
  },
];

export const INDIA_PILLARS = [
  {
    title: 'Family responsibilities',
    hindi: 'परिवार की ज़िम्मेदारियाँ',
    description:
      'Account naturally for sending money home, festivals, parents’ medical bills, and shared household expenses.',
    highlight: 'Example transfer · ₹6,000/mo',
  },
  {
    title: 'Steady monthly savings',
    hindi: 'नियमित मासिक बचत',
    description:
      'Ring-fence emergency buffers and milestone goals on salary day instead of hoping something remains on the 30th.',
    highlight: 'Example monthly goal · ₹8,500',
  },
];

interface RoadmapModule {
  phase: string;
  name: string;
  status: string;
  description: string;
  isPrimary: boolean;
  capabilities: string[];
}

export const ROADMAP_MODULES: readonly [
  RoadmapModule,
  ...RoadmapModule[]
] = [
  {
    phase: '01',
    name: 'Paisaro Money',
    status: 'Initial product · In development',
    description:
      'Core personal money management: expense tracking, accounts, category budgets, safe-to-spend calculations, bill calendar, and savings goals.',
    isPrimary: true,
    capabilities: ['Expense & cash ledger', 'Safe-to-spend engine', 'Budgets, bills & goals'],
  },
  {
    phase: '02',
    name: 'Paisaro AI',
    status: 'Future concept',
    description:
      'Conversational spending summaries, month-over-month explanations, and calm personal finance insights in plain language.',
    isPrimary: false,
    capabilities: ['Natural-language Q&A', 'Variance explanations'],
  },
  {
    phase: '03',
    name: 'Paisaro Family',
    status: 'Future concept',
    description:
      'Optional shared household budgets, collective bill visibility, and family goal tracking with clear personal privacy boundaries.',
    isPrimary: false,
    capabilities: ['Shared household bills', 'Role-aware privacy'],
  },
  {
    phase: '04',
    name: 'Paisaro Life',
    status: 'Long-term vision',
    description:
      'Evolving into an intelligent Personal Life Operating System connecting everyday money clarity with broader life routines and goals.',
    isPrimary: false,
    capabilities: ['Life milestones', 'Everyday rhythm planning'],
  },
];

export interface FAQItem {
  question: string;
  answer: string;
  link?: { href: string; label: string };
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What is Paisaro?',
    answer:
      'Paisaro (पैसारो) is an upcoming India-first personal money management application currently in pre-launch development. It is designed to help ordinary people track income and expenses, stay ahead of monthly bills, understand their safe-to-spend amount, and build steady savings habits in one clear place.',
  },
  {
    question: 'Who is the founder of Paisaro?',
    answer: 'Pragyesh Kumar Behera is the founder and developer of Paisaro, an upcoming India-first personal money management application designed to simplify everyday expense tracking and budgeting.',
    link: { href: '/founder/', label: 'Meet the founder of Paisaro' },
  },
  {
    question: 'Is Paisaro a bank or payment application?',
    answer:
      'No. Paisaro is strictly an independent personal finance management tool. It is not a bank, UPI payment gateway, lending platform, stock broker, or investment advisory service. Your money stays safely in your own bank accounts and wallets.',
  },
  {
    question: 'When will Paisaro launch?',
    answer:
      'Paisaro is currently in active pre-launch design and development. We have not announced a fixed public release date yet because we want the first version to feel fast, accurate, and genuinely dependable before opening it broadly.',
  },
  {
    question: 'Will Paisaro be free?',
    answer:
      'Final pricing has not been finalized yet. Our goal is to make core everyday money tracking accessible for Indian students, salaried professionals, and households, while exploring fair and transparent ways to sustain long-term product development without selling user data.',
  },
  {
    question: 'Can I track cash and UPI expenses?',
    answer:
      'Yes—supporting both digital expenses (like UPI, cards, and bank transfers) and everyday cash spending is a core design priority for Paisaro, along with planned bank statement imports and reconciliation so nothing falls through the cracks.',
  },
  {
    question: 'Will Paisaro support Android and iOS?',
    answer:
      'Android is our planned initial launch platform so we can serve the majority of everyday users in India first. Support for iOS and additional platforms will be considered in later stages after the core Android experience is established.',
  },
  {
    question: 'How will Paisaro protect my financial information?',
    answer:
      'Paisaro is being designed around privacy-conscious principles: never asking for banking passwords or UPI PINs, keeping permissions transparent, committing not to sell personal financial data, and planning clear options to export or permanently delete your data.',
  },
  {
    question: 'Will Paisaro automatically connect to my bank?',
    answer:
      'Paisaro does not currently have direct connections to UPI or banking networks. At launch, we plan to focus on fast manual entry and statement-based imports, while carefully evaluating compliant, opt-in automatic transaction detection options for a future release.',
  },
  {
    question: 'Does Paisaro provide investment advice?',
    answer:
      'No. Paisaro does not offer stock tips, mutual fund recommendations, loan brokerage, or licensed investment advisory services. Its focus is helping you understand your cash flow, everyday spending, budgets, bills, and personal savings targets.',
  },
];
