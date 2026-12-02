import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const irsLetterGuidePost: BlogPost = {
  id: "30",
  slug: "us-irs-letter-guide",
  title: "Got a Letter from the IRS? How to Read It and Respond",
  excerpt: "Most IRS letters are routine and can be fixed by mail. How to check a letter is genuine, find the notice number and deadline, understand the most common notices, and respond the right way.",
  category: "IRS Updates",
  tags: ["IRS Letter", "IRS Notice", "CP2000", "CP14", "IRS Scam", "Form 2848"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-tax-refund-delayed",
    "us-individual-tax-return-guide",
    "us-1099-nec-threshold",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "Got an IRS Letter? How to Read It and Respond",
    metaDescription: "Got a letter from the IRS? Check it's real, find the notice number and deadline, understand CP14, CP2000, CP504 and 5071C, and respond the right way.",
    keywords: [
      "irs letter",
      "irs notice",
      "letter from irs",
      "irs notice meaning",
      "how to respond to irs letter",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "The IRS starts contact by mail. Calls, texts, emails or social media messages demanding payment are almost always scams.",
    "The notice number (such as CP14 or CP2000) is in the top or bottom right corner. It tells you what the letter is about.",
    "Every letter has a response date. Missing it can mean losing appeal rights or moving the case to collection.",
    "You don't have to agree with a notice. Many proposed changes are reduced or withdrawn when you send the right documents.",
  ],
  sources: [
    { label: "IRS: Understanding your IRS notice or letter", url: "https://www.irs.gov/individuals/understanding-your-irs-notice-or-letter" },
    { label: "IRS: Understanding your CP2000 series notice", url: "https://www.irs.gov/individuals/understanding-your-cp2000-series-notice" },
    { label: "IRS: Tax scams and consumer alerts", url: "https://www.irs.gov/newsroom/tax-scams-consumer-alerts" },
    { label: "IRS: About Form 2848, Power of Attorney", url: "https://www.irs.gov/forms-pubs/about-form-2848" },
  ],
  content: {
    introduction: "An envelope from the IRS is stressful, but most letters are routine: a question about one item, a small balance, or a request to confirm your identity. The IRS sends millions of notices every year, and most are resolved by mail without an audit. What matters is reading the letter carefully, checking the deadline and responding in the right way.",
    sections: [
      {
        heading: "First, make sure it's really from the IRS",
        body: [
          "The IRS normally makes first contact by postal mail. It doesn't start contact by email, text or social media, it doesn't demand immediate payment by gift card, cryptocurrency or wire transfer, and it doesn't threaten arrest.",
          "Check that the letter appears in your IRS online account, which shows many notices you've been sent, or call the number printed on the IRS website rather than one in a suspicious letter. Payments should only go to the US Treasury, through IRS.gov or the payment options on the notice.",
        ],
        tip: "If you think someone has filed a return in your name, see the identity theft steps on IRS.gov and ask about an Identity Protection PIN, which stops anyone filing with your Social Security number without it.",
      },
      {
        heading: "How to read the letter",
        body: [
          "Find the notice or letter number, usually in the top or bottom right corner (for example CP14, CP2000 or Letter 5071C). Search it on IRS.gov to see a plain-language explanation of that specific notice.",
          "Then find the tax year, the amount (if any), the response date and what the IRS is asking you to do: pay, confirm, send documents, or nothing. Compare the letter with your copy of the return for that year.",
        ],
      },
      {
        heading: "The most common notices",
        body: [
          "CP14: you have a balance due. Pay, or set up a [payment plan](/blogs/us-irs-payment-plan), by the date shown. If you think it's wrong, call or write before the date.",
          "CP2000: income or payments reported to the IRS (on a W-2 or 1099) don't match your return, and the IRS proposes a change ([CP2000 explained](/blogs/us-cp2000-notice)). It is not a bill and not an audit. You can agree, partly agree or disagree with documents by the response date.",
          "CP501, CP503, CP504: reminders that you still owe, each more urgent ([what each means](/blogs/us-cp501-cp503-cp504)). A CP504 warns that the IRS may levy certain assets, such as a state tax refund.",
          "Letter 5071C or 4883C: the IRS needs to verify your identity before processing your return. Your refund is on hold until you do. See [Letter 5071C explained](/blogs/us-irs-letter-5071c).",
          "CP12 or CP11: the IRS corrected a math or other error on your return and your refund or balance changed. Check the correction against your return.",
        ],
      },
      {
        heading: "Responding the right way",
        body: [
          "Respond by the date on the letter. If you need more time, call the number on the notice and ask; the IRS often grants a short extension for document requests.",
          "If you agree, follow the instructions: sign and return the response form, pay, or set up a payment plan. If you disagree, explain why in writing and attach copies (never originals) of the supporting documents, such as a corrected 1099, receipts or proof of basis. Keep a copy of everything you send and use a trackable delivery method.",
          "Many CP2000 notices arise from items like a brokerage 1099-B reported without cost basis, a 1099 issued to the wrong taxpayer, or income already reported elsewhere on the return. Showing the full picture often reduces or eliminates the change.",
        ],
      },
      {
        heading: "What happens if you ignore it",
        body: [
          "Ignoring a notice rarely makes it go away. An unanswered CP2000 becomes a statutory notice of deficiency, which gives you a limited time to go to the US Tax Court before the tax is assessed. An unpaid balance moves through reminder notices to a final notice of intent to levy, after which the IRS can take wages or bank accounts.",
          "Interest and penalties keep growing in the meantime, and appeal rights are often tied to deadlines in specific letters. Acting early keeps the most options open.",
        ],
      },
      {
        heading: "When to get help",
        body: [
          "Consider professional help if the amount is large, the notice is about several years, it mentions an audit or examination, you've received a final notice of intent to levy, or you don't understand what the IRS is asking. A representative authorized on Form 2848 can speak to the IRS for you. If a letter opens an examination, see [IRS audits for small businesses](/blogs/us-irs-audit-small-business); businesses with Employee Retention Credit letters can read our [ERC review guide](/blogs/us-employee-retention-credit-review).",
          "If the IRS isn't resolving a problem through normal channels, or it is causing financial hardship, the Taxpayer Advocate Service can help at no cost.",
        ],
      },
    ],
    faq: [
      {
        question: "How do I know if an IRS letter is real?",
        answer: "Check that it has a notice number and that the notice appears in your IRS online account, or call the IRS using a number from IRS.gov. The IRS doesn't start contact by email, text or social media or demand payment by gift card or crypto.",
      },
      {
        question: "What happens if I don't respond to an IRS letter?",
        answer: "The IRS typically proceeds with the change or collection it described. A CP2000 can become a notice of deficiency, and unpaid balances can lead to a levy on wages or bank accounts. Interest and penalties also keep growing.",
      },
      {
        question: "Is a CP2000 notice an audit?",
        answer: "No. It's an automated proposal to adjust your return because third-party information didn't match. You can agree or disagree with documents by the response date.",
      },
      {
        question: "Can someone talk to the IRS for me?",
        answer: "Yes. A qualified representative can act for you once you sign Form 2848, Power of Attorney and Declaration of Representative.",
      },
    ],
  },
};
