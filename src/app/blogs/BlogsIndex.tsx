import { breadcrumbSchema, absoluteUrl, SITE } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { PageFaq } from "@/components/public/PageFaq";
import { PAGE_FAQS } from "@/data/faqs";
import { BLOG_POSTS } from "@/data/blogs";
import { BlogsClient } from "./BlogsClient";
import { POSTS_PER_PAGE, blogPageHref } from "./pagination";

export function BlogsIndex({ page }: { page: number }) {
  const start = (page - 1) * POSTS_PER_PAGE;
  const pagePosts = BLOG_POSTS.slice(start, start + POSTS_PER_PAGE);
  const path = blogPageHref(page);

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: page > 1 ? `Tax articles and guides, page ${page}` : "Tax articles and guides from Polaris Tax Services",
    description: "Plain-English tax guides written by licensed CPAs.",
    url: absoluteUrl(path),
    isPartOf: { "@id": `${SITE.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: pagePosts.map((post, index) => ({
        "@type": "ListItem",
        position: start + index + 1,
        name: post.title,
        url: absoluteUrl(`/blogs/${post.slug}`),
      })),
    },
  };

  const crumbs =
    page > 1
      ? [
          { name: "Blogs", path: "/blogs" },
          { name: `Page ${page}`, path },
        ]
      : [{ name: "Blogs", path: "/blogs" }];

  return (
    <PublicLayout>
      <JsonLd data={[collection, breadcrumbSchema(crumbs)]} />
      <BlogsClient page={page} />
      {page === 1 && <PageFaq items={PAGE_FAQS.resources} />}
    </PublicLayout>
  );
}
