import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { BlogsIndex } from "../../BlogsIndex";
import { TOTAL_BLOG_PAGES, blogPageHref } from "../../pagination";

// Only pages 2..N exist; page 1 is /blogs and anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: Math.max(0, TOTAL_BLOG_PAGES - 1) }, (_, i) => ({ number: String(i + 2) }));
}

function parsePage(value: string): number | null {
  const n = Number(value);
  return Number.isInteger(n) && n >= 2 && n <= TOTAL_BLOG_PAGES ? n : null;
}

export async function generateMetadata({ params }: { params: Promise<{ number: string }> }): Promise<Metadata> {
  const { number } = await params;
  const page = parsePage(number) ?? 2;
  return buildMetadata({
    title: `Tax Guides & Articles for 2026 (Page ${page} of ${TOTAL_BLOG_PAGES})`,
    description: `Page ${page} of our plain-English tax guides from licensed CPAs: IRS updates, small business, deductions, investments, retirement and state taxes.`,
    path: blogPageHref(page),
  });
}

export default async function BlogsPaginatedPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const page = parsePage(number);
  if (!page) notFound();
  return <BlogsIndex page={page} />;
}
