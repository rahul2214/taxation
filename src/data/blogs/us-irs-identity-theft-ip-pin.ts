import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const irsIdentityTheftIpPinPost: BlogPost = {
  id: "42",
  slug: "us-irs-identity-theft-ip-pin",
  title: "IRS Identity Theft: IP PIN and What to Do If Someone Filed in Your Name",
  excerpt: "If your e-filed return is rejected because someone already filed with your Social Security number, here's what to do: file on paper with Form 14039, report the theft, and get an Identity Protection PIN so it can't happen again.",
  category: "IRS Updates",
  tags: ["IRS Identity Theft", "IP PIN", "Form 14039", "Duplicate Return", "Tax Fraud", "Identity Protection"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "6 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-irs-letter-5071c",
    "us-tax-refund-delayed",
    "us-irs-letter-guide",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "IRS Identity Theft: Get an IP PIN & File Form 14039",
    metaDescription: "Someone filed a tax return in your name? File Form 14039, paper-file your real return, and protect future years with an IRS Identity Protection PIN.",
    keywords: [
      "irs identity theft",
      "ip pin",
      "form 14039",
      "duplicate return filed",
      "someone filed taxes with my ssn",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "If your e-file is rejected because a return was already filed with your SSN, file your real return on paper with Form 14039 attached.",
    "Don't file Form 14039 if you received an IRS identity verification letter such as 5071C; follow the letter's instructions instead.",
    "An Identity Protection PIN (IP PIN) is a six-digit number that stops anyone else filing with your SSN. Anyone can request one through their IRS online account.",
    "Confirmed identity theft victims receive an IP PIN automatically each year.",
  ],
  sources: [
    { label: "IRS: Get an Identity Protection PIN", url: "https://www.irs.gov/identity-theft-fraud-scams/get-an-identity-protection-pin" },
    { label: "IRS: Identity theft guide for individuals", url: "https://www.irs.gov/identity-theft-fraud-scams/identity-theft-guide-for-individuals" },
    { label: "IRS: About Form 14039, Identity Theft Affidavit", url: "https://www.irs.gov/forms-pubs/about-form-14039" },
    { label: "IRS: Understanding your Letter 5747C", url: "https://www.irs.gov/individuals/understanding-your-letter-5747c" },
  ],
  content: {
    introduction: "Tax-related identity theft happens when someone uses your Social Security number to file a return and claim a refund, often early in the filing season before you file. You usually find out when your own e-filed return is rejected, or when the IRS writes about a return you didn't send. It's fixable, though it can take time, and one simple step prevents it in future years.",
    sections: [
      {
        heading: "Signs your identity was used",
        body: [
          "Your e-filed return is rejected because a return with your Social Security number has already been filed. You receive an IRS letter about a return you didn't file, a refund you didn't request, or wages from an employer you never worked for. Your IRS online account shows a return or transcript you don't recognize.",
          "A letter asking you to verify your identity (5071C, 4883C or 5747C) is different: it means the IRS stopped a return that might not be yours. If you did file it, verify; if you didn't, say so. See [Letter 5071C explained](/blogs/us-irs-letter-5071c).",
        ],
      },
      {
        heading: "What to do if someone filed in your name",
        body: [
          "File your real return on paper, attaching Form 14039, Identity Theft Affidavit, and pay any tax due on time. You can also submit Form 14039 online. The IRS will investigate and process your genuine return; this can take many months, so respond quickly to any letters.",
          "Don't file Form 14039 if you received a 5071C, 4883C or 5747C letter; those letters have their own verification steps, and filing the affidavit as well slows things down.",
          "If wages appear on your account from an employer you don't know, someone may be using your number for work. Check your Social Security earnings record and report it.",
        ],
        tip: "Report identity theft beyond taxes at IdentityTheft.gov (the Federal Trade Commission), place a fraud alert or credit freeze with the credit bureaus, and change passwords for your email and financial accounts.",
      },
      {
        heading: "Get an Identity Protection PIN",
        body: [
          "An IP PIN is a six-digit number known only to you and the IRS. Once you have one, any return filed with your Social Security number (or ITIN) without the correct IP PIN is rejected, so a thief can't file in your name.",
          "Anyone who can verify their identity can request an IP PIN through their IRS online account. A new PIN is generated each year, and you enter the current one on your return, or give it to your preparer. Confirmed identity theft victims receive one automatically by mail each year.",
          "Spouses and dependents can each have their own IP PIN, which is useful in families where a child's number has been misused.",
        ],
      },
      {
        heading: "Spotting IRS scams",
        body: [
          "Many identity thefts start with a phishing email, text or phone call pretending to be the IRS. The IRS doesn't start contact by email, text or social media, doesn't ask for passwords or PINs, and doesn't demand payment by gift card or cryptocurrency.",
          "Be wary of messages about unclaimed refunds or tax credits that ask you to click a link. Check anything suspicious in your IRS online account instead; see [how to read an IRS letter](/blogs/us-irs-letter-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "What do I do if someone filed taxes with my SSN?",
        answer: "File your real return on paper with Form 14039, Identity Theft Affidavit, attached (or submit the form online), pay any tax due, and respond to IRS letters promptly. Then get an IP PIN for future years.",
      },
      {
        question: "Who can get an IRS IP PIN?",
        answer: "Anyone who can verify their identity can request one through their IRS online account. Confirmed identity theft victims receive one automatically each year.",
      },
      {
        question: "Does my IP PIN change every year?",
        answer: "Yes. The IRS generates a new IP PIN each year, available in your online account. Use the current one on that year's return.",
      },
      {
        question: "Should I file Form 14039 if I got a 5071C letter?",
        answer: "No. A 5071C (or 4883C or 5747C) letter has its own verification process. Follow the letter's instructions instead of filing Form 14039.",
      },
    ],
  },
};
