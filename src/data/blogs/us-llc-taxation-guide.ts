import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const llcTaxationGuidePost: BlogPost = {
  id: "19",
  slug: "us-llc-taxation-guide",
  title: "How Is an LLC Taxed? Single-Member, Multi-Member and S Corp Election",
  excerpt: "An LLC is a state-law entity, not a tax category. By default a single-member LLC is taxed like a sole proprietorship and a multi-member LLC like a partnership, but either can elect S or C corporation status. Here is how each works and what it files.",
  category: "Small Business",
  tags: ["LLC", "Single-Member LLC", "Multi-Member LLC", "S Corp Election", "Form 8832", "Form 2553"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "llc-vs-scorp-tax-savings-guide",
    "us-small-business-tax-guide",
    "us-form-7004-business-extension",
  ],
  serviceSlug: "business-formation",
  seo: {
    metaTitle: "How Is an LLC Taxed? Single-Member, Multi-Member, S Corp",
    metaDescription: "How LLCs are taxed: default rules for single-member and multi-member LLCs, electing S or C corporation status, the forms each files and the 2027 deadlines.",
    keywords: [
      "how is an llc taxed",
      "llc tax filing",
      "single member llc taxes",
      "llc tax return",
      "llc s corp election",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "A single-member LLC is disregarded by default: its profit goes on the owner's Schedule C and is subject to self-employment tax.",
    "A multi-member LLC is a partnership by default: it files Form 1065 by March 15 and gives each member a Schedule K-1.",
    "Any LLC can elect to be taxed as a C corporation (Form 8832) or an S corporation (Form 2553). For a calendar-year LLC, the S election for 2027 is generally due March 15, 2027.",
    "S corporations can't have nonresident alien owners, so foreign-owned LLCs can't use the S election.",
  ],
  sources: [
    { label: "IRS: Limited liability company (LLC)", url: "https://www.irs.gov/businesses/small-businesses-self-employed/limited-liability-company-llc" },
    { label: "IRS: About Form 8832, Entity Classification Election", url: "https://www.irs.gov/forms-pubs/about-form-8832" },
    { label: "IRS: About Form 2553, Election by a Small Business Corporation", url: "https://www.irs.gov/forms-pubs/about-form-2553" },
    { label: "FinCEN: Beneficial ownership information reporting", url: "https://www.fincen.gov/boi" },
  ],
  content: {
    introduction: "An LLC (limited liability company) is created under state law to protect its owners from the business's debts. The IRS doesn't have a separate LLC tax system. Instead, it puts every LLC into one of four existing categories: disregarded entity, partnership, S corporation or C corporation. Which one applies depends on how many members the LLC has and what elections it makes, and it decides the return, the deadline and how much tax the owners pay.",
    sections: [
      {
        heading: "Single-member LLC: taxed like a sole proprietorship",
        body: [
          "By default, an LLC with one owner is a disregarded entity. It files no separate federal income tax return. The owner reports income and expenses on Schedule C of Form 1040 (or Schedule E for rental property), due April 15, 2027 for 2026, and pays self-employment tax on the net profit.",
          "Disregarded for income tax doesn't mean invisible. A single-member LLC with employees uses its own EIN for payroll taxes and must file payroll returns, and it may owe state fees or taxes in its own name.",
        ],
        tip: "A single-member LLC owned by a foreign person must still file a pro forma Form 1120 with Form 5472 each year to report transactions with its owner, even if it has no US income. The penalty for missing it is large; see our [Form 5472 guide](/blogs/us-foreign-owned-llc-form-5472).",
      },
      {
        heading: "Multi-member LLC: taxed like a partnership",
        body: [
          "By default, an LLC with two or more members is a partnership. It files Form 1065 by March 15, 2027 for the 2026 year and sends each member a Schedule K-1 showing their share of income, deductions and credits. The LLC itself pays no federal income tax. See our [Form 1065 and K-1 guide](/blogs/us-form-1065-partnership-return).",
          "Members pay tax on their share of profit whether or not the money was distributed to them. Members who work in the business generally pay self-employment tax on their share. A spouse-owned LLC in a community property state can sometimes choose to be treated as a single-member LLC instead.",
          "Late Form 1065 filings carry a monthly penalty for each member, so file Form 7004 by March 15 if the return won't be ready. See our [Form 7004 guide](/blogs/us-form-7004-business-extension).",
        ],
      },
      {
        heading: "Electing S corporation status",
        body: [
          "An LLC can elect to be taxed as an S corporation by filing Form 2553. The owners who work in the business are then paid a reasonable salary through payroll, which is subject to Social Security and Medicare taxes, and the remaining profit passes through on Form 1120-S without self-employment tax. Once profit is well above a reasonable salary, this can save a meaningful amount of tax; see [LLC vs S corp](/blogs/llc-vs-scorp-tax-savings-guide) for the math.",
          "For the election to apply from the start of a calendar tax year, file Form 2553 within two months and 15 days of the start of that year: by March 15, 2027 for 2027. A new LLC has two months and 15 days from when it starts operating. If you missed the deadline, the IRS offers late election relief in many cases when you have reasonable cause.",
          "S corporations have strict eligibility rules: no more than 100 shareholders, only one class of stock, and only individuals who are US citizens or residents (plus certain trusts and estates) as owners. A nonresident alien owner makes an S election impossible.",
        ],
      },
      {
        heading: "Electing C corporation status",
        body: [
          "An LLC can file Form 8832 to be taxed as a C corporation. The LLC then files Form 1120 and pays the flat 21% corporate tax, and owners pay tax again on dividends. It can make sense for businesses that reinvest most of their profit, plan to raise venture capital, or may qualify for the exclusion on sales of qualified small business stock (which generally requires a C corporation).",
          "Once you change classification with Form 8832, you generally can't change it again for 60 months, so model the long-term cost before electing.",
        ],
      },
      {
        heading: "State taxes and other filings",
        body: [
          "Many states charge LLCs an annual fee or franchise tax whatever their federal classification. California, for example, charges LLCs a minimum annual tax of $800 plus a fee based on gross receipts above a threshold. Some states also tax LLCs on income or gross receipts. See [LLC annual fees and franchise taxes by state](/blogs/us-llc-annual-fees-by-state).",
          "Under FinCEN's 2026 final rule, LLCs formed in the United States no longer have to file beneficial ownership information (BOI) reports. LLCs formed abroad and registered to do business in a US state still do.",
          "For the bigger picture, including payroll, estimated taxes and deductions, see our [small business tax guide](/blogs/us-small-business-tax-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "Does a single-member LLC file a separate tax return?",
        answer: "Not by default. Its income and expenses go on the owner's Schedule C (Form 1040). It files separately only if it elects corporate status, or as a pro forma Form 1120 with Form 5472 if it is foreign-owned.",
      },
      {
        question: "When is a multi-member LLC tax return due?",
        answer: "Form 1065 for the 2026 tax year is due March 15, 2027, or September 15, 2027 with a Form 7004 extension.",
      },
      {
        question: "Should my LLC elect S corporation status?",
        answer: "It can save self-employment tax once profit is comfortably above a reasonable salary for the work you do, but it adds payroll costs and a separate return. Compare the savings with those costs before electing.",
      },
      {
        question: "Can a foreign owner have an LLC taxed as an S corp?",
        answer: "No. S corporation shareholders must be US citizens or residents (or certain trusts and estates). A foreign-owned LLC is taxed as a disregarded entity, a partnership or a C corporation.",
      },
    ],
  },
};
