export function HomesDirectorySkeleton() {
  return (
    <output
      className="block space-y-8"
      aria-busy="true"
      aria-label="Loading homes"
    >
      <div className="h-24 animate-pulse rounded-[2rem] border border-forest/10 bg-cream" />

      <div className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-10">
        <div className="hidden h-[460px] animate-pulse rounded-[2rem] border border-forest/10 bg-cream lg:block" />

        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {[0, 1, 2, 3].map((slot) => (
            <div key={slot} className="space-y-4">
              <div className="aspect-[4/3] animate-pulse rounded-[1.75rem] bg-forest/8" />
              <div className="h-3 w-32 animate-pulse rounded-full bg-forest/8" />
              <div className="h-7 w-4/5 animate-pulse rounded-xl bg-forest/8" />
              <div className="flex gap-2">
                <div className="h-6 w-16 animate-pulse rounded-full bg-forest/8" />
                <div className="h-6 w-20 animate-pulse rounded-full bg-forest/8" />
              </div>
              <div className="h-6 w-36 animate-pulse rounded-lg bg-forest/8" />
            </div>
          ))}
        </div>
      </div>
    </output>
  );
}

export function HomeDetailSkeleton() {
  return (
    <output
      className="block space-y-8"
      aria-busy="true"
      aria-label="Loading home details"
    >
      <div className="h-5 w-64 animate-pulse rounded-full bg-forest/8" />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-6 lg:col-span-7">
          <div className="aspect-[4/3] animate-pulse rounded-[2rem] bg-forest/8" />
          <div className="grid grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="aspect-[4/3] animate-pulse rounded-2xl bg-forest/8"
              />
            ))}
          </div>
          <div className="h-44 animate-pulse rounded-[2rem] bg-cream" />
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="h-64 animate-pulse rounded-[2rem] border border-forest/10 bg-cream" />
          <div className="h-48 animate-pulse rounded-[2rem] border border-forest/10 bg-cream" />
        </div>
      </div>
    </output>
  );
}
