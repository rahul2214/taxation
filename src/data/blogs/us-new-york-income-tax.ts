import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const newYorkIncomeTaxPost: BlogPost = {
  id: "35",
  slug: "us-new-york-income-tax",
  title: "New York State and City Income Tax for Residents and Commuters",
  excerpt: "New York State taxes income at rates up to 10.9%, and New York City adds its own tax for residents. Who counts as a resident, how commuters and remote workers are taxed, the IT-201 and IT-203 returns, and residency audits.",
  category: "State Taxes",
  tags: ["New York Income Tax", "NYC Income Tax", "IT-203", "Statutory Resident", "Convenience of the Employer", "Residency Audit"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "remote-work-state-taxes-multi-state-guide",
    "us-state-income-tax-guide",
    "us-california-income-tax",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "New York State & NYC Income Tax: Residents & Commuters",
    metaDescription: "New York State and City income tax: rates, statutory residency (184 days), IT-201 vs IT-203, the remote-work rule and residency audits.",
    keywords: [
      "new york state income tax",
      "nyc income tax",
      "ny nonresident return it-203",
      "new york residency audit",
      "new york statutory resident",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "New York State taxes income at graduated rates up to 10.9%. New York City residents pay an additional city income tax.",
    "You're a New York resident if New York is your domicile, or if you keep a permanent place of abode there for substantially all of the year and spend 184 days or more in the state.",
    "Nonresidents who work for a New York employer from home elsewhere generally still owe New York tax on those days, unless the employer set up a bona fide office there.",
    "Residents file Form IT-201; nonresidents and part-year residents file Form IT-203.",
  ],
  sources: [
    { label: "NY Department of Taxation and Finance: Filing requirements, residency and telecommuting FAQs", url: "https://www.tax.ny.gov/pit/file/nonresident-faqs.htm" },
    { label: "Tax Foundation: State individual income tax rates and brackets, 2026", url: "https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/" },
    { label: "NY Department of Taxation and Finance: Income tax forms", url: "https://www.tax.ny.gov/forms/income_cur_forms.htm" },
  ],
  content: {
    introduction: "New York taxes income at the state level and, for New York City residents, at the city level too, which makes it one of the highest-tax places to live in the US. Its rules for who is a resident, and for commuters and remote workers who live elsewhere, are among the strictest of any state. Here's how it works for 2026.",
    sections: [
      {
        heading: "State and city tax rates",
        body: [
          "New York State taxes income at graduated rates. The top rate is 10.9%, the third-highest in the country after California and Hawaii, and applies to very high incomes. Most middle-income taxpayers pay a top rate in the 5% to 7% range.",
          "New York City residents also pay city income tax at graduated rates of roughly 3% to 3.9%. Yonkers has its own resident surcharge and nonresident earnings tax. The city tax applies to city residents only; people who live outside the city and commute in don't pay New York City income tax.",
        ],
      },
      {
        heading: "Who is a New York resident",
        body: [
          "You are a New York State resident for tax if your domicile (your permanent, primary home) is in New York, or if you are a statutory resident: you maintain a permanent place of abode in New York for substantially all of the year and spend 184 days or more in the state. Any part of a day in New York counts as a day.",
          "The statutory rule catches people who keep an apartment in New York but say their home is elsewhere. Someone domiciled in Florida who keeps a Manhattan apartment and spends 184 days in New York is taxed by New York on all of their income. New York City applies similar rules for city residency.",
        ],
        tip: "If you split time between New York and another state, keep proof of where you are every day: phone location history, credit card records, travel bookings and a calendar. In a residency audit, the burden is on you to prove you were not in New York.",
      },
      {
        heading: "Commuters and remote workers",
        body: [
          "Nonresidents pay New York tax on New York-source income, mainly wages for work done in New York, and file Form IT-203. If you live in New Jersey or Connecticut and work in Manhattan, you file a New York nonresident return and claim a credit on your home state return for the New York tax.",
          "New York's telecommuting rule is the part that surprises people. If your primary office is in New York, days you work from home in another state generally still count as New York workdays, unless your employer has established a bona fide employer office at your home location. So a remote employee of a New York company can owe New York tax on most of their salary. See our [remote work and multi-state guide](/blogs/remote-work-state-taxes-multi-state-guide).",
        ],
      },
      {
        heading: "Moving in or out of New York",
        body: [
          "In the year you move, you file as a part-year resident on Form IT-203, paying New York tax on all income while a resident and on New York-source income afterwards. Income received after the move but earned or accrued while you were a resident, such as some deferred compensation, can still be taxable in New York.",
          "Leaving New York for a lower-tax state is a common trigger for a residency audit. The tax department looks at your home, time, business ties, the location of near-and-dear items and your family. Change as many ties as you can, and keep the evidence. Our [state income tax guide](/blogs/us-state-income-tax-guide) explains residency rules more broadly.",
        ],
      },
      {
        heading: "Returns, deadlines and business owners",
        body: [
          "Residents file Form IT-201 and nonresidents and part-year residents file Form IT-203, both due April 15, 2027 for 2026. A federal extension doesn't extend your New York return automatically: request an extension on Form IT-370 by April 15, with payment of the tax you expect to owe.",
          "Self-employed people with business income in the Metropolitan Commuter Transportation District may also owe the MCTMT. Partnerships and S corporations can elect New York's pass-through entity tax, which can help owners deduct state tax federally. Note that New York City doesn't recognize the federal S election for its own business taxes; see [S corp vs LLC](/blogs/llc-vs-scorp-tax-savings-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the New York State income tax rate?",
        answer: "New York uses graduated rates up to a top rate of 10.9% on very high incomes. New York City residents pay an additional city income tax of roughly 3% to 3.9%.",
      },
      {
        question: "Do I pay NYC income tax if I work in NYC but live in New Jersey?",
        answer: "No. New York City income tax applies to city residents only. You pay New York State tax as a nonresident on your New York wages and claim a credit on your New Jersey return.",
      },
      {
        question: "What is the 184-day rule in New York?",
        answer: "You're a New York statutory resident if you maintain a permanent place of abode in New York for substantially all of the year and spend 184 days or more in the state, even if your domicile is elsewhere.",
      },
      {
        question: "Do I owe New York tax if I work remotely for a New York company?",
        answer: "Often yes. If your primary office is in New York, days you telecommute from another state generally count as New York workdays unless your employer has set up a bona fide employer office at your location.",
      },
    ],
  },
};
