import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const smallBusinessDeductionsPost: BlogPost = {
  id: "3",
  slug: "top-10-small-business-tax-deductions-checklist",
  title: "Small Business Tax Deductions: 10 Write-Offs and the IRS Rules Behind Them",
  excerpt: "The ten deductions small businesses and freelancers most often use, with the 2026 figures, plus the IRS rules that decide what's deductible: ordinary and necessary, capital versus expense, what's never deductible, and the records you need.",
  category: "Tax Deductions",
  tags: ["Deductions", "Business Expenses", "Small Business", "Section 179", "Home Office", "Mileage"],
  author: POLARIS_TEAM_AUTHOR,
  date: "October 06, 2026",
  readTime: "10 min read",
  imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200&h=675",
  trending: true,
  views: 19800,
  relatedSlugs: [
    "us-self-employed-tax-deductions",
    "us-section-179-bonus-depreciation",
    "us-business-meals-deduction",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Small Business Tax Deductions: 10 Write-Offs (2026)",
    metaDescription: "The 10 deductions small businesses use most, with 2026 figures, and the IRS rules on ordinary and necessary expenses, capital costs and records.",
    keywords: [
      "small business tax deductions 2026",
      "business expense deductions",
      "deductible business expenses",
      "ordinary and necessary business expenses",
      "business expense write offs",
      "Section 179 limit 2026",
      "tax write off checklist",
    ],
    publishedIso: "2026-10-06T10:30:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "A business expense is deductible if it's ordinary and necessary for your trade or business, and you can prove it.",
    "Equipment and other long-lived assets are capitalized, but for 2026 most can still be written off in the first year through Section 179 (limit $2,560,000) or 100% bonus depreciation.",
    "Business meals are generally 50% deductible; entertainment, fines, political contributions and personal costs are not deductible.",
    "Pass-through owners take some deductions on their personal return instead of the business return, such as self-employed health insurance and retirement contributions.",
  ],
  sources: [
    { label: "IRS: Guide to business expense resources", url: "https://www.irs.gov/businesses/small-businesses-self-employed/deducting-business-expenses" },
    { label: "IRS: Publication 334, Tax Guide for Small Business", url: "https://www.irs.gov/publications/p334" },
    { label: "IRS: Tangible property regulations FAQ (de minimis safe harbor)", url: "https://www.irs.gov/businesses/small-businesses-self-employed/tangible-property-final-regulations" },
  ],
  content: {
    introduction: "Every dollar of legitimate business expense reduces taxable profit, and for a sole proprietor it also reduces self-employment tax. Yet small businesses regularly miss deductions or claim ones that don't hold up. This guide covers the ten deductions that matter most for small businesses and freelancers in 2026, then the IRS rules that decide whether any expense is deductible, so you can apply them to costs that aren't on the list.",
    sections: [
      {
        heading: "The rule behind every deduction: ordinary and necessary",
        body: [
          "Under section 162, a business can deduct expenses that are ordinary (common and accepted in your industry) and necessary (helpful and appropriate for your business, not necessarily indispensable). Software for a designer, tools for a contractor and advertising for a shop all qualify.",
          "The expense must be for the business, not personal. Mixed-use costs, such as a phone or a car used for both, are deductible only for the business share.",
          "And you must be able to prove it: what was bought, when, from whom, for how much, and why it was for the business.",
        ],
      },
      {
        heading: "1–3: Home office, vehicle and equipment",
        body: [
          "1. Home office: space used regularly and exclusively as your principal place of business. The simplified method allows $5 per square foot up to 300 square feet ($1,500); the regular method deducts the business share of actual home costs. See our [home office guide](/blogs/us-home-office-deduction). Corporations can reimburse owners instead through an [accountable plan](/blogs/us-accountable-plan).",
          "2. Vehicle: the standard mileage rate for 2026 is 72.5 cents a mile for January to June and 76 cents from July 1, or actual costs times business-use percentage. Commuting from home to a regular workplace isn't deductible. Keep a mileage log written at or near the time of each trip; see [business vehicle deductions](/blogs/us-business-vehicle-deduction).",
          "3. Equipment: computers, furniture, machinery and vehicles are capital assets, but Section 179 lets you expense up to $2,560,000 for 2026 (phasing out above $4,090,000 of purchases), and 100% bonus depreciation is permanent for property acquired after January 19, 2025. See [Section 179 and bonus depreciation](/blogs/us-section-179-bonus-depreciation).",
        ],
        tip: "The space for a home office must be used only for business. A spare room used solely for client work qualifies; a desk in the corner of the living room doesn't.",
      },
      {
        heading: "4–6: Health, retirement and people",
        body: [
          "4. Self-employed health insurance: sole proprietors, partners and more-than-2% S corporation shareholders can deduct premiums for medical, dental and qualified long-term care coverage for themselves and their families, as an adjustment on Form 1040 rather than a business expense. It isn't available for months you were eligible for an employer-subsidized plan, including a spouse's.",
          "5. Retirement contributions: a SEP IRA allows contributions up to 25% of compensation (about 20% of net self-employment earnings), up to $72,000 for 2026; a solo 401(k) adds employee deferrals of up to $24,500. For pass-through owners, these are personal deductions; contributions for employees are business expenses.",
          "6. Wages and contractors: pay to employees and payments to contractors are deductible. Collect W-9s and issue [Form 1099-NEC](/blogs/us-1099-nec-threshold) for payments of $2,000 or more in 2026.",
        ],
      },
      {
        heading: "7–10: Meals, travel, software and services",
        body: [
          "7. Business meals: generally 50% deductible when you or an employee is present and the meal has a clear business purpose, such as meeting a client. Entertainment (tickets, golf, shows) is not deductible. From 2026, meals provided for the employer's convenience on its premises are no longer deductible. See our [business meals guide](/blogs/us-business-meals-deduction).",
          "8. Travel: transportation, lodging and 50% of meals when you travel away from your tax home overnight for business.",
          "9. Software, subscriptions, phone and internet: business software, cloud services and the business share of phone and internet are deductible in the year paid for most small businesses.",
          "10. Professional services and insurance: accounting, legal and tax preparation fees for the business, business insurance (liability, property, professional), bank and merchant fees, and licenses and permits.",
          "Not an expense but worth knowing: owners of pass-through businesses may also take the qualified business income deduction of up to 20% of qualified business income, calculated on the personal return.",
        ],
      },
      {
        heading: "Expense or capital cost?",
        body: [
          "Costs that create a benefit lasting well beyond the year (equipment, buildings, major improvements) are capitalized and recovered through depreciation, unless Section 179 or bonus depreciation applies.",
          "The de minimis safe harbor lets you expense items costing $2,500 or less per item or invoice (up to $5,000 for businesses with audited financial statements) if you make the election on your return each year. Repairs that keep property in its ordinary operating condition are deductible; improvements that better, restore or adapt it are capitalized.",
          "Costs incurred before the business opens are [startup costs](/blogs/us-startup-costs-deduction), with up to $5,000 deductible in the first year and the rest amortized.",
        ],
      },
      {
        heading: "What's never deductible",
        body: [
          "Personal, living and family expenses. Fines and penalties paid to a government. Political contributions and most lobbying costs. Entertainment. Ordinary clothing that can be worn outside work (uniforms and protective gear are deductible). Commuting. Federal income tax itself. Club dues for business, social or athletic clubs.",
          "Owner pay: sole proprietors and partners can't deduct what they pay themselves; draws aren't expenses. Corporations deduct owners' W-2 salaries, which is one reason the [business structure](/blogs/us-small-business-tax-guide) matters.",
        ],
      },
      {
        heading: "Records that make deductions stick",
        body: [
          "Keep receipts or invoices (not just card statements) that show what was bought, mileage logs, the business purpose and attendees for meals and travel, and asset purchase records. Keep them at least three years after filing, and longer for assets. Our [bookkeeping guide](/blogs/us-small-business-bookkeeping) covers the system, and freelancers can find more in our [self-employed deductions list](/blogs/us-self-employed-tax-deductions).",
        ],
      },
    ],
    faq: [
      {
        question: "What makes a business expense deductible?",
        answer: "It must be ordinary and necessary for your trade or business, paid or incurred in the tax year, not a personal or capital expense (unless recovered through depreciation), and supported by records.",
      },
      {
        question: "Can I write off business clothing?",
        answer: "Only if it's required for work and not suitable for everyday wear, such as uniforms or protective gear. Ordinary business attire is a personal expense.",
      },
      {
        question: "Are business meals 100% deductible in 2026?",
        answer: "Generally no. Most business meals are 50% deductible, entertainment isn't deductible, and from 2026 meals provided for the employer's convenience on its premises are not deductible.",
      },
      {
        question: "What receipts do I need to keep?",
        answer: "Receipts or invoices showing what was bought, plus card or bank records showing payment, mileage logs for vehicle use, and the business purpose for meals and travel. Keep them at least three years after filing.",
      },
    ],
  },
};
