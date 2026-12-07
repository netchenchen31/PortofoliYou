import { Block, LoadingLabel } from "@/components/Skeleton";

// Shown instantly while a project's details load
export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-10 sm:px-8">
      <LoadingLabel />
      <Block className="h-4 w-32" />
      <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col gap-4">
          <Block className="aspect-video w-full rounded-xl" />
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: 5 }, (_, i) => (
              <Block key={i} className="aspect-video w-full rounded-md" />
            ))}
          </div>
          <Block className="h-4 w-full" />
          <Block className="h-4 w-4/5" />
        </div>
        <div className="flex flex-col gap-4">
          <Block className="h-10 w-3/4" />
          <Block className="h-4 w-1/2" />
          <Block className="h-56 w-full rounded-xl" />
          <Block className="h-12 w-full" />
        </div>
      </div>
    </main>
  );
}
