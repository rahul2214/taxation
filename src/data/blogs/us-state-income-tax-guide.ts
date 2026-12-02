import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const stateIncomeTaxGuidePost: BlogPost = {
  id: "17",
  slug: "us-state-income-tax-guide",
  title: "State Income Taxes: Which States Tax What (2026 Guide)",
  excerpt: "Eight states have no income tax, fifteen use a single flat rate and the rest tax income in brackets reaching 13.3% in California. How state income tax works in 2026, how residency is decided and what changes when you move or work across state lines.",
  category: "State Taxes",
  tags: ["State Income Tax", "No Income Tax States", "Flat Tax", "State Residency", "Multi-State Taxes", "2026 Taxes"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "remote-work-state-taxes-multi-state-guide",
    "us-individual-tax-return-guide",
    "us-no-tax-on-tips-overtime-senior-deduction",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "State Income Tax Rates 2026: Which States Tax What",
    metaDescription: "2026 state income tax guide: the 8 states with no income tax, 15 flat-tax states, the highest top rates, residency rules and credits for other states.",
    keywords: [
      "state income tax rates",
      "state tax brackets",
      "states with no income tax",
      "flat tax states",
      "state tax return",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Eight states have no individual income tax in 2026: Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas and Wyoming. Washington taxes only capital gains.",
    "Fifteen states tax wages at a single flat rate, from 2.5% in Arizona to 5.3% in Idaho.",
    "The highest top rates are California (13.3%), Hawaii (11%), New York (10.9%), and New Jersey and Washington, DC (10.75% each).",
    "Your home state taxes all of your income. Other states tax only the income earned there, and your home state usually gives a credit to prevent double tax.",
  ],
  sources: [
    { label: "Tax Foundation: State individual income tax rates and brackets, 2026", url: "https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/" },
  ],
  content: {
    introduction: "Your federal return is only half the picture. Most Americans also file a state return, and the rules vary far more from state to state than most people expect: what counts as income, which deductions exist, whether the new federal deductions carry over, and how residency is decided. This guide gives the 2026 landscape and the rules that matter when you move or work across state lines. Always confirm rates and forms on your state revenue department's website before you file.",
    sections: [
      {
        heading: "States with no income tax",
        body: [
          "Eight states levy no individual income tax in 2026: Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas and Wyoming. New Hampshire joined the list after repealing its tax on interest and dividends from 2025.",
          "Washington has no tax on wages but taxes capital gains above a large threshold, so it is not quite a no-tax state for investors. No-tax states make up for the lost revenue in other ways, often higher sales or property taxes, so moving doesn't always cut your total tax bill. See [what moving to a no-tax state really saves](/blogs/us-states-with-no-income-tax).",
        ],
      },
      {
        heading: "Flat-tax states",
        body: [
          "Fifteen states apply one rate to all taxable income. According to the Tax Foundation's 2026 table, they include Arizona (2.5%), Ohio (2.75%), Indiana (2.95%), Louisiana (3%), Pennsylvania (3.07%), Kentucky (3.5%), Iowa (3.8%), North Carolina (3.99%), Mississippi (4%), Michigan (4.25%), Colorado (4.4%), Utah (4.5%), Illinois (4.95%) and Idaho (5.3%), plus Georgia, which is cutting its rate in steps.",
          "Several of these rates fell for 2026, and more cuts are scheduled: Kentucky dropped from 4% to 3.5%, Mississippi from 4.4% to 4%, and Indiana from 3% to 2.95%, with a further cut to 2.9% planned for 2027.",
        ],
        tip: "A flat rate doesn't mean a simple return. Some flat-tax states, such as Pennsylvania, have their own definitions of income and few deductions, and local income taxes can apply on top.",
      },
      {
        heading: "Graduated states and the highest rates",
        body: [
          "The remaining states tax income in brackets, like the federal system. The highest top marginal rates in 2026 are [California](/blogs/us-california-income-tax) at 13.3%, Hawaii at 11%, [New York](/blogs/us-new-york-income-tax) at 10.9%, and New Jersey and the District of Columbia at 10.75%. California also charges a 1.1% payroll tax on wages for state disability insurance.",
          "Some cities and counties add their own income tax: New York City, many cities in Ohio, Pennsylvania and Michigan, and counties in Maryland and Indiana, among others. These are often withheld by employers but can need a separate return.",
        ],
      },
      {
        heading: "Residency: which state can tax you",
        body: [
          "Your state of residence can tax all of your income, wherever you earn it. A state where you are not resident can tax only income from sources in that state, such as wages for work done there, rent from property there, or business income earned there.",
          "Residency is usually based on domicile: your permanent home, the place you intend to return to. Many states also treat you as a statutory resident if you keep a home there and spend more than a set number of days there (often 183) during the year, even if your domicile is elsewhere. Moving out of a high-tax state means showing a real change: new home, driver's license, voter registration, doctors and where your family and belongings are.",
          "If you moved during 2026, you usually file a part-year resident return in each state, splitting income by the date you moved. Our [part-year resident guide](/blogs/us-part-year-resident-state-taxes) explains how income is split, and our [remote work and multi-state tax guide](/blogs/remote-work-state-taxes-multi-state-guide) covers working across state lines.",
        ],
      },
      {
        heading: "Avoiding double tax",
        body: [
          "When two states tax the same income, your home state usually gives you a credit for tax paid to the other state. Neighboring states sometimes have reciprocity agreements, so that commuters pay tax only to their home state and file a form with their employer to stop withholding in the work state.",
          "The main trap is a convenience-of-the-employer rule. A few states, including New York, can tax remote work done for an employer based there unless the work outside the state is required by the employer, so a remote worker in another state can end up paying New York tax on the same wages.",
        ],
      },
      {
        heading: "Federal changes and state returns",
        body: [
          "Most states start their calculation from federal adjusted gross income or federal taxable income, but they decide for themselves whether to follow each federal change. The Tax Foundation notes that some states still conform to the pre-2025 federal standard deduction amounts, and states differ on whether they follow the new federal deductions for tips, overtime, seniors and car loan interest. See [who qualifies for those deductions](/blogs/us-no-tax-on-tips-overtime-senior-deduction) at the federal level, then check your state's instructions for 2026.",
          "Most state returns are due on the federal deadline, April 15, 2027, but not all. A few states use later dates, and extension rules vary, so check your state's calendar along with the federal one in our [Form 1040 filing guide](/blogs/us-individual-tax-return-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "Which states have no income tax in 2026?",
        answer: "Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas and Wyoming. Washington has no tax on wages but does tax capital gains.",
      },
      {
        question: "Which state has the highest income tax rate?",
        answer: "California, with a top marginal rate of 13.3% in 2026, followed by Hawaii (11%), New York (10.9%), and New Jersey and Washington, DC (10.75%).",
      },
      {
        question: "Do I pay state tax where I live or where I work?",
        answer: "Usually both can tax you: your home state on all your income and the work state on income earned there. Your home state normally gives a credit for tax paid to the work state, and some neighboring states have reciprocity agreements.",
      },
      {
        question: "Do states follow the federal no tax on tips and overtime deductions?",
        answer: "Not automatically. Each state decides whether to adopt federal changes, so some do and some don't. Check your state revenue department's 2026 instructions.",
      },
    ],
  },
};
