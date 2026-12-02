import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const federalTaxLienPost: BlogPost = {
  id: "91",
  slug: "us-federal-tax-lien",
  title: "Federal Tax Liens: How They Work and How to Get One Removed",
  excerpt: "A federal tax lien is the government's legal claim against your property when you owe taxes. How liens arise, what a public Notice of Federal Tax Lien does, and the differences between release, withdrawal, discharge and subordination.",
  category: "IRS Updates",
  tags: ["Federal Tax Lien", "IRS Lien", "Lien Withdrawal", "Lien Release", "IRS Collections", "Tax Debt"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-irs-levy-wage-garnishment",
    "us-irs-payment-plan",
    "us-offer-in-compromise",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "Federal Tax Liens: How They Work and How to Remove One",
    metaDescription: "How IRS tax liens work: when they arise, the public lien notice, and how release, withdrawal, discharge and subordination differ, with the forms to use.",
    keywords: [
      "irs tax lien",
      "federal tax lien",
      "irs lien withdrawal",
      "how to remove irs lien",
      "notice of federal tax lien",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "A federal tax lien arises automatically when the IRS assesses tax, sends a bill, and you don't pay in full. It attaches to all your property and rights to property.",
    "The IRS may file a public Notice of Federal Tax Lien, which alerts creditors and can make selling or refinancing property difficult.",
    "Paying the debt leads to a lien release within 30 days; a withdrawal removes the public notice as if it were never filed.",
    "Taxpayers with a direct debit installment agreement and a balance of $25,000 or less may qualify to have a filed lien notice withdrawn.",
  ],
  sources: [
    { label: "IRS: Understanding a federal tax lien", url: "https://www.irs.gov/businesses/small-businesses-self-employed/understanding-a-federal-tax-lien" },
    { label: "IRS: Publication 1468, Guidelines for Processing Notice of Federal Tax Lien Documents", url: "https://www.irs.gov/pub/irs-pdf/p1468.pdf" },
    { label: "IRS: About Form 12277, Application for Withdrawal of Filed Form 668(Y)", url: "https://www.irs.gov/forms-pubs/about-form-12277" },
  ],
  content: {
    introduction: "A tax lien is easy to confuse with a levy, but they work differently. A levy takes property. A lien is a legal claim that secures the government's interest in everything you own while the debt is unpaid. On its own it doesn't take anything, but once it's publicly filed it can block a home sale, a refinance or a business loan. Understanding the four ways to deal with a lien helps you choose the right one.",
    sections: [
      {
        heading: "How a lien arises",
        body: [
          "The statutory lien arises automatically when three things happen: the IRS assesses your tax, sends a notice and demand for payment (such as a [CP14](/blogs/us-cp14-notice-balance-due)), and you don't pay in full in time. No court action is needed.",
          "It attaches to all your current and future property and rights to property, including your home, vehicles, financial accounts, and for businesses, receivables and equipment. It lasts until the debt is paid or the IRS's time to collect (generally 10 years from assessment) expires.",
        ],
      },
      {
        heading: "The Notice of Federal Tax Lien",
        body: [
          "To establish priority against other creditors, the IRS files a public Notice of Federal Tax Lien (Form 668(Y)) with the county recorder or secretary of state. You'll receive a notice of the filing and of your right to a Collection Due Process hearing within a set period.",
          "Effects: lenders, title companies and potential buyers will see it, so selling or refinancing property usually requires dealing with the lien first. Major credit bureaus stopped including tax liens in credit reports in 2018, but lenders can still find them in public records.",
          "Whether the IRS files depends on the amount owed and the circumstances; it's more likely for larger balances and when payment arrangements aren't in place.",
        ],
      },
      {
        heading: "Release, withdrawal, discharge and subordination",
        body: [
          "Release: when the debt is paid in full, paid through an accepted [offer in compromise](/blogs/us-offer-in-compromise), or the collection period ends, the IRS issues a Certificate of Release within 30 days. The lien is extinguished, but the public record shows it was filed and later released.",
          "Withdrawal: removes the public Notice of Federal Tax Lien as if it had never been filed. It's available in certain cases, including when the notice was filed prematurely or against procedures, when you enter an installment agreement and withdrawal is permitted, or when withdrawal will help you pay. Request it on Form 12277.",
          "Discharge: removes the lien from a specific property, for example so you can sell a house, usually in exchange for the IRS receiving its share of the proceeds. Apply on Form 14135 well before closing.",
          "Subordination: lets another creditor move ahead of the IRS on a specific property, for example to refinance at a lower rate that will help you pay. Apply on Form 14134.",
        ],
        tip: "If you're paying through a direct debit installment agreement and owe $25,000 or less, ask for the lien notice to be withdrawn once you've made several consecutive payments. It's one of the simplest ways to clear the public record while still paying.",
      },
      {
        heading: "Business liens",
        body: [
          "For businesses, liens commonly follow unpaid payroll taxes. They can affect business loans, vendor credit and the sale of the business. Owners and officers can also face personal liability for unpaid withheld payroll taxes through the [trust fund recovery penalty](/blogs/us-trust-fund-recovery-penalty), which can lead to liens against their personal property.",
        ],
      },
      {
        heading: "What to do",
        body: [
          "If you receive a lien filing notice, consider whether to request a Collection Due Process hearing, which gives you a chance to propose alternatives or argue the filing was inappropriate. Then set up a resolution: a [payment plan](/blogs/us-irs-payment-plan), an offer in compromise, or full payment. Keep the release or withdrawal certificate and send copies to credit bureaus or lenders if they still show the lien.",
          "Liens and [levies](/blogs/us-irs-levy-wage-garnishment) often come together; dealing with the underlying debt resolves both.",
        ],
      },
    ],
    faq: [
      {
        question: "What is a federal tax lien?",
        answer: "The government's legal claim against all your property when you don't pay a tax debt after the IRS assesses it and sends a bill.",
      },
      {
        question: "How do I get an IRS lien removed?",
        answer: "Paying the debt leads to a release within 30 days. A withdrawal removes the public notice entirely and may be available, for example, with a direct debit installment agreement for balances of $25,000 or less.",
      },
      {
        question: "Does a tax lien show on my credit report?",
        answer: "The major credit bureaus stopped including tax liens in credit reports in 2018, but liens remain public records that lenders and title companies can find.",
      },
      {
        question: "Can I sell my house with an IRS lien?",
        answer: "Yes, usually by applying for a certificate of discharge (Form 14135) so the property can be sold, with the IRS receiving its share of the proceeds.",
      },
    ],
  },
};
