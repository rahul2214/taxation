"use client";

import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent, TouchEvent, FocusEvent } from "react";

type Props = ComponentProps<typeof NextLink>;

/**
 * next/link that prefetches on intent instead of on sight.
 *
 * By default Next.js fetches the page data for every <Link> that scrolls into view. With
 * ~30 links in the header, footer and page bodies, one page view could fire dozens of
 * requests to Vercel's CDN (each also an ISR read), most for pages the visitor never opens.
 * Here a page is fetched only when the visitor hovers, touches or focuses its link, which
 * still makes the click feel instant. Pass `prefetch` explicitly to opt back into Next's default.
 */
export default function Link({ prefetch, onMouseEnter, onTouchStart, onFocus, ...props }: Props) {
  const router = useRouter();
  const explicit = prefetch !== undefined;

  const prefetchOnIntent = () => {
    if (explicit) return;
    const href = typeof props.href === "string" ? props.href : props.href.pathname;
    // Only same-site paths; external links and hashes need no prefetch.
    if (href && href.startsWith("/") && !href.startsWith("//")) router.prefetch(href);
  };

  return (
    <NextLink
      {...props}
      prefetch={explicit ? prefetch : false}
      onMouseEnter={(e: MouseEvent<HTMLAnchorElement>) => {
        prefetchOnIntent();
        onMouseEnter?.(e);
      }}
      onTouchStart={(e: TouchEvent<HTMLAnchorElement>) => {
        prefetchOnIntent();
        onTouchStart?.(e);
      }}
      onFocus={(e: FocusEvent<HTMLAnchorElement>) => {
        prefetchOnIntent();
        onFocus?.(e);
      }}
    />
  );
}
