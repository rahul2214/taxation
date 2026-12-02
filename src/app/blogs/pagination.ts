import { BLOG_POSTS } from "@/data/blogs";

export const POSTS_PER_PAGE = 15;

export const TOTAL_BLOG_PAGES = Math.max(1, Math.ceil(BLOG_POSTS.length / POSTS_PER_PAGE));

/** Page 1 lives at /blogs; later pages at /blogs/page/2, /blogs/page/3, ... */
export function blogPageHref(page: number): string {
  return page <= 1 ? "/blogs" : `/blogs/page/${page}`;
}

/** Page numbers to show, with "gap" where pages are skipped: 1 … 4 5 6 … 9 */
export function pageNumbers(current: number, total: number): (number | "gap")[] {
  const wanted = new Set([1, total, current - 1, current, current + 1]);
  const pages = [...wanted].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  pages.forEach((n, i) => {
    if (i > 0 && n - pages[i - 1] > 1) out.push("gap");
    out.push(n);
  });
  return out;
}
