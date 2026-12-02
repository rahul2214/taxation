import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { BlogsIndex } from "./BlogsIndex";

export const metadata: Metadata = buildMetadata({
  title: "Tax Guides & Articles for 2026",
  description: "Plain-English guides from licensed CPAs: 2026 tax brackets, LLC vs S-Corp, small business deductions, crypto taxes, backdoor Roth IRAs and more.",
  path: "/blogs",
  keywords: ["tax blog", "2026 tax brackets", "small business tax deductions", "LLC vs S-Corp", "crypto tax guide", "backdoor Roth IRA"],
});

export default function BlogsPage() {
  return <BlogsIndex page={1} />;
}
