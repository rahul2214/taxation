import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const irsLevyWageGarnishmentPost: BlogPost = {
  id: "89",
  slug: "us-irs-levy-wage-garnishment",
  title: "IRS Levy and Wage Garnishment: How to Stop It",
  excerpt: "An IRS levy can take part of every paycheck or empty a bank account. When the IRS can levy, the notices that must come first, your 30-day hearing right, how wage and bank levies work, and the ways to get one released.",
  category: "IRS Updates",
  tags: ["IRS Levy", "Wage Garnishment", "Bank Levy", "Collection Due Process", "IRS Collections", "Levy Release"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-cp501-cp503-cp504",
    "us-irs-payment-plan",
    "us-offer-in-compromise",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "IRS Levy and Wage Garnishment: How to Stop It",
    metaDescription: "How IRS levies and wage garnishment work: the final notice and 30-day hearing right, wage and bank levies, and how to get a levy released.",
    keywords: [
      "irs wage garnishment",
      "irs levy",
      "how to stop irs levy",
      "irs bank levy",
      "final notice of intent to levy",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "A levy is the IRS legally seizing property to pay a tax debt: wages, bank accounts, receivables, retirement funds or federal payments such as Social Security.",
    "Before most levies, the IRS must send a final notice of intent to levy and notice of your right to a hearing, at least 30 days in advance.",
    "Requesting a Collection Due Process hearing within those 30 days generally pauses the levy while your case is reviewed.",
    "A levy can be released by paying, setting up a payment plan, showing economic hardship, or an accepted offer in compromise.",
  ],
  sources: [
    { label: "IRS: What is a levy?", url: "https://www.irs.gov/businesses/small-businesses-self-employed/what-is-a-levy" },
    { label: "IRS: How do I get a levy released?", url: "https://www.irs.gov/businesses/small-businesses-self-employed/how-do-i-get-a-levy-released" },
    { label: "IRS: Collection due process (CDP) FAQs", url: "https://www.irs.gov/appeals/collection-due-process-cdp-faqs" },
    { label: "Taxpayer Advocate Service", url: "https://www.taxpayeradvocate.irs.gov/" },
  ],
  content: {
    introduction: "A levy is the IRS's most forceful collection tool. Unlike a lien, which is a claim against your property, a levy actually takes it: a slice of every paycheck, the balance in your bank account, payments owed to your business. Levies don't come out of nowhere, though. The IRS has to send specific notices first, and you have rights at each stage. Even after a levy starts, it can usually be released once you make an arrangement.",
    sections: [
      {
        heading: "How you get to a levy",
        body: [
          "The IRS assesses the tax and sends a bill, such as a [CP14](/blogs/us-cp14-notice-balance-due). If it isn't paid, reminders follow: CP501, CP503, then CP504, which warns that the IRS may levy state tax refunds and other property. Our guide to [CP501, CP503 and CP504](/blogs/us-cp501-cp503-cp504) explains each.",
          "Before levying most other property, the IRS must send a Final Notice of Intent to Levy and Notice of Your Right to a Hearing (Letter 1058 or LT11) at least 30 days in advance, by certified or registered mail or in person.",
          "Exceptions: the IRS can levy state tax refunds without the hearing notice first (you get the hearing right afterward), and in jeopardy situations it can act immediately.",
        ],
      },
      {
        heading: "Your 30-day hearing right",
        body: [
          "Within 30 days of the final notice, you can request a Collection Due Process (CDP) hearing with the IRS Independent Office of Appeals using Form 12153. While the request is pending, the IRS generally can't levy for those periods, and the time limit for collection is suspended.",
          "At the hearing you can propose alternatives, such as a payment plan, offer in compromise or currently-not-collectible status, ask for penalty relief, and in some cases dispute the tax itself. If you disagree with Appeals' decision, you can petition the Tax Court.",
          "Missed the 30 days? You can request an equivalent hearing within one year, which gives a similar review but no automatic stop to collection and no Tax Court review.",
        ],
        tip: "Even if you can't pay anything, request the hearing within 30 days. It's the single most effective way to stop a levy before it starts and get a neutral review of your options.",
      },
      {
        heading: "How wage and bank levies work",
        body: [
          "Wage levy (garnishment): your employer receives a notice and must send the IRS a portion of each paycheck until the debt is paid or the levy is released. Part of your pay is exempt, based on your standard deduction and number of dependents; the IRS provides the table in Publication 1494. The rest goes to the IRS, which often leaves far less take-home pay than a court garnishment would.",
          "Bank levy: the bank freezes the funds in your account up to the amount owed on the day it receives the levy, holds them for 21 days to allow time to resolve errors, then sends them to the IRS. Deposits made after that day aren't covered unless the IRS issues another levy.",
          "Other levies: amounts owed to you by customers (accounts receivable), retirement accounts in some cases, and up to 15% of Social Security and certain other federal payments through the Federal Payment Levy Program.",
        ],
      },
      {
        heading: "Getting a levy released",
        body: [
          "The IRS must release a levy if you pay the balance, the collection period expires, releasing it will help you pay, you enter into an installment agreement (unless the terms say otherwise), or the levy is creating an economic hardship, meaning you can't meet basic living expenses.",
          "Practical routes: set up an [IRS payment plan](/blogs/us-irs-payment-plan); provide financial information to show hardship and request currently-not-collectible status; or submit an [offer in compromise](/blogs/us-offer-in-compromise) if you can never pay in full. Call the number on the levy notice and act quickly; a bank levy has only the 21-day holding window.",
          "If a levy is causing immediate hardship and the IRS isn't responding, the Taxpayer Advocate Service can help.",
        ],
      },
      {
        heading: "Preventing the next one",
        body: [
          "Stay current on all new returns and payments. Collection alternatives are only available to people who are filing and paying current-year taxes. If you've fallen behind on returns, see our guide to [unfiled tax returns](/blogs/us-unfiled-tax-returns).",
        ],
      },
    ],
    faq: [
      {
        question: "How do I stop an IRS wage garnishment?",
        answer: "Contact the IRS to set up a payment plan, show economic hardship, or submit an offer in compromise. The IRS must release a levy that's causing economic hardship or once an installment agreement is in place, in most cases.",
      },
      {
        question: "How much of my paycheck can the IRS take?",
        answer: "Everything above an exempt amount based on your standard deduction and number of dependents, as set out in IRS Publication 1494.",
      },
      {
        question: "Does the IRS have to warn me before a levy?",
        answer: "For most levies, yes: a Final Notice of Intent to Levy and Notice of Your Right to a Hearing at least 30 days before. State refund levies and jeopardy cases are exceptions.",
      },
      {
        question: "How long does a bank hold funds after an IRS levy?",
        answer: "21 days, before sending them to the IRS. Contact the IRS immediately to try to resolve it within that window.",
      },
    ],
  },
};
