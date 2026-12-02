import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const marriedFilingJointlyVsSeparatelyPost: BlogPost = {
  id: "22",
  slug: "us-married-filing-jointly-vs-separately",
  title: "Married Filing Jointly vs Separately: When Filing Separately Pays",
  excerpt: "Most married couples pay less by filing jointly, and filing separately costs several credits and the new 2026 deductions. Here is what you give up, the cases where separate returns still win, and how to compare.",
  category: "IRS Updates",
  tags: ["Married Filing Jointly", "Married Filing Separately", "Filing Status", "Student Loans", "Injured Spouse", "Innocent Spouse"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-head-of-household-filing-status",
    "irs-2026-tax-brackets-standard-deduction-updates",
    "us-individual-tax-return-guide",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Married Filing Jointly vs Separately: Which Saves More?",
    metaDescription: "Married filing jointly vs separately for 2026: what you lose filing separately, and when MFS still pays for student loans, medical bills or liability.",
    keywords: [
      "married filing jointly vs separately",
      "mfs vs mfj",
      "filing separately student loans",
      "married filing separately disadvantages",
      "injured spouse",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "For 2026 the standard deduction is $32,200 on a joint return and $16,100 for each spouse filing separately. Brackets are mostly half of the joint brackets.",
    "Filing separately generally rules out the earned income tax credit, education credits, the student loan interest deduction and the new tips, overtime and senior deductions.",
    "Separate returns can still win for some income-driven student loan plans, large medical bills for one spouse, or to keep a spouse's tax problems off your return.",
    "You can switch from separate to joint returns by amending within three years, but not from joint to separate after the filing deadline.",
  ],
  sources: [
    { label: "IRS Publication 501: Filing status", url: "https://www.irs.gov/publications/p501" },
    { label: "IRS Revenue Procedure 2025-32 (2026 standard deductions and brackets)", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { label: "IRS: Injured spouse relief (Form 8379)", url: "https://www.irs.gov/forms-pubs/about-form-8379" },
    { label: "IRS: Innocent spouse relief", url: "https://www.irs.gov/individuals/innocent-spouse-relief" },
  ],
  content: {
    introduction: "If you were married on December 31, 2026, you have two filing statuses to choose from: married filing jointly or married filing separately. (In limited cases, a spouse living apart can file as head of household.) For most couples, a joint return costs less. But there are real situations where separate returns save money or protect one spouse, and the only reliable way to know is to work out both.",
    sections: [
      {
        heading: "How the two statuses compare",
        body: [
          "On a joint return you combine income, deductions and credits and both sign. Each spouse is then jointly and severally liable for the whole tax, including any later assessment. On separate returns each spouse reports their own income and deductions and is responsible only for their own return.",
          "For 2026 the standard deduction is $32,200 for a joint return and $16,100 for each separate return, and most tax brackets for separate filers are exactly half of the joint brackets. So for couples who both earn and take the standard deduction, separate returns rarely produce a lower combined tax, and they often produce a higher one because of the benefits listed below.",
        ],
      },
      {
        heading: "What you give up by filing separately",
        body: [
          "Credits and deductions that are lost or sharply limited: the [earned income tax credit](/blogs/us-earned-income-tax-credit) (unless you lived apart from your spouse for the last six months of the year or are legally separated), the American opportunity and lifetime learning credits, the student loan interest deduction, the child and dependent care credit in most cases, and the premium tax credit for Marketplace insurance, apart from narrow exceptions.",
          "The new deductions for qualified tips, qualified overtime and people aged 65 or older require married couples to file jointly. See [who qualifies for the 2026 deductions](/blogs/us-no-tax-on-tips-overtime-senior-deduction).",
          "Other limits are halved or worse: the SALT deduction cap is $20,200 instead of $40,400, the capital loss deduction is $1,500 instead of $3,000, you can't contribute to a Roth IRA directly at more than $10,000 of income if you lived with your spouse, and up to 85% of Social Security benefits can be taxable from the first dollar. If one spouse itemizes, the other must itemize too, even if their itemized deductions are tiny.",
        ],
      },
      {
        heading: "When filing separately can pay",
        body: [
          "Student loans: some income-driven repayment plans calculate payments from only the borrower's income on a separate return. For a couple where one spouse has large federal loans and the other a high income, lower loan payments can outweigh the extra tax. Federal repayment plans have changed recently, so check how your current plan treats a separate return before deciding.",
          "Medical expenses: medical costs are deductible only above 7.5% of adjusted gross income. If one spouse has large bills and a lower income, a separate return gives a lower threshold and can produce a deduction the joint return wouldn't.",
          "Protection from a spouse's tax problems: if you suspect your spouse is understating income, has unfiled years or owes past debts, a separate return keeps you from becoming liable for their tax.",
        ],
        tip: "Run the numbers both ways every year rather than deciding once. Tax software can usually prepare a joint return and a pair of separate returns from the same data in a few minutes.",
      },
      {
        heading: "Community property states",
        body: [
          "In Arizona, California, Idaho, Louisiana, Nevada, New Mexico, Texas, Washington and Wisconsin, most income earned during the marriage belongs half to each spouse under state law. Separate returns there must generally split community income 50/50 and are reconciled on Form 8958, which removes much of the benefit of filing separately and makes the returns more complex.",
        ],
      },
      {
        heading: "Alternatives to separate returns",
        body: [
          "If the worry is that your share of a joint refund will be taken for your spouse's past-due child support, federal debt or state tax, you can file jointly and attach Form 8379, Injured Spouse Allocation, to protect your share of the refund.",
          "If a joint return you already filed understated your spouse's income without your knowledge, you may qualify for innocent spouse relief by filing Form 8857.",
          "Couples living apart may qualify as [head of household](/blogs/us-head-of-household-filing-status) instead of married filing separately, which comes with a much larger standard deduction.",
        ],
      },
      {
        heading: "Changing your mind",
        body: [
          "If you filed separately, you can switch to a joint return by amending within three years of the original due date. Once you file a joint return, you generally can't switch to separate returns after the filing deadline, so be sure before you file jointly if separating is on the table.",
        ],
      },
    ],
    faq: [
      {
        question: "Is it better to file jointly or separately?",
        answer: "For most couples, filing jointly gives a lower combined tax and access to more credits. Filing separately can make sense for some income-driven student loan plans, large medical expenses for one spouse, or to avoid liability for a spouse's tax. Calculate both ways.",
      },
      {
        question: "What is the standard deduction for married filing separately in 2026?",
        answer: "$16,100 for each spouse, half of the $32,200 joint amount. If one spouse itemizes, the other must also itemize.",
      },
      {
        question: "Can I claim the earned income tax credit if I file separately?",
        answer: "Only if you lived apart from your spouse for the last six months of the year, or are legally separated and not living together at year-end, and have a qualifying child who lived with you for more than half the year.",
      },
      {
        question: "Can I change from married filing separately to jointly?",
        answer: "Yes, by filing an amended return within three years of the original due date. You can't change from a joint return to separate returns after the due date.",
      },
    ],
  },
};
