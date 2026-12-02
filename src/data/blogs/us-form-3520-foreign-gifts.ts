import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const form3520ForeignGiftsPost: BlogPost = {
  id: "54",
  slug: "us-form-3520-foreign-gifts",
  title: "Foreign Gifts and Inheritances: When You Must File Form 3520",
  excerpt: "Receiving money from parents abroad or an inheritance from overseas usually isn't taxable in the US, but large amounts must be reported on Form 3520. The thresholds, deadlines, penalties and what to do if you missed the form.",
  category: "IRS Updates",
  tags: ["Form 3520", "Foreign Gift", "Foreign Inheritance", "Foreign Trust", "US Expats", "Information Reporting"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-fbar-filing-guide",
    "us-expat-tax-guide",
    "us-feie-vs-foreign-tax-credit",
  ],
  serviceSlug: "expat-tax-preparation",
  seo: {
    metaTitle: "Form 3520: Reporting Foreign Gifts and Inheritances",
    metaDescription: "When to file Form 3520 for gifts or inheritances from abroad: the $100,000 threshold, gifts from foreign companies, deadlines, penalties and late filing.",
    keywords: [
      "form 3520",
      "foreign gift reporting",
      "gift from parents abroad tax",
      "foreign inheritance tax us",
      "form 3520 penalty",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Gifts and inheritances from foreign individuals are generally not taxable to a US recipient, but must be reported on Form 3520 if they total more than $100,000 in a year.",
    "Gifts from related foreign persons are added together. Gifts from foreign corporations or partnerships have a much lower, inflation-adjusted threshold.",
    "Form 3520 is due with your income tax return (April 15, extendable to October 15) but filed separately.",
    "The late-filing penalty is 5% of the gift per month, up to 25%, so missed forms should be fixed promptly, with a reasonable-cause statement.",
  ],
  sources: [
    { label: "IRS: Large gifts or bequests from foreign persons", url: "https://www.irs.gov/node/6195" },
    { label: "IRS: Instructions for Form 3520", url: "https://www.irs.gov/instructions/i3520" },
    { label: "IRS: About Form 3520", url: "https://www.irs.gov/forms-pubs/about-form-3520" },
  ],
  content: {
    introduction: "Many US residents receive money from family abroad: help with a home purchase, support during studies, or an inheritance. The US doesn't tax the recipient on most of these transfers, but it does require large ones to be reported. Form 3520 is that report, and the penalty for skipping it can be far larger than people expect, even though no tax is due.",
    sections: [
      {
        heading: "Is the gift taxable?",
        body: [
          "Generally no. A US person who receives a gift or inheritance from a nonresident alien individual or a foreign estate doesn't pay US income tax or gift tax on it. Gift tax, where it applies, is the giver's responsibility, and foreign givers generally aren't subject to US gift tax on foreign assets.",
          "What becomes taxable is any income the money produces once you have it, such as interest, dividends or rent, and any gain when you later sell gifted property. Gifts from a foreign corporation or partnership can sometimes be recharacterized as taxable income.",
        ],
      },
      {
        heading: "When you must file Form 3520",
        body: [
          "From a foreign individual or foreign estate: if the total you received during the year from that person, including gifts from related foreign persons, exceeds $100,000. Gifts from your father and mother, for example, are added together.",
          "From a foreign corporation or partnership: if gifts exceed a much lower threshold that is adjusted for inflation each year (just over $20,000 for 2026). Check the current amount in the Form 3520 instructions.",
          "Form 3520 is also required for transactions with foreign trusts, such as receiving a distribution or a loan from one, or creating or funding one. Those rules are more complex and the penalties higher.",
        ],
        tip: "Gifts below the threshold don't need Form 3520, but large deposits from abroad can still prompt questions from your bank. Keep a simple record: who sent it, the date, the amount, and a note that it was a gift.",
      },
      {
        heading: "How and when to file",
        body: [
          "Form 3520 is due on the same date as your income tax return (April 15, 2027 for 2026 gifts) and is extended to October 15 if you extend your tax return. It's filed separately, not attached to your return, at the address in the instructions; check the current instructions for any electronic option.",
          "For gifts from individuals, you report the total and list each gift over $5,000; you generally don't need to name the giver unless the gift came from a foreign corporation or partnership. Expats living abroad who have their own deadline extension get the same extended due date.",
        ],
      },
      {
        heading: "Penalties and late filing",
        body: [
          "For an unreported foreign gift, the penalty is 5% of the amount of the gift for each month the form is late, up to 25%. On a $400,000 gift, that's up to $100,000, even though no tax was due. Penalties for foreign trust failures are larger.",
          "If you missed Form 3520, file it as soon as possible with a statement explaining reasonable cause, such as not knowing about the requirement despite ordinary care. The IRS can waive the penalty when the failure was due to reasonable cause and not willful neglect, but relief isn't automatic, so the statement matters.",
        ],
      },
      {
        heading: "Related reporting",
        body: [
          "If the gift is held in a foreign bank account, an [FBAR](/blogs/us-fbar-filing-guide) may also be required once your foreign accounts exceed $10,000 in total, and Form 8938 may apply to larger foreign assets.",
          "For expats who receive gifts from family in their country of residence, see our [US expat tax guide](/blogs/us-expat-tax-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "Do I have to pay tax on money received from parents abroad?",
        answer: "Generally no. Gifts from nonresident alien individuals aren't taxable income to the US recipient. If the total from your parents (and other related foreign persons) exceeds $100,000 in a year, you must report it on Form 3520.",
      },
      {
        question: "When is Form 3520 due?",
        answer: "On the due date of your income tax return, April 15 for most people, extended to October 15 if you extend your return. It's filed separately from the return.",
      },
      {
        question: "What is the penalty for not filing Form 3520 for a foreign gift?",
        answer: "5% of the gift amount for each month late, up to 25% of the gift. Filing as soon as possible with a reasonable-cause statement can reduce or remove the penalty.",
      },
      {
        question: "Is a foreign inheritance taxable in the US?",
        answer: "Generally not to the US recipient. It must be reported on Form 3520 if bequests and gifts from foreign persons exceed $100,000 in the year. Income earned on the inheritance afterwards is taxable.",
      },
    ],
  },
};
