import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const gigWorkerTaxesPost: BlogPost = {
  id: "24",
  slug: "us-gig-worker-taxes",
  title: "Gig Worker Taxes: Uber, Lyft, DoorDash and Instacart Drivers",
  excerpt: "How rideshare and delivery drivers are taxed in 2026: reading your 1099-K and 1099-NEC, deducting mileage at 72.5 and 76 cents, platform fees, the new tips deduction for drivers, self-employment tax and quarterly payments.",
  category: "Small Business",
  tags: ["Gig Workers", "DoorDash Taxes", "Uber Driver Taxes", "Mileage Deduction", "1099-K", "No Tax on Tips"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-freelancer-tax-guide",
    "us-business-vehicle-deduction",
    "us-self-employed-tax-deductions",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "DoorDash, Uber & Lyft Driver Taxes: 2026 Guide",
    metaDescription: "Gig driver taxes for 2026: 1099-K and 1099-NEC, the 72.5 and 76 cent mileage rates, platform fees, the tips deduction, self-employment tax and estimates.",
    keywords: [
      "doordash taxes",
      "uber driver taxes",
      "gig worker tax deductions",
      "mileage deduction delivery",
      "instacart taxes",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "App-based drivers are usually independent contractors: you report earnings on Schedule C and pay self-employment tax on net profit of $400 or more.",
    "Mileage is the biggest deduction. For 2026 the rate is 72.5 cents a mile for January to June and 76 cents from July 1, and you need a log.",
    "Rideshare drivers and app-based delivery workers are on the IRS list of tipped occupations, so qualified tips can be deductible up to $25,000.",
    "A 1099-K may show gross fares before the platform's fees. Deduct the fees, and report all income even if you get no form.",
  ],
  sources: [
    { label: "IRS: Gig economy tax center", url: "https://www.irs.gov/businesses/gig-economy-tax-center" },
    { label: "IRS: Final regulations listing occupations that customarily receive tips", url: "https://www.irs.gov/newsroom/treasury-irs-issue-final-regulations-listing-occupations-where-workers-customarily-and-regularly-receive-tips-under-the-one-big-beautiful-bill" },
    { label: "IRS: 2026 standard mileage rates (IR-2025-128)", url: "https://www.irs.gov/newsroom/irs-sets-2026-business-standard-mileage-rate-at-725-cents-per-mile-up-25-cents" },
    { label: "IRS Internal Revenue Bulletin 2026-29 (mileage rate from July 1, 2026)", url: "https://www.irs.gov/pub/irs-irbs/irb26-29.pdf" },
  ],
  content: {
    introduction: "If you drive for Uber or Lyft or deliver for DoorDash, Instacart or a similar app, the platform almost certainly treats you as an independent contractor. No tax is withheld, and you are responsible for income tax and self-employment tax on your profit. The good news is that drivers have large deductions, mainly mileage, and 2026 adds a new deduction for tips. Here is how it all fits together.",
    sections: [
      {
        heading: "The forms you'll get",
        body: [
          "Platforms report your earnings on Form 1099-K (payments processed through the app) or Form 1099-NEC (other payments such as bonuses or referral pay), depending on how they're set up. A 1099-K is only required above $20,000 and 200 transactions, and a 1099-NEC above $2,000 for 2026. Many drivers will get no form, or only one, but every dollar is still income.",
          "Most platforms also give an annual tax summary in the app showing gross fares, tips, the platform's service fees and online miles. That summary is often more useful than the 1099 itself. See [the 1099-NEC threshold change](/blogs/us-1099-nec-threshold).",
        ],
        tip: "If your 1099-K shows the gross amount customers paid, including the platform's commission, report the gross figure as income and deduct the commission and fees as an expense, so your profit matches what you actually received.",
      },
      {
        heading: "Mileage and other vehicle costs",
        body: [
          "Your car is usually your biggest expense. With the standard mileage rate, you deduct 72.5 cents for each business mile driven from January 1 to June 30, 2026 and 76 cents from July 1 to December 31, 2026, after the IRS's midyear increase. Alternatively you can deduct the business share of actual costs. See [standard mileage vs actual expenses](/blogs/us-business-vehicle-deduction).",
          "Business miles include driving to pick up a passenger or an order, the trip itself and, in general, driving between jobs while you're working. Keep a log, either a mileage app or the platform's records plus your own notes, showing dates, miles and purpose. Online miles in the app may not capture all of your business driving, so track your own.",
          "Parking fees and tolls for business trips are deductible on top of the mileage rate. Parking tickets aren't deductible.",
        ],
      },
      {
        heading: "Tips: the new deduction for drivers",
        body: [
          "The One Big Beautiful Bill Act lets workers in occupations that customarily receive tips deduct up to $25,000 of qualified tips a year, for 2025 through 2028. The IRS's final list of occupations includes taxi and rideshare drivers and chauffeurs, and goods delivery people, which the final regulations clarified covers app- and platform-based delivery workers.",
          "The tips must be voluntary, reported on a 1099 or another statement, and the deduction phases out above $150,000 of modified adjusted gross income ($300,000 for joint filers). For self-employed workers it can't exceed the net profit of the business where the tips were earned. Tips are still subject to self-employment tax. See [who qualifies for the tips deduction](/blogs/us-no-tax-on-tips-overtime-senior-deduction).",
        ],
      },
      {
        heading: "Other deductions drivers often miss",
        body: [
          "The business share of your phone and data plan, phone mounts and chargers, insulated delivery bags, car washes and cleaning supplies for rideshare, water and snacks offered to passengers, and the platform's fees and commissions.",
          "Self-employed health insurance premiums and retirement contributions (a SEP IRA or solo 401(k)) are deducted outside Schedule C and can be worth a lot. Our [self-employed deductions list](/blogs/us-self-employed-tax-deductions) has 20 more.",
        ],
      },
      {
        heading: "Self-employment tax and quarterly payments",
        body: [
          "Your net profit after expenses is subject to income tax and 15.3% self-employment tax. Many drivers with high mileage end up with modest taxable profit, but you still need to file if net self-employment earnings are $400 or more.",
          "If you'll owe $1,000 or more for the year, pay estimated tax quarterly: for 2027 income, April 15, June 15 and September 15, 2027, and mid-January 2028. Setting aside 20% to 25% of your weekly payout, after estimated vehicle costs, is a reasonable start. More detail is in our [freelancer tax guide](/blogs/us-freelancer-tax-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "Do I have to pay taxes on DoorDash or Uber income if I didn't get a 1099?",
        answer: "Yes. All gig income is taxable whether or not you receive a form. Platforms only have to send a 1099-K above $20,000 and 200 transactions, or a 1099-NEC above $2,000 for 2026.",
      },
      {
        question: "What is the 2026 mileage rate for gig drivers?",
        answer: "72.5 cents per business mile for January 1 to June 30, 2026, and 76 cents per mile from July 1 to December 31, 2026.",
      },
      {
        question: "Can delivery drivers claim the no tax on tips deduction?",
        answer: "Yes, if they meet the other requirements. Goods delivery people, including app-based delivery workers, and rideshare drivers are on the IRS list of occupations that customarily receive tips. The deduction is up to $25,000 of qualified tips a year, with income limits.",
      },
      {
        question: "How much should I save for taxes as a gig driver?",
        answer: "A common starting point is 20% to 25% of your payout after estimated vehicle costs, adjusted once you see your actual profit. High-mileage drivers often owe less than they expect because of the mileage deduction.",
      },
    ],
  },
};
