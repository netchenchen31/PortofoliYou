import { Block, CardSkeleton, LoadingLabel } from "@/components/Skeleton";

// Shown instantly while a page waits for the database (Home, Work lists)
export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-12 sm:px-8">
      <LoadingLabel />
      <div className="flex flex-col gap-3">
        <Block className="h-4 w-32" />
        <Block className="h-9 w-2/3 max-w-md" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </main>
  );
}
