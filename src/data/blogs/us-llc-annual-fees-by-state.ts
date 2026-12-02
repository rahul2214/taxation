import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const llcAnnualFeesByStatePost: BlogPost = {
  id: "64",
  slug: "us-llc-annual-fees-by-state",
  title: "LLC Annual Fees and Franchise Taxes by State",
  excerpt: "Forming an LLC is a one-time cost, but most states charge every year to keep it active. A guide to annual reports, franchise taxes and minimum fees in key states, including California's $800 tax and Delaware's 2026 increase.",
  category: "State Taxes",
  tags: ["LLC", "Annual Report", "Franchise Tax", "State Fees", "California LLC", "Delaware LLC"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-llc-for-freelancers",
    "us-llc-taxation-guide",
    "us-state-income-tax-guide",
  ],
  serviceSlug: "business-formation",
  seo: {
    metaTitle: "LLC Annual Fees and Franchise Taxes by State (2026)",
    metaDescription: "Annual LLC costs by state: report fees and franchise taxes, including California's $800 tax and Delaware's 2026 rise to $400.",
    keywords: [
      "llc annual fee by state",
      "llc franchise tax by state",
      "llc annual report fee",
      "california llc 800",
      "delaware llc annual tax",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Most states require an annual or biennial report with a fee; some also charge a franchise tax or minimum tax regardless of income.",
    "California charges at least $800 a year, plus an LLC fee once total income passes $250,000.",
    "Delaware's annual LLC tax rose from $300 to $400 starting with the 2026 tax year, first payable by June 1, 2027.",
    "If you form in one state and operate in another, you usually pay both states' annual costs. Always confirm current amounts with the state.",
  ],
  sources: [
    { label: "California FTB: Limited liability company", url: "https://www.ftb.ca.gov/file/business/types/limited-liability-company/index.html" },
    { label: "Texas Comptroller: Franchise tax", url: "https://comptroller.texas.gov/taxes/franchise/" },
    { label: "Delaware Division of Corporations: Pay taxes", url: "https://corp.delaware.gov/paytaxes/" },
    { label: "New York DTF: Annual filing fee for partnerships and LLCs", url: "https://www.tax.ny.gov/pit/efile/annual_filing_fee.htm" },
  ],
  content: {
    introduction: "When people compare states for an LLC, they usually look at the formation fee. The bigger long-term cost is what the state charges every year to keep the company in good standing. Those charges go by different names (annual report, annual list, franchise tax, minimum tax, privilege tax) and range from nothing to several hundred dollars, and more in a few states once revenue grows. Missing them can lead to late fees and, eventually, loss of good standing or administrative dissolution.",
    sections: [
      {
        heading: "The kinds of annual charges",
        body: [
          "Annual or biennial report: an information filing confirming the LLC's address, managers and registered agent, with a filing fee. Most states have one.",
          "Franchise or minimum tax: a tax for the privilege of existing or doing business in the state, owed even if the LLC earns nothing. California and Delaware are the best-known examples.",
          "Gross receipts or margin taxes: some states tax LLCs above a revenue threshold, such as Texas's franchise tax or Ohio's Commercial Activity Tax.",
          "Separately, a registered agent service, if you use one, typically charges its own annual fee.",
        ],
      },
      {
        heading: "Key states",
        body: [
          "California: an $800 annual franchise tax for every LLC organized, registered or doing business in the state, plus a $20 Statement of Information every two years. LLCs with total California income of $250,000 or more also pay an LLC fee on a sliding scale: $900 from $250,000, $2,500 from $500,000, $6,000 from $1 million, and $11,790 at $5 million or more. A first-year exemption that applied to LLCs formed from 2021 to 2023 has ended.",
          "Delaware: a flat annual LLC tax, due June 1 for the prior year, with no annual report. It rose from $300 to $400 effective January 1, 2026, so the payment due June 1, 2026 (for 2025) was $300 and the payment due June 1, 2027 (for 2026) is $400.",
          "Texas: no annual report fee. LLCs with annualized total revenue at or below the no-tax-due threshold ($2.65 million for 2026 and 2027 reports) owe no franchise tax and file only a Public Information Report by May 15; larger LLCs file a franchise tax report. See our [Texas franchise tax guide](/blogs/us-texas-franchise-florida-corporate-tax).",
          "Florida: $138.75 annual report, due between January 1 and May 1, with a steep late fee after that.",
          "Nevada: $350 a year, made up of the $150 annual list and the $200 state business license.",
          "New York: a biennial statement with a $9 fee, plus an annual filing fee (Form IT-204-LL) for LLCs with New York income. A single-member LLC that is a disregarded entity pays a flat $25; an LLC taxed as a partnership pays $25 to $4,500 depending on its New York-source gross income. New York also requires newly formed LLCs to publish notice of formation.",
          "Massachusetts: $500 annual report, among the highest flat fees. Maryland: $300 annual report. Tennessee: an annual report fee based on the number of members (at least $300), plus franchise tax.",
          "Lower-cost states: Wyoming charges a $60 minimum annual license tax, Michigan a $25 annual statement, Illinois $75, and Arkansas a $150 annual franchise tax. A few states, such as Arizona and Ohio, charge no annual report fee, though Ohio's Commercial Activity Tax applies above its threshold.",
        ],
        tip: "State fees change. Delaware's 2026 increase is a recent example. Before budgeting, check the amount on the Secretary of State or tax agency website for the year you're filing.",
      },
      {
        heading: "Forming in one state, working in another",
        body: [
          "Forming an LLC in Delaware, Wyoming or Nevada doesn't avoid your home state's charges (see [Delaware vs Wyoming vs home state](/blogs/us-delaware-vs-wyoming-llc)). If the LLC does business where you live, it generally must register there as a foreign LLC and pay that state's annual fees and taxes too. A California resident with a Wyoming LLC doing business in California still owes California's $800 tax, plus Wyoming's fees.",
          "For most small businesses and freelancers, forming in the home state is simpler and cheaper. Holding companies, venture-funded startups and businesses with no single home state have different considerations.",
          "State income tax is a separate matter: an LLC's profit passes through to the owners' personal returns, taxed by the states where they live and where the business earns income. See our [state income tax guide](/blogs/us-state-income-tax-guide).",
        ],
      },
      {
        heading: "What happens if you don't pay",
        body: [
          "Late fees and interest are the first step. If the report or tax stays unpaid, most states eventually revoke the LLC's good standing or administratively dissolve it, which can affect contracts, bank accounts and the liability protection the LLC was meant to provide. In California, unpaid annual tax keeps accruing until the LLC is formally cancelled, so closing a dormant LLC properly matters.",
          "If you're no longer using an LLC, file the state's dissolution or cancellation documents rather than letting it lapse.",
        ],
      },
      {
        heading: "Factoring fees into the LLC decision",
        body: [
          "Annual costs are a real part of deciding whether an LLC is worth it, especially for a small side business. Our guide on whether [freelancers need an LLC](/blogs/us-llc-for-freelancers) weighs them against the benefits, and our [LLC taxation guide](/blogs/us-llc-taxation-guide) explains the federal tax side.",
          "Foreign owners of US LLCs pay the same state fees and also have federal filings to keep up with; see our [Form 5472 guide](/blogs/us-foreign-owned-llc-form-5472).",
        ],
      },
    ],
    faq: [
      {
        question: "Which state has the highest annual LLC fee?",
        answer: "California, with a minimum $800 annual franchise tax plus a $20 biennial Statement of Information and an additional LLC fee once total income reaches $250,000. Massachusetts has the highest flat annual report fee at $500.",
      },
      {
        question: "How much is the Delaware LLC annual tax?",
        answer: "$400 for the 2026 tax year, due June 1, 2027, up from $300. Delaware LLCs don't file an annual report.",
      },
      {
        question: "Do Texas LLCs pay an annual fee?",
        answer: "There's no annual report fee. LLCs with revenue at or below the no-tax-due threshold ($2.65 million for 2026 and 2027 reports) owe no franchise tax but must file a Public Information Report by May 15.",
      },
      {
        question: "Do I pay fees in two states if my LLC is formed out of state?",
        answer: "Usually yes. If the LLC does business in your home state, it must register there as a foreign LLC and pay that state's annual fees in addition to the formation state's.",
      },
    ],
  },
};
