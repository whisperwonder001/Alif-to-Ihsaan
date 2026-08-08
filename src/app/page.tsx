import { siteConfig } from "@/config/site";

/**
 * TEMPORARY placeholder — not the real homepage.
 * Exists only so the live preview link has something to show while
 * the UI Kit, layout, and sections are being built. This file will
 * be replaced when the actual homepage is assembled (MBS workflow
 * step 6), per the "no pages before the UI kit" rule.
 */
export default function ComingSoonPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-small tracking-[0.2em] text-accent uppercase">
        {siteConfig.name}
      </p>
      <h1 className="max-w-2xl text-h3">Something premium is being built.</h1>
      <p className="max-w-md text-body">
        We&apos;re laying the foundation for a new way to learn Qur&apos;an reading
        and Tajweed. Check back soon.
      </p>
    </main>
  );
}
