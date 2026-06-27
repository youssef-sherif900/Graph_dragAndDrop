import { DashboardGrid } from "@/components/dashboard/DashboardGrid";

export default function Home() {
  return (
    <main className="flex-1 bg-dot-grid-subtle">
      <div className="max-w-[1400px] mx-auto px-6 py-8">
        <header className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="h-2 w-2 rounded-full bg-[var(--color-live)] animate-pulse-dot" />
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-text-tertiary)]">
                Live
              </span>
            </div>
            <h1 className="font-display text-2xl font-semibold tracking-tight">
              Horizon Music Festival — Day 2
            </h1>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">
              Performance console · Gate operations &amp; ticketing
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--color-text-tertiary)]">
            <span>Last updated</span>
            <span className="text-[var(--color-text-secondary)]">just now</span>
          </div>
        </header>

        <DashboardGrid />
      </div>
    </main>
  );
}
