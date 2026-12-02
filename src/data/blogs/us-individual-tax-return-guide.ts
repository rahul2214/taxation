import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const individualTaxReturnGuidePost: BlogPost = {
  id: "8",
  slug: "us-individual-tax-return-guide",
  title: "How to File a US Federal Tax Return (Form 1040): 2027 Step-by-Step Guide",
  excerpt: "Everything you need to file your 2026 Form 1040 in 2027: who must file, the documents to gather, the new deductions, credits, deadlines and your free and paid filing options now that IRS Direct File is gone.",
  category: "IRS Updates",
  tags: ["Form 1040", "File Taxes", "2026 Tax Return", "Filing Season 2027", "Tax Deadlines", "Free File"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "10 min read",
  trending: true,
  views: 0,
  relatedSlugs: [
    "us-tax-documents-checklist",
    "us-no-tax-on-tips-overtime-senior-deduction",
    "us-head-of-household-filing-status",
  ],
  serviceSlug: "individual-tax-preparation",
  seo: {
    metaTitle: "How to File Taxes in 2027: Form 1040 Step-by-Step Guide",
    metaDescription: "How to file your 2026 Form 1040: who must file, documents, filing status, new deductions, credits, the April 15, 2027 deadline and free filing options.",
    keywords: [
      "how to file taxes",
      "form 1040",
      "file tax return online",
      "1040 instructions",
      "tax filing deadline 2027",
      "free file 2027",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "Your 2026 Form 1040 is due Thursday, April 15, 2027. An extension (Form 4868) moves the filing date to October 15, 2027, but not the date to pay.",
    "The 2026 standard deduction is $16,100 for single filers, $32,200 for married couples filing jointly and $24,150 for heads of household.",
    "New deductions for tips, overtime, seniors and new-car loan interest are claimed on Schedule 1-A, whether or not you itemize.",
    "IRS Direct File was not offered in 2026 and has not been announced for 2027. IRS Free File, VITA and paid software or preparers remain.",
  ],
  sources: [
    { label: "IRS: Tax inflation adjustments for tax year 2026", url: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill" },
    { label: "IRS Revenue Procedure 2025-32", url: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
    { label: "IRS: One, Big, Beautiful Bill provisions for individuals and workers", url: "https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions-individuals-and-workers" },
    { label: "IRS: Free File", url: "https://www.irs.gov/filing/irs-free-file-do-your-taxes-for-free" },
    { label: "IRS: Form 4868 (extension of time to file)", url: "https://www.irs.gov/forms-pubs/about-form-4868" },
  ],
  content: {
    introduction: "Filing a federal return comes down to the same seven steps every year: confirm you need to file, gather your documents, pick a filing status, report income, take deductions, claim credits and settle up with the IRS. The 2026 return, filed in 2027, adds a new schedule for the tips, overtime, senior and car-loan deductions, and one less free filing option. This guide walks through each step and links to a deeper article wherever a step gets complicated.",
    sections: [
      {
        heading: "Step 1: Check whether you need to file",
        body: [
          "In general you must file if your gross income for 2026 is more than the standard deduction for your filing status: $16,100 if single, $32,200 if married filing jointly or $24,150 as head of household. The thresholds are a little higher if you are 65 or older or blind.",
          "Some situations require a return whatever your income. The most common is self-employment: if your net earnings from freelance or gig work are $400 or more, you must file and pay self-employment tax. You also need to file if you received advance premium tax credit payments for Marketplace health insurance.",
          "Even when you are not required to file, it often pays to. A return is the only way to get back withheld tax or claim refundable credits such as the earned income tax credit and the refundable part of the child tax credit.",
          "This guide is for US citizens and residents. If you are a nonresident alien with US income, you file a different return; see [Form 1040-NR explained](/blogs/us-form-1040nr-nonresident-return).",
        ],
      },
      {
        heading: "Step 2: Gather your documents",
        body: [
          "Start with identification: Social Security numbers (or ITINs) for everyone on the return, your bank details for direct deposit, last year's return and any Identity Protection PIN the IRS has issued you.",
          "Then collect every income statement: W-2s from employers, 1099s from clients, banks, brokers and payment apps, Social Security and retirement statements, and K-1s from any partnership or S corporation. Our [tax documents checklist](/blogs/us-tax-documents-checklist) lists everything, including the records you need for the new 2026 deductions.",
        ],
        tip: "Wait until every form has arrived before you file. Brokerage 1099s are often corrected in February or March, and filing early with the wrong figure can mean an amended return or a mismatch letter later.",
      },
      {
        heading: "Step 3: Choose your filing status",
        body: [
          "Your filing status sets your standard deduction and your tax brackets. There are five: single, married filing jointly, married filing separately, head of household and qualifying surviving spouse. Your status depends on whether you were married on December 31, 2026 and who lived with you. Married couples should compare [filing jointly and separately](/blogs/us-married-filing-jointly-vs-separately).",
          "Head of household is the one most often missed, and most often claimed in error. It gives an unmarried person who supports a qualifying person a $24,150 standard deduction instead of $16,100. See [head of household vs single](/blogs/us-head-of-household-filing-status) for the tests.",
        ],
      },
      {
        heading: "Step 4: Report all of your income",
        body: [
          "Wages from Form W-2 go on line 1 of Form 1040. Interest, dividends, retirement distributions, Social Security benefits and capital gains have their own lines and, where needed, their own schedules: Schedule B for larger interest and dividend amounts, Schedule D and Form 8949 for sales of stock or crypto, Schedule C for a sole proprietorship or freelance work and Schedule E for rental income or K-1s.",
          "Report income even if no form arrives. From 2026, businesses only have to send a 1099-NEC when they pay you $2,000 or more, and payment apps only send a 1099-K above $20,000 and 200 transactions. Smaller amounts are still taxable, and the IRS expects them on your return. See our guide to the [new $2,000 1099-NEC threshold](/blogs/us-1099-nec-threshold).",
        ],
      },
      {
        heading: "Step 5: Take your deductions",
        body: [
          "Adjustments to income come first, on Schedule 1: deductible IRA contributions, HSA contributions, student loan interest, half of self-employment tax and self-employed health insurance, among others. They reduce your adjusted gross income (AGI), which drives many phase-outs.",
          "Next, choose between the standard deduction and itemizing. Itemize only if your mortgage interest, state and local taxes (capped at $40,400 for 2026, less for higher incomes), charitable gifts and medical costs above 7.5% of AGI add up to more than your standard deduction. Our [2026 brackets and standard deduction guide](/blogs/irs-2026-tax-brackets-standard-deduction-updates) has the numbers.",
          "Finally, the One Big Beautiful Bill Act added four deductions that you claim on the new Schedule 1-A whether or not you itemize: qualified tips (up to $25,000), the premium part of qualified overtime (up to $12,500, or $25,000 on a joint return), $6,000 for each person 65 or older, and up to $10,000 of interest on a loan for a new, US-assembled car. Each has income limits. See [who qualifies for the tips, overtime and senior deductions](/blogs/us-no-tax-on-tips-overtime-senior-deduction).",
        ],
        tip: "For 2026, employers report qualified tips in Box 12 of your W-2 with code TP and qualified overtime with code TT. If those codes are missing and you think you qualify, ask your employer before you file.",
      },
      {
        heading: "Step 6: Claim your credits",
        body: [
          "Credits reduce your tax dollar for dollar, so they are worth more than deductions of the same size. The main ones for families are the child tax credit (up to $2,200 per child under 17, of which up to $1,700 can be refunded), the $500 credit for other dependents and the child and dependent care credit. See [who you can claim as a dependent](/blogs/us-claiming-dependents).",
          "Working people with low to moderate incomes should check the [earned income tax credit](/blogs/us-earned-income-tax-credit), worth up to $8,231 for 2026 with three or more children. Education credits, the saver's credit for retirement contributions and the premium tax credit for Marketplace insurance are also claimed on the return.",
        ],
      },
      {
        heading: "Step 7: Pay what you owe or collect your refund",
        body: [
          "Your total tax, minus withholding, estimated payments and refundable credits, gives either a balance due or a refund. Choose direct deposit for a refund; it is the fastest and safest way to be paid. If you claim the earned income tax credit or the additional child tax credit, the law stops the IRS from issuing your refund before mid-February.",
          "If you owe, pay by April 15, 2027 through IRS Direct Pay, your online IRS account, a debit or credit card (processors charge a fee) or an electronic funds withdrawal when you e-file. If you can't pay in full, file on time anyway: the penalty for not filing is far larger than the penalty for not paying, and you can request a payment plan.",
        ],
      },
      {
        heading: "How to file: your options for 2027",
        body: [
          "IRS Direct File, the agency's own free filing tool, was not offered in the 2026 season, and the IRS has not announced that it will return for 2027. The free routes that remain are IRS Free File (guided software from private partners for people under an income limit the IRS sets each year), Free File Fillable Forms (electronic versions of the paper forms, with no income limit but no guidance), and VITA or TCE sites, where IRS-trained volunteers prepare returns for people with low to moderate incomes and older taxpayers. Our [free tax filing options guide](/blogs/us-free-tax-filing-options) compares them.",
          "Paid options are commercial software or a paid preparer. If you use a preparer, make sure they have a valid Preparer Tax Identification Number, sign the return and never ask for your refund to be deposited into their account.",
          "A preparer is worth it when your return has moving parts: freelance or business income, rental property, stock or crypto sales, a move between states, foreign income, or one of the new deductions where the rules are still being interpreted.",
        ],
      },
      {
        heading: "Key dates for your 2026 return",
        body: [
          "January 15, 2027: fourth-quarter 2026 estimated tax payment due. Late January 2027: the IRS usually opens the filing season in the last week of January; it announces the exact date in January. February 1, 2027: employers must send W-2s, and businesses must send 1099-NECs.",
          "April 15, 2027: deadline to file your 2026 return and pay any tax owed, and to make 2026 IRA and HSA contributions. October 15, 2027: deadline for returns on extension. Your state may have its own deadlines and rules; see our [state income tax guide](/blogs/us-state-income-tax-guide).",
        ],
      },
    ],
    faq: [
      {
        question: "When can I file my 2026 tax return?",
        answer: "The IRS usually starts accepting returns in the last week of January and announces the exact date in January. You can prepare your return before then, but wait until you have every W-2 and 1099.",
      },
      {
        question: "What is the deadline to file 2026 taxes?",
        answer: "Thursday, April 15, 2027. If you file Form 4868 by that date, you have until October 15, 2027 to file, but any tax owed is still due on April 15, 2027.",
      },
      {
        question: "Can I still file my taxes for free?",
        answer: "Yes. IRS Free File offers guided software to people under an income limit set each year, Free File Fillable Forms is available at any income, and VITA and TCE sites offer free preparation for eligible taxpayers. IRS Direct File was not offered in 2026 and has not been announced for 2027.",
      },
      {
        question: "Do I need to file if I only earned a small amount?",
        answer: "Usually you must file if your gross income is above your standard deduction ($16,100 single for 2026), or if you had $400 or more of net self-employment income. Filing can still be worth it below those levels to get a refund of withheld tax or refundable credits.",
      },
    ],
  },
};
