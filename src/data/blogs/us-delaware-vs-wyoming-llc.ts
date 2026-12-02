import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const delawareVsWyomingLlcPost: BlogPost = {
  id: "72",
  slug: "us-delaware-vs-wyoming-llc",
  title: "Delaware vs Wyoming vs Home State LLC: Which Is Better for Taxes?",
  excerpt: "Delaware and Wyoming are popular places to form an LLC, but forming there rarely changes your taxes. What each state really offers, the annual costs, the foreign registration catch, and when your home state is the better choice.",
  category: "State Taxes",
  tags: ["Delaware LLC", "Wyoming LLC", "LLC Formation", "State Taxes", "Foreign Registration", "Business Formation"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-llc-annual-fees-by-state",
    "us-llc-for-freelancers",
    "us-state-income-tax-guide",
  ],
  serviceSlug: "business-formation",
  seo: {
    metaTitle: "Delaware vs Wyoming vs Home State LLC for Taxes",
    metaDescription: "Delaware vs Wyoming vs your home state for an LLC: annual costs, state taxes, the foreign registration rule, and which choice fits which business.",
    keywords: [
      "delaware vs wyoming llc",
      "best state to form llc",
      "wyoming llc taxes",
      "delaware llc taxes",
      "home state llc vs delaware",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Where you form an LLC doesn't decide its federal tax, and usually doesn't decide its state tax either: that depends on where the business operates and where the owners live.",
    "An LLC doing business in your home state must usually register there as a foreign LLC, so an out-of-state LLC typically means paying two states' fees.",
    "Delaware's strengths are its business courts and investor familiarity; Wyoming's are low fees and no state income tax.",
    "For most small businesses operating in one state, forming at home is simplest and cheapest.",
  ],
  sources: [
    { label: "Delaware Division of Corporations", url: "https://corp.delaware.gov/" },
    { label: "Wyoming Secretary of State: Business Division", url: "https://sos.wyo.gov/Business/Default.aspx" },
    { label: "IRS: Limited liability company (LLC)", url: "https://www.irs.gov/businesses/small-businesses-self-employed/limited-liability-company-llc" },
  ],
  content: {
    introduction: "Online formation services often recommend Delaware or Wyoming, sometimes with promises of lower taxes or more privacy. For a business that actually operates somewhere else, the tax advantages are usually small or nonexistent, and the costs can be higher. This guide explains how state taxation of LLCs really works and when each choice makes sense.",
    sections: [
      {
        heading: "Formation state vs where you do business",
        body: [
          "The IRS taxes an LLC the same way wherever it's formed: as a disregarded entity, partnership or corporation, depending on its members and elections. Our [LLC taxation guide](/blogs/us-llc-taxation-guide) explains the classifications.",
          "State income tax follows activity and residence. A pass-through LLC's profit is taxed by the state where the owners live and by states where the business earns income, under each state's sourcing rules. An LLC formed in Wyoming but run from a home office in Illinois produces Illinois income for an Illinois resident. See our [state income tax guide](/blogs/us-state-income-tax-guide).",
          "If the LLC is doing business in your home state (an office, employees, or regular operations there), the home state generally requires it to register as a foreign LLC and pay that state's fees and taxes, in addition to the formation state's.",
        ],
      },
      {
        heading: "Delaware",
        body: [
          "Costs: a flat annual LLC tax, due June 1 for the prior year. It rose from $300 to $400 starting with the 2026 tax year, so the payment due June 1, 2027 is $400. Delaware LLCs file no annual report, but must keep a registered agent in the state.",
          "Taxes: Delaware has a personal and corporate income tax, but an LLC formed there with no Delaware operations and non-resident owners generally owes no Delaware income tax, only the annual tax.",
          "Why people choose it: the Court of Chancery and a large body of business case law, flexible LLC statutes, and familiarity to investors and lawyers. These matter most for companies with multiple investors, complex governance, or plans to raise outside capital, which is also why venture-backed startups usually form Delaware C corporations.",
        ],
      },
      {
        heading: "Wyoming",
        body: [
          "Costs: an annual report with a license tax of $60 minimum (more only if the LLC holds substantial assets in Wyoming), plus a registered agent.",
          "Taxes: no state personal income tax and no corporate income tax.",
          "Why people choose it: low ongoing cost, strong charging-order protection for LLC owners, and owner names not appearing in the public formation filings. For a business that operates in another state, though, the home state's taxes and fees still apply, and federal and bank requirements still identify the owners.",
        ],
      },
      {
        heading: "Your home state",
        body: [
          "For a business with its office, employees or customers in one state, forming there means one registration, one set of annual fees and one registered agent (which you can be yourself). Even in a higher-cost state such as California, forming in Wyoming doesn't avoid California's $800 annual tax if the LLC does business in California; it just adds Wyoming's fees.",
          "Compare annual costs before deciding: our [LLC annual fees by state guide](/blogs/us-llc-annual-fees-by-state) lists the main states.",
        ],
        tip: "A quick test: if you'd have to register the LLC in your home state anyway, forming elsewhere means paying for two states. That only makes sense if the formation state gives you something specific you need.",
      },
      {
        heading: "When an out-of-state LLC makes sense",
        body: [
          "Holding companies that own investments or other entities and have no operations in a high-tax state. Businesses with owners in different states, or with no physical presence anywhere, such as some online businesses run by non-US owners (who also have [Form 5472](/blogs/us-foreign-owned-llc-form-5472) obligations). Companies expecting outside investors that want Delaware law. Real estate held in a state other than where the owner lives is usually formed in the property's state, since that's where the business is.",
        ],
      },
      {
        heading: "Choosing in practice",
        body: [
          "For a freelancer, consultant, local service business or shop: form in your home state. For a startup planning to raise venture funding: a Delaware C corporation is the common choice (see [converting an LLC to a C corp](/blogs/us-convert-llc-to-c-corp)). For holding structures and multi-state ownership: compare Delaware, Wyoming and the states involved with an adviser.",
        ],
      },
    ],
    faq: [
      {
        question: "Does forming an LLC in Wyoming avoid state income tax?",
        answer: "Not if you live or operate in a state with income tax. Profit is taxed by your home state and where the business earns income, regardless of where the LLC is formed.",
      },
      {
        question: "Is a Delaware LLC better for taxes?",
        answer: "Rarely for a small business operating elsewhere. Delaware's advantages are legal, not tax. You'll usually pay Delaware's $400 annual tax plus your home state's fees.",
      },
      {
        question: "Do I have to register my out-of-state LLC in my home state?",
        answer: "Usually yes, if the LLC does business there. Most states require foreign LLC registration, with its own fees and annual reports.",
      },
      {
        question: "What is the cheapest state to keep an LLC in?",
        answer: "Wyoming is among the cheapest at a $60 minimum annual license tax, but for a business operating elsewhere the home state's costs still apply.",
      },
    ],
  },
};
