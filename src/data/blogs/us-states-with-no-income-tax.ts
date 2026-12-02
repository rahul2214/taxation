import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const statesWithNoIncomeTaxPost: BlogPost = {
  id: "44",
  slug: "us-states-with-no-income-tax",
  title: "States With No Income Tax: What Moving Really Saves",
  excerpt: "Eight states have no individual income tax in 2026. Moving to one can save a lot, but other taxes, residency rules and income tied to your old state decide how much. What to check before you move to Florida, Texas or another no-tax state.",
  category: "State Taxes",
  tags: ["No Income Tax States", "Moving to Florida", "Texas Taxes", "State Residency", "Domicile", "Relocation"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-state-income-tax-guide",
    "us-california-income-tax",
    "us-new-york-income-tax",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "States With No Income Tax (2026): What Moving Saves",
    metaDescription: "The 8 states with no income tax in 2026, what moving to Florida, Texas or Nevada really saves, other taxes to compare and how to leave cleanly.",
    keywords: [
      "states with no income tax",
      "no income tax states list",
      "moving to florida taxes",
      "texas vs california taxes",
      "change domicile",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Eight states have no individual income tax in 2026: Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas and Wyoming.",
    "Washington has no tax on wages but does tax capital gains, so it's not tax-free for every investor.",
    "No-income-tax states often rely more on sales and property taxes, so compare your total tax bill, not just the income tax rate.",
    "Moving doesn't end your old state's claim until you change domicile convincingly, and some income stays taxable there.",
  ],
  sources: [
    { label: "Tax Foundation: State individual income tax rates and brackets, 2026", url: "https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/" },
    { label: "NY Department of Taxation and Finance: Residency FAQs", url: "https://www.tax.ny.gov/pit/file/nonresident-faqs.htm" },
    { label: "Franchise Tax Board: FTB Publication 1031, Guidelines for Determining Resident Status", url: "https://www.ftb.ca.gov/forms/misc/1031.html" },
  ],
  content: {
    introduction: "For someone earning a high income in California or New York, moving to a state with no income tax can save tens of thousands of dollars a year. That's why remote workers, retirees and business owners keep asking about it. But the saving depends on more than the headline rate, and high-tax states don't let residents go easily. Here's what to compare and what to do if you decide to move.",
    sections: [
      {
        heading: "The no-income-tax states in 2026",
        body: [
          "Eight states levy no individual income tax: Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas and Wyoming. New Hampshire joined the list after repealing its tax on interest and dividends from 2025, and Tennessee had already phased out its similar tax.",
          "Washington doesn't tax wages, but it does tax long-term capital gains above a large threshold, so a founder or investor selling assets may still owe Washington tax. For a full comparison of every state, see our [state income tax guide](/blogs/us-state-income-tax-guide).",
        ],
      },
      {
        heading: "What you could save",
        body: [
          "The saving is largest for people leaving the highest-tax states. California's top rate is 13.3% and New York's is 10.9%, with New York City adding its own tax. A household with $300,000 of income in either place can pay a five-figure state and city income tax bill that would disappear in a no-tax state.",
          "For lower and middle incomes, or people moving from states with low flat rates, the income tax saving is smaller and other costs can outweigh it.",
        ],
        tip: "Federal tax doesn't change when you move, and state income tax is only deductible federally within the SALT cap ($40,400 for 2026, less at higher incomes), so most of the state saving is a real saving.",
      },
      {
        heading: "The taxes that replace income tax",
        body: [
          "States without income tax raise money in other ways. Texas is known for high property taxes; Tennessee, Washington and others have some of the highest combined sales tax rates; Florida and Nevada rely heavily on sales and tourism taxes. Insurance costs, particularly home insurance in some coastal states, also vary widely. Businesses in Texas and Florida face their own entity-level taxes; see [Texas franchise tax and Florida corporate tax](/blogs/us-texas-franchise-florida-corporate-tax).",
          "Run your own numbers: estimate property tax on the home you'd buy, sales tax on your spending, vehicle fees and insurance, and compare them with the income tax you'd stop paying. For retirees, also compare how each state treats pensions and Social Security; see [how Social Security is taxed](/blogs/us-social-security-taxable).",
        ],
      },
      {
        heading: "Leaving your old state cleanly",
        body: [
          "Your old state can keep taxing you as a resident until you change your domicile, your permanent home. High-tax states, especially California and New York, look closely at people who claim to have left. See [California's residency rules](/blogs/us-california-income-tax) and [New York's 184-day rule](/blogs/us-new-york-income-tax).",
          "Make the move real and documented: establish a home in the new state, move your family and important belongings, change your driver's license, vehicle and voter registration, file a declaration of domicile where available (Florida has one), move doctors and memberships, and keep a day-by-day record of where you are. Keeping a home in the old state makes residency audits much harder to win.",
        ],
      },
      {
        heading: "Income your old state can still tax",
        body: [
          "Moving doesn't cut off income sourced to your old state. Rent from property there, income from a business operating there and wages for days worked there remain taxable as a nonresident. Stock options, RSUs and bonuses earned partly while you lived there can be partly taxable in the old state when they pay out.",
          "Remote workers face one more trap: a few states tax nonresidents working remotely for an employer based there. See [remote work and state taxes](/blogs/remote-work-state-taxes-multi-state-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "Which states have no income tax in 2026?",
        answer: "Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas and Wyoming. Washington has no tax on wages but taxes certain capital gains.",
      },
      {
        question: "Is it worth moving to a state with no income tax?",
        answer: "It depends on your income and spending. High earners leaving high-tax states often save a lot, but property tax, sales tax and insurance in the new state can offset part of the saving. Compare your total costs.",
      },
      {
        question: "If I move to Florida, do I still owe tax to my old state?",
        answer: "You owe your old state tax as a part-year resident for the year you move, and as a nonresident afterwards on income sourced there, such as rent from property or wages for work done there. You need to change your domicile convincingly to stop being taxed as a resident.",
      },
      {
        question: "Does New Hampshire have an income tax?",
        answer: "No longer. New Hampshire repealed its tax on interest and dividends from 2025, so it has no individual income tax in 2026.",
      },
    ],
  },
};
