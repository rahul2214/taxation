import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";
import { buildMetadata, SITE } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `CPA Tax Preparation| ${SITE.name}`,
  absoluteTitle: true,
  description: SITE.description,
  path: "/",
  keywords: [
    "tax preparation",
    "CPA for individuals",
    "small business CPA",
    "tax return from $99",
    "free tax consultation",
  ],
});

export default function Page() {
  return <HomePage />;
}
