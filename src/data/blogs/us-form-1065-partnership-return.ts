import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const form1065PartnershipReturnPost: BlogPost = {
  id: "65",
  slug: "us-form-1065-partnership-return",
  title: "Form 1065 and Schedule K-1: Partnership Tax Returns Explained",
  excerpt: "Partnerships and multi-member LLCs file Form 1065 every year and give each partner a Schedule K-1. Who files, the March 15 deadline, what the K-1 shows, how partners report it, and the per-partner late-filing penalty.",
  category: "Small Business",
  tags: ["Form 1065", "Schedule K-1", "Partnership", "Multi-Member LLC", "Business Tax Return", "Pass-Through"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-llc-taxation-guide",
    "us-form-7004-business-extension",
    "us-form-1120s-s-corp-return",
  ],
  serviceSlug: "small-business-tax-preparation",
  seo: {
    metaTitle: "Form 1065 and Schedule K-1: Partnership Returns Explained",
    metaDescription: "Form 1065 explained: who files, the March 15 deadline, what Schedule K-1 shows, guaranteed payments, partner basis and the per-partner late penalty.",
    keywords: [
      "form 1065",
      "schedule k-1 partnership",
      "partnership tax return",
      "multi member llc tax return",
      "form 1065 due date",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Every partnership, including a multi-member LLC that hasn't elected corporate status, files Form 1065 each year, even with no income.",
    "The partnership itself usually pays no federal income tax; each partner reports their share from Schedule K-1 on their own return.",
    "For calendar-year partnerships the return and K-1s are due March 15, extendable six months with Form 7004.",
    "Late filing is penalized per partner, per month, up to 12 months, even if no tax is owed.",
  ],
  sources: [
    { label: "IRS: About Form 1065", url: "https://www.irs.gov/forms-pubs/about-form-1065" },
    { label: "IRS: Instructions for Form 1065", url: "https://www.irs.gov/instructions/i1065" },
    { label: "IRS: Partner's instructions for Schedule K-1 (Form 1065)", url: "https://www.irs.gov/instructions/i1065sk1" },
  ],
  content: {
    introduction: "When two or more people run a business together without incorporating, the IRS treats it as a partnership. That includes most multi-member LLCs. The partnership files Form 1065, an information return that calculates the business's income and splits it among the partners on Schedule K-1. Partners then pay tax on their shares, whether or not the cash was distributed. This guide covers the return, the K-1 and the deadlines that catch partnerships out.",
    sections: [
      {
        heading: "Who files Form 1065",
        body: [
          "Any domestic partnership: general partnerships, limited partnerships, limited liability partnerships, and LLCs with two or more members that haven't elected to be taxed as a corporation. Our [LLC taxation guide](/blogs/us-llc-taxation-guide) explains the default classifications.",
          "The filing requirement doesn't depend on profit. A partnership with no income or expenses for the year generally doesn't have to file, but one with any activity does, including a loss year.",
          "Spouses who own a business together are a partnership by default, unless they live in a community property state and choose to be treated as a single-member entity, or qualify to make the qualified joint venture election and each file a Schedule C.",
        ],
      },
      {
        heading: "What goes on the return",
        body: [
          "Page 1 computes ordinary business income: gross receipts, cost of goods sold, and deductions such as salaries to employees, guaranteed payments to partners, rent, interest, taxes, depreciation and other expenses.",
          "Schedule K summarizes every item that passes through separately, because partners may be taxed on it differently: ordinary income, rental income, interest and dividends, capital gains, Section 179 deductions, charitable contributions, self-employment earnings and credits. Schedules L, M-1 and M-2 show the balance sheet and reconcile book income to tax income, though small partnerships can skip some of them.",
          "Partnerships with international activity may also need Schedules K-2 and K-3.",
        ],
      },
      {
        heading: "Schedule K-1: each partner's share",
        body: [
          "Each partner receives a K-1 showing their share of every Schedule K item, allocated according to the partnership agreement, along with their capital account. Partners use it to report income on Schedule E of their Form 1040, capital gains on Schedule D, and other items where the K-1 instructions direct.",
          "Partners are taxed on their allocated share whether or not it was paid out. A partner allocated $60,000 of profit who received only $20,000 in cash still reports $60,000.",
          "General partners and most LLC members who work in the business pay [self-employment tax](/blogs/us-self-employment-tax) on their share of ordinary income and on guaranteed payments. Limited partners generally pay it only on guaranteed payments for services.",
        ],
        tip: "Partners can't file their personal returns accurately without a K-1. If the partnership extends Form 1065, partners usually need to extend their own returns too.",
      },
      {
        heading: "Guaranteed payments and basis",
        body: [
          "Partners aren't employees of their partnership and don't receive W-2 wages. Fixed payments for services or for the use of capital are guaranteed payments: deductible by the partnership, and taxable as ordinary income (and usually self-employment income) to the partner.",
          "Each partner tracks their basis in the partnership: contributions plus their share of income and of partnership liabilities, less distributions and losses. Basis limits the losses a partner can deduct and determines whether a distribution is tax-free. The K-1 reports capital accounts, but partners are responsible for their own basis records.",
        ],
      },
      {
        heading: "Deadlines and penalties",
        body: [
          "For a calendar-year partnership, Form 1065 and the K-1s are due March 15 (March 15, 2027 for 2026). Filing [Form 7004](/blogs/us-form-7004-business-extension) by that date extends the return to September 15. The extension doesn't change partners' own payment deadlines.",
          "Late filing carries a penalty of a set amount per partner, per month or part of a month, for up to 12 months. For returns due in 2026, it's $255 per partner per month; the figure is adjusted for inflation each year. A three-partner LLC filing four months late would owe over $3,000 even though no tax was due. Late or incorrect K-1s carry separate penalties.",
          "Small partnerships that file late may qualify for relief on reasonable-cause grounds or under first-time penalty abatement, but filing on time or extending is far simpler.",
        ],
      },
      {
        heading: "Partnership or S corporation?",
        body: [
          "A multi-member LLC can elect S corporation status and file [Form 1120-S](/blogs/us-form-1120s-s-corp-return) instead. The partnership form offers more flexible allocations and is easier with varied ownership; the S corporation can reduce self-employment tax but requires owner payroll. Partnerships also have their own audit rules under the centralized partnership audit regime, which requires naming a partnership representative on the return.",
        ],
      },
    ],
    faq: [
      {
        question: "Does a partnership pay income tax on Form 1065?",
        answer: "Generally no. Form 1065 is an information return. Income passes to the partners on Schedule K-1 and is taxed on their personal returns.",
      },
      {
        question: "When is Form 1065 due?",
        answer: "March 15 for calendar-year partnerships, with K-1s due to partners by the same date. Form 7004 extends the return to September 15.",
      },
      {
        question: "Do I pay tax on K-1 income I didn't receive?",
        answer: "Yes. Partners are taxed on their allocated share of partnership income whether or not it was distributed.",
      },
      {
        question: "What is the penalty for filing Form 1065 late?",
        answer: "A fixed amount per partner for each month or part of a month late, up to 12 months; $255 per partner per month for returns due in 2026, adjusted annually.",
      },
    ],
  },
};
