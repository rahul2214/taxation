import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const ptetElectionPost: BlogPost = {
  id: "108",
  slug: "us-ptet-election",
  title: "Pass-Through Entity Tax (PTET) Elections: the SALT Workaround for Owners",
  excerpt: "Most states let partnerships and S corporations pay state income tax at the entity level, turning it into a federal business deduction outside the SALT cap. How PTET works, who benefits even with the higher 2026 cap, the trade-offs, and deadlines.",
  category: "State Taxes",
  tags: ["PTET", "Pass-Through Entity Tax", "SALT Cap", "S Corporation", "Partnership", "State Taxes"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 2, 2026",
  readTime: "8 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-itemized-vs-standard-deduction",
    "us-year-end-tax-planning-business",
    "us-state-income-tax-guide",
  ],
  serviceSlug: "tax-planning",
  seo: {
    metaTitle: "PTET Elections: the SALT Cap Workaround for Owners",
    metaDescription: "How pass-through entity tax (PTET) elections work: the federal deduction outside the SALT cap, who benefits in 2026, owner credits and deadlines.",
    keywords: [
      "ptet election",
      "pass through entity tax",
      "salt cap workaround",
      "ptet s corp",
      "pass through entity tax 2026",
    ],
    publishedIso: "2026-12-02T09:00:00Z",
    modifiedIso: "2026-12-02T09:00:00Z",
  },
  keyTakeaways: [
    "Under a PTET election, a partnership or S corporation pays state income tax on its owners' share of income, and deducts it federally as a business expense, outside the personal SALT cap.",
    "Owners then receive a state credit or exclusion so the income isn't taxed twice.",
    "The 2025 tax law left PTET deductions in place. With the SALT cap at $40,400 for 2026 but phasing down to $10,000 above about $606,000 of MAGI, high-income owners still benefit most.",
    "Elections and payment deadlines vary by state, and some states require payment by December 31 for a deduction in that year.",
  ],
  sources: [
    { label: "IRS: Notice 2020-75 (deductibility of entity-level state taxes)", url: "https://www.irs.gov/pub/irs-drop/n-20-75.pdf" },
    { label: "Kiplinger: SALT deduction gets an update for 2026 taxes", url: "https://kiplinger.com/taxes/salt-deduction-gets-an-update-for-2026-taxes" },
    { label: "California FTB: Pass-through entity elective tax", url: "https://www.ftb.ca.gov/file/business/credits/pass-through-entity-elective-tax/index.html" },
    { label: "New York DTF: Pass-through entity tax", url: "https://www.tax.ny.gov/bus/ptet/" },
  ],
  content: {
    introduction: "When the 2017 tax law capped the personal deduction for state and local taxes at $10,000, states found a way around it: let pass-through businesses pay the owners' state income tax at the entity level, where it's an ordinary business deduction. The IRS accepted the approach in 2020, and most states with an income tax now offer it. The 2025 law raised the personal cap but kept PTET deductions intact, so the election is still valuable for many business owners.",
    sections: [
      {
        heading: "How it works",
        body: [
          "The partnership or S corporation elects to pay a state tax on some or all of its income allocated to owners. The entity deducts the payment in computing its federal ordinary income, so each owner's federal K-1 income is lower by their share of the tax.",
          "On the state side, owners receive a credit for their share of the entity tax (or exclude the income), so they aren't taxed twice. The net effect is that state tax that would have been a capped itemized deduction becomes an uncapped business deduction.",
          "The IRS confirmed in Notice 2020-75 that these entity-level payments are deductible by the entity and aren't subject to the individual SALT limit.",
        ],
      },
      {
        heading: "Who benefits in 2026",
        body: [
          "The personal SALT cap is $40,400 for 2026, but it shrinks by 30% of MAGI above $505,000 and returns to $10,000 at about $606,000; see our [SALT and itemizing guide](/blogs/us-itemized-vs-standard-deduction). It's also scheduled to drop back to $10,000 for everyone in 2030.",
          "High earners: owners above the phase-down, especially in high-tax states, benefit most, since their personal SALT deduction is limited to $10,000.",
          "Owners who take the standard deduction get no federal benefit from state tax paid personally, but the PTET still lowers their federal income. Owners who would already deduct all their state tax within the cap may see little benefit.",
          "Business type matters: PTET income reduces qualified business income, which can slightly reduce the [QBI deduction](/blogs/us-qbi-deduction-199a), so the net saving should be modeled.",
        ],
      },
      {
        heading: "Trade-offs and complications",
        body: [
          "Multi-state owners: a nonresident owner's home state may or may not give a credit for PTET paid to another state. Some states have amended their laws to recognize other states' PTETs; others haven't.",
          "Owner differences: in some states the election binds all owners; in others each owner opts in. Owners who are corporations, trusts or nonresidents may be treated differently.",
          "Cash flow: the entity needs cash to make the payments, often with estimated payments during the year, and owners' personal estimated payments should be reduced accordingly.",
          "Sole proprietors and single-member LLCs taxed as disregarded entities generally can't elect PTET; electing S corporation status can make it available.",
        ],
        tip: "Before electing, compare total federal and state tax with and without the PTET for each owner, including QBI effects and home-state credits. The benefit varies widely between owners of the same business.",
      },
      {
        heading: "Deadlines",
        body: [
          "Each state sets its own election and payment rules. Some require the election on a timely filed return; New York requires the annual election by March 15 of the tax year. California's election is made on the timely filed return, with a June 15 payment of at least $1,000 or 50% of the prior year's PTE tax; for 2026 through 2030, missing that payment no longer voids the election but reduces owners' credits.",
          "For a cash-basis entity to deduct the tax for 2026, payments generally must be made by December 31, 2026; see [year-end planning for business owners](/blogs/us-year-end-tax-planning-business). Check your state's tax agency for current rules, and our [state income tax guide](/blogs/us-state-income-tax-guide) for background.",
        ],
      },
    ],
    faq: [
      {
        question: "What is a PTET election?",
        answer: "A state election that lets a partnership or S corporation pay state income tax on its owners' share of income at the entity level, making it a federal business deduction outside the personal SALT cap.",
      },
      {
        question: "Is PTET still worth it after the SALT cap increase?",
        answer: "Often, for high earners. The $40,400 cap for 2026 phases down to $10,000 for MAGI above about $606,000, and PTET deductions aren't capped.",
      },
      {
        question: "Can a sole proprietor make a PTET election?",
        answer: "Generally no. PTET is available to partnerships and S corporations; a single-member LLC can elect S corporation status to become eligible.",
      },
      {
        question: "When must PTET be paid?",
        answer: "States set their own rules, but cash-basis entities generally need to pay by December 31 to deduct the tax for that year. Some states also require prepayments or early elections.",
      },
    ],
  },
};
