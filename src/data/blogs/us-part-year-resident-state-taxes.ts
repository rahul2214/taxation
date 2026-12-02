import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const partYearResidentStateTaxesPost: BlogPost = {
  id: "96",
  slug: "us-part-year-resident-state-taxes",
  title: "Moved States Last Year? How Part-Year Resident Tax Returns Work",
  excerpt: "Moving to a new state usually means filing two part-year resident returns. How states split your income, what happens to wages, bonuses, investment income and remote work, how to avoid double tax, and the records that prove when you moved.",
  category: "State Taxes",
  tags: ["Part-Year Resident", "State Taxes", "Moving", "Domicile", "State Tax Return", "Remote Work"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-state-income-tax-guide",
    "remote-work-state-taxes-multi-state-guide",
    "us-states-with-no-income-tax",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Moved States? How Part-Year Resident Tax Returns Work",
    metaDescription: "Moved to a new state? How part-year resident returns split wages, bonuses and investment income, how to avoid double tax, and how to prove your move date.",
    keywords: [
      "part year resident tax return",
      "moved states taxes",
      "filing taxes in two states",
      "change of domicile taxes",
      "part year resident income allocation",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "If you moved between states with income tax, you usually file a part-year resident return in each, reporting income earned while a resident of that state (plus any income sourced to it while a nonresident).",
    "Wages are generally allocated by where and when you earned them; investment income by where you lived when you received it.",
    "Many states tax a part-year resident's share of income at the rate that would apply to total income, so the tax isn't just a pro-rata share.",
    "Document the move date carefully: states, especially high-tax ones, scrutinize claims that you left.",
  ],
  sources: [
    { label: "California FTB: Part-year residents and nonresidents", url: "https://www.ftb.ca.gov/file/personal/residency-status/part-year-residents-nonresidents.html" },
    { label: "New York DTF: Nonresidents and part-year residents", url: "https://www.tax.ny.gov/pit/file/nonresident_faqs.htm" },
    { label: "Federation of Tax Administrators: State tax agency links", url: "https://www.taxadmin.org/state-tax-agencies" },
  ],
  content: {
    introduction: "A move to a new state is exciting until tax season, when you find you may need to file in both. Each state wants its share of the income you earned while you lived there, and each has its own forms and allocation rules. Done carefully, the two returns together tax each dollar once. Done carelessly, it's easy to pay twice, or to under-report and get a letter from your old state years later.",
    sections: [
      {
        heading: "Who files a part-year resident return",
        body: [
          "If you changed your permanent home (domicile) from one state to another during the year, you're a part-year resident of each, assuming both have an income tax. You file a part-year resident return in your old state for the period before the move and in your new state for the period after.",
          "If one of the states has no income tax, there's no return there. Moving from California to Texas, for example, means only a California part-year return. See our list of [states with no income tax](/blogs/us-states-with-no-income-tax).",
          "Temporary assignments, such as a six-month project elsewhere, usually don't change your residency, but they can create nonresident filing obligations in the other state. Our [state income tax guide](/blogs/us-state-income-tax-guide) covers residency and nonresident rules.",
        ],
      },
      {
        heading: "How income is split",
        body: [
          "Wages: generally allocated to the state where you lived when you earned them, and also to any state where you physically worked. Payroll may not have split withholding correctly, so check your final pay stubs, not only the W-2's state boxes.",
          "Bonuses and deferred pay: often allocated based on where the work that earned them was performed, so a bonus paid in July for the previous year's work may be partly taxable by your old state. Stock option and RSU income is commonly allocated by workdays in each state between grant and vesting.",
          "Investment income (interest, dividends, capital gains): generally taxed by the state where you lived when you received it, except gains from real estate, which are sourced to the state where the property is.",
          "Self-employment income: allocated by where the work was done and the business operated.",
          "Retirement distributions: generally taxed by your state of residence at the time of the distribution; federal law prohibits states from taxing most retirement income of nonresidents.",
        ],
        tip: "Mark your move date and keep a simple record of where you worked before and after it, including remote days and business trips. You'll need it for the allocation, and you'll want it if your old state asks questions.",
      },
      {
        heading: "How the tax is calculated",
        body: [
          "Many states calculate tax as if you were a full-year resident on all your income, then multiply by the fraction of income sourced to the state. That means the state's income share is taxed at the rate that applies to your total income. California and New York both use versions of this method.",
          "Others start from only the income earned during residency. The return instructions will say which applies.",
          "Credits for taxes paid to other states prevent double taxation when two states tax the same income, for example, a bonus taxable in your old state that your new state also counts while you're a resident. The credit is usually claimed by the state of residence at the time.",
        ],
      },
      {
        heading: "Remote work complications",
        body: [
          "If you kept working for the same employer after moving, your wages after the move are generally taxable in your new state. A few states, such as New York, apply a convenience-of-the-employer rule that can tax remote wages earned outside the state for an in-state employer if you work remotely by choice. Our [remote work state tax guide](/blogs/remote-work-state-taxes-multi-state-guide) covers these rules.",
          "Make sure your employer updates your work location and withholding promptly; otherwise you'll be filing to recover tax withheld for the wrong state.",
        ],
      },
      {
        heading: "Proving you moved",
        body: [
          "High-tax states, including California and New York, audit residency changes, especially when someone with significant income moves to a low-tax state. They look at where your home is, where your family lives, where you spend your time, and where your doctors, clubs, bank accounts and belongings are.",
          "Strengthen your position by selling or leasing your old home or clearly converting it to a secondary residence, getting a new driver's license and voter registration, moving your vehicle registration, changing your address everywhere, and tracking days spent in each state. New York's 184-day statutory residency rule can make you a resident for the full year if you keep a home there.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I file two state tax returns if I moved?",
        answer: "Usually yes, if both states have an income tax: a part-year resident return in your old state and one in your new state.",
      },
      {
        question: "How is income split between states when you move?",
        answer: "Wages are generally allocated by where and when you earned them, investment income by where you lived when you received it, and real estate gains by where the property is located.",
      },
      {
        question: "Will I be taxed twice when I move states?",
        answer: "You shouldn't be. When two states tax the same income, your state of residence usually gives a credit for tax paid to the other state.",
      },
      {
        question: "How do I prove I moved for state tax purposes?",
        answer: "Change your driver's license, voter registration and vehicle registration, move your home and belongings, update your address everywhere, and track days spent in each state.",
      },
    ],
  },
};
