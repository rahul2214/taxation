import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const w8benForeignContractorsPost: BlogPost = {
  id: "81",
  slug: "us-w8ben-foreign-contractors",
  title: "Paying Foreign Contractors: Form W-8BEN and Withholding Rules",
  excerpt: "Hiring a developer in India or a designer in Portugal? US businesses collect Form W-8BEN instead of a W-9, and usually owe no withholding or 1099. When that changes, what the 30% rule is, and the records to keep.",
  category: "Small Business",
  tags: ["Form W-8BEN", "Foreign Contractors", "Withholding", "Form 1042-S", "International Payments", "Tax Treaties"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-form-w9-backup-withholding",
    "us-1099-nec-threshold",
    "us-worker-classification",
  ],
  serviceSlug: "international-tax",
  seo: {
    metaTitle: "Paying Foreign Contractors: Form W-8BEN and Withholding",
    metaDescription: "Paying foreign contractors: when to collect Form W-8BEN or W-8BEN-E, why work done abroad usually needs no withholding or 1099, and the 30% US-work rule.",
    keywords: [
      "w-8ben",
      "paying foreign contractors",
      "w-8ben vs w-9",
      "foreign contractor 1099",
      "form 1042-s foreign contractor",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Collect Form W-8BEN from foreign individual contractors (W-8BEN-E from foreign businesses) instead of a W-9, before paying them.",
    "Payment for services performed entirely outside the US is foreign-source income: no US withholding, no Form 1099-NEC and no Form 1042-S.",
    "Services performed while the contractor is in the US are US-source, generally subject to 30% withholding and Form 1042-S unless a treaty exemption applies.",
    "A W-8BEN is generally valid until the end of the third calendar year after it was signed, unless the contractor's circumstances change.",
  ],
  sources: [
    { label: "IRS: About Form W-8BEN", url: "https://www.irs.gov/forms-pubs/about-form-w-8-ben" },
    { label: "IRS: Instructions for Form W-8BEN", url: "https://www.irs.gov/instructions/iw8ben" },
    { label: "IRS: Publication 515, Withholding of Tax on Nonresident Aliens and Foreign Entities", url: "https://www.irs.gov/publications/p515" },
    { label: "IRS: About Form 1042-S", url: "https://www.irs.gov/forms-pubs/about-form-1042-s" },
  ],
  content: {
    introduction: "US small businesses increasingly hire contractors abroad: developers, designers, virtual assistants and writers. The tax paperwork is different from paying a US contractor, and the good news is that it's often simpler. The key question is where the work is physically performed. Get the right form on file, and in most cases you'll owe no withholding and file nothing with the IRS for that contractor.",
    sections: [
      {
        heading: "W-8BEN instead of W-9",
        body: [
          "A US contractor gives you a [Form W-9](/blogs/us-form-w9-backup-withholding) with their taxpayer ID. A foreign contractor instead gives you Form W-8BEN (for individuals) or Form W-8BEN-E (for foreign companies). The form certifies that the person is not a US person, gives their country of tax residence, and can claim tax treaty benefits.",
          "You keep the form in your records; it isn't sent to the IRS. Collect it before the first payment. Without it, you may be required to treat the payee as a US person and apply backup withholding, or apply 30% withholding if the payment is US-source.",
          "A US taxpayer ID isn't required on a W-8BEN unless the contractor is claiming treaty benefits on US-source income; a foreign tax ID is generally requested.",
        ],
      },
      {
        heading: "Work performed outside the US",
        body: [
          "Payment for services is sourced where the services are performed, not where the payer is located. A designer in Portugal doing work from Portugal for your US company earns foreign-source income.",
          "Foreign-source payments to a foreign person aren't subject to US withholding, aren't reported on Form 1099-NEC, and don't require Form 1042-S. The W-8BEN is your documentation that the payee is foreign and that no 1099 is required.",
          "The contractor handles tax in their own country. Your business still deducts the payments as ordinary business expenses, just as with a domestic contractor.",
        ],
        tip: "Ask contractors to state on their invoices where the work was performed. If a long-term contractor travels to the US to work with your team, that portion of the work is treated differently.",
      },
      {
        heading: "Work performed in the US",
        body: [
          "If a foreign contractor performs services while physically in the US, the payment is US-source. It's generally subject to 30% withholding, which you deposit and report on Form 1042-S (to the contractor) and Form 1042 (your annual return), both due March 15.",
          "A tax treaty may reduce or eliminate the withholding for independent personal services, often if the person has no fixed base in the US or stays below a day limit. Treaty relief for these services is usually claimed on Form 8233 rather than W-8BEN.",
          "Visa and immigration rules about who may work in the US are a separate question from tax; a contractor visiting on a business visitor visa may not be allowed to perform productive work for you.",
        ],
      },
      {
        heading: "Contractor or employee?",
        body: [
          "The same classification questions apply abroad. A full-time person who works only for you, on your schedule and under your direction may be an employee under the laws of their own country, which can bring local payroll, social security and labor obligations. Many companies use an employer-of-record service for long-term foreign workers. For US tax purposes, see our [worker classification guide](/blogs/us-worker-classification).",
        ],
      },
      {
        heading: "Payment platforms",
        body: [
          "Platforms such as Upwork, Deel or Wise often collect W-8 forms from contractors and handle documentation, but you remain responsible for knowing whether any payment is US-source. If a platform makes the payment as the contractor's payer, it may take on the reporting; check the platform's terms.",
          "If you pay foreign contractors yourself, keep the W-8BEN, contracts, invoices and payment records together. Renew W-8BENs before they expire: a form is generally valid until the last day of the third calendar year after it was signed, so a form signed in March 2026 is good through December 31, 2029, unless the contractor's information changes.",
        ],
      },
      {
        heading: "US contractors for comparison",
        body: [
          "For US contractors, the rules are the familiar ones: W-9 before payment and a [Form 1099-NEC](/blogs/us-1099-nec-threshold) once payments reach the threshold ($2,000 for 2026). A US citizen living abroad is still a US person and gives you a W-9, not a W-8BEN.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I need to issue a 1099 to a foreign contractor?",
        answer: "No, if the contractor is a foreign person and performed the work outside the US. Collect Form W-8BEN instead. Form 1099-NEC is for US persons.",
      },
      {
        question: "Do I withhold tax when paying a foreign contractor?",
        answer: "Not for services performed entirely outside the US. Services performed in the US are generally subject to 30% withholding unless a treaty exemption applies.",
      },
      {
        question: "What is the difference between W-8BEN and W-8BEN-E?",
        answer: "W-8BEN is for foreign individuals; W-8BEN-E is for foreign entities such as companies.",
      },
      {
        question: "How long is a W-8BEN valid?",
        answer: "Generally until the last day of the third calendar year after the year it was signed, unless the contractor's circumstances change and make it incorrect.",
      },
    ],
  },
};
