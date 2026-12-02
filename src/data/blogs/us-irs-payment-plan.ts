import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const irsPaymentPlanPost: BlogPost = {
  id: "38",
  slug: "us-irs-payment-plan",
  title: "IRS Payment Plans: How to Set Up an Installment Agreement",
  excerpt: "Can't pay your tax bill in full? The IRS offers short-term plans of up to 180 days and monthly installment agreements of up to 72 months. Who qualifies online, the setup fees, what it costs in interest and penalties, and what to do if you can't afford either.",
  category: "IRS Updates",
  tags: ["IRS Payment Plan", "Installment Agreement", "Form 9465", "Tax Debt", "Back Taxes", "Offer in Compromise"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-irs-letter-guide",
    "us-cp2000-notice",
    "us-tax-extension-form-4868",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "IRS Payment Plans: How to Set Up an Installment Agreement",
    metaDescription: "IRS payment plans: short-term plans up to 180 days, installment agreements up to 72 months, online limits, setup fees, interest and other options.",
    keywords: [
      "irs payment plan",
      "installment agreement",
      "irs payment options",
      "form 9465",
      "pay irs in installments",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Short-term plan: up to 180 days to pay, for individuals owing less than $100,000. No setup fee.",
    "Long-term installment agreement: monthly payments, usually up to 72 months. Individuals can apply online if they owe $50,000 or less and have filed all required returns.",
    "Setup fees for long-term plans are lowest online with automatic bank withdrawals, and are waived for some low-income taxpayers.",
    "Interest and late-payment penalties continue until the balance is paid, so pay down as much as you can up front.",
  ],
  sources: [
    { label: "IRS: Payment plans (installment agreements)", url: "https://www.irs.gov/payments/payment-plans-installment-agreements" },
    { label: "IRS: Online Payment Agreement application", url: "https://www.irs.gov/Individuals/Online-Payment-Agreement-Application" },
    { label: "IRS: Taxpayers who need help paying their tax bill have options", url: "https://www.irs.gov/newsroom/taxpayers-who-need-help-paying-their-tax-bill-have-options" },
    { label: "IRS: About Form 9465", url: "https://www.irs.gov/forms-pubs/about-form-9465" },
  ],
  content: {
    introduction: "Owing more than you can pay is common, and the IRS has standard ways to handle it. Most individuals can set up a payment plan online in minutes, without talking to anyone. The worst options are ignoring the bill or not filing; both make the debt grow faster and can lead to wage or bank levies. Here is how the plans work.",
    sections: [
      {
        heading: "Short-term payment plan: up to 180 days",
        body: [
          "If you can pay the full balance within 180 days, a short-term plan is the simplest option. Individuals qualify online if they owe less than $100,000 in combined tax, penalties and interest. There's no setup fee, and you can pay in whatever amounts and on whatever dates you like within the period.",
          "Interest and the late-payment penalty keep accruing until the balance is paid, so the faster you pay, the less it costs.",
        ],
      },
      {
        heading: "Long-term plan: monthly installments",
        body: [
          "An installment agreement lets you pay monthly, typically over up to 72 months. Individuals can apply online if they owe $50,000 or less in combined tax, penalties and interest and have filed all required returns. For balances between $25,000 and $50,000, the IRS generally requires payment by direct debit.",
          "Setup fees depend on how you apply and pay. The IRS lists the lowest fee for applying online with automatic bank withdrawals, with higher fees for paying by other methods or applying by phone, mail or in person. Low-income taxpayers can have the fee waived or reimbursed. Check the current fees on the IRS payment plans page before you apply.",
          "If you owe more than $50,000, you can still get an installment agreement, but you'll usually need to apply by phone or mail with Form 9465 and may need to provide a financial statement.",
        ],
        tip: "If you filed on time, the late-payment penalty drops from 0.5% to 0.25% a month while an installment agreement is in effect. One more reason to file by the deadline even when you can't pay.",
      },
      {
        heading: "How to apply",
        body: [
          "Online: use the IRS Online Payment Agreement tool, signing in with your IRS account. You'll see the options you qualify for, choose a monthly amount and due date, and get an immediate answer.",
          "By phone or mail: call the number on your notice, or send Form 9465 with your return or on its own. Businesses can apply online too, within lower limits.",
          "Have your notice, your most recent return and your bank details ready. If you received a CP2000 or other adjustment, resolve the amount first; see [CP2000 notices](/blogs/us-cp2000-notice).",
        ],
      },
      {
        heading: "Keeping the plan in good standing",
        body: [
          "Make every payment on time, file all future returns on time, and pay future taxes in full, including estimated taxes if you're self-employed; see [quarterly estimated taxes](/blogs/us-quarterly-estimated-taxes). Missing these can put the agreement into default.",
          "Future refunds are applied to the balance until it's paid. While an agreement is in effect, the IRS generally won't levy your wages or bank accounts, although it may file a federal tax lien for larger balances.",
        ],
      },
      {
        heading: "If you can't afford a payment plan",
        body: [
          "If paying anything would leave you unable to cover basic living expenses, ask the IRS to put your account in currently not collectible status. Collection pauses, though interest continues and the IRS reviews your situation periodically.",
          "An offer in compromise lets some taxpayers settle for less than the full amount, based on what they can realistically pay. Acceptance rules are strict, so check eligibility with the IRS pre-qualifier tool or a professional before applying, and be wary of firms promising settlements for pennies on the dollar.",
          "[Penalty relief](/blogs/us-irs-penalty-abatement), including the IRS's automatic relief for taxpayers with a clean history, can also reduce the balance. If you can never pay in full, see the [offer in compromise](/blogs/us-offer-in-compromise). See [how to read an IRS letter](/blogs/us-irs-letter-guide) for responding to notices along the way.",
        ],
      },
    ],
    faq: [
      {
        question: "How much does an IRS payment plan cost?",
        answer: "Short-term plans (up to 180 days) have no setup fee. Long-term plans have a setup fee that's lowest online with automatic withdrawals and is waived for some low-income taxpayers. Interest and late-payment penalties accrue on both until the balance is paid.",
      },
      {
        question: "How much can I owe and still set up a payment plan online?",
        answer: "Individuals can apply online for a short-term plan if they owe less than $100,000, or a long-term plan if they owe $50,000 or less and have filed all required returns.",
      },
      {
        question: "How long can an IRS payment plan last?",
        answer: "Short-term plans last up to 180 days. Long-term installment agreements usually allow up to 72 months of payments.",
      },
      {
        question: "Will a payment plan stop IRS collection?",
        answer: "Generally yes. While an installment agreement is in effect, the IRS generally doesn't levy wages or bank accounts, though it may file a tax lien for larger balances. Refunds are applied to the debt.",
      },
    ],
  },
};
