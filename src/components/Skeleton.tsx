// Grey placeholder blocks that gently pulse while a page is loading.
// aria-hidden: screen readers get the "Loading…" text instead.
export function Block({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`animate-pulse rounded-lg bg-stone-200 dark:bg-stone-800 ${className}`} />;
}

export function LoadingLabel() {
  return (
    <p role="status" className="sr-only">
      Loading…
    </p>
  );
}

export function CardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl bg-white ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-800">
      <Block className="aspect-video w-full rounded-none" />
      <div className="flex flex-col gap-3 p-4">
        <Block className="h-5 w-2/3" />
        <Block className="h-4 w-1/2" />
        <Block className="h-4 w-full" />
      </div>
    </div>
  );
}
