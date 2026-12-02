import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const netOperatingLossPost: BlogPost = {
  id: "110",
  slug: "us-net-operating-loss",
  title: "Net Operating Losses: How Business Losses Carry Forward",
  excerpt: "A business loss can reduce taxes in future years, but the rules limit how and when. How NOLs arise for individuals and corporations, the 80% limit and indefinite carryforward, the excess business loss cap that drops to $256,000 in 2026, and how the limits stack.",
  category: "Small Business",
  tags: ["Net Operating Loss", "NOL Carryforward", "Excess Business Loss", "Business Losses", "Startups", "Section 461(l)"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-business-interest-limitation-163j",
    "us-rd-tax-credit-startups",
    "us-c-corporation-taxes",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Net Operating Losses: How Business Losses Carry Forward",
    metaDescription: "How NOLs work in 2026: the 80% limit, indefinite carryforward, no general carryback, the $256,000/$512,000 excess business loss cap and loss limit order.",
    keywords: [
      "net operating loss carryforward",
      "nol rules",
      "excess business loss limitation 2026",
      "business loss deduction",
      "nol 80 percent limit",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "A net operating loss arises when business deductions exceed income for the year; it carries forward indefinitely to reduce future taxable income.",
    "NOLs arising after 2017 can offset only 80% of taxable income in a later year, and generally can't be carried back (farming losses are an exception).",
    "Before an individual's loss becomes an NOL, it must pass basis, at-risk and passive activity rules, then the excess business loss limit: $256,000 ($512,000 joint) for 2026.",
    "For corporations, an ownership change of more than 50% can sharply limit the use of existing NOLs under Section 382.",
  ],
  sources: [
    { label: "IRS: Publication 536, Net Operating Losses for Individuals, Estates and Trusts", url: "https://www.irs.gov/publications/p536" },
    { label: "IRS: About Form 461, Limitation on Business Losses", url: "https://www.irs.gov/forms-pubs/about-form-461" },
    { label: "Citrin Cooperman: Excess business loss limitation changes", url: "https://www.citrincooperman.com/In-Focus-Resource-Center/Modification-and-Extension-of-Limitation-on-Excess-Business-Losses-of-Noncorporate-Taxpayers" },
  ],
  content: {
    introduction: "Startups, businesses in a downturn and owners who make large equipment purchases can all end the year with a loss. The tax code lets that loss reduce taxes in other years, but only within limits that have tightened since 2018. For individual owners, a loss also has to clear several hurdles before it can offset other income. Understanding the order of those rules helps you plan when to take deductions and what to expect from a loss year.",
    sections: [
      {
        heading: "What a net operating loss is",
        body: [
          "For a corporation, an NOL is generally the excess of deductions over gross income for the year.",
          "For individuals, an NOL arises mainly from business losses (Schedule C, partnership or S corporation losses, Schedule F, and casualty losses), after removing nonbusiness deductions such as the standard deduction beyond nonbusiness income, and capital losses beyond capital gains. Wages count as business income in this calculation. The worksheets in IRS Publication 536 work out the figure.",
        ],
      },
      {
        heading: "Carryforward rules",
        body: [
          "NOLs arising in tax years beginning after 2017 carry forward indefinitely until used up. They generally can't be carried back, except farming losses (two years) and certain insurance company losses.",
          "In any later year, these NOLs can offset no more than 80% of taxable income (computed before the NOL deduction). Older NOLs from before 2018 keep their 20-year life and aren't subject to the 80% limit.",
          "Example: a company carries a $300,000 NOL into a year with $200,000 of taxable income. It can deduct $160,000 (80%), pay tax on $40,000, and carry $140,000 forward.",
        ],
        tip: "A large deduction you can choose to time, such as bonus depreciation or Section 179, is worth less if it only creates an NOL limited to 80% in later years. Sometimes spreading depreciation over several years produces a better overall result.",
      },
      {
        heading: "Before it's an NOL: the loss limitation order for owners",
        body: [
          "Pass-through owners apply limits in this order: 1. Basis: you can deduct losses only up to your basis in the S corporation stock or partnership interest (plus, for S corps, loans you made to the company). 2. At-risk: limited to amounts you could actually lose. 3. Passive activity: losses from businesses you don't materially participate in only offset passive income. 4. Excess business loss.",
          "Losses blocked at each step carry forward under that rule, not as NOLs, until the limitation no longer applies.",
        ],
      },
      {
        heading: "The excess business loss limit",
        body: [
          "Noncorporate taxpayers can't deduct net business losses (across all their businesses) above a threshold against nonbusiness income such as wages, interest and capital gains. The 2025 tax law made this permanent and reset the threshold: for 2026, it's $256,000 ($512,000 married filing jointly), down from $313,000 ($626,000) for 2025.",
          "The excess is treated as an NOL carryforward to the next year, where it's subject to the 80% limit.",
          "Example: a single owner with a $400,000 S corporation loss and $500,000 of investment income can deduct $256,000 in 2026; the other $144,000 becomes an NOL.",
          "The limit is calculated on Form 461 and matters especially for real estate investors using cost segregation and high earners with large startup losses.",
        ],
      },
      {
        heading: "Corporations and ownership changes",
        body: [
          "A C corporation's NOLs stay with the corporation; shareholders can't use them. After an ownership change of more than 50 percentage points over three years, typically from fundraising or acquisition, Section 382 limits the yearly use of pre-change NOLs to roughly the company's value times a published long-term tax-exempt rate. Venture-backed startups should track this.",
          "Research costs, now immediately deductible again, often create or increase startup NOLs; see our [R&D credit guide](/blogs/us-rd-tax-credit-startups). Businesses with large interest expense should also check the [interest limitation](/blogs/us-business-interest-limitation-163j), which can turn into a separate carryforward.",
        ],
      },
      {
        heading: "Reporting",
        body: [
          "Individuals report NOL carryforwards as a negative amount on Schedule 1 of Form 1040, keeping a schedule of each year's loss and how much has been used. Corporations report them on Form 1120. Keep the calculation records for as long as any part of the loss is being used, plus the period the IRS can examine the year you use it.",
        ],
      },
    ],
    faq: [
      {
        question: "How long can a net operating loss be carried forward?",
        answer: "NOLs arising after 2017 carry forward indefinitely. Pre-2018 NOLs generally expire after 20 years.",
      },
      {
        question: "Can I carry back a business loss?",
        answer: "Generally not for losses after 2020. Farming losses can be carried back two years.",
      },
      {
        question: "What is the excess business loss limit for 2026?",
        answer: "$256,000 for single filers and $512,000 for married couples filing jointly. Net business losses above that become an NOL carryforward.",
      },
      {
        question: "Why can't I use my entire NOL this year?",
        answer: "Post-2017 NOLs can offset only 80% of taxable income in any year; the rest continues to carry forward.",
      },
    ],
  },
};
