import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const irsLetter5071cPost: BlogPost = {
  id: "43",
  slug: "us-irs-letter-5071c",
  title: "IRS Letter 5071C: How to Verify Your Identity and Release Your Refund",
  excerpt: "A 5071C letter means the IRS stopped your return until it can confirm you filed it. How to verify online or by phone, what to have ready, the 4883C and 5747C variants, and how long your refund takes afterwards.",
  category: "IRS Updates",
  tags: ["Letter 5071C", "IRS Identity Verification", "Letter 4883C", "Letter 5747C", "ID.me", "Refund Delay"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "6 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-tax-refund-delayed",
    "us-irs-identity-theft-ip-pin",
    "us-irs-letter-guide",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "IRS Letter 5071C: Verify Your Identity & Get Your Refund",
    metaDescription: "Got IRS Letter 5071C? How to verify your identity online or by phone, the 4883C and 5747C letters, and why your refund can take up to 9 weeks.",
    keywords: [
      "5071c",
      "irs identity verification",
      "letter 4883c",
      "id.me irs",
      "irs verify return",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Letter 5071C means the IRS needs to verify your identity before it processes your return and releases any refund.",
    "Verify online through the IRS identity verification service (signing in with ID.me), or by calling the number on the letter.",
    "Letter 4883C requires a phone call, and Letter 5747C an in-person visit to an IRS office.",
    "After you verify, processing can take up to 9 weeks. Check Where's My Refund after 2 to 3 weeks.",
  ],
  sources: [
    { label: "IRS: Understanding your 5071C notice", url: "https://www.irs.gov/individuals/understanding-your-5071c-notice" },
    { label: "IRS: Verify your return", url: "https://www.irs.gov/idverify" },
    { label: "Taxpayer Advocate Service: Letter 5071C", url: "https://www.taxpayeradvocate.irs.gov/notices/letter-5071-c" },
    { label: "IRS: Understanding your Letter 5747C", url: "https://www.irs.gov/individuals/understanding-your-letter-5747c" },
  ],
  content: {
    introduction: "To fight refund fraud, the IRS stops returns that look unusual and asks the person named on them to confirm they filed it. If you receive Letter 5071C, your return isn't rejected and you're not in trouble, but nothing happens, including your refund, until you respond. The process is usually quick once you know what you need.",
    sections: [
      {
        heading: "Why you received it",
        body: [
          "The IRS sends identity verification letters when a return shows signs of possible identity theft, such as a new address, a big change in income or refund, a different bank account, or simply a random check. It's a precaution: the IRS wants to make sure the return was filed by you before releasing money.",
          "Check that the letter is genuine. It should have the notice number in the corner and direct you to IRS.gov or a phone number you can find on IRS.gov. Don't use links or numbers from an email or text; the IRS doesn't send these by email.",
        ],
      },
      {
        heading: "What to have ready",
        body: [
          "The 5071C letter itself, the tax return it refers to (the copy you filed, including schedules and W-2s), and the previous year's return if you filed one. For online verification, you'll also need a government-issued photo ID, such as a driver's license, state ID or passport, and a phone to create or sign in to an ID.me account.",
        ],
      },
      {
        heading: "How to verify",
        body: [
          "Online: use the IRS identity verification service at IRS.gov, signing in with ID.me. You can verify identity with a photo of your ID and a selfie, or by a live video call with an ID.me agent if you'd rather not use biometrics. You'll then answer questions about the return. This is usually the fastest route.",
          "By phone: call the toll-free number on the letter during the hours shown, with your documents in front of you. People under 18 and some others can't use the online service and must call.",
          "If you didn't file the return, say so. The IRS will remove it from your record, and you should then file your own return if you haven't already; see [IRS identity theft and the IP PIN](/blogs/us-irs-identity-theft-ip-pin).",
        ],
      },
      {
        heading: "The 4883C and 5747C letters",
        body: [
          "Letter 4883C asks the same question but has no online option: you must call the Taxpayer Protection Program number on the letter. Letter 5747C requires you to verify in person at an IRS Taxpayer Assistance Center, by appointment.",
          "For all three letters, don't file Form 14039, Identity Theft Affidavit, unless the IRS tells you to. It isn't needed and can slow things down.",
        ],
      },
      {
        heading: "After you verify",
        body: [
          "Once your identity is confirmed, the IRS says it may take up to 9 weeks to process your return and issue your refund or apply it to next year's estimated tax. Check Where's My Refund or the IRS2Go app after 2 to 3 weeks. If the IRS finds other problems, it will contact you again.",
          "To avoid repeat letters, consider getting an Identity Protection PIN, which you can request through your IRS online account. If you're still waiting well beyond 9 weeks, see [why refunds get delayed](/blogs/us-tax-refund-delayed) for when to escalate, including the Taxpayer Advocate Service.",
        ],
        tip: "Respond as soon as the letter arrives. The 9-week clock only starts after you've verified, so every week of delay adds to the wait for your refund.",
      },
    ],
    faq: [
      {
        question: "What does IRS Letter 5071C mean?",
        answer: "The IRS received a return in your name and needs you to verify your identity, and confirm you filed it, before it processes the return or releases any refund.",
      },
      {
        question: "How do I respond to a 5071C letter?",
        answer: "Verify online through the IRS identity verification service using ID.me, or call the number on the letter. Have the letter, the return in question and your prior-year return ready.",
      },
      {
        question: "How long does it take to get my refund after verifying my identity?",
        answer: "Up to 9 weeks, according to the IRS. Check Where's My Refund after 2 to 3 weeks; if the IRS finds other issues, it will contact you.",
      },
      {
        question: "Is Letter 5071C a scam?",
        answer: "Genuine 5071C letters come by mail and direct you to IRS.gov or a number listed on IRS.gov. Be suspicious of emails or texts claiming to be from the IRS, and verify only through official IRS channels.",
      },
    ],
  },
};
