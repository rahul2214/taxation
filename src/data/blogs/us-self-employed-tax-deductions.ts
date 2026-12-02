import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const selfEmployedDeductionsPost: BlogPost = {
  id: "21",
  slug: "us-self-employed-tax-deductions",
  title: "Self-Employed Tax Deductions: 20 Write-Offs Freelancers Commonly Miss",
  excerpt: "Twenty deductions that freelancers, consultants and gig workers often miss or under-claim, from the home office and mileage to retirement plans, health insurance and the QBI deduction, with the 2026 figures.",
  category: "Tax Deductions",
  tags: ["Self-Employed Deductions", "Freelancer Write-Offs", "1099 Deductions", "Home Office", "Mileage", "Schedule C"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "9 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-freelancer-tax-guide",
    "us-business-vehicle-deduction",
    "top-10-small-business-tax-deductions-checklist",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Self-Employed Tax Deductions: 20 Write-Offs (2026)",
    metaDescription: "20 self-employed deductions freelancers miss for 2026: home office, mileage at 72.5 and 76 cents, health insurance, SEP and solo 401(k), QBI and more.",
    keywords: [
      "self employed tax deductions",
      "freelancer tax write offs",
      "1099 deductions",
      "what can i write off",
      "home office deduction",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Business deductions cut both income tax and the 15.3% self-employment tax, so they are worth more to freelancers than to employees.",
    "The 2026 business mileage rate is 72.5 cents a mile for January to June and 76 cents from July 1.",
    "Some of the largest deductions are not on Schedule C at all: half of self-employment tax, health insurance, retirement contributions and the 20% QBI deduction.",
    "Every deduction needs records: receipts, a mileage log and a note of the business purpose.",
  ],
  sources: [
    { label: "IRS: Instructions for Schedule C (Form 1040)", url: "https://www.irs.gov/instructions/i1040sc" },
    { label: "IRS: Simplified option for home office deduction", url: "https://www.irs.gov/businesses/small-businesses-self-employed/simplified-option-for-home-office-deduction" },
    { label: "IRS: 2026 standard mileage rates (IR-2025-128)", url: "https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents" },
    { label: "IRS Internal Revenue Bulletin 2026-29 (revised mileage rate from July 1, 2026)", url: "https://www.irs.gov/pub/irs-irbs/irb26-29.pdf" },
    { label: "IRS: SEP contribution limits", url: "https://www.irs.gov/retirement-plans/plan-participant-employee/sep-contribution-limits-including-grandfathered-sarseps" },
  ],
  content: {
    introduction: "A business expense is deductible if it is ordinary and necessary for your trade: common in your line of work and helpful to it. For a freelancer, each deductible dollar reduces both income tax and self-employment tax, so a $1,000 expense can save $300 to $400 or more. These are the 20 deductions we see missed or under-claimed most often. For how self-employment tax works overall, start with our [freelancer tax guide](/blogs/us-freelancer-tax-guide).",
    sections: [
      {
        heading: "Your workspace and equipment",
        body: [
          "1. Home office. If you use part of your home regularly and exclusively for business, you can deduct it. The simplified method gives $5 per square foot for up to 300 square feet (a $1,500 maximum). The regular method deducts the business share of rent or mortgage interest, utilities, insurance, repairs and depreciation, and is often larger. See [simplified vs regular home office methods](/blogs/us-home-office-deduction).",
          "2. Coworking or office rent. Desk memberships and studio or office rent are fully deductible.",
          "3. Phone and internet. Deduct the business share of your mobile and home internet bills. If you use them half for work, deduct half.",
          "4. Computers, cameras and equipment. Most equipment can be written off in the year you buy it, using the de minimis safe harbor for items up to $2,500, Section 179 expensing or 100% bonus depreciation.",
          "5. Software and subscriptions. Design tools, accounting software, cloud storage, AI tools, professional journals and stock libraries.",
        ],
        tip: "Exclusive use matters for the home office. A desk in the corner of a guest room qualifies; the kitchen table you also eat at doesn't.",
      },
      {
        heading: "Getting around",
        body: [
          "6. Vehicle use. Deduct business miles at the standard rate (72.5 cents a mile for January to June 2026 and 76 cents from July 1) or the business share of actual costs. Driving from home to a regular office is commuting and isn't deductible, but trips to clients usually are. See [standard mileage vs actual expenses](/blogs/us-business-vehicle-deduction).",
          "7. Parking and tolls for business trips, which you can deduct on top of the mileage rate.",
          "8. Business travel. Airfare, lodging and transport on trips away from your tax home that are mainly for business. Meals while traveling are 50% deductible.",
        ],
      },
      {
        heading: "Running the business",
        body: [
          "9. Business meals with clients or prospects, 50% deductible when business is discussed and the meal isn't lavish ([full meals rules](/blogs/us-business-meals-deduction)). Entertainment such as concerts or sports tickets is not deductible.",
          "10. Advertising and marketing: your website, hosting, domain, paid ads, business cards and portfolio sites.",
          "11. Contract labor: payments to other freelancers who help you. File a 1099-NEC for anyone you paid $2,000 or more in 2026; see [the new 1099-NEC threshold](/blogs/us-1099-nec-threshold).",
          "12. Professional fees: accountants, tax preparers, bookkeepers and lawyers for business matters.",
          "13. Bank, merchant and platform fees, including the fees payment apps and marketplaces take from your payments. If a 1099-K shows your gross receipts, these fees are your deduction.",
          "14. Business insurance: liability, professional indemnity, equipment cover and cyber insurance.",
          "15. Education and training that maintains or improves skills in your current business, such as courses, conferences and certifications.",
          "16. Licenses, permits and professional memberships.",
          "17. Startup costs. Up to $5,000 of costs to investigate or launch a new business can be deducted in the first year, with the rest spread over 15 years.",
        ],
      },
      {
        heading: "The big ones that aren't on Schedule C",
        body: [
          "18. Half of your self-employment tax, deducted automatically when working out adjusted gross income.",
          "19. Self-employed health insurance. Premiums for medical, dental and qualifying long-term care insurance for you, your spouse and dependents, as long as you weren't eligible for an employer-subsidized plan through a job or your spouse's job that month. Our [self-employed health insurance guide](/blogs/us-self-employed-health-insurance-deduction) covers the limits. A health savings account can add a further deduction; see [HSA tax rules](/blogs/us-hsa-tax-rules).",
          "20. Retirement contributions. For 2026, a SEP IRA allows about 20% of net self-employment earnings, up to $72,000. A solo 401(k) allows an employee deferral of up to $24,500 plus an employer contribution, within the same overall limit. See [solo 401(k) vs SEP IRA](/blogs/us-solo-401k-vs-sep-ira) for worked examples.",
          "And on top of these, owners of pass-through businesses can deduct up to 20% of qualified business income, permanently from 2026, with a new $400 minimum for anyone with at least $1,000 of qualified business income from an active business.",
        ],
        tip: "A SEP IRA can be opened and funded up to your filing deadline, including extensions, so it's one of the few deductions you can still use for 2026 in 2027.",
      },
      {
        heading: "What you can't deduct",
        body: [
          "Personal expenses, even if you sometimes work during them: clothing you could wear outside work, regular commuting, your own meals at home, and gym memberships. Fines and penalties aren't deductible, and neither are political contributions.",
          "Keep a receipt and a short note of the business purpose for every expense, and a contemporaneous mileage log. Good records are what make a deduction survive an IRS review. For drivers and delivery workers, see [gig worker taxes](/blogs/us-gig-worker-taxes).",
        ],
      },
    ],
    faq: [
      {
        question: "What can I write off as a freelancer?",
        answer: "Ordinary and necessary business expenses: home office, equipment, software, phone and internet (business share), vehicle use, travel, 50% of business meals, marketing, contract labor, professional fees, insurance and training. Health insurance premiums, retirement contributions and half of self-employment tax are deducted outside Schedule C.",
      },
      {
        question: "What is the mileage rate for 2026?",
        answer: "72.5 cents per business mile for January 1 to June 30, 2026, and 76 cents per mile from July 1 to December 31, 2026, after the IRS's midyear increase.",
      },
      {
        question: "Can I deduct my phone bill if I'm self-employed?",
        answer: "Yes, the business share of it. If you use your phone 60% for business, deduct 60% of the bill. Keep a record showing how you worked out the percentage.",
      },
      {
        question: "Is the home office deduction a red flag?",
        answer: "Not if you qualify. The test is regular and exclusive business use of a specific area. Keep a floor plan, photos and your measurements, and the deduction is straightforward to support.",
      },
    ],
  },
};
