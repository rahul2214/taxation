import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const formW9BackupWithholdingPost: BlogPost = {
  id: "16",
  slug: "us-form-w9-backup-withholding",
  title: "Form W-9, 1099s and Backup Withholding: Paying Contractors Correctly",
  excerpt: "Collect a Form W-9 before you pay a contractor and you avoid most 1099 problems. Here is what the form asks for, how to verify it, and when you must withhold 24% backup withholding.",
  category: "Small Business",
  tags: ["Form W-9", "Backup Withholding", "TIN Matching", "1099-NEC", "Contractors", "B-Notice"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "6 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-1099-nec-threshold",
    "us-business-tax-deadlines",
    "top-10-small-business-tax-deductions-checklist",
  ],
  serviceSlug: "bookkeeping",
  seo: {
    metaTitle: "Form W-9 & Backup Withholding: A Guide for Businesses",
    metaDescription: "How to collect Form W-9 from contractors, verify the TIN, handle IRS CP2100 B-notices and when to apply 24% backup withholding before filing 1099-NEC.",
    keywords: [
      "form w-9",
      "backup withholding",
      "tin matching",
      "collect w-9",
      "cp2100 b notice",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Ask every contractor for a Form W-9 before the first payment. It gives you the name, taxpayer identification number (TIN) and tax classification you need for a 1099.",
    "If a payee doesn't give you a TIN, or the IRS tells you the TIN is wrong, you generally must withhold 24% of reportable payments as backup withholding.",
    "IRS TIN Matching, free for payers who file information returns, lets you check name and TIN combinations before you file.",
    "Foreign contractors give you Form W-8BEN or W-8BEN-E instead of a W-9.",
  ],
  sources: [
    { label: "IRS: About Form W-9", url: "https://www.irs.gov/forms-pubs/about-form-w-9" },
    { label: "IRS: Backup withholding", url: "https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding" },
    { label: "IRS Publication 1281: Backup Withholding for Missing and Incorrect Name/TIN(s)", url: "https://www.irs.gov/pub/irs-pdf/p1281.pdf" },
    { label: "IRS: Taxpayer Identification Number (TIN) Matching", url: "https://www.irs.gov/tax-professionals/taxpayer-identification-number-tin-matching" },
  ],
  content: {
    introduction: "Most 1099 headaches in January come from information you could have collected in the spring: a contractor's legal name, their Social Security number or EIN, and whether they are a corporation. Form W-9 collects all three. Getting it before you pay, and checking it, protects you from penalties for incorrect 1099s and from having to withhold tax on your contractors' behalf.",
    sections: [
      {
        heading: "What Form W-9 is for",
        body: [
          "Form W-9, Request for Taxpayer Identification Number and Certification, is filled in by the person you pay and kept by you. You don't send it to the IRS. You use it to complete Forms 1099-NEC and 1099-MISC, which from 2026 are generally required when you pay someone $2,000 or more in a year; see [the new 1099-NEC threshold](/blogs/us-1099-nec-threshold).",
          "On the form, the payee gives their legal name and business name, their federal tax classification (individual or sole proprietor, C corporation, S corporation, partnership, trust or estate, or LLC with its tax classification), any exemption codes, their address and their TIN. They then certify, under penalty of perjury, that the TIN is correct and that they are not subject to backup withholding.",
        ],
        tip: "Make the W-9 part of onboarding: no W-9, no first payment. It is much easier to get the form before you pay someone than after.",
      },
      {
        heading: "Checking the name and TIN",
        body: [
          "A sole proprietor can give either their Social Security number or an EIN, but the name on the form must match the number: the individual's name with an SSN, or the name the EIN was issued to. A single-member LLC that hasn't elected corporate treatment is disregarded, so the W-9 should show the owner's name and TIN, with the LLC name as the business name.",
          "Payers who file information returns can register for the IRS TIN Matching program through IRS e-Services and check up to 25 name and TIN combinations online at a time, or larger batches by file upload. A mismatch caught before you file is a quick correction; one caught after filing becomes a notice.",
          "The tax classification box tells you whether a 1099 is needed: payments to C and S corporations are generally exempt, except payments for legal and medical services.",
        ],
      },
      {
        heading: "When backup withholding applies",
        body: [
          "Backup withholding is federal income tax you hold back from a payment and pay to the IRS on the payee's behalf. The rate is 24%. You generally must start backup withholding on reportable payments when the payee doesn't give you a TIN, or when the IRS notifies you that the name and TIN combination is incorrect and the payee doesn't fix it in time. The IRS can also tell you to withhold if the payee has underreported interest or dividends.",
          "Backup-withheld amounts are reported on the payee's 1099 and on Form 945, the annual return for nonpayroll withholding, which is due January 31 (February 1, 2027 for 2026, since January 31 is a Sunday). The payee claims the withholding as a credit on their own return.",
        ],
      },
      {
        heading: "B-notices: what to do when the IRS says a TIN is wrong",
        body: [
          "After you file, the IRS may send a CP2100 or CP2100A notice listing 1099s where the name and TIN don't match its records. For each payee on the list, you must send a \"B-notice\" and a new W-9 within the time set in IRS Publication 1281, and start backup withholding if the payee doesn't respond with a corrected TIN.",
          "A first B-notice asks the payee for a new, signed W-9. A second B-notice within three years for the same account requires the payee to validate the TIN with the Social Security Administration (for an SSN) or the IRS (for an EIN). Keep copies of every notice and response.",
        ],
        tip: "A CP2100 is not a penalty notice, but ignoring it can lead to one. Put the response deadlines in your calendar as soon as it arrives.",
      },
      {
        heading: "Foreign contractors, storage and security",
        body: [
          "Contractors who are not US persons do not complete a W-9. Individuals give you Form W-8BEN and entities Form W-8BEN-E, and you report payments to them on Form 1042-S if US tax withholding rules apply, rather than on a 1099. Services performed entirely outside the United States by a foreign person are generally not US-source income. See [paying foreign contractors](/blogs/us-w8ben-foreign-contractors).",
          "A W-9 contains a Social Security or employer number, so treat it as sensitive: collect it through a secure portal rather than plain email, restrict who can see it, and keep it for at least four years after the last payment it covers.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I need a W-9 if I pay a contractor less than $2,000?",
        answer: "It's still good practice. You often don't know at the first payment whether a contractor will cross $2,000 in the year, and the W-9 confirms whether they are a corporation, which affects reporting.",
      },
      {
        question: "What is the backup withholding rate?",
        answer: "24% of reportable payments.",
      },
      {
        question: "Do I send Form W-9 to the IRS?",
        answer: "No. You keep the W-9 in your records and use it to prepare Form 1099. The IRS only receives the 1099.",
      },
      {
        question: "What if a contractor refuses to give me a W-9?",
        answer: "You generally must start backup withholding at 24% on payments to them and report the payments and withholding on Form 1099 and Form 945. Keep a record of your requests.",
      },
    ],
  },
};
