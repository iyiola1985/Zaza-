import { BRAND } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-ink/8 bg-sand-100 py-10 sm:py-12">
      <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-xl font-medium uppercase tracking-[0.28em] text-ink">{BRAND.name}</p>
          <p className="mt-2 font-sans text-sm italic text-ink-soft">{BRAND.tagline}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-ink-muted sm:items-end">
          <a href={`mailto:${BRAND.email}`} className="transition hover:text-ink">
            {BRAND.email}
          </a>
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
