import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const homeOfficeDeductionPost: BlogPost = {
  id: "68",
  slug: "us-home-office-deduction",
  title: "Home Office Deduction: Simplified vs Regular Method",
  excerpt: "Self-employed people who work from home can deduct part of their home costs, but only if the space meets the IRS tests. Who qualifies, the simplified $5-per-square-foot method versus the regular method, worked examples and the catches.",
  category: "Tax Deductions",
  tags: ["Home Office Deduction", "Form 8829", "Self-Employed", "Schedule C", "Work From Home", "Simplified Method"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-schedule-c-guide",
    "us-self-employed-tax-deductions",
    "us-freelancer-tax-guide",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Home Office Deduction: Simplified vs Regular Method",
    metaDescription: "Who qualifies for the home office deduction, how the $5-per-square-foot simplified method compares with Form 8829, worked examples and common mistakes.",
    keywords: [
      "home office deduction",
      "simplified home office deduction",
      "form 8829",
      "home office deduction self employed",
      "home office deduction requirements",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "The space must be used regularly and exclusively for business, and be your principal place of business or a place where you meet clients.",
    "W-2 employees can't claim it on their federal return, even when working from home full time.",
    "The simplified method allows $5 per square foot for up to 300 square feet, a maximum of $1,500, with no depreciation.",
    "The regular method (Form 8829) deducts the business share of actual home costs and can be larger, but involves depreciation that is recaptured when you sell.",
  ],
  sources: [
    { label: "IRS: Home office deduction", url: "https://www.irs.gov/businesses/small-businesses-self-employed/home-office-deduction" },
    { label: "IRS: Simplified option for home office deduction", url: "https://www.irs.gov/businesses/small-businesses-self-employed/simplified-option-for-home-office-deduction" },
    { label: "IRS: Publication 587, Business Use of Your Home", url: "https://www.irs.gov/publications/p587" },
  ],
  content: {
    introduction: "If you run your business from home, part of your rent, mortgage interest, utilities and insurance can become a business deduction. The home office deduction is valuable, but it has strict qualifying tests, and the method you choose affects both this year's deduction and the tax when you sell your home. Here's how to know whether you qualify and which method to use.",
    sections: [
      {
        heading: "Who can claim it",
        body: [
          "The deduction is for self-employed people: sole proprietors, freelancers, single-member LLC owners and partners. It's claimed on [Schedule C](/blogs/us-schedule-c-guide) for sole proprietors (via Form 8829 under the regular method).",
          "W-2 employees can't deduct home office expenses on their federal return, even if their employer requires them to work from home. The deduction for unreimbursed employee expenses was suspended in 2018 and the suspension has since been made permanent. Some states still allow it, and employers can reimburse home office costs tax-free under an accountable plan.",
          "S corporation owners can't claim it on Schedule C either, but the corporation can reimburse them for the business use of their home under an accountable plan.",
        ],
      },
      {
        heading: "The qualifying tests",
        body: [
          "Regular and exclusive use: the space must be used regularly for business and for nothing else. A spare room used only as an office qualifies; the dining table, or a guest room that doubles as an office, doesn't. A clearly defined part of a room can qualify if it's used only for business.",
          "Principal place of business: the home office must be your main place of business, or a place where you regularly meet clients or customers, or a separate structure used for business. Doing your administrative and management work there counts as principal place of business if you have no other fixed location where you do substantial administrative work, even if you perform services elsewhere.",
          "Two exceptions to exclusive use: space used to store inventory or product samples, if the home is your only fixed business location, and space used for a licensed daycare.",
        ],
      },
      {
        heading: "Simplified method",
        body: [
          "Multiply the square footage of the office, up to 300 square feet, by $5. The maximum deduction is $1,500.",
          "No Form 8829, no allocating utilities, and no depreciation, so there's nothing to recapture when you sell. Homeowners can still deduct their full mortgage interest and property taxes as itemized deductions, since none of them are allocated to the office.",
          "The deduction can't exceed your business's gross income less other business expenses, and any excess is lost rather than carried forward.",
        ],
      },
      {
        heading: "Regular method",
        body: [
          "Work out the business percentage of your home, usually the office's square footage divided by the home's total. Then deduct that percentage of indirect expenses (rent, mortgage interest, property taxes, insurance, utilities, general repairs, HOA fees) and 100% of direct expenses for the office itself, such as painting it. Homeowners also deduct depreciation on the business share of the home's cost (not the land).",
          "Example: a 200-square-foot office in a 1,600-square-foot rented apartment is 12.5%. With $24,000 of rent, $2,400 of utilities and $300 of renter's insurance, the deduction is about $3,340, compared with $1,000 under the simplified method.",
          "If the deduction exceeds the business's income, the excess carries forward to future years under the regular method.",
        ],
        tip: "Renters in high-cost areas often get much more from the regular method. Homeowners should weigh the bigger deduction against depreciation recapture on sale.",
      },
      {
        heading: "Selling your home later",
        body: [
          "If you used the regular method and claimed depreciation, that depreciation is taxed (at up to 25%) when you sell, even if the rest of your gain is excluded under the home sale exclusion. Depreciation that you were allowed to claim but didn't is also recaptured, so you can't avoid recapture by skipping it.",
          "The simplified method avoids this entirely. You can switch between methods from year to year.",
        ],
      },
      {
        heading: "Records to keep",
        body: [
          "Measurements and a floor plan or photos of the office, evidence of exclusive use, and receipts or statements for the home expenses you allocate. For more deductions that self-employed people commonly miss, see our [self-employed deductions guide](/blogs/us-self-employed-tax-deductions).",
        ],
      },
    ],
    faq: [
      {
        question: "Can I take the home office deduction as a W-2 employee?",
        answer: "Not on your federal return. The deduction for unreimbursed employee expenses is no longer available. Your employer may be able to reimburse you tax-free, and some states allow a deduction.",
      },
      {
        question: "What is the simplified home office deduction?",
        answer: "$5 per square foot of qualifying office space, up to 300 square feet, for a maximum of $1,500, with no depreciation or expense allocation.",
      },
      {
        question: "Does my home office have to be a separate room?",
        answer: "No, but the space must be a clearly identifiable area used regularly and exclusively for business. A desk in a room also used for personal purposes doesn't qualify.",
      },
      {
        question: "Which home office method gives a bigger deduction?",
        answer: "The regular method usually does for larger offices or higher housing costs, especially for renters. The simplified method is easier and avoids depreciation recapture when you sell your home.",
      },
    ],
  },
};
