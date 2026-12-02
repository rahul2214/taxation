import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const trustFundRecoveryPenaltyPost: BlogPost = {
  id: "92",
  slug: "us-trust-fund-recovery-penalty",
  title: "Trust Fund Recovery Penalty: Personal Liability for Unpaid Payroll Taxes",
  excerpt: "If a business doesn't pay over the taxes it withheld from employees, the IRS can collect them personally from owners, officers and others responsible. Who counts as responsible, what willful means, the interview and appeal process, and how to protect yourself.",
  category: "IRS Updates",
  tags: ["Trust Fund Recovery Penalty", "Payroll Taxes", "Personal Liability", "Form 4180", "Letter 1153", "IRS Collections"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-payroll-taxes-explained",
    "us-form-941-vs-940",
    "us-federal-tax-lien",
  ],
  serviceSlug: "payroll",
  seo: {
    metaTitle: "Trust Fund Recovery Penalty: Personal Payroll Tax Liability",
    metaDescription: "How the trust fund recovery penalty makes owners and officers personally liable for unpaid payroll taxes: who's responsible, willfulness and appeals.",
    keywords: [
      "trust fund recovery penalty",
      "tfrp",
      "personal liability payroll taxes",
      "letter 1153",
      "form 4180 interview",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Income tax and the employee's share of Social Security and Medicare withheld from paychecks are trust fund taxes held for the government.",
    "If they aren't paid, the IRS can assess a penalty equal to 100% of the unpaid trust fund taxes personally against any responsible person who acted willfully.",
    "Responsible persons can include owners, officers, bookkeepers or anyone with authority to decide which bills get paid; more than one person can be liable.",
    "You have 60 days to appeal a proposed assessment (Letter 1153). Paying the payroll taxes first, before other creditors, is the best protection.",
  ],
  sources: [
    { label: "IRS: Employment taxes and the trust fund recovery penalty", url: "https://www.irs.gov/businesses/small-businesses-self-employed/employment-taxes-and-the-trust-fund-recovery-penalty-tfrp" },
    { label: "Cornell LII: 26 U.S. Code § 6672", url: "https://www.law.cornell.edu/uscode/text/26/6672" },
  ],
  content: {
    introduction: "When a business hits a cash crunch, it's tempting to delay the payroll tax deposit and pay the rent or a key supplier first. It's one of the most dangerous decisions an owner can make. Taxes withheld from employees belong to the government from the moment they're withheld, and if the business doesn't pay them over, the IRS can collect them from the people who ran the business, personally, even if the business is an LLC or corporation.",
    sections: [
      {
        heading: "What trust fund taxes are",
        body: [
          "Trust fund taxes are amounts a business collects from others and holds in trust for the government: federal income tax withheld from employees' wages and the employees' share of Social Security and Medicare (7.65% of wages). Certain collected excise taxes are trust fund taxes too.",
          "The employer's own share of Social Security and Medicare and federal unemployment tax are not trust fund taxes; they're liabilities of the business only. Our [payroll taxes guide](/blogs/us-payroll-taxes-explained) explains the split.",
        ],
      },
      {
        heading: "The penalty",
        body: [
          "Under section 6672, any person required to collect, account for and pay over trust fund taxes who willfully fails to do so is liable for a penalty equal to the full amount of the unpaid trust fund taxes. It's called a penalty but works as a way to collect the tax from individuals.",
          "Several people can be assessed for the same liability; the IRS collects the total only once, and someone who pays more than their share may be able to recover it from the others.",
          "The penalty survives the business: closing the company, losing it or filing business bankruptcy doesn't eliminate personal liability, and it's generally not dischargeable in personal bankruptcy.",
        ],
      },
      {
        heading: "Who is responsible",
        body: [
          "A responsible person is anyone with the status, duty and authority to decide which creditors get paid. Owners, corporate officers and LLC managers are the usual candidates, but bookkeepers, payroll managers, directors and even outside parties such as lenders can be responsible if they controlled payments.",
          "Indicators the IRS looks at: signing checks or controlling bank accounts, authority to sign payroll returns like [Form 941](/blogs/us-form-941-vs-940), hiring and firing, and deciding which bills to pay. A title alone isn't enough, and someone who only processes payments under orders, with no independent authority, is usually not responsible.",
        ],
      },
      {
        heading: "What willful means",
        body: [
          "Willful doesn't require bad intent. It means the person knew (or recklessly disregarded) that the taxes were due and unpaid, and chose to pay other creditors instead. Paying employees' net wages, rent or suppliers while payroll taxes go unpaid is the classic example.",
          "Once a responsible person learns the taxes are unpaid, using any business funds available to pay other expenses rather than the overdue taxes is generally willful.",
        ],
        tip: "If cash is short, pay payroll tax deposits before anything else, even before rent or suppliers. Every other creditor's claim stays with the business; this one follows you personally.",
      },
      {
        heading: "The process and your rights",
        body: [
          "An IRS revenue officer investigating unpaid payroll taxes interviews potential responsible persons, usually using Form 4180. You can have a representative present and should answer carefully; the interview is the main evidence on responsibility and willfulness.",
          "If the IRS proposes to assess you, it sends Letter 1153. You then have 60 days (75 if the letter is addressed outside the US) to file a written protest and request an Appeals review. After the deadline passes without a protest, the penalty is assessed and normal collection, including [liens](/blogs/us-federal-tax-lien) and levies, can follow.",
          "Payments the business makes can be designated toward the trust fund portion of the debt if made voluntarily; that reduces the amount that can be assessed personally.",
        ],
      },
      {
        heading: "Preventing it",
        body: [
          "Use a payroll provider that deposits taxes automatically on each payday, reconcile payroll liability accounts every month, and never treat withheld taxes as working capital. If the business can't make a deposit, get advice immediately; options are much better before a revenue officer is assigned.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the trust fund recovery penalty?",
        answer: "A penalty equal to 100% of unpaid trust fund taxes (withheld income tax and employees' Social Security and Medicare) assessed personally against responsible persons who willfully failed to pay them.",
      },
      {
        question: "Can an LLC owner be personally liable for payroll taxes?",
        answer: "Yes. The LLC's liability protection doesn't cover trust fund taxes. Owners, officers or others who controlled payments can be assessed personally.",
      },
      {
        question: "How long do I have to appeal a trust fund recovery penalty?",
        answer: "60 days from the date of Letter 1153 (75 days if it was addressed to you outside the US) to file a written protest and request Appeals.",
      },
      {
        question: "Does the penalty include the employer's share of payroll taxes?",
        answer: "No. It covers only the trust fund portion: income tax withheld and the employees' share of Social Security and Medicare.",
      },
    ],
  },
};
