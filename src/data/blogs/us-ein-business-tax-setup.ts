import { BlogPost, POLARIS_TEAM_AUTHOR } from "./types";

export const einBusinessTaxSetupPost: BlogPost = {
  id: "67",
  slug: "us-ein-business-tax-setup",
  title: "How to Get an EIN for a New Business, and the Tax Setup That Comes Next",
  excerpt: "An EIN is free from the IRS and takes minutes to get online. Who needs one, how to apply, the mistakes to avoid on the application, and the tax setup that should follow: state registrations, bank account, elections and deadlines.",
  category: "Small Business",
  tags: ["EIN", "Form SS-4", "New Business", "Business Setup", "Tax ID", "Business Formation"],
  author: POLARIS_TEAM_AUTHOR,
  date: "December 1, 2026",
  readTime: "7 min read",
  trending: false,
  views: 0,
  relatedSlugs: [
    "us-llc-taxation-guide",
    "us-small-business-bookkeeping",
    "us-business-tax-deadlines",
  ],
  serviceSlug: "business-formation",
  seo: {
    metaTitle: "How to Get an EIN and Set Up Your New Business Taxes",
    metaDescription: "How to get a free EIN from the IRS, who needs one, common application mistakes, and the tax setup to do next: state accounts, elections and deadlines.",
    keywords: [
      "how to get an ein",
      "ein application",
      "apply for ein online",
      "do i need an ein",
      "new business tax setup",
    ],
    publishedIso: "2026-12-01T09:00:00Z",
    modifiedIso: "2026-12-01T09:00:00Z",
  },
  keyTakeaways: [
    "An EIN is free from the IRS. Apply directly on irs.gov; services that charge are only filing the same form for you.",
    "You need one if you have employees, operate as a partnership or corporation, or have a multi-member LLC; a single-member LLC without employees often needs one for banking.",
    "The online application gives you the number immediately, but only one EIN per responsible party per day.",
    "After the EIN: open a business bank account, register with the state, consider entity elections, and put tax deadlines on the calendar.",
  ],
  sources: [
    { label: "IRS: Get an employer identification number", url: "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number" },
    { label: "IRS: Do you need a new EIN?", url: "https://www.irs.gov/businesses/small-businesses-self-employed/do-you-need-a-new-ein" },
    { label: "IRS: About Form SS-4", url: "https://www.irs.gov/forms-pubs/about-form-ss-4" },
  ],
  content: {
    introduction: "An Employer Identification Number (EIN) is a business's federal tax ID, the business equivalent of a Social Security number. Banks ask for it, payroll needs it, clients ask for it on Form W-9, and every business tax return uses it. Getting one is free and quick, but a few choices on the application have lasting effects, and the EIN is only the first step in setting a business up properly for taxes.",
    sections: [
      {
        heading: "Who needs an EIN",
        body: [
          "You need an EIN if your business has employees, operates as a corporation or partnership (including a multi-member LLC), files employment, excise or alcohol, tobacco and firearms tax returns, or withholds tax on payments to nonresidents. Certain trusts, estates and nonprofits need one too.",
          "A sole proprietor or single-member LLC with no employees isn't required to have one and can use their Social Security number. Many get one anyway: banks usually require it to open an LLC account, and giving clients an EIN on [Form W-9](/blogs/us-form-w9-backup-withholding) keeps your SSN off their files.",
        ],
      },
      {
        heading: "How to apply",
        body: [
          "Online: the IRS online application is the fastest route for businesses whose principal place of business is in the US. You answer the questions in one session and receive the EIN at the end, along with a confirmation letter to download. The service is available only during set hours on weekdays, and each responsible party can get one EIN per day.",
          "Fax or mail: file Form SS-4. Fax usually takes a few business days; mail takes several weeks.",
          "International applicants without a US place of business apply by phone, fax or mail using Form SS-4; see our [foreign-owned LLC guide](/blogs/us-foreign-owned-llc-form-5472) for the filings that follow.",
          "The application is free on irs.gov. Websites that charge a fee are filing the same form on your behalf.",
        ],
        tip: "Download and save the confirmation letter (CP 575) immediately. Banks often ask for it, and a replacement verification letter takes longer to get.",
      },
      {
        heading: "Application choices that matter",
        body: [
          "Responsible party: must be an individual (or, in limited cases, an entity) who controls the business, usually the owner or a principal officer, with their SSN or ITIN. Using a formation service's employee here is a mistake.",
          "Entity type: choose what the business legally is. An LLC chooses LLC and states the number of members; this sets its default tax classification (disregarded entity or partnership). If you want S corporation or C corporation treatment, you make that election separately with Form 2553 or Form 8832; don't select corporation on the EIN application just because you plan to elect.",
          "Start date and first wage date: the start date is when the business started or was acquired. If you won't have employees soon, say so; it affects which employment tax filings the IRS expects.",
          "Changes later: a sole proprietor who forms an LLC or incorporates, or a partnership that becomes a corporation, generally needs a new EIN. A name or address change doesn't.",
        ],
      },
      {
        heading: "The tax setup that comes next",
        body: [
          "1. Bank account: open a business account with the EIN and keep business money separate. Our [bookkeeping setup guide](/blogs/us-small-business-bookkeeping) covers the rest of the system.",
          "2. State registrations: register for state income tax withholding and unemployment insurance before your first payroll, and for sales tax if you sell taxable goods or services. Check city or county business license requirements.",
          "3. Entity elections: decide whether an S corporation election makes sense (Form 2553 is due within 2 months and 15 days of the start of the tax year it should apply to); see [LLC vs S corp](/blogs/llc-vs-scorp-tax-savings-guide).",
          "4. Estimated taxes: pass-through owners pay tax on business profit personally, usually through [quarterly estimated payments](/blogs/us-quarterly-estimated-taxes).",
          "5. Contractors and payroll: collect a W-9 from every contractor and set up payroll before paying employees.",
          "6. Deadlines: put your entity's return dates, payroll filings and state reports on a calendar. Our [business tax deadlines guide](/blogs/us-business-tax-deadlines) lists the federal ones.",
        ],
      },
      {
        heading: "Closing an EIN account",
        body: [
          "An EIN is never reused or cancelled, but if you close the business the IRS can close the account once all returns have been filed and taxes paid. Send a letter with the business name, EIN, address and reason for closing, and file final returns marked as final.",
        ],
      },
    ],
    faq: [
      {
        question: "How much does an EIN cost?",
        answer: "Nothing. The IRS issues EINs for free. Third-party websites that charge are filing the same application for you.",
      },
      {
        question: "How long does it take to get an EIN?",
        answer: "Online applications receive the EIN immediately at the end of the session. Fax applications usually take a few business days, and mail takes several weeks.",
      },
      {
        question: "Does a single-member LLC need an EIN?",
        answer: "Not for federal income tax if it has no employees, but most banks require one to open an LLC account, and it's needed for payroll or excise taxes.",
      },
      {
        question: "Do I need a new EIN if my LLC elects S corporation status?",
        answer: "No. An election changes how the existing entity is taxed; it keeps its EIN. A new EIN is generally needed when the business changes its legal form, such as a sole proprietor forming an LLC.",
      },
    ],
  },
};
