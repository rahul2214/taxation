import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const firptaWithholdingPost: BlogPost = {
  id: "53",
  slug: "us-firpta-withholding",
  title: "Selling US Property as a Foreigner: FIRPTA Withholding Explained",
  excerpt: "When a foreign person sells US real estate, the buyer usually must withhold 15% of the sale price for the IRS, whatever the profit. The exceptions, how to reduce withholding with Form 8288-B, the seller's tax return and how to get the excess back.",
  category: "IRS Updates",
  tags: ["FIRPTA", "Foreign Seller", "Form 8288", "Form 8288-B", "US Real Estate", "Nonresident"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-form-1040nr-nonresident-return",
    "us-itin-application-w7",
    "us-substantial-presence-test",
  ],
  serviceSlug: "international-tax",
  seo: {
    metaTitle: "FIRPTA Withholding Explained: Foreigners Selling US Property",
    metaDescription: "FIRPTA for foreign sellers of US real estate: the 15% rule, 10% and 0% residence exceptions, Form 8288-B, the 20-day deadline and getting a refund.",
    keywords: [
      "firpta",
      "firpta withholding",
      "form 8288-b",
      "foreign seller us property tax",
      "nonresident selling us real estate",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "When the seller is a foreign person, the buyer generally must withhold 15% of the amount realized (the sale price, not the gain).",
    "If an individual buyer will use the property as a residence: 0% withholding up to $300,000, and 10% from $300,001 to $1,000,000.",
    "The buyer sends the withholding with Forms 8288 and 8288-A within 20 days of the sale. A Form 8288-B withholding certificate can reduce it.",
    "The seller files a US return (usually Form 1040-NR) to report the actual gain and recover any excess withholding.",
  ],
  sources: [
    { label: "IRS: FIRPTA withholding", url: "https://www.irs.gov/individuals/international-taxpayers/firpta-withholding" },
    { label: "IRS: Exceptions from FIRPTA withholding", url: "https://www.irs.gov/individuals/international-taxpayers/exceptions-from-firpta-withholding" },
    { label: "IRS: About Form 8288-B", url: "https://www.irs.gov/forms-pubs/about-form-8288-b" },
    { label: "IRS Publication 515: Withholding of Tax on Nonresident Aliens and Foreign Entities", url: "https://www.irs.gov/publications/p515" },
  ],
  content: {
    introduction: "The Foreign Investment in Real Property Tax Act (FIRPTA) makes sure foreign owners pay US tax when they sell US real estate. It does that by requiring the buyer to withhold part of the purchase price and send it to the IRS. Because the withholding is based on the price, not the profit, it can be far more than the tax actually owed, so foreign sellers should plan ahead.",
    sections: [
      {
        heading: "Who FIRPTA applies to",
        body: [
          "FIRPTA applies when a foreign person (a nonresident alien individual, foreign corporation, foreign partnership, foreign trust or foreign estate) disposes of a US real property interest, such as a house, condo, land or commercial building, or shares in certain US real-estate-heavy corporations.",
          "Whether an individual is foreign is decided by US tax residency, not citizenship of the property: a green card holder or someone who meets the [substantial presence test](/blogs/us-substantial-presence-test) is not foreign for FIRPTA. US sellers sign a certificate of non-foreign status at closing so the buyer knows no withholding is needed.",
        ],
      },
      {
        heading: "Withholding rates",
        body: [
          "The general rule is 15% of the amount realized, which is usually the sale price, including any debt the buyer takes over.",
          "Lower rates apply when an individual buyer acquires the property to use as a residence: no withholding if the amount realized is $300,000 or less, and 10% if it is more than $300,000 but not more than $1,000,000. Above $1,000,000, the rate is 15% whatever the use. The buyer or a family member must have definite plans to live there at least half the days it is used in each of the first two years.",
          "Example: a foreign seller sells a rental condo for $600,000 to an investor. The buyer withholds $90,000 (15%), even if the seller's actual gain is $50,000 and the real tax is a fraction of that.",
        ],
      },
      {
        heading: "The buyer's responsibility",
        body: [
          "The buyer is the withholding agent. They must withhold at closing and send the money to the IRS with Forms 8288 and 8288-A within 20 days of the transfer. If they don't, the buyer can be liable for the tax, plus penalties and interest. In practice the closing or escrow agent usually handles it.",
        ],
        tip: "If you're buying from a seller whose status is unclear, ask for the non-foreign certification early. Learning at closing that the seller is foreign can delay the sale.",
      },
      {
        heading: "Reducing withholding with Form 8288-B",
        body: [
          "A foreign seller can apply on Form 8288-B for a withholding certificate that reduces or eliminates the withholding to match the expected tax, for example where the gain is small, the sale is at a loss or a nonrecognition rule applies. The seller needs a US taxpayer identification number; individuals without one can apply for an [ITIN](/blogs/us-itin-application-w7).",
          "If the application is filed on or before closing, the buyer can hold the withheld amount until the IRS decides, and then pay over the reduced amount within 20 days of the IRS's response. Applying well before closing is the best way to avoid tying up cash.",
        ],
      },
      {
        heading: "The seller's tax return",
        body: [
          "FIRPTA withholding is a prepayment, not the final tax. The seller must file a US return for the year of sale, usually [Form 1040-NR](/blogs/us-form-1040nr-nonresident-return) for individuals or Form 1120-F for foreign corporations, report the real gain (after the cost basis, improvements, selling costs and depreciation recapture), and claim the withholding as a credit shown on Form 8288-A. Any excess is refunded.",
          "The seller may also owe state tax and should check state withholding rules, which some states, such as California, apply to sales by nonresidents. Keep purchase records, improvement receipts and depreciation history; they decide how much tax is due.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the FIRPTA withholding rate?",
        answer: "Generally 15% of the amount realized. If an individual buyer will use the property as a residence, it's 0% up to $300,000 and 10% from $300,001 to $1,000,000.",
      },
      {
        question: "Who pays FIRPTA withholding?",
        answer: "It comes out of the foreign seller's proceeds, but the buyer is legally responsible for withholding it and sending it to the IRS within 20 days of the sale.",
      },
      {
        question: "Can FIRPTA withholding be reduced?",
        answer: "Yes. The seller can apply for a withholding certificate on Form 8288-B to reduce or eliminate withholding based on the expected tax, ideally before closing.",
      },
      {
        question: "How does a foreign seller get FIRPTA withholding back?",
        answer: "By filing a US tax return for the year of sale, usually Form 1040-NR, reporting the actual gain and claiming the withholding as a credit. Any amount above the tax owed is refunded.",
      },
    ],
  },
};
