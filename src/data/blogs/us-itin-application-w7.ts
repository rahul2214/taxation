import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const itinApplicationW7Post: BlogPost = {
  id: "33",
  slug: "us-itin-application-w7",
  title: "ITIN: Who Needs One and How to Apply with Form W-7",
  excerpt: "An ITIN is a tax ID for people who need to file or appear on a US return but can't get a Social Security number. Who needs one, how to apply on Form W-7, the identity documents, processing times and renewal.",
  category: "IRS Updates",
  tags: ["ITIN", "Form W-7", "Nonresident Alien", "Certifying Acceptance Agent", "ITIN Renewal", "Tax ID"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-form-1040nr-nonresident-return",
    "us-substantial-presence-test",
    "us-claiming-dependents",
  ],
  serviceSlug: "international-tax",
  seo: {
    metaTitle: "ITIN Application: Who Needs One & How to File Form W-7",
    metaDescription: "Who needs an ITIN, how to apply with Form W-7, the documents, how to avoid mailing your passport, processing times and when ITINs expire.",
    keywords: [
      "itin application",
      "form w-7",
      "itin renewal",
      "certifying acceptance agent",
      "how to get an itin",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "An ITIN is for people who need a US tax ID but aren't eligible for a Social Security number. It doesn't give work authorization or benefits.",
    "Apply on Form W-7, usually attached to the federal tax return that requires the ITIN, with original or certified identity documents.",
    "Certifying Acceptance Agents and some IRS offices can verify your passport so you don't have to mail it.",
    "An ITIN expires if it isn't used on a federal return for three consecutive tax years.",
  ],
  sources: [
    { label: "IRS: Individual Taxpayer Identification Number (ITIN)", url: "https://www.irs.gov/individuals/individual-taxpayer-identification-number" },
    { label: "IRS: About Form W-7", url: "https://www.irs.gov/forms-pubs/about-form-w-7" },
    { label: "IRS: Renew an ITIN", url: "https://www.irs.gov/tin/itin/renew-an-itin" },
    { label: "IRS: Acceptance agent program", url: "https://www.irs.gov/individuals/acceptance-agent-program" },
  ],
  content: {
    introduction: "The IRS needs a taxpayer identification number for everyone on a federal tax return. Most people use a Social Security number. If you, your spouse or a dependent can't get one but still need to file, be listed on a return or claim a treaty benefit, the answer is an Individual Taxpayer Identification Number (ITIN), a nine-digit number that starts with 9.",
    sections: [
      {
        heading: "Who needs an ITIN",
        body: [
          "Common cases: nonresident aliens who must file a US return, for example to report US rental or business income or to claim a refund of withheld tax; nonresidents claiming a tax treaty benefit; resident aliens who are not eligible for a Social Security number; and spouses and dependents of US citizens or residents who are listed on a return but can't get one.",
          "Anyone eligible for a Social Security number should apply for that instead; you can't hold both. An ITIN is only for tax purposes. It doesn't authorize work in the US, change immigration status or make you eligible for Social Security benefits.",
          "Some credits are limited for ITIN holders. The child tax credit requires a Social Security number for the child, though a dependent with an ITIN can qualify you for the $500 credit for other dependents. See [who you can claim as a dependent](/blogs/us-claiming-dependents).",
        ],
      },
      {
        heading: "How to apply",
        body: [
          "Complete Form W-7 and, in most cases, attach it to the original federal tax return that requires the ITIN, such as a [Form 1040-NR](/blogs/us-form-1040nr-nonresident-return) or a joint Form 1040 listing a non-SSN spouse. The return is processed once the ITIN is issued. A few exceptions, such as certain treaty claims or third-party withholding, allow you to apply without a return, with supporting documents.",
          "Choose the right reason box on Form W-7, give your foreign address and US entry date where asked, and sign it. A parent or guardian can sign for a dependent child.",
        ],
        tip: "File the return and W-7 together by the return's due date, even though you don't have a number yet. The IRS treats the return as filed on time when it receives it.",
      },
      {
        heading: "Identity documents",
        body: [
          "You must prove identity and foreign status. A valid passport is the only document that proves both on its own. Without one, you need a combination of at least two current documents, such as a national ID card, foreign driver's license, birth certificate (for dependents under 18) or US visa, and dependents may need proof of US residence such as school or medical records.",
          "Documents must be originals or copies certified by the agency that issued them. Notarized copies are not accepted.",
        ],
      },
      {
        heading: "Ways to avoid mailing your passport",
        body: [
          "Certifying Acceptance Agents (CAAs) are authorized by the IRS to review identity documents for primary applicants and spouses, and for dependents' passports and birth certificates, then send certified copies to the IRS. You keep your originals.",
          "Some IRS Taxpayer Assistance Centers also verify documents by appointment. If you mail originals to the IRS, they are returned by mail, which can take several weeks after processing.",
        ],
      },
      {
        heading: "Processing time and expiry",
        body: [
          "The IRS has said a complete application can be processed in about seven weeks, longer during the January-to-April filing season and for applications sent from abroad. Missing information or documents are the main cause of delays, and the IRS will write to you if something is wrong.",
          "An ITIN expires if it isn't used on a federal tax return for any three consecutive tax years; it expires on December 31 after the third year. To renew, submit a new Form W-7 marked as a renewal, normally with the return you need it for. A return filed with an expired ITIN is still processed, but credits for that person can be delayed or denied until it's renewed.",
        ],
      },
    ],
    faq: [
      {
        question: "Who qualifies for an ITIN?",
        answer: "People who need a US taxpayer identification number for tax purposes but aren't eligible for a Social Security number, such as nonresidents who must file a return or claim a treaty benefit, and non-SSN spouses and dependents on a return.",
      },
      {
        question: "How long does it take to get an ITIN?",
        answer: "The IRS has said complete applications can be processed in about seven weeks, with longer times during the filing season and for applications from abroad.",
      },
      {
        question: "Do I have to mail my original passport for an ITIN?",
        answer: "Not necessarily. A Certifying Acceptance Agent or some IRS Taxpayer Assistance Centers can verify your passport and send certified copies, so you keep the original.",
      },
      {
        question: "When does an ITIN expire?",
        answer: "If it isn't used on a federal tax return for three consecutive tax years, it expires on December 31 of the third year. You can renew it with Form W-7.",
      },
    ],
  },
};
