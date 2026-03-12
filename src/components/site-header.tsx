import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { navLinks } from "@/lib/site-data";

type SiteHeaderProps = {
  currentPath: string;
};

export async function SiteHeader({ currentPath }: SiteHeaderProps) {
  const { userId } = await auth();

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[rgba(255,250,243,0.82)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 md:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[18px] bg-[var(--foreground)] text-sm font-semibold text-white">
            OS
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-[var(--foreground)]">
              OpportunityOS
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
              Opportunity intelligence
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => {
            const isActive = currentPath === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={link.href === "/" ? undefined : false}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive
                    ? "bg-[var(--foreground)] text-white"
                    : "text-[var(--foreground)] hover:bg-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {userId ? (
            <>
              <Link
                href="/dashboard"
                prefetch={false}
                className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white/86 px-4 py-2 text-sm font-semibold text-[var(--foreground)]"
              >
                Workspace
              </Link>
              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox: "h-10 w-10",
                  },
                }}
              />
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="inline-flex items-center justify-center rounded-full border border-[var(--line)] bg-white/86 px-4 py-2 text-sm font-semibold text-[var(--foreground)]"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-white"
              >
                Join now
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
