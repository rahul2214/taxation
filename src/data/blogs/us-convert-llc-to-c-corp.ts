import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const convertLlcToCCorpPost: BlogPost = {
  id: "73",
  slug: "us-convert-llc-to-c-corp",
  title: "Converting an LLC to a C Corp Before Raising Money: Tax Consequences",
  excerpt: "Investors usually want a Delaware C corporation, so many founders convert their LLC before a priced round. The ways to convert, when it's tax-free, what happens to QSBS, and the timing and filing details to get right.",
  category: "Small Business",
  tags: ["LLC Conversion", "C Corporation", "Startups", "Venture Capital", "Section 351", "QSBS"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-qsbs-section-1202",
    "us-c-corporation-taxes",
    "us-delaware-vs-wyoming-llc",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "Converting an LLC to a C Corp: Tax Consequences",
    metaDescription: "Converting an LLC to a C corp before fundraising: conversion methods, when it's tax-free under Section 351, QSBS timing, and filing details to get right.",
    keywords: [
      "convert llc to c corp",
      "llc to c corp conversion tax",
      "llc to delaware c corp",
      "section 351 llc conversion",
      "llc conversion qsbs",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Venture investors generally invest in C corporations, so founders who started as an LLC usually convert before a priced round.",
    "Most conversions are tax-free under Section 351, but liabilities exceeding asset basis and certain other facts can create taxable gain.",
    "For QSBS, the holding period starts at conversion, and the stock's QSBS basis is the value of the business at that time, so pre-conversion growth doesn't qualify.",
    "There are several legal routes (statutory conversion, check-the-box election, merger or asset contribution). The choice affects state filings, contracts and the tax details.",
  ],
  sources: [
    { label: "IRS: About Form 8832, Entity Classification Election", url: "https://www.irs.gov/forms-pubs/about-form-8832" },
    { label: "IRS: Forming a corporation", url: "https://www.irs.gov/businesses/small-businesses-self-employed/forming-a-corporation" },
    { label: "IRS: Publication 542, Corporations", url: "https://www.irs.gov/publications/p542" },
  ],
  content: {
    introduction: "Many companies start as an LLC because it's cheap, flexible and taxed once. Then a venture investor asks for a Delaware C corporation. Converting is common and usually tax-free, but it isn't automatic, and decisions made during the conversion affect founders' taxes for years, especially the qualified small business stock exclusion. Here's what to know before you convert.",
    sections: [
      {
        heading: "Why investors want a C corporation",
        body: [
          "Most venture funds have tax-exempt and foreign investors who don't want the business income that flows through an LLC, and the funds don't want to file in every state the company operates. C corporations also make preferred stock, stock option plans and later acquisitions straightforward.",
          "For founders, a C corporation opens up the Section 1202 exclusion for qualified small business stock, which can make gain on a future sale tax-free. See our [QSBS guide](/blogs/us-qsbs-section-1202). The trade-off is corporate-level tax on profits; see [C corporation taxes](/blogs/us-c-corporation-taxes).",
        ],
      },
      {
        heading: "Ways to convert",
        body: [
          "Statutory conversion: many states, including Delaware, let an LLC convert directly into a corporation by filing a certificate of conversion. The legal entity continues, with its contracts and accounts, which is why this is often the simplest route. Converting a non-Delaware LLC into a Delaware corporation may need a conversion in both states or a domestication.",
          "Check-the-box election: an LLC can elect to be taxed as a corporation by filing Form 8832 while remaining an LLC under state law. This is rarely what investors want on its own, because they want a corporation with stock, but it can be part of a plan.",
          "Merger or contribution: the LLC (or its members) contributes its business to a newly formed corporation in exchange for stock, or merges into it. These routes are used when the company needs a clean new entity or a different state.",
          "Each route has a deemed tax form, such as the LLC contributing its assets to the corporation for stock and distributing the stock to members, and the form affects basis, holding periods and the corporation's balance sheet.",
        ],
      },
      {
        heading: "Is it taxable?",
        body: [
          "Usually not. Under Section 351, transferring property to a corporation in exchange for its stock is tax-free if the transferors control at least 80% of the corporation immediately afterward, which is normally true when the existing members convert.",
          "Watch for: liabilities assumed by the corporation that exceed the tax basis of the assets transferred, which creates gain; property subject to special rules, such as receivables of a cash-method business; and any cash or non-stock consideration paid to members.",
          "A multi-member LLC taxed as a partnership closes its tax year on conversion and files a final Form 1065 and K-1s. A single-member LLC's final activity is reported on the owner's return. The corporation then starts filing Form 1120.",
        ],
        tip: "Before converting, review the LLC's balance sheet with your tax adviser. Pay down or restructure debts that exceed asset basis, and clean up any owner loans, so the conversion doesn't trigger unexpected gain.",
      },
      {
        heading: "QSBS and timing",
        body: [
          "LLC interests aren't stock, so QSBS can only start once the company is a C corporation. The five-year (or for stock acquired after July 4, 2025, three-to-five-year tiered) holding period starts at conversion.",
          "Stock received for property is treated as having a basis, for QSBS purposes, equal to the property's fair market value at conversion. Gain that built up while the company was an LLC isn't eligible for the exclusion; only growth after conversion is. That's one reason some founders convert earlier than the first round, while the company's value is still low.",
          "The corporation must meet the gross asset test at the time of issuance (aggregate gross assets of no more than $75 million for stock issued after July 4, 2025), and later the active business test.",
        ],
      },
      {
        heading: "Other items to handle",
        body: [
          "EIN: a statutory conversion often keeps the existing EIN, but other routes may need a new one; check the specifics before filing.",
          "Founder stock and vesting: investors usually expect founder shares to vest. If shares subject to vesting are issued, founders typically file a Section 83(b) election within 30 days to avoid tax as the shares vest.",
          "State filings: register the corporation in states where it does business, close out the LLC's state accounts, and update payroll and sales tax registrations.",
          "Accounting and payroll: owners who were LLC members become employees of the corporation if they work in it; their pay moves to W-2 payroll.",
          "S corporation option: an LLC that has elected S corporation status may need to revoke the election or address it as part of the conversion, since venture investors and preferred stock aren't compatible with S status.",
        ],
      },
    ],
    faq: [
      {
        question: "Is converting an LLC to a C corp taxable?",
        answer: "Usually not, under Section 351, as long as the members control at least 80% of the corporation afterward and the corporation doesn't assume liabilities exceeding the assets' basis.",
      },
      {
        question: "Does LLC time count toward the QSBS holding period?",
        answer: "No. The holding period starts when the company becomes a C corporation, and only growth in value after conversion can qualify for the exclusion.",
      },
      {
        question: "When should a startup convert its LLC to a C corp?",
        answer: "Often before a priced investment round, and sometimes earlier to start the QSBS holding period while the company's value is still low.",
      },
      {
        question: "Does the LLC file a final return when it converts?",
        answer: "A multi-member LLC taxed as a partnership files a final Form 1065 for the period up to conversion; the corporation then files Form 1120.",
      },
    ],
  },
};
