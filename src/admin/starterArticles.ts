import {encodeRich} from '../components/content/richText.ts';
import type {RichBlock} from '../components/content/richText.ts';

type Article = {
  title:string; slug:string; categorySlug:string; excerpt:string; seoTitle:string; seoDescription:string;
  sections:readonly [RichBlock['kind'],string][];
};
// Editorial starters are never published automatically. The administrator reviews each draft.
export const STARTER_ARTICLES: readonly Article[] = [
  {
    title:'How to know what you can spend before payday',
    slug:'how-to-know-what-you-can-spend-before-payday',
    categorySlug:'money-management',
    excerpt:'A simple way to turn your current balance into a realistic everyday spending allowance without forgetting upcoming bills.',
    seoTitle:'How much can you spend before payday? | Paisaro',
    seoDescription:'Learn how to account for bills, savings commitments and remaining days before deciding what you can comfortably spend.',
    sections:[
      ['paragraph','Your bank balance is useful, but it does not tell the whole story. An electricity bill, rent payment or travel expense may already be planned for later in the month. Before spending, work out which part of the balance is actually available.'],
      ['heading','Start with the money you have today'],
      ['paragraph','Write down the money available for everyday spending. Do not include a credit limit or income you have not received. Then make a short list of upcoming expenses before your next expected income date.'],
      ['heading','Set aside what you still need'],
      ['bullets','Unpaid bills and commitments\nEssential groceries and transport\nAny amount you intend to keep as a buffer\nSavings commitments you have already planned'],
      ['paragraph','For example, suppose you have ₹14,500 available and reserve ₹7,500 for remaining commitments. That leaves ₹7,000. With ten days until your next income, the illustrative daily allowance is ₹700. Your actual needs can vary from day to day, so treat the number as a planning guide, not a command to spend.'],
      ['heading','Revisit the number when things change'],
      ['paragraph','An unexpected bill or different income date can change the allowance. Review it whenever a major expense appears. A spending plan is useful when it adapts to real life rather than making you feel bad for a changing situation.'],
      ['paragraph','You can try the illustrative safe-to-spend calculator on the Paisaro homepage with sample numbers. It is a planning demonstration, not a connection to your bank account.'],
    ]
  },
  {
    title:'A five-minute routine to understand where your money goes',
    slug:'a-five-minute-money-routine',
    categorySlug:'money-habits',
    excerpt:'Build a practical daily habit of recording small expenses and checking your spending patterns without complicated spreadsheets.',
    seoTitle:'A five-minute daily money routine | Paisaro',
    seoDescription:'A simple routine to record everyday expenses, check categories and notice spending patterns without overcomplicating your budget.',
    sections:[
      ['paragraph','Understanding your spending does not require a long spreadsheet session. A few minutes at the same time each day can make it easier to remember expenses and spot recurring patterns.'],
      ['heading','Step 1: Record the small things'],
      ['paragraph','Think about what you paid for today: a metro ticket, a snack, groceries or a subscription. Record the amount and a simple description. If you do not remember an exact amount, check your receipt or transaction history rather than guessing.'],
      ['heading','Step 2: Give each expense a home'],
      ['paragraph','Start with a small set of categories that make sense for your life, such as food, travel, household bills and personal purchases. Categories should help you find useful patterns, not require you to classify every rupee perfectly.'],
      ['heading','Step 3: Look back once a week'],
      ['paragraph','Review your total and notice the categories that changed. Ask whether the spending matched your plans and whether any upcoming essential expense needs attention. There is no need to judge yourself for having a different week.'],
      ['heading','Make the routine easy to keep'],
      ['paragraph','Attach this habit to something you already do, such as checking your calendar or finishing dinner. If you miss a day, simply resume when you can. A sustainable routine matters more than an unbroken streak.'],
    ]
  },
  {
    title:'Build a budget that fits your real life',
    slug:'build-a-budget-that-fits-your-real-life',
    categorySlug:'budgeting',
    excerpt:'Create a flexible monthly plan around your essential expenses, changing priorities and actual income.',
    seoTitle:'Build a realistic monthly budget | Paisaro',
    seoDescription:'Learn a practical approach to creating a flexible monthly budget around essential expenses, personal spending and changing priorities.',
    sections:[
      ['paragraph','A budget is a plan for how you want to use money. It should reflect your circumstances, including irregular income or expenses that change from month to month. There is no single budget percentage that fits everyone.'],
      ['heading','Start with essentials'],
      ['paragraph','List the recurring costs that need attention first, such as rent, utilities, food and transport. Include commitments that are due during your planning period, and avoid counting the same amount twice.'],
      ['heading','Create room for the rest'],
      ['paragraph','Divide the remaining amount between priorities that matter to you. Set realistic category limits instead of aiming for a perfect plan on the first attempt. If the numbers do not balance, review the items that are flexible before making commitments.'],
      ['heading','Use progress, not perfection'],
      ['paragraph','During the month, compare what you spent with what you planned. A category that runs over can be a sign to adjust the plan or move money from another flexible category. It is useful information, not a personal failure.'],
      ['heading','Review at the next payday'],
      ['paragraph','Notice what was predictable, what surprised you and what you would change. Keep the categories and habits that worked. Update the budget as your situation changes. That is how a useful plan becomes part of everyday life.'],
    ]
  },
  {
    "title": "How to choose an expense tracker app in India",
    "slug": "choose-expense-tracker-app-india",
    "categorySlug": "money-management",
    "excerpt": "A practical checklist for choosing an expense tracker that fits cash, UPI, cards and everyday rupee spending.",
    "seoTitle": "How to Choose an Expense Tracker App in India | Paisaro",
    "seoDescription": "Compare expense trackers by ease of use, categories, privacy, exports and everyday Indian payment habits before choosing one.",
    "sections": [
      [
        "paragraph",
        "An expense tracker helps you record what you spend, group transactions into categories and understand where your money goes. In India, everyday spending may involve cash, UPI, cards and bank transfers. The right tool is the one you can keep using consistently, rather than the one with the most features."
      ],
      [
        "heading",
        "Five questions to ask before choosing an app"
      ],
      [
        "bullets",
        "Can I record both digital and cash expenses without unnecessary steps?\nCan I adjust categories to fit my own spending?\nCan I see how much I have spent against a planned budget?\nDoes the provider explain how it handles personal data and account deletion?\nCan I correct an entry or export my data if I need to move to another tool?"
      ],
      [
        "heading",
        "Try a realistic seven-day test"
      ],
      [
        "paragraph",
        "Use a sample week: ₹600 for groceries, ₹180 for transport, ₹120 for chai and snacks, ₹299 for a subscription and ₹250 for other purchases. The total is ₹1,449. Check whether the tool makes it easy to understand that amount and change a wrongly categorised entry. If you use actual transactions, avoid sharing passwords, UPI PINs or full account details."
      ],
      [
        "heading",
        "Where Paisaro fits"
      ],
      [
        "paragraph",
        "Paisaro is being developed as an India-first personal money management app focused on expenses, budgets and everyday spending decisions. It is currently in pre-launch development, not a published app available for download. You can explore the [Paisaro website](https://paisaro.co.in/) and decide whether its planned approach fits your needs."
      ]
    ]
  },
  {
    "title": "How to track UPI and cash expenses together",
    "slug": "track-upi-and-cash-expenses",
    "categorySlug": "money-habits",
    "excerpt": "Learn how to reconcile everyday UPI purchases, cash payments, refunds and transfers without counting the same expense twice.",
    "seoTitle": "How to Track UPI and Cash Expenses Together | Paisaro",
    "seoDescription": "A practical guide to recording UPI, cash and card expenses, distinguishing transfers from purchases and avoiding duplicate totals.",
    "sections": [
      [
        "paragraph",
        "Start with one record for each actual purchase, regardless of how you paid. A bank statement may show digital transactions, but cash purchases may need to be recorded manually. Keeping a consistent record can make a weekly or monthly review more useful."
      ],
      [
        "heading",
        "Separate spending from money movement"
      ],
      [
        "paragraph",
        "Suppose you withdraw ₹1,000 from your bank account and buy groceries with ₹350 in cash. The withdrawal moves money between your account and wallet; the ₹350 purchase is spending. Treating both as expenses would overstate what you spent. The same principle applies when transferring between your own accounts."
      ],
      [
        "heading",
        "A simple reconciliation example"
      ],
      [
        "bullets",
        "UPI groceries: ₹420\nCash transport: ₹80\nCard subscription: ₹199\nCash lunch: ₹150\nTransfer between own accounts: ₹500 (not a purchase)"
      ],
      [
        "paragraph",
        "The spending total is ₹849. If the ₹199 subscription is fully refunded, record the refund once and the net spending becomes ₹650. If a payment was attempted but later failed and the money returned, reconcile the final transaction status instead of counting both the attempt and the reversal as new spending."
      ],
      [
        "heading",
        "Make the habit manageable"
      ],
      [
        "paragraph",
        "Keep a short daily note of cash payments and review transaction history weekly. Use descriptions rather than sensitive identifiers. An expense tracker is not a payment service; you do not need to share your UPI PIN to organise your spending. Explore the [Paisaro blog](https://paisaro.co.in/blog) for more practical money-management ideas."
      ]
    ]
  },
  {
    "title": "Monthly budget example for a student in India",
    "slug": "student-monthly-budget-india",
    "categorySlug": "budgeting",
    "excerpt": "A worked example for a ₹10,000 monthly student allowance, with simple categories and a way to update the plan when costs change.",
    "seoTitle": "Monthly Budget Example for Students in India | Paisaro",
    "seoDescription": "See an illustrative ₹10,000 monthly student budget with essentials, flexible costs, a buffer and a simple weekly review.",
    "sections": [
      [
        "paragraph",
        "A student budget starts with the amount actually available for the month. Housing arrangements, family support, travel and course expenses differ widely, so a sample budget is only a starting point. Include fees and rent separately if they need to come from the same allowance."
      ],
      [
        "heading",
        "Example: ₹10,000 available after tuition and rent"
      ],
      [
        "bullets",
        "Food and groceries: ₹3,500\nTransport: ₹1,200\nPhone and internet: ₹500\nStudy materials: ₹800\nPersonal expenses and social plans: ₹2,000\nUnallocated buffer: ₹2,000"
      ],
      [
        "paragraph",
        "The six categories add up to ₹10,000. In this hypothetical example, tuition and rent are already covered. A student who pays rent from the same amount would need a different plan. If an extra ₹600 course expense arises, the buffer would fall to ₹1,400, assuming the other categories stay unchanged."
      ],
      [
        "heading",
        "Review the plan once a week"
      ],
      [
        "paragraph",
        "Write down actual spending by category and compare it with what was planned. If the costs are higher than expected, update the remaining plan before taking on new commitments. A budget can be changed as circumstances change; it is not a test of personal discipline."
      ],
      [
        "heading",
        "Use the budget to decide what is available today"
      ],
      [
        "paragraph",
        "After accounting for remaining essentials and planned commitments, compare what is left with the number of days until your next allowance. The [Paisaro safe-to-spend calculator](https://paisaro.co.in/#safe-to-spend) provides an illustrative way to do that calculation without connecting to a bank account."
      ]
    ]
  },
  {
    "title": "How to review your monthly expenses by category",
    "slug": "monthly-expense-review-by-category",
    "categorySlug": "money-habits",
    "excerpt": "A practical monthly review template for spotting patterns in everyday spending and preparing the next month’s budget.",
    "seoTitle": "How to Review Monthly Expenses by Category | Paisaro",
    "seoDescription": "Learn to review a month of expenses by category, separate recurring costs from one-off purchases and plan using a worked example.",
    "sections": [
      [
        "paragraph",
        "A monthly expense review is a way to understand where your money went, not a scorecard. Instead of looking only at the final bank balance, group spending into meaningful categories and compare the results with your own plans. Use the same period for each category."
      ],
      [
        "heading",
        "Example spending review"
      ],
      [
        "bullets",
        "Rent and utilities: ₹11,000\nGroceries and meals: ₹5,200\nTransport: ₹2,100\nSubscriptions: ₹600\nPersonal purchases: ₹2,400\nOne-off household repair: ₹1,700"
      ],
      [
        "paragraph",
        "The total is ₹23,000. The repair is a one-time expense in this example, while rent and some subscriptions are recurring. Keeping them distinct helps explain why a month may be unusual. A large category is not automatically a problem: its importance depends on the circumstances and obligations behind it."
      ],
      [
        "heading",
        "Three questions for the end of each month"
      ],
      [
        "bullets",
        "Which costs are likely to repeat next month?\nWhich expenses were unexpected, and what can I plan for next time?\nAre there flexible purchases I would choose differently now?"
      ],
      [
        "heading",
        "Turn the review into a next-month plan"
      ],
      [
        "paragraph",
        "Carry forward the recurring essentials and allow room for variable expenses. Avoid counting transfers between your own accounts as purchases. If expenses exceed income, note the shortfall rather than inventing savings. The [Paisaro blog](https://paisaro.co.in/blog) includes more guidance on making everyday money management easier."
      ]
    ]
  }
];
export function starterArticleValues(article:Article){
  return {title:article.title,slug:article.slug,authorName:'Paisaro',excerpt:article.excerpt,
    seoTitle:article.seoTitle,seoDescription:article.seoDescription,
    content:encodeRich(article.sections.map(([kind,text],i)=>({id:article.slug+'-'+i,kind,text})))};
}
