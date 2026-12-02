import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const boiReportingPost: BlogPost = {
  id: "76",
  slug: "us-boi-reporting",
  title: "BOI Reporting in 2026: Who Still Has to File with FinCEN",
  excerpt: "The Corporate Transparency Act once required millions of US companies to report their owners to FinCEN. After the August 2026 final rule, US companies and US persons are permanently exempt. Who still has to file, and what to watch for.",
  category: "Small Business",
  tags: ["BOI Reporting", "FinCEN", "Corporate Transparency Act", "Beneficial Ownership", "LLC Compliance", "Foreign Companies"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "6 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-llc-for-freelancers",
    "us-foreign-owned-llc-form-5472",
    "us-ein-business-tax-setup",
  ],
  serviceSlug: "business-formation",
  seo: {
    metaTitle: "BOI Reporting in 2026: Who Still Has to File with FinCEN",
    metaDescription: "FinCEN's August 2026 final rule permanently exempts US companies from BOI reporting. Who still files, what foreign companies report, and scams to avoid.",
    keywords: [
      "boi reporting",
      "boi reporting 2026",
      "fincen beneficial ownership",
      "corporate transparency act llc",
      "do i need to file boi",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "FinCEN's final rule, issued August 11, 2026 and effective August 14, 2026, permanently exempts companies formed in the US from beneficial ownership information (BOI) reporting.",
    "Only foreign reporting companies (entities formed abroad and registered to do business in a US state) still file, and they don't report US-person owners.",
    "FinCEN said it will delete BOI previously submitted about domestic companies and US persons.",
    "A US LLC owned by a non-US person is still a domestic company and is exempt from BOI, but it still has IRS filings such as Form 5472.",
  ],
  sources: [
    { label: "FinCEN: Beneficial ownership information", url: "https://www.fincen.gov/boi" },
    { label: "Federal Register: BOI reporting requirement revision (final rule)", url: "https://www.federalregister.gov/documents/2026/08/14/2026-16576/beneficial-ownership-information-reporting-requirement-revision" },
    { label: "BDO: FinCEN final rule permanently relieves US companies of BOI reporting", url: "https://www.bdo.com/insights/tax/fincen-final-rule-permanently-relieves-us-companies-of-beneficial-ownership-reporting-obligations" },
  ],
  content: {
    introduction: "For most of 2024, small business owners were told they had to file a beneficial ownership information report with FinCEN or face steep penalties. Then came court challenges, a suspension, and in March 2025 an interim rule exempting US companies. In August 2026 FinCEN made that exemption permanent. If you own a US LLC or corporation, here's where things stand, and the narrow group that still has to file.",
    sections: [
      {
        heading: "What changed in 2026",
        body: [
          "The Corporate Transparency Act, passed in 2021, directed FinCEN to collect information about the individuals who own or control companies. FinCEN's original 2022 rule applied to an estimated 32 million domestic and foreign companies.",
          "On March 26, 2025, FinCEN issued an interim final rule that removed domestic companies from the reporting requirement and exempted US persons from being reported by foreign companies.",
          "On August 11, 2026, FinCEN issued a final rule, effective August 14, 2026, that adopts the interim rule permanently, with some additional exemptions. FinCEN estimates about 28,000 companies will now have to file. It also said it will delete previously reported information about domestic companies and US persons.",
        ],
      },
      {
        heading: "Who is exempt",
        body: [
          "Any entity created in the United States by filing with a secretary of state or similar office: LLCs, corporations, limited partnerships and the like, regardless of size or who owns them. No initial reports, updates or corrections are required.",
          "US persons who are beneficial owners of foreign reporting companies are exempt from having their information reported.",
          "This includes a US LLC wholly owned by a non-US person. It's a domestic company for BOI purposes and doesn't file, even though its owner is foreign.",
        ],
      },
      {
        heading: "Who still has to file",
        body: [
          "Foreign reporting companies: entities formed under the law of another country that have registered to do business in a US state or tribal jurisdiction, unless an exemption applies. They must report their foreign-person beneficial owners and must not include US persons. If all of a foreign reporting company's beneficial owners are US persons, it has nothing to report.",
          "Deadlines run from the company's registration to do business in the US. Foreign companies already registered when the interim rule took effect had until April 25, 2025; companies registering since then have 30 days from notice that their registration is effective.",
          "If you have a foreign company registered in a US state, confirm whether any of the remaining exemptions (for example, large operating companies or regulated entities) apply before filing.",
        ],
        tip: "Expect letters and emails, sometimes official-looking, saying your company must file a BOI report for a fee. For a US company, that's no longer true. FinCEN's own filing system is free, and FinCEN doesn't send unsolicited requests for payment.",
      },
      {
        heading: "Other ownership reporting still applies",
        body: [
          "The BOI exemption doesn't affect other rules that ask who owns a company:",
          "Banks still collect beneficial ownership information when you open a business account, under their own customer due-diligence rules.",
          "The IRS asks for a responsible party when you apply for an [EIN](/blogs/us-ein-business-tax-setup), and foreign-owned single-member LLCs file [Form 5472](/blogs/us-foreign-owned-llc-form-5472) every year, which identifies the foreign owner.",
          "States may set their own disclosure rules, separate from FinCEN's. If you form or register an entity, check the requirements of the states involved.",
        ],
      },
      {
        heading: "What this means for small business owners",
        body: [
          "For the large majority of US small businesses, BOI reporting is no longer something to budget or plan for. Annual state reports and franchise taxes still are; see our guide to [LLC annual fees by state](/blogs/us-llc-annual-fees-by-state). Rules can still change through legislation or litigation, so it's worth checking FinCEN's BOI page if you form a company with foreign involvement.",
        ],
      },
    ],
    faq: [
      {
        question: "Does my US LLC need to file a BOI report in 2026?",
        answer: "No. FinCEN's August 2026 final rule permanently exempts all companies formed in the United States from BOI reporting.",
      },
      {
        question: "Who still has to file BOI reports?",
        answer: "Foreign reporting companies, meaning entities formed outside the US that registered to do business in a US state, unless an exemption applies. They report only their non-US beneficial owners.",
      },
      {
        question: "Does a foreign-owned US LLC need to file BOI?",
        answer: "No. It's a domestic company and is exempt from BOI reporting, though it still has IRS filing requirements such as Form 5472 with a pro forma Form 1120.",
      },
      {
        question: "What happens to BOI reports I already filed?",
        answer: "FinCEN has said it will delete beneficial ownership information previously reported about domestic companies and US persons.",
      },
    ],
  },
};
