import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const offerInCompromisePost: BlogPost = {
  id: "90",
  slug: "us-offer-in-compromise",
  title: "Offer in Compromise: Can You Settle Your Tax Debt with the IRS?",
  excerpt: "An offer in compromise lets some taxpayers settle IRS debt for less than they owe, but only if the IRS agrees it can't collect more. How the IRS calculates an acceptable offer, the $205 fee and payment options, the low-income waiver, and the conditions afterward.",
  category: "IRS Updates",
  tags: ["Offer in Compromise", "Tax Debt", "Form 656", "IRS Settlement", "Reasonable Collection Potential", "IRS Collections"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-irs-payment-plan",
    "us-irs-levy-wage-garnishment",
    "us-federal-tax-lien",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "Offer in Compromise: Can You Settle Your IRS Tax Debt?",
    metaDescription: "How an IRS offer in compromise works: reasonable collection potential, the $205 fee and 20% lump-sum payment, the low-income waiver and the 5-year rule.",
    keywords: [
      "offer in compromise",
      "irs offer in compromise",
      "settle tax debt with irs",
      "form 656",
      "offer in compromise requirements",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "The IRS accepts an offer only when it believes the amount offered is the most it can reasonably collect, usually based on your assets and future disposable income.",
    "Applying costs a $205 fee plus an initial payment (20% of a lump-sum offer, or the first monthly payment), unless you qualify for the low-income certification.",
    "You must be current on all required returns and estimated payments to apply.",
    "If accepted, you must file and pay on time for five years, and the IRS keeps refunds for the year the offer is accepted and earlier years.",
  ],
  sources: [
    { label: "IRS: Offer in compromise", url: "https://www.irs.gov/payments/offer-in-compromise" },
    { label: "IRS: Topic no. 204, Offers in compromise", url: "https://www.irs.gov/taxtopics/tc204" },
    { label: "IRS: Form 656 (April 2026)", url: "https://www.irs.gov/pub/irs-pdf/f656.pdf" },
    { label: "Taxpayer Advocate Service: Offer in compromise", url: "https://www.taxpayeradvocate.irs.gov/get-help/paying-taxes/offer-in-compromise/" },
  ],
  content: {
    introduction: "Advertisements promise to settle IRS debt for \"pennies on the dollar.\" The offer in compromise is real, but it isn't a discount program. The IRS accepts an offer when it concludes that the amount offered is about as much as it could ever collect from you. For people with few assets and limited income, that can mean a substantial reduction. For people who could pay over time, a payment plan is usually the realistic outcome.",
    sections: [
      {
        heading: "The three grounds for an offer",
        body: [
          "Doubt as to collectibility: the most common. Your assets and income are less than the full amount owed. The IRS compares the offer with your reasonable collection potential.",
          "Doubt as to liability: you dispute that the tax is correct. These use a separate form (Form 656-L) and no application fee.",
          "Effective tax administration: you could technically pay in full, but doing so would create economic hardship or be unfair given exceptional circumstances, such as serious illness.",
        ],
      },
      {
        heading: "How the IRS calculates an acceptable offer",
        body: [
          "Reasonable collection potential is roughly: the net realizable equity in your assets (what they'd sell for, usually discounted, minus loans against them) plus your future remaining income, meaning monthly income minus allowable living expenses under IRS standards, multiplied by 12 months for a lump-sum offer or 24 months for a periodic payment offer.",
          "Allowable expenses use national and local standards for housing, transportation, food and other necessities, not necessarily what you actually spend. Some assets, such as part of retirement accounts or necessary tools of a trade, may be treated differently.",
          "The IRS's free Offer in Compromise Pre-Qualifier tool gives a rough idea of whether an offer is likely to be considered and at what amount.",
        ],
      },
      {
        heading: "Costs and payment options",
        body: [
          "Application fee: $205, generally non-refundable.",
          "Lump-sum offer: pay 20% of the offer amount with the application, and the rest in five or fewer payments within five months of acceptance.",
          "Periodic payment offer: make the first proposed payment with the application, keep paying monthly while the IRS reviews it, and pay the balance within 6 to 24 months.",
          "Low-income certification: individuals whose adjusted gross income or household income is at or below 250% of the federal poverty guidelines for their family size don't pay the fee or the initial payment, and don't make monthly payments during review.",
          "Payments made with the offer are applied to your balance even if the offer is rejected.",
        ],
        tip: "Before paying anyone to file an offer for you, run the IRS Pre-Qualifier yourself. The IRS included aggressive \"offer in compromise mills\" on its 2026 Dirty Dozen list of tax scams; a legitimate adviser will tell you plainly if a payment plan is the more realistic route.",
      },
      {
        heading: "Eligibility and the application",
        body: [
          "You must have filed all required tax returns, made required estimated payments for the current year, and (for business owners with employees) made current-quarter payroll deposits. You can't be in an open bankruptcy.",
          "The package: Form 656 (separate forms for individual and business debts), Form 433-A (OIC) for individuals or 433-B (OIC) for businesses, with supporting documents (pay stubs, bank statements, loan balances, expenses), plus the fee and payment. Individuals can also submit through their IRS online account.",
          "Review takes many months. While it's pending, the IRS generally won't levy, but interest continues, a federal tax lien may be filed, and the collection statute is extended. If the IRS doesn't decide within two years, the offer is treated as accepted.",
        ],
      },
      {
        heading: "If it's accepted, or not",
        body: [
          "Accepted offers come with conditions: you must file and pay all taxes on time for five years, and the IRS keeps any refund for the year of acceptance and earlier years. Breaking the terms can revive the full original debt. The IRS releases any [federal tax lien](/blogs/us-federal-tax-lien) once the offer is paid.",
          "If rejected, you can appeal within 30 days. Many taxpayers end up with an [installment agreement](/blogs/us-irs-payment-plan) or currently-not-collectible status instead, which also stop [levies](/blogs/us-irs-levy-wage-garnishment) while they're in place.",
        ],
      },
    ],
    faq: [
      {
        question: "Will the IRS accept my offer in compromise?",
        answer: "Only if the IRS concludes the amount offered is the most it can reasonably expect to collect, based on your asset equity and future disposable income. The IRS Pre-Qualifier tool gives an early indication.",
      },
      {
        question: "How much does an offer in compromise cost?",
        answer: "A $205 application fee plus an initial payment (20% of a lump-sum offer or the first monthly payment), unless you qualify for the low-income certification.",
      },
      {
        question: "What is the low-income certification?",
        answer: "Individuals with income at or below 250% of the federal poverty guidelines for their household size don't pay the application fee or initial payment.",
      },
      {
        question: "What happens after an offer is accepted?",
        answer: "You pay the agreed amount and must file and pay all taxes on time for five years. The IRS keeps refunds for the year of acceptance and earlier years.",
      },
    ],
  },
};
