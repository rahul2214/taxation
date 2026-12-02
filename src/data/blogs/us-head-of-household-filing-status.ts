import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const headOfHouseholdPost: BlogPost = {
  id: "13",
  slug: "us-head-of-household-filing-status",
  title: "Head of Household vs Single: Filing Status Rules and What You Save",
  excerpt: "Head of household gives a $24,150 standard deduction for 2026 instead of $16,100, plus wider tax brackets. Here are the three tests, who counts as a qualifying person, and the mistakes that get the status denied.",
  category: "IRS Updates",
  tags: ["Head of Household", "Filing Status", "Standard Deduction", "Qualifying Person", "Single Parents"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-claiming-dependents",
    "us-earned-income-tax-credit",
    "us-individual-tax-return-guide",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "Head of Household vs Single: 2026 Rules & Tax Savings",
    metaDescription: "Head of household rules for 2026: the unmarried, cost-of-home and qualifying person tests, and the $24,150 standard deduction vs $16,100 for single.",
    keywords: [
      "head of household",
      "head of household requirements",
      "head of household vs single",
      "filing status",
      "qualifying person head of household",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "For 2026 the head of household standard deduction is $24,150, compared with $16,100 for single filers: $8,050 more.",
    "You must be unmarried (or considered unmarried) on December 31, pay more than half the cost of keeping up a home, and have a qualifying person.",
    "A qualifying child must usually live with you for more than half the year. A dependent parent is the main exception.",
    "Married people living apart can qualify if their spouse did not live in the home for the last six months of the year.",
  ],
  sources: [
    { label: "IRS Publication 501: Dependents, Standard Deduction and Filing Information", url: "https://www.irs.gov/publications/p501" },
    { label: "IRS Revenue Procedure 2025-32 (2026 standard deduction)", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { label: "IRS Interactive Tax Assistant: What is my filing status?", url: "https://www.irs.gov/help/ita/what-is-my-filing-status" },
  ],
  content: {
    introduction: "If you are unmarried and support a child or relative, head of household is usually the most valuable filing status available to you. It comes with a larger standard deduction and wider tax brackets than single. It also has strict tests, and the IRS reviews it closely because it is often claimed in error. Here is how to tell whether you qualify.",
    sections: [
      {
        heading: "What head of household is worth",
        body: [
          "For 2026, the standard deduction is $24,150 for head of household and $16,100 for single filers, a difference of $8,050. The head of household tax brackets are also wider, so more of your income is taxed at the lower rates.",
          "For someone in the 12% bracket, the larger deduction alone is worth about $966 a year ($8,050 x 12%), before counting the wider brackets. The status also affects other parts of your return, such as income limits for some credits.",
        ],
      },
      {
        heading: "Test 1: You are unmarried, or considered unmarried",
        body: [
          "Your marital status is set on December 31. If you were single, divorced or legally separated under a decree of divorce or separate maintenance on that date, you pass this test.",
          "You are considered unmarried even if still legally married when all of these apply: you file a separate return, you paid more than half the cost of keeping up your home for the year, your spouse did not live in your home during the last six months of the year, and your home was the main home of your child, stepchild or foster child for more than half the year, and you can claim them as a dependent (or could, except that you released the claim to the other parent).",
        ],
        tip: "Temporary absences, such as a spouse working away or a stay in hospital, count as time living in the home. A separation has to be real, not just on paper, for the last six months.",
      },
      {
        heading: "Test 2: You paid more than half the cost of keeping up the home",
        body: [
          "Add up the year's household costs: rent or mortgage interest, property taxes, home insurance, repairs, utilities and food eaten in the home. You must have paid more than half of the total yourself.",
          "Clothing, education, medical care, vacations, life insurance and transportation do not count, and neither does the value of your own work in the home. Public assistance such as SNAP or TANF used to pay household costs counts as paid by someone else, not by you.",
        ],
      },
      {
        heading: "Test 3: You have a qualifying person",
        body: [
          "The most common qualifying person is a qualifying child: your son, daughter, stepchild, foster child, sibling or a descendant of one of them, who is under 19 at the end of the year (under 24 if a full-time student, or any age if permanently and totally disabled) and who lived with you for more than half the year. A married child generally qualifies only if you can claim them as a dependent.",
          "A qualifying relative you can claim as a dependent can also qualify you, but only if they are related to you in one of the ways the IRS lists. For example, a parent, grandparent, aunt or uncle can count; an unrelated person who lives with you all year does not, even if you can claim them as a dependent. See [who you can claim as a dependent](/blogs/us-claiming-dependents).",
          "Your parent is the main exception to the living-together rule. A dependent parent doesn't have to live with you, as long as you pay more than half the cost of keeping up their main home, such as their own house, apartment or care home.",
        ],
      },
      {
        heading: "Common mistakes",
        body: [
          "Two people in the same home can't both claim head of household for the same child. In shared custody, the parent the child lived with for more nights during the year is generally the one who can claim head of household, even if the other parent claims the child tax credit using Form 8332.",
          "Other frequent errors: claiming the status after marrying late in the year (you are married on December 31, so you can't file as head of household), counting a boyfriend's or girlfriend's child who isn't related to you, and not keeping records of household costs when sharing a home with relatives.",
          "If you qualify, head of household often also supports claims for the [earned income tax credit](/blogs/us-earned-income-tax-credit) and the child tax credit, so it's worth getting right before you file.",
        ],
        tip: "Keep a simple folder: the lease or mortgage statement, utility bills, school or medical records showing the child's address, and a note of nights spent with each parent. It answers most IRS questions about the status.",
      },
    ],
    faq: [
      {
        question: "What is the standard deduction for head of household in 2026?",
        answer: "$24,150, compared with $16,100 for single filers and $32,200 for married couples filing jointly.",
      },
      {
        question: "Can I file head of household if I'm married?",
        answer: "Only if you are considered unmarried: you file separately, pay more than half the cost of your home, your spouse did not live with you during the last six months of the year, and your child lived with you for more than half the year.",
      },
      {
        question: "Can I claim head of household for my parent?",
        answer: "Yes, if you can claim your parent as a dependent and you paid more than half the cost of keeping up their main home for the year. Your parent does not have to live with you.",
      },
      {
        question: "Can both divorced parents file as head of household?",
        answer: "Each parent needs their own qualifying person, so both parents can only file as head of household if each has a different child living with them for more than half the year.",
      },
    ],
  },
};
