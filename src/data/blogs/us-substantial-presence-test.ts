import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const substantialPresenceTestPost: BlogPost = {
  id: "32",
  slug: "us-substantial-presence-test",
  title: "Substantial Presence Test: Are You a US Tax Resident?",
  excerpt: "How the substantial presence test decides whether a non-citizen is a US tax resident: the 31-day and 183-day counts, days that don't count, the closer connection exception, treaty tie-breakers and dual-status years.",
  category: "IRS Updates",
  tags: ["Substantial Presence Test", "Resident Alien", "Nonresident Alien", "Form 8843", "Form 8840", "Dual Status"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-form-1040nr-nonresident-return",
    "us-itin-application-w7",
    "us-expat-tax-guide",
  ],
  serviceSlug: "international-tax",
  seo: {
    metaTitle: "Substantial Presence Test: Are You a US Tax Resident?",
    metaDescription: "The substantial presence test: the 31-day and 183-day counts, exempt days for students, the closer connection exception, treaties and dual status.",
    keywords: [
      "substantial presence test",
      "resident alien for tax purposes",
      "closer connection exception",
      "dual status return",
      "183 day rule",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "You meet the test for 2026 with at least 31 days in the US in 2026 and 183 days counting all 2026 days, a third of 2025 days and a sixth of 2024 days.",
    "Residents are taxed on worldwide income and file Form 1040; nonresidents are taxed on US-source income and file Form 1040-NR.",
    "Days as an exempt student, teacher or trainee, and a few other days, don't count. Exempt individuals file Form 8843.",
    "If you meet the test, the closer connection exception or a tax treaty can still make you a nonresident.",
  ],
  sources: [
    { label: "IRS: Substantial presence test", url: "https://www.irs.gov/individuals/international-taxpayers/substantial-presence-test" },
    { label: "IRS Publication 519: US Tax Guide for Aliens", url: "https://www.irs.gov/publications/p519" },
    { label: "IRS: About Form 8840, Closer Connection Exception Statement", url: "https://www.irs.gov/forms-pubs/about-form-8840" },
    { label: "IRS: About Form 8843", url: "https://www.irs.gov/forms-pubs/about-form-8843" },
  ],
  content: {
    introduction: "For non-citizens, US tax residency is a counting exercise, and it is separate from immigration status. You can be a tax resident on a temporary visa, or a nonresident while living in the US for most of a year. The answer matters a great deal: residents are taxed on their worldwide income, while nonresidents are taxed mainly on US-source income. Here is how the substantial presence test works.",
    sections: [
      {
        heading: "Two ways to become a resident for tax",
        body: [
          "A non-citizen is a resident alien for tax purposes if they meet either the green card test (they were a lawful permanent resident at any time during the year) or the substantial presence test. Anyone who meets neither is a nonresident alien.",
          "Residents file Form 1040 like citizens and report worldwide income. Nonresidents file [Form 1040-NR](/blogs/us-form-1040nr-nonresident-return), with different deductions, credits and deadlines.",
        ],
      },
      {
        heading: "How the count works",
        body: [
          "You meet the substantial presence test for 2026 if you were physically present in the United States on at least 31 days during 2026, and on 183 days during the three-year period of 2026, 2025 and 2024, counting all the days in 2026, one-third of the days in 2025 and one-sixth of the days in 2024.",
          "Example: 120 days in each of 2024, 2025 and 2026 gives 120 + 40 + 20 = 180 days, so you don't meet the test. With 122 days in 2026 instead, the total reaches 182; at 123 days, it is 183 and you do.",
          "Any part of a day counts as a full day, unless an exception applies.",
        ],
        tip: "Keep a travel log with entry and exit dates. The I-94 travel history on the US Customs and Border Protection website is a useful cross-check.",
      },
      {
        heading: "Days that don't count",
        body: [
          "Days as an exempt individual: students on F, J, M or Q visas, generally for their first five calendar years in the US; teachers and trainees on J or Q visas, generally for up to two years within a six-year period; foreign government-related individuals; and professional athletes competing in charitable events. Exempt individuals file Form 8843 to claim the exclusion, even if they had no income.",
          "Other excluded days: days you commuted to work in the US from a home in Canada or Mexico, days in transit through the US for less than 24 hours, days you were unable to leave because of a medical condition that arose while you were here, and days as a crew member of a foreign vessel.",
        ],
      },
      {
        heading: "The closer connection exception",
        body: [
          "If you meet the test but were present on fewer than 183 days in the current year, you can still be treated as a nonresident if you kept a tax home in a foreign country during the year and had a closer connection to that country than to the US. You claim this on Form 8840, filed with your return or by the return's due date.",
          "The exception isn't available if you applied for a green card or took other steps toward permanent residence during the year.",
        ],
      },
      {
        heading: "Tax treaty tie-breakers",
        body: [
          "If you are a resident of both the US (under the substantial presence test) and a treaty country under its own rules, the treaty's tie-breaker article may make you a resident of that country only for treaty purposes. You claim this on Form 1040-NR with Form 8833, a treaty-based return position disclosure.",
          "Using a treaty tie-breaker can affect other things, such as how US retirement accounts and foreign companies are reported, so it's worth reviewing carefully before claiming.",
        ],
      },
      {
        heading: "Dual-status years and residency dates",
        body: [
          "In the year you arrive or leave, you may be a nonresident for part of the year and a resident for the rest. Under the substantial presence test, residency generally starts on the first day you were present in the US that year (ignoring up to 10 days of short visits in some cases), and it can end on the last day of presence if you have a closer connection to another country for the rest of the year.",
          "A dual-status return has special rules: no standard deduction, limited filing statuses and a statement showing income in each period. Married people with a resident spouse can sometimes elect to be treated as residents for the whole year and file jointly. If you need a tax ID to file, see [how to apply for an ITIN](/blogs/us-itin-application-w7).",
        ],
      },
    ],
    faq: [
      {
        question: "What is the 183-day rule for US taxes?",
        answer: "Under the substantial presence test you're a US tax resident for a year if you were present at least 31 days that year and 183 days over three years, counting all days in the current year, one-third of the prior year and one-sixth of the year before that.",
      },
      {
        question: "Do F-1 students count days for the substantial presence test?",
        answer: "Generally not for their first five calendar years in the US. They are exempt individuals and file Form 8843 to exclude those days.",
      },
      {
        question: "Can I meet the substantial presence test and still be a nonresident?",
        answer: "Yes, through the closer connection exception (fewer than 183 days in the current year, a foreign tax home and closer ties abroad, claimed on Form 8840) or a tax treaty tie-breaker (claimed with Form 8833).",
      },
      {
        question: "What is a dual-status tax year?",
        answer: "A year in which you're a nonresident for part of the year and a resident for the rest, usually the year you arrive in or leave the US. Special rules apply to the return for that year.",
      },
    ],
  },
};
