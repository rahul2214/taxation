import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const taxRefundDelayedPost: BlogPost = {
  id: "28",
  slug: "us-tax-refund-delayed",
  title: "Where Is My Tax Refund? Why IRS Refunds Get Delayed and What to Do",
  excerpt: "Most e-filed refunds with direct deposit arrive within 21 days. When yours doesn't, the reason is usually one of a handful: EITC holds, identity checks, errors, offsets or paper. How to check status and what to do about each.",
  category: "IRS Updates",
  tags: ["Tax Refund", "Where's My Refund", "Refund Delay", "Identity Verification", "PATH Act", "Refund Offset"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-irs-letter-guide",
    "us-earned-income-tax-credit",
    "us-individual-tax-return-guide",
  ],
  serviceSlug: "irs-notice-audit-help",
  seo: {
    metaTitle: "Where Is My Refund? Why IRS Refunds Are Delayed",
    metaDescription: "Why your IRS refund is late: the 21-day rule, EITC holds, identity letters, errors, offsets and the end of paper checks, and what to do about each.",
    keywords: [
      "where is my refund",
      "irs refund delay",
      "refund status",
      "tax refund taking long",
      "irs refund 21 days",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "The IRS issues most refunds in less than 21 days for e-filed returns with direct deposit and no problems.",
    "Refunds that include the EITC or additional child tax credit can't be issued before mid-February.",
    "Identity verification letters (such as 5071C) stop a refund until you respond. Respond quickly and only through official IRS channels.",
    "The IRS generally stopped issuing paper refund checks after September 30, 2025. Give bank details on your return to avoid delays.",
  ],
  sources: [
    { label: "IRS: Where's My Refund?", url: "https://www.irs.gov/wheres-my-refund" },
    { label: "IRS: Phase-out of paper tax refund checks (IR-2025-94)", url: "https://www.irs.gov/newsroom/irs-to-phase-out-paper-tax-refund-checks-starting-with-individual-taxpayers" },
    { label: "IRS: Questions and answers about Executive Order 14247", url: "https://www.irs.gov/node/154941" },
    { label: "Taxpayer Advocate Service", url: "https://www.taxpayeradvocate.irs.gov/" },
  ],
  content: {
    introduction: "Most refunds arrive faster than people expect: the IRS says e-filed returns with direct deposit and no issues are usually paid in under 21 days. When a refund is late, the cause is nearly always one of a short list of reasons, and most of them can be identified from the IRS refund tracker or a letter. Here is how to find out what is happening and what to do.",
    sections: [
      {
        heading: "How to check your refund status",
        body: [
          "Use Where's My Refund on IRS.gov or the IRS2Go app, about 24 hours after you e-file (four weeks after mailing a paper return). You need your Social Security number or ITIN, filing status and the exact refund amount. It shows three stages: return received, refund approved and refund sent. Your IRS online account shows the same status plus any notices.",
          "The tracker updates once a day, usually overnight, so checking more often doesn't help. IRS phone agents generally can't see more than the tracker unless it has been 21 days or more since you e-filed, or six weeks since you mailed a return.",
        ],
      },
      {
        heading: "The common reasons for a delay",
        body: [
          "Earned income or additional child tax credit: by law the IRS can't release a refund that includes either credit before mid-February, even if you file in January. The whole refund is held. See [the earned income tax credit](/blogs/us-earned-income-tax-credit).",
          "Identity verification: if a return looks like possible identity theft, the IRS stops it and sends a letter, often Letter 5071C, asking you to verify your identity online or by phone. Nothing moves until you do; see [Letter 5071C explained](/blogs/us-irs-letter-5071c).",
          "Errors and adjustments: a math error, a missing form, a credit the IRS disallows or a mismatch with a W-2 or 1099 sends the return for manual review. You'll get a notice explaining any change.",
          "Paper returns: paper returns are processed by hand and take far longer than e-filed ones. [Amended returns](/blogs/us-amended-tax-return-1040x) (Form 1040-X) can take 16 weeks or more.",
        ],
        tip: "Identity-check letters are a favorite of scammers too. Only verify through IRS.gov or the phone number printed on the letter, and check the letter appears in your IRS online account.",
      },
      {
        heading: "Your refund was smaller than expected",
        body: [
          "If part or all of your refund was used to pay a debt, you'll receive a notice. Past-due federal tax is taken first. Through the Treasury Offset Program, refunds can also be applied to past-due child support, federal agency debts such as defaulted student loans, state income tax and certain unemployment compensation debts.",
          "If the offset was for your spouse's debt on a joint return, you may be able to recover your share with Form 8379, Injured Spouse Allocation. See [married filing jointly vs separately](/blogs/us-married-filing-jointly-vs-separately).",
        ],
      },
      {
        heading: "Direct deposit and the end of paper checks",
        body: [
          "Under Executive Order 14247, the IRS began phasing out paper refund checks on September 30, 2025, and generally stopped issuing them to individuals after that date, with limited exceptions. Most refunds now go by direct deposit or other electronic methods.",
          "Enter your bank routing and account numbers carefully on your return. If the bank rejects the deposit, for example because the account is closed or the name doesn't match, the IRS has to reissue the refund, which adds weeks. People without bank accounts can use options such as prepaid debit cards and some mobile payment apps.",
        ],
      },
      {
        heading: "When to escalate",
        body: [
          "If more than 21 days have passed since you e-filed (or six weeks since mailing) and the tracker shows no reason, call the IRS. If you've received a letter, follow its instructions and respond by the date given; see [how to read an IRS letter](/blogs/us-irs-letter-guide).",
          "If the delay is causing real financial hardship, such as an eviction notice or an unpaid utility bill, or the IRS hasn't resolved the issue by the date it promised, the Taxpayer Advocate Service, an independent office within the IRS, may be able to help. It doesn't charge for its help.",
        ],
      },
    ],
    faq: [
      {
        question: "How long does an IRS refund take?",
        answer: "Most refunds for e-filed returns with direct deposit and no issues are issued in less than 21 days. Paper returns, amended returns and returns that need review take longer.",
      },
      {
        question: "Why is my refund still processing?",
        answer: "Common reasons are the mid-February hold for EITC and additional child tax credit refunds, an identity verification check, an error or mismatch the IRS is reviewing, or a paper return. Check Where's My Refund and your IRS online account for notices.",
      },
      {
        question: "Can I still get a paper refund check?",
        answer: "Generally not. The IRS began phasing out paper refund checks for individuals on September 30, 2025 and now issues refunds electronically except in limited cases. Give direct deposit details on your return.",
      },
      {
        question: "Why did I get less refund than I expected?",
        answer: "Either the IRS adjusted your return (you'll get a notice explaining the change) or the refund was offset for a past-due debt such as federal or state tax, child support or a federal agency debt.",
      },
    ],
  },
};
