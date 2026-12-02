import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const itemizedVsStandardDeductionPost: BlogPost = {
  id: "94",
  slug: "us-itemized-vs-standard-deduction",
  title: "Itemize or Take the Standard Deduction? How to Decide After the SALT Cap Change",
  excerpt: "The SALT cap jumped from $10,000 to $40,400 for 2026, so more people may now come out ahead by itemizing. How to compare, what counts as an itemized deduction, the income phase-down, the new charitable rules and a worked example.",
  category: "Tax Deductions",
  tags: ["Itemized Deductions", "Standard Deduction", "SALT Cap", "Schedule A", "Mortgage Interest", "2026 Tax Changes"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "irs-2026-tax-brackets-standard-deduction-updates",
    "us-charitable-deduction-2026",
    "us-individual-tax-return-guide",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Itemize or Take the Standard Deduction? The 2026 Rules",
    metaDescription: "Should you itemize in 2026? The $40,400 SALT cap and phase-down, mortgage interest, charity and medical rules, and a worked comparison.",
    keywords: [
      "itemized vs standard deduction",
      "should i itemize 2026",
      "salt cap 2026",
      "schedule a deductions",
      "standard deduction 2026",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "You itemize only if your itemized deductions add up to more than your standard deduction: $16,100 single, $32,200 married filing jointly and $24,150 head of household for 2026.",
    "The cap on state and local tax (SALT) deductions is $40,400 for 2026, but it shrinks by 30% of income above $505,000 of MAGI, down to a $10,000 floor.",
    "Itemizers face a new 0.5%-of-AGI floor on charitable gifts from 2026, while non-itemizers can now deduct up to $1,000 ($2,000 joint) of cash gifts.",
    "The senior deduction of up to $6,000 is available whether or not you itemize.",
  ],
  sources: [
    { label: "IRS: Topic no. 501, Should I itemize?", url: "https://www.irs.gov/taxtopics/tc501" },
    { label: "IRS: Instructions for Schedule A (Form 1040)", url: "https://www.irs.gov/instructions/i1040sca" },
    { label: "Kiplinger: SALT deduction gets an update for 2026 taxes", url: "https://kiplinger.com/taxes/salt-deduction-gets-an-update-for-2026-taxes" },
    { label: "Thomson Reuters: How the OBBB impacts charitable giving", url: "https://tax.thomsonreuters.com/news/how-the-obbb-impacts-year-end-charitable-giving/" },
  ],
  content: {
    introduction: "From 2018 through 2024, the large majority of filers took the standard deduction, largely because the $10,000 cap on state and local taxes made itemizing hard to justify. The 2025 tax law raised that cap to $40,000 for 2025 and $40,400 for 2026, so homeowners in high-tax states, in particular, should run the numbers again. Here's how to decide.",
    sections: [
      {
        heading: "The basic comparison",
        body: [
          "Every filer gets either the standard deduction or the total of their itemized deductions on Schedule A, whichever is larger. For 2026, the standard deduction is $16,100 for single filers and married filing separately, $32,200 for married filing jointly and $24,150 for heads of household. People 65 or older or blind add an extra amount on top. See our [2026 brackets and standard deduction guide](/blogs/irs-2026-tax-brackets-standard-deduction-updates).",
          "Married couples filing separately must both itemize if one does.",
          "Some deductions are available either way, including the senior deduction of up to $6,000 per person aged 65 or older (phasing out above $75,000 of MAGI, $150,000 joint), the deductions for tips and overtime, HSA and retirement contributions, and the new non-itemizer charitable deduction. Those don't affect the choice.",
        ],
      },
      {
        heading: "What you can itemize",
        body: [
          "State and local taxes (SALT): state and local income tax (or sales tax instead), plus property taxes on your home and personal property, up to the cap.",
          "Mortgage interest on up to $750,000 of acquisition debt on your main and second home ($1 million for loans before December 16, 2017). Mortgage insurance premiums are deductible again starting in 2026.",
          "Charitable contributions, subject to AGI limits and, from 2026, a floor of 0.5% of AGI.",
          "Medical and dental expenses above 7.5% of AGI, casualty losses from federally declared disasters, and a few others such as gambling losses up to gambling winnings.",
        ],
      },
      {
        heading: "The 2026 SALT cap and phase-down",
        body: [
          "The cap is $40,400 for 2026 ($20,200 for married filing separately), rising 1% a year through 2029 before returning to $10,000 in 2030.",
          "Above $505,000 of modified AGI ($252,500 married filing separately), the cap is reduced by 30% of the excess, but not below $10,000 ($5,000). At $575,000 of MAGI, the cap is $19,400; by roughly $606,000, it's back to $10,000.",
          "Property taxes on rental property are deducted on Schedule E and aren't part of the SALT cap; see our [rental income guide](/blogs/us-rental-income-tax-schedule-e). Business owners in many states can also use a [pass-through entity tax election](/blogs/us-ptet-election) to move state tax off their personal return.",
        ],
        tip: "If you're near the $505,000 phase-down, retirement contributions or other moves that lower MAGI also raise your SALT cap, by 30 cents for every dollar of MAGI reduced, which can make them worth more than they first appear.",
      },
      {
        heading: "Worked example",
        body: [
          "A married couple in New Jersey with $260,000 of AGI pays $15,000 of state income tax and $14,000 of property tax ($29,000 of SALT, all within the cap), $16,000 of mortgage interest and $5,000 to charity.",
          "Itemized: $29,000 SALT + $16,000 interest + charity of $5,000 less the 0.5% floor ($1,300) = $3,700, for a total of $48,700. That's $16,500 more than the $32,200 standard deduction; in the 24% bracket, roughly $3,960 of tax saved. With the same rules but the old $10,000 cap, their itemized total would have been $29,700, and they'd have taken the standard deduction.",
          "A single renter in Texas with $70,000 of income and modest charitable gifts will almost always take the standard deduction, plus up to $1,000 of cash gifts as a non-itemizer.",
        ],
      },
      {
        heading: "High earners: the 35% limit",
        body: [
          "From 2026, taxpayers in the 37% bracket get a reduced benefit from itemized deductions: the value is capped at 35 cents per dollar rather than 37. It doesn't change whether you should itemize, but it lowers the tax saved.",
        ],
      },
      {
        heading: "Timing strategies",
        body: [
          "Bunching: if you're close to the standard deduction, concentrate deductible spending, such as two years of charitable gifts through a donor-advised fund, or paying January's property tax installment in December where allowed, into one year to itemize, then take the standard deduction the next.",
          "Our [charitable deduction guide](/blogs/us-charitable-deduction-2026) explains how the new floor interacts with bunching. Tax software or your preparer will compare both options automatically, but knowing the numbers helps you plan before year-end.",
        ],
      },
    ],
    faq: [
      {
        question: "Should I itemize or take the standard deduction in 2026?",
        answer: "Itemize if your Schedule A deductions (SALT up to $40,400, mortgage interest, charity and qualifying medical costs) exceed your standard deduction of $16,100 single, $32,200 joint or $24,150 head of household.",
      },
      {
        question: "What is the SALT cap for 2026?",
        answer: "$40,400 ($20,200 married filing separately), reduced by 30% of MAGI above $505,000 but not below $10,000.",
      },
      {
        question: "Can I deduct charitable donations if I don't itemize?",
        answer: "Yes, starting in 2026: up to $1,000 of cash gifts to qualifying charities ($2,000 for married couples filing jointly).",
      },
      {
        question: "Do I need to itemize to get the senior deduction?",
        answer: "No. The deduction of up to $6,000 for people 65 and older is available whether you itemize or take the standard deduction.",
      },
    ],
  },
};
