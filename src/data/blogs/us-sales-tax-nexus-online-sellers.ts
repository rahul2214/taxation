import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const salesTaxNexusOnlineSellersPost: BlogPost = {
  id: "75",
  slug: "us-sales-tax-nexus-online-sellers",
  title: "Sales Tax Nexus for Online Sellers: When You Must Register in Other States",
  excerpt: "Since the Wayfair decision, selling into a state can require you to collect its sales tax even with no presence there. How physical and economic nexus work, the common thresholds, the 2026 changes, marketplace rules and what to do once you cross a line.",
  category: "State Taxes",
  tags: ["Sales Tax", "Economic Nexus", "Online Sellers", "Ecommerce", "Wayfair", "Marketplace Facilitator"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-sales-tax-registration",
    "us-1099-k-online-sellers",
    "us-state-income-tax-guide",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Sales Tax Nexus for Online Sellers: When to Register",
    metaDescription: "Economic nexus explained for online sellers: physical vs economic nexus, the $100,000 thresholds, 2026 changes, marketplace sales and next steps.",
    keywords: [
      "economic nexus sales tax",
      "sales tax nexus online sellers",
      "economic nexus thresholds by state",
      "wayfair sales tax",
      "do i need to collect sales tax in other states",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "You must collect a state's sales tax once you have nexus there, either a physical presence or enough sales into the state (economic nexus).",
    "The most common economic nexus threshold is $100,000 of sales in the current or previous year; a few large states use $250,000 or $500,000.",
    "States are dropping the old 200-transaction test: Illinois removed it on January 1, 2026 and Kentucky on August 1, 2026.",
    "Sales through marketplaces like Amazon or Etsy are usually taxed by the marketplace, but some states still count them toward your threshold.",
  ],
  sources: [
    { label: "Avalara: States eliminating economic nexus transaction thresholds", url: "https://www.avalara.com/us/en/blog/states-eliminating-economic-nexus-transaction-thresholds.html" },
    { label: "Sales Tax Institute: Economic nexus state by state chart", url: "https://salestaxinstitute.com/resources/economic-nexus-state-guide" },
    { label: "Streamlined Sales Tax Governing Board", url: "https://www.streamlinedsalestax.org/" },
  ],
  content: {
    introduction: "Before 2018, an online seller generally only had to collect sales tax in states where it had a physical presence. The Supreme Court's decision in South Dakota v. Wayfair changed that: states can now require remote sellers to collect tax based on their sales into the state alone. Every state with a sales tax has since adopted an economic nexus rule. For a growing ecommerce business, tracking where you cross those lines is now a core compliance task.",
    sections: [
      {
        heading: "What nexus means",
        body: [
          "Nexus is the connection with a state that obliges a business to register, collect and remit that state's sales tax. Without nexus, the customer technically owes use tax, but the seller has no duty to collect.",
          "Physical nexus comes from a presence in the state: an office, store or warehouse, employees or contractors working there, and in many states inventory stored there, including inventory in a fulfillment center such as Amazon FBA. Attending trade shows can create nexus in some states.",
          "Economic nexus comes from sales volume alone, measured against a dollar threshold (and in some states a transaction count) over a set period.",
        ],
      },
      {
        heading: "The thresholds",
        body: [
          "Most states use $100,000 of sales into the state during the current or previous calendar year. Some larger states use higher figures: California and Texas use $500,000, New York uses $500,000 and more than 100 transactions (both must be met), and Alabama and Mississippi use $250,000.",
          "Transaction counts are disappearing. Illinois dropped its 200-transaction test on January 1, 2026 and Kentucky on August 1, 2026, and roughly 15 jurisdictions still keep a 200-transaction alternative alongside the dollar test, including Georgia, Maryland, Michigan, Minnesota, New Jersey and Ohio. Where it still applies, a seller of low-priced items can cross 200 sales long before $100,000.",
          "States also differ on what counts: gross sales or only retail sales, whether exempt sales are included, and the measurement period (calendar year, previous 12 months, or previous four quarters).",
          "Alaska has no statewide sales tax but many local jurisdictions do, and they apply their own remote seller rules. Delaware, Montana, New Hampshire and Oregon have no general sales tax.",
        ],
        tip: "Run a state-by-state report of your sales for the current and previous calendar year at least quarterly. Most ecommerce platforms can export sales by ship-to state, which is what counts for most nexus tests.",
      },
      {
        heading: "Marketplace sales",
        body: [
          "Every state with a sales tax now has a marketplace facilitator law: platforms such as Amazon, Etsy, eBay and Walmart collect and remit tax on sales made through them. You don't collect tax on those sales yourself.",
          "But marketplace sales can still count toward your own threshold. Some states exclude them for individual sellers; others include them, so a seller with $90,000 of Amazon sales and $20,000 of website sales into one state may have nexus for the website sales. Inventory in a marketplace warehouse can also create physical nexus regardless of thresholds.",
        ],
      },
      {
        heading: "What to do when you cross a threshold",
        body: [
          "Register with the state's revenue department before you start collecting. Each state sets when collection must begin, often the first day of the next month or the next transaction after crossing. Our [sales tax registration guide](/blogs/us-sales-tax-registration) walks through the process.",
          "Set up your checkout to charge the right rate. Many states are destination-based, meaning the rate depends on the customer's location, including local taxes. Sales tax software or your platform's tax settings handle this.",
          "File returns on the schedule the state assigns (monthly, quarterly or annually), even in periods with no sales if the state requires it.",
          "The Streamlined Sales Tax program lets sellers register in its member states through one free registration, and in some cases get free certified software.",
        ],
      },
      {
        heading: "If you crossed thresholds in the past",
        body: [
          "If you've had nexus for a while without collecting, you may owe the tax you should have collected, plus penalties and interest, even though you never charged it to customers. Voluntary disclosure agreements, which most states offer, usually limit how far back you have to pay and waive penalties if you come forward before the state contacts you.",
          "Sales tax is separate from income tax. Nexus for sales tax doesn't automatically mean you owe state income tax there, though some states apply their own economic nexus rules for income or franchise taxes; see our [state income tax guide](/blogs/us-state-income-tax-guide).",
        ],
      },
      {
        heading: "Records to keep",
        body: [
          "Sales by state and period, tax collected and remitted, exemption and resale certificates from customers, and marketplace reports. Your payment platforms' [Forms 1099-K](/blogs/us-1099-k-online-sellers) report gross sales for income tax; they don't tell you anything about sales tax, so don't rely on them for nexus.",
        ],
      },
    ],
    faq: [
      {
        question: "What is economic nexus?",
        answer: "A requirement to collect a state's sales tax based on your sales into that state, even if you have no physical presence there. It was allowed by the Supreme Court's 2018 Wayfair decision.",
      },
      {
        question: "What is the most common economic nexus threshold?",
        answer: "$100,000 of sales into the state in the current or previous calendar year. California, Texas and New York use $500,000, and Alabama and Mississippi use $250,000.",
      },
      {
        question: "Do Amazon sales count toward economic nexus?",
        answer: "It depends on the state. The marketplace collects the tax on those sales, but some states still count them toward your threshold, and inventory in a fulfillment center can create physical nexus.",
      },
      {
        question: "Do states still use the 200-transaction threshold?",
        answer: "About 15 jurisdictions still do, but the number is shrinking. Illinois removed it on January 1, 2026 and Kentucky on August 1, 2026.",
      },
    ],
  },
};
