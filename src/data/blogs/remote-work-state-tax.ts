import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const remoteWorkStateTaxPost: BlogPost = {
  id: "6",
  slug: "remote-work-state-taxes-multi-state-guide",
  title: "Remote Work and State Taxes: Which State Gets Your Income Tax",
  excerpt: "If you work from home in one state for an employer in another, two states may claim your income. How residency and work location decide it, the convenience-of-the-employer rule, reciprocity agreements, credits for tax paid to another state and getting withholding right.",
  category: "State Taxes",
  tags: ["Remote Work", "State Taxes", "Convenience of the Employer", "Reciprocity", "State Withholding", "Multi-State"],
  author: POLARIS_TEAM_AUTHOR,
  date: "September 12, 2026",
  readTime: "8 min read",
  imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200&h=675",
  trending: false,
  views: 9400,
  relatedSlugs: [
    "us-new-york-income-tax",
    "us-state-income-tax-guide",
    "us-states-with-no-income-tax",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Remote Work State Taxes: Which State Taxes Your Income?",
    metaDescription: "Working remotely in another state? How residency and work location decide state tax, the convenience-of-the-employer rule, reciprocity and credits.",
    keywords: [
      "remote work state taxes",
      "convenience of the employer rule",
      "working remotely different state",
      "state withholding",
      "state tax reciprocity agreements",
      "non resident state tax return",
    ],
    publishedIso: "2026-09-12T13:15:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Your state of residence can tax all your income. Another state can generally tax only wages for work physically done there.",
    "A handful of states, including New York, Delaware, Nebraska and Alabama, can tax remote work done elsewhere for an employer based in the state, under a convenience-of-the-employer rule. New Jersey applies a matching rule against those states.",
    "Your home state usually gives a credit for tax paid to another state, but the convenience rule can leave you paying more than either state alone would charge.",
    "Reciprocity agreements between some neighboring states let commuters pay only their home state.",
  ],
  sources: [
    { label: "NY Department of Taxation and Finance: Filing requirements, residency and telecommuting FAQs", url: "https://www.tax.ny.gov/pit/file/nonresident-faqs.htm" },
    { label: "Hunton Andrews Kurth: New Jersey's convenience of the employer rule", url: "https://www.hunton.com/hunton-employment-labor-perspectives/end-of-year-consideration-withholding-requirements-under-new-jerseys-new-convenience-of-the-employer-rule" },
    { label: "Tax Foundation: State individual income tax rates and brackets, 2026", url: "https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/" },
  ],
  content: {
    introduction: "Remote and hybrid work separated where people live from where their employer is, but state tax rules mostly still assume the two are in the same place. If you live in one state and work for a company in another, you may need two state returns and you may, in some combinations, pay more tax than either state alone would charge. Here's how the rules fit together.",
    sections: [
      {
        heading: "The basic rule: residence and work location",
        body: [
          "Your state of residence (where you're domiciled, or a statutory resident) can tax all of your income, wherever you earn it. A state where you're not a resident can generally tax only income sourced there, which for wages means work you physically do in that state.",
          "So a fully remote employee who lives and works in Texas for a California company generally owes no California tax on those wages: the work is done in Texas, which has no income tax. A hybrid worker who spends some days in the employer's office state usually owes that state tax on the wages for those days.",
          "Statutory residency rules can also make you a resident of a second state, for example New York's rule for people who keep a home there and spend 184 days or more in the state. See [New York State and City income tax](/blogs/us-new-york-income-tax).",
        ],
      },
      {
        heading: "The convenience-of-the-employer rule",
        body: [
          "A few states change the basic rule for nonresidents who work from home. Under a convenience-of-the-employer rule, days you work remotely for an employer based in the state, for your own convenience rather than because the employer requires it, are treated as days worked in that state.",
          "New York is the best-known example: if your primary office is in New York, days you telecommute from another state generally count as New York workdays unless your employer has established a bona fide employer office at your home location. Delaware, Nebraska and Alabama have similar rules. New Jersey has adopted a rule that applies only against states that impose their own convenience rule on New Jersey residents.",
          "The rules change, so check the current position for your employer's state before relying on any list.",
        ],
        tip: "If you're a remote employee of a New York company living elsewhere, ask whether your employer can designate your home office as a bona fide employer office under New York's criteria. That can change where your wages are taxed.",
      },
      {
        heading: "Avoiding double tax",
        body: [
          "When two states tax the same wages, your home state normally gives a credit for income tax paid to the other state, up to the amount of its own tax on that income. You file a nonresident return in the work state first, then claim the credit on your resident return.",
          "Under a convenience rule, though, your home state may not accept that the income was earned in the other state, because you did the work at home. Then both states can tax the same wages, and the credit may not cover it. This is the costliest outcome, and worth planning around before you move or change employers.",
          "Reciprocity agreements solve the problem for some commuters: between certain neighboring states, residents of one state who work in the other pay tax only to their home state. Pennsylvania and New Jersey have one, for example. You usually give your employer an exemption form so the work state's tax isn't withheld.",
        ],
      },
      {
        heading: "Getting withholding right",
        body: [
          "Employers withhold state tax based on where they think you work. If you moved, went fully remote or changed your hybrid schedule, tell your employer and update your state withholding form. Wrong withholding doesn't change what you owe, but it can mean a large bill in one state and a slow refund from another.",
          "Your W-2 can show wages and withholding for more than one state. Check that the split matches where you actually worked, and keep a record of work days in each state, such as a calendar or travel log.",
        ],
      },
      {
        heading: "Digital nomads and frequent movers",
        body: [
          "Working from several states during the year doesn't make you resident in all of them, but it can create filing obligations in states where you work a meaningful number of days, and your domicile state still taxes everything. Keep a clear domicile and records of where you were each day.",
          "If a move is part of the plan, see [states with no income tax](/blogs/us-states-with-no-income-tax) and our [state income tax guide](/blogs/us-state-income-tax-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "Do I pay state tax where I live or where my employer is?",
        answer: "Usually where you live, plus the state where you physically work if it's different. Your employer's location matters mainly if that state has a convenience-of-the-employer rule, such as New York.",
      },
      {
        question: "What is the convenience of the employer rule?",
        answer: "A rule in a few states, including New York, Delaware, Nebraska and Alabama, that treats remote work done elsewhere for an in-state employer as work done in that state, unless the remote arrangement is for the employer's necessity.",
      },
      {
        question: "Can I be taxed by two states on the same income?",
        answer: "Normally your home state credits tax paid to the work state, which prevents double tax. Convenience-of-the-employer rules can break that, leaving you taxed twice on some wages.",
      },
      {
        question: "Which states have reciprocity agreements?",
        answer: "Several neighboring states have them, such as Pennsylvania and New Jersey. Under these agreements, commuters pay income tax only to their home state and file an exemption form with their employer.",
      },
    ],
  },
};
