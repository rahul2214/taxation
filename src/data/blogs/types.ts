export interface BlogSeo {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonicalUrl?: string;
  publishedIso: string;
  modifiedIso: string;
}

export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
}

export const POLARIS_TEAM_AUTHOR: BlogAuthor = {
  name: "Polaris Team",
  role: "Tax Advisory & CPAs",
  avatar: "/icon-512.png",
};

export interface BlogSection {
  heading: string;
  body: string[];
  tip?: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogContent {
  introduction: string;
  sections: BlogSection[];
  faq?: BlogFaq[];
}

export interface BlogSource {
  label: string;
  url: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: "IRS Updates" | "Small Business" | "Tax Deductions" | "Crypto & Investments" | "Retirement & Planning" | "State Taxes";
  tags: string[];
  author: BlogAuthor;
  date: string;
  readTime: string;
  imageUrl?: string;
  trending: boolean;
  views: number;
  keyTakeaways: string[];
  /** Primary sources (IRS, state agencies) the figures in the article were checked against. */
  sources?: BlogSource[];
  /** Slugs of posts to show as "related", in order. Falls back to same-category posts when unset. */
  relatedSlugs?: string[];
  /** Service page this post points readers to. Falls back to the category mapping in services.ts when unset. */
  serviceSlug?: string;
  seo: BlogSeo;
  content: BlogContent;
}
