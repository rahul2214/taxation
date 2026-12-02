import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const businessVehicleDeductionPost: BlogPost = {
  id: "25",
  slug: "us-business-vehicle-deduction",
  title: "Business Vehicle Deduction: Standard Mileage vs Actual Expenses",
  excerpt: "The 2026 standard mileage rate changed midyear: 72.5 cents a mile to June 30 and 76 cents from July 1. How the standard rate compares with actual expenses, the first-year rule, what counts as business driving and what a mileage log needs.",
  category: "Small Business",
  tags: ["Standard Mileage Rate", "Vehicle Deduction", "Actual Expense Method", "Mileage Log", "Depreciation", "Section 179"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-self-employed-tax-deductions",
    "us-gig-worker-taxes",
    "top-10-small-business-tax-deductions-checklist",
  ],
  serviceSlug: "bookkeeping",
  seo: {
    metaTitle: "Standard Mileage Rate 2026 vs Actual Car Expenses",
    metaDescription: "The 2026 mileage rate is 72.5 cents to June 30 and 76 cents from July 1. Compare it with actual car expenses, plus commuting and mileage log rules.",
    keywords: [
      "standard mileage rate 2026",
      "actual expense method",
      "mileage log",
      "vehicle depreciation",
      "business vehicle deduction",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "For 2026, the business standard mileage rate is 72.5 cents a mile for January 1 to June 30 and 76 cents from July 1 to December 31.",
    "To use the standard rate on a car you own, you must choose it in the first year the car is used for business. For a leased car, you must use it for the whole lease.",
    "Actual expenses can be larger for expensive, heavily used or heavy vehicles, but need full records of every cost and the business-use percentage.",
    "Commuting is never deductible. Every method requires a mileage log made at or near the time of the trips.",
  ],
  sources: [
    { label: "IRS: 2026 standard mileage rates (IR-2025-128)", url: "https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents" },
    { label: "IRS Notice 2026-10", url: "https://www.irs.gov/pub/irs-drop/n-26-10.pdf" },
    { label: "IRS Internal Revenue Bulletin 2026-29 (Announcement 2026-11, rates from July 1, 2026)", url: "https://www.irs.gov/pub/irs-irbs/irb26-29.pdf" },
    { label: "IRS Publication 463: Travel, Gift, and Car Expenses", url: "https://www.irs.gov/publications/p463" },
  ],
  content: {
    introduction: "If you use a car, van or pickup in your business, you can deduct the cost of business driving in one of two ways: the IRS standard mileage rate, or the business share of your actual vehicle costs. For 2026 the choice has an unusual twist, because the IRS raised the standard rate halfway through the year to reflect higher fuel prices. Here is how each method works and how to choose.",
    sections: [
      {
        heading: "The 2026 standard mileage rates",
        body: [
          "From January 1 to June 30, 2026, the business rate is 72.5 cents per mile, of which 35 cents is treated as depreciation. From July 1 to December 31, 2026, it is 76 cents per mile, after the IRS raised it in Announcement 2026-11. The rates apply to gasoline, diesel, hybrid and fully electric vehicles alike.",
          "Because there are two rates, your mileage log needs to show which miles were driven in each half of the year. Multiply first-half business miles by 72.5 cents and second-half miles by 76 cents. Parking fees and tolls for business trips are deductible on top of the mileage amount.",
        ],
        tip: "If your mileage app only gives an annual total for 2026, export the trips by date now, while the data is easy to get, and split them at July 1.",
      },
      {
        heading: "The actual expense method",
        body: [
          "With actual expenses you add up the year's real costs: fuel, oil, repairs, tires, insurance, registration, garage rent, lease payments or depreciation, and loan interest if you are self-employed. Then you deduct the business-use percentage, which is business miles divided by total miles.",
          "Depreciation is where the method can pay. 100% bonus depreciation is permanent for property acquired after January 19, 2025, but passenger cars are subject to annual depreciation caps. Vans, pickups and SUVs with a gross vehicle weight rating over 6,000 pounds aren't subject to those caps, although SUVs have a separate, lower Section 179 limit. Business use must be more than 50% to use Section 179 or bonus depreciation.",
        ],
      },
      {
        heading: "Rules for choosing a method",
        body: [
          "For a car you own, you must use the standard mileage rate in the first year it is used for business if you want the option of using it in later years. After that you can switch to actual expenses, but you must then use straight-line depreciation. If you start with actual expenses and accelerated depreciation, you generally can't move to the standard rate for that car.",
          "For a leased car, if you choose the standard rate you must use it for the entire lease period, including renewals. You can't use the standard rate if you operate five or more vehicles at the same time, as in a fleet.",
          "As a rough guide, the standard rate tends to win for economical cars driven many miles, and actual expenses for expensive or heavy vehicles, or cars with a high business-use percentage and relatively few miles.",
        ],
      },
      {
        heading: "What counts as business driving",
        body: [
          "Deductible: driving to meet clients or customers, between work locations, to a temporary work site, to the bank or supplier for business, and, for rideshare and delivery drivers, driving to pick up and complete jobs. If your home is your principal place of business, trips from home to other work locations are generally business trips.",
          "Not deductible: commuting between home and a regular office or other regular workplace, even if you take calls on the way, and personal errands. Employees can't deduct unreimbursed vehicle costs on their federal return; that rule is now permanent. See [gig worker taxes](/blogs/us-gig-worker-taxes) for drivers.",
        ],
      },
      {
        heading: "What your mileage log must show",
        body: [
          "For each business trip: the date, the starting point and destination, the business purpose and the miles. Record the odometer reading at the start and end of the year, so total and business miles can be compared. The log should be made at or near the time of the trip; a reconstruction at tax time is much weaker if you are audited.",
          "Under the actual expense method, also keep every receipt, the purchase or lease documents, and the date the vehicle was first used for business.",
        ],
      },
      {
        heading: "Business owners with company vehicles",
        body: [
          "If your S corporation or C corporation owns the vehicle, the company deducts the costs, and any personal use by you is a taxable fringe benefit to report on your W-2. If you own the car personally and use it for your corporation, the corporation can reimburse you at the standard rate under an accountable plan, which is tax-free to you and deductible for the company.",
          "More deductions for the self-employed are in our [20 self-employed deductions](/blogs/us-self-employed-tax-deductions).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the IRS mileage rate for 2026?",
        answer: "For business use, 72.5 cents per mile from January 1 to June 30, 2026, and 76 cents per mile from July 1 to December 31, 2026. The charitable rate stays at 14 cents per mile.",
      },
      {
        question: "Is it better to use mileage or actual expenses?",
        answer: "It depends on the vehicle and how you use it. The standard rate usually wins for economical cars driven many business miles. Actual expenses often win for expensive or heavy vehicles. Remember that for an owned car you must choose the standard rate in the first year to keep the option later.",
      },
      {
        question: "Can I deduct my commute?",
        answer: "No. Driving between your home and a regular place of work is commuting and is not deductible, even if you're self-employed. Trips from a home office that is your principal place of business to other work locations are generally deductible.",
      },
      {
        question: "Do I need a mileage log for the standard mileage rate?",
        answer: "Yes. Both methods require a record of business miles, made at or near the time: date, destination, business purpose and miles for each trip, plus year-start and year-end odometer readings.",
      },
    ],
  },
};
