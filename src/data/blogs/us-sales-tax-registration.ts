import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const salesTaxRegistrationPost: BlogPost = {
  id: "79",
  slug: "us-sales-tax-registration",
  title: "Sales Tax Registration and Filing for Small Businesses",
  excerpt: "If you sell taxable goods or services, you need a sales tax permit before you collect a cent. How to know what's taxable, register with the state, charge the right rate, handle resale and exemption certificates, and file returns on time.",
  category: "State Taxes",
  tags: ["Sales Tax", "Sales Tax Permit", "Seller's Permit", "Resale Certificate", "Small Business", "Sales Tax Returns"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-sales-tax-nexus-online-sellers",
    "us-month-end-close-checklist",
    "us-ein-business-tax-setup",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Sales Tax Registration and Filing for Small Businesses",
    metaDescription: "How to register for a sales tax permit, decide what's taxable, charge the right rate, use resale certificates and file sales tax returns on time.",
    keywords: [
      "sales tax registration",
      "how to get a sales tax permit",
      "seller's permit",
      "sales tax filing small business",
      "resale certificate",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "You must register for a sales tax permit in a state before collecting tax there, whether nexus comes from a physical presence or from sales volume.",
    "Taxability varies widely: most states tax physical goods, while services, software and digital products are taxed only in some.",
    "Collect exemption and resale certificates from customers who don't pay tax, or you may owe the tax yourself.",
    "File every return on time, including zero returns where the state requires them; collected sales tax is the state's money, not yours.",
  ],
  sources: [
    { label: "Streamlined Sales Tax Governing Board: Registration", url: "https://www.streamlinedsalestax.org/" },
    { label: "Avalara: States eliminating economic nexus transaction thresholds", url: "https://www.avalara.com/us/en/blog/states-eliminating-economic-nexus-transaction-thresholds.html" },
    { label: "Sales Tax Institute: Economic nexus state by state chart", url: "https://salestaxinstitute.com/resources/economic-nexus-state-guide" },
  ],
  content: {
    introduction: "Sales tax is collected by businesses on behalf of states and local governments. If you sell taxable products or services in a state where you have nexus, you must register, collect the right amount from customers, and pay it over on a regular schedule. It's one of the few taxes where a small business can owe money it never received, so getting the setup right from the start matters.",
    sections: [
      {
        heading: "Step 1: Work out where you must register",
        body: [
          "Your home state: if you have a store, office or inventory in a state with a sales tax and sell taxable items, register there.",
          "Other states: you may need to register where you have employees, inventory or other physical presence, or where your sales exceed the state's economic nexus threshold (commonly $100,000 a year). Our guide to [sales tax nexus for online sellers](/blogs/us-sales-tax-nexus-online-sellers) covers the thresholds.",
          "Five states (Alaska, Delaware, Montana, New Hampshire and Oregon) have no statewide sales tax, though many Alaska localities do.",
        ],
      },
      {
        heading: "Step 2: Decide what's taxable",
        body: [
          "Most states tax sales of tangible personal property, with exemptions that vary: groceries, prescription drugs and clothing are often exempt or taxed at lower rates.",
          "Services are taxable in only some states, and which services varies, from repairs and installation to landscaping or data processing. Software and digital goods (downloads, streaming, software as a service) are taxable in many states but not all.",
          "Shipping charges are taxable in some states and not others, and can depend on how they appear on the invoice. Check each state's rules for what you sell before you start charging.",
        ],
      },
      {
        heading: "Step 3: Register",
        body: [
          "Apply with the state's department of revenue or taxation, usually online. You'll need your business's legal name, [EIN](/blogs/us-ein-business-tax-setup), entity type, owners' details, business address, what you sell, and expected sales. Most states issue the permit free or for a small fee; a few charge more or require a security deposit for some businesses.",
          "Many cities and counties also have local sales taxes. In most states they're administered by the state on the same return; in some home-rule jurisdictions (such as certain Colorado and Louisiana localities) you may register separately.",
          "Selling in several member states? The Streamlined Sales Tax program offers one free registration covering its member states.",
        ],
      },
      {
        heading: "Step 4: Charge the right rate",
        body: [
          "Origin-based states tax sales at the rate where the seller is located. Most states are destination-based: the rate depends on where the customer receives the item, including local rates, which can change several times a year. For anything beyond a single location, use the rate tools built into your point-of-sale or ecommerce platform, or sales tax software.",
          "Show the tax separately on receipts and invoices. Some states don't allow you to advertise that you'll absorb the tax.",
        ],
        tip: "Set up a separate bank account or reserve for collected sales tax and move the tax there with each deposit. Spending collected tax and then falling short at filing time is one of the most common small business tax problems.",
      },
      {
        heading: "Step 5: Exemption and resale certificates",
        body: [
          "Customers who buy items to resell, or who are exempt (such as nonprofits, government agencies or manufacturers buying exempt materials), give you a certificate showing why no tax applies. Keep a valid certificate on file for every untaxed sale. If you're audited without one, the state can assess the tax on you.",
          "You can use your own permit to buy inventory for resale without paying tax, by giving your supplier a resale certificate. Items you use in the business (supplies, equipment) are generally taxable to you; if your supplier didn't charge tax on them, you may owe use tax.",
        ],
      },
      {
        heading: "Step 6: File and pay",
        body: [
          "States assign a filing frequency (monthly, quarterly or annually) based on your volume, and may change it as your sales grow. Returns report gross sales, exempt sales, taxable sales and tax due by jurisdiction. Many states require a return even for periods with no sales.",
          "Some states give a small discount for filing on time; late filing brings penalties and interest. Build sales tax into your [month-end close](/blogs/us-month-end-close-checklist) so the return is ready from the same reconciled numbers.",
          "If you stop selling in a state, close your account so the state doesn't keep expecting returns.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I need a sales tax permit?",
        answer: "Yes, if you sell taxable goods or services in a state where you have nexus. You must register before you start collecting tax there.",
      },
      {
        question: "How much does a sales tax permit cost?",
        answer: "Many states issue permits free or for a small fee. A few charge more or require a security deposit for certain businesses.",
      },
      {
        question: "Are services subject to sales tax?",
        answer: "Only in some states and for some services. Physical goods are taxed in most sales tax states; service taxation varies widely.",
      },
      {
        question: "Do I have to file a sales tax return if I had no sales?",
        answer: "In many states, yes. Missing a zero return can trigger penalties or an estimated assessment.",
      },
    ],
  },
};
