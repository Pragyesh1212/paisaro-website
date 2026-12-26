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
  }
];
export function starterArticleValues(article:Article){
  return {title:article.title,slug:article.slug,authorName:'Paisaro',excerpt:article.excerpt,
    seoTitle:article.seoTitle,seoDescription:article.seoDescription,
    content:encodeRich(article.sections.map(([kind,text],i)=>({id:article.slug+'-'+i,kind,text})))};
}
