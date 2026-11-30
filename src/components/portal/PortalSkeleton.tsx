import { Skeleton } from "@/components/ui/skeleton";

type PortalSkeletonProps = {
  /** Number of menu items in each sidebar group, e.g. [4, 4]. */
  navGroups: number[];
  /** Show the signed-in person card above the footer links. */
  showIdentity?: boolean;
  /** Layout of the placeholder page content. */
  content?: "page" | "dashboard";
};

/**
 * Full-screen placeholder shaped like the portal (sidebar + top bar + page),
 * shown while the session is being checked, instead of a spinner.
 * Plain markup: it doesn't need SidebarProvider, so it can render before auth resolves.
 */
export function PortalSkeleton({ navGroups, showIdentity = false, content = "page" }: PortalSkeletonProps) {
  return (
    <div className="flex min-h-svh w-full bg-background font-ui" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading your account…</span>

      {/* Sidebar (hidden on mobile, like the real one) */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex">
        <div className="border-b border-sidebar-border px-4 py-4">
          <Skeleton className="h-8 w-[150px]" />
        </div>

        <div className="flex-1 space-y-4 px-3 py-5">
          {navGroups.map((count, g) => (
            <div key={g} className="space-y-1.5">
              <Skeleton className="mb-2 ml-2 h-3 w-20" />
              {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="flex h-9 items-center gap-3 px-2.5">
                  <Skeleton className="h-4 w-4 shrink-0" />
                  <Skeleton className="h-3.5" style={{ width: `${55 + ((i * 17 + g * 11) % 35)}%` }} />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="space-y-2 border-t border-sidebar-border p-3">
          {showIdentity && (
            <div className="mx-1 mb-1 space-y-2 rounded-[4px] border border-sidebar-border bg-white/60 px-3 py-2.5">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-4/5" />
            </div>
          )}
          {[0, 1].map((i) => (
            <div key={i} className="flex h-9 items-center gap-3 px-2.5">
              <Skeleton className="h-4 w-4 shrink-0" />
              <Skeleton className="h-3.5 w-28" />
            </div>
          ))}
        </div>
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center gap-3 border-b border-border px-4 sm:px-6">
          <Skeleton className="h-8 w-8" />
          <span className="h-4 w-px bg-border" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-32" />
        </header>

        <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          <div className="space-y-2">
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-4 w-2/3" />
          </div>

          {content === "dashboard" ? (
            <>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-28" />
                ))}
              </div>
              <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
                <Skeleton className="h-96 xl:col-span-2" />
                <Skeleton className="h-96" />
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-40 w-full" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
