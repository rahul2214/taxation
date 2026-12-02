import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const scheduleCGuidePost: BlogPost = {
  id: "59",
  slug: "us-schedule-c-guide",
  title: "Schedule C Step by Step: Reporting Freelance Income and Expenses",
  excerpt: "Schedule C is where freelancers, sole proprietors and single-member LLC owners report business income and expenses. A part-by-part walkthrough, the expense lines that matter, and the mistakes that draw IRS attention.",
  category: "Small Business",
  tags: ["Schedule C", "Freelancers", "Sole Proprietor", "Self-Employed", "Business Expenses", "Form 1040"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "9 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-freelancer-tax-guide",
    "us-self-employed-tax-deductions",
    "us-self-employment-tax",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Schedule C Step by Step: Freelance Income and Expenses",
    metaDescription: "How to fill out Schedule C: reporting freelance income, the main expense lines, home office and vehicle, cost of goods sold, and common mistakes to avoid.",
    keywords: [
      "schedule c",
      "how to fill out schedule c",
      "schedule c instructions",
      "schedule c expenses",
      "schedule c freelancer",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Schedule C reports a sole proprietorship's or single-member LLC's income and expenses; the net profit flows to Form 1040 and to Schedule SE.",
    "Report all business income, including payments that never appeared on a 1099.",
    "Expenses are sorted into set lines; use the closest line and put anything else in Part V with a clear description.",
    "Home office, vehicle and meals have their own rules and records. They're the deductions most often questioned.",
  ],
  sources: [
    { label: "IRS: About Schedule C (Form 1040)", url: "https://www.irs.gov/forms-pubs/about-schedule-c-form-1040" },
    { label: "IRS: Instructions for Schedule C", url: "https://www.irs.gov/instructions/i1040sc" },
    { label: "IRS: Simplified option for home office deduction", url: "https://www.irs.gov/businesses/small-businesses-self-employed/simplified-option-for-home-office-deduction" },
    { label: "IRS: Publication 334, Tax Guide for Small Business", url: "https://www.irs.gov/publications/p334" },
  ],
  content: {
    introduction: "If you freelance, run a side business, or own a single-member LLC that hasn't elected corporate treatment, your business return is Schedule C, filed with your Form 1040. It's a two-page form, but it decides both your income tax on the business and your self-employment tax. This walkthrough follows the form part by part and points out where people most often go wrong.",
    sections: [
      {
        heading: "Who files Schedule C",
        body: [
          "You file Schedule C if you're a sole proprietor or a single-member LLC owner and your activity is a business carried on with the intention of making a profit, even part-time. Gig drivers, consultants, designers, creators and online sellers usually all fall here. Our [freelancer tax guide](/blogs/us-freelancer-tax-guide) covers the bigger picture.",
          "You file a separate Schedule C for each distinct business. Spouses who jointly own an unincorporated business in a non-community-property state generally file a partnership return unless they qualify for the qualified joint venture election, which lets each spouse file their own Schedule C.",
          "If your net earnings from self-employment are $400 or more, you also file Schedule SE and pay [self-employment tax](/blogs/us-self-employment-tax).",
        ],
      },
      {
        heading: "The top section: business information",
        body: [
          "Lines A to J ask for your principal business or profession, a six-digit business code from the instructions, the business name and EIN if you have one, your accounting method (usually cash), and whether you materially participated. Material participation matters for the passive activity rules; most freelancers working in their own business answer yes.",
          "Line I asks whether you made payments that required Forms 1099, and line J whether you filed them. If you paid a contractor $2,000 or more in 2026, the answer to I is yes; see our guide to the [1099-NEC threshold](/blogs/us-1099-nec-threshold).",
        ],
      },
      {
        heading: "Part I: income",
        body: [
          "Line 1 is gross receipts: everything the business took in, from clients, platforms and marketplaces. That includes payments reported on Forms 1099-NEC and 1099-K and payments that were never reported to you. The IRS matches 1099s to returns, and a shortfall triggers a [CP2000 notice](/blogs/us-cp2000-notice).",
          "Line 2 is returns and allowances (refunds you gave). Line 4 is cost of goods sold from Part III if you sell products. Line 6 is other business income, such as fuel tax credits or recoveries of previously deducted amounts. The result on line 7 is gross income.",
        ],
        tip: "Reconcile your 1099s to your own income records before filing. If a 1099-K includes personal reimbursements or double-counts income already on a 1099-NEC, report the correct figure and keep a note of the adjustment.",
      },
      {
        heading: "Part II: expenses",
        body: [
          "Expenses go on set lines. The ones freelancers use most: line 8 advertising; line 9 car and truck expenses; line 11 contract labor; line 13 depreciation and Section 179; line 15 insurance (other than health); line 16 interest; line 17 legal and professional services; line 18 office expense; line 20 rent or lease; line 22 supplies; line 23 taxes and licenses; line 24a travel and 24b deductible meals; line 25 utilities; line 26 wages paid to employees; and line 27a other expenses, itemized in Part V.",
          "Software subscriptions, phone and internet, and bank and platform fees usually go in Part V with clear labels. A deduction has to be ordinary and necessary for your business, and you need a record to support it. Our [self-employed deductions guide](/blogs/us-self-employed-tax-deductions) runs through the common ones.",
          "Business meals are generally 50% deductible on line 24b. Your own health insurance, retirement contributions and half of self-employment tax are not Schedule C expenses; they're adjustments on Schedule 1 of Form 1040.",
        ],
      },
      {
        heading: "Vehicle and home office",
        body: [
          "Vehicle (line 9 and Part IV): use either the standard mileage rate or actual expenses times your business-use percentage. For 2026 the standard rate is 72.5 cents a mile for January to June and 76 cents from July 1. Part IV asks for miles driven and whether you have written evidence, so keep a mileage log. Our [business vehicle deduction guide](/blogs/us-business-vehicle-deduction) explains both methods.",
          "Home office (line 30): if part of your home is used regularly and exclusively for the business, you can claim it. The simplified method is $5 per square foot for up to 300 square feet, a maximum of $1,500. The regular method uses Form 8829 to allocate actual home costs by area and can produce a larger deduction, with more records. Our [home office deduction guide](/blogs/us-home-office-deduction) compares the two.",
        ],
      },
      {
        heading: "Parts III to V and the bottom line",
        body: [
          "Part III computes cost of goods sold for businesses that make or sell products: opening inventory, purchases, labor and materials, less closing inventory. Part V lists other expenses that don't fit a named line.",
          "Line 31 is net profit or loss. A profit goes to Schedule 1 of Form 1040 as income and to Schedule SE for self-employment tax. It also feeds the qualified business income deduction. A loss can offset other income, subject to the at-risk, passive activity and excess business loss rules.",
        ],
      },
      {
        heading: "Common mistakes",
        body: [
          "Underreporting income that didn't come with a 1099. Claiming a home office for space that's also used personally. Deducting 100% of a vehicle that's also driven personally. Putting health insurance or retirement contributions on Schedule C. Deducting personal meals or clothing. Repeated losses year after year, which can lead the IRS to question whether the activity is a business at all.",
          "If you find a mistake after filing, you can fix it with an [amended return](/blogs/us-amended-tax-return-1040x).",
        ],
      },
    ],
    faq: [
      {
        question: "Do I have to file Schedule C if I didn't get a 1099?",
        answer: "Yes. All business income must be reported, whether or not you received a Form 1099. The 1099 is an information return; the filing requirement comes from having the income.",
      },
      {
        question: "Does a single-member LLC file Schedule C?",
        answer: "Yes, unless the LLC has elected to be taxed as an S corporation or C corporation. A single-member LLC is a disregarded entity and reports its business on the owner's Schedule C.",
      },
      {
        question: "Is health insurance deducted on Schedule C?",
        answer: "No. Self-employed health insurance is an adjustment to income on Schedule 1 of Form 1040, not a Schedule C expense, and it doesn't reduce self-employment tax.",
      },
      {
        question: "What is the simplified home office deduction?",
        answer: "$5 per square foot of space used regularly and exclusively for business, up to 300 square feet, for a maximum of $1,500, claimed on Schedule C line 30.",
      },
    ],
  },
};
