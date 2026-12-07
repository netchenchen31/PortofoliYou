import { initials } from "@/lib/profiles";
import type { Profile } from "@/lib/types";

// Profile photo, or the person's initials in a circle if there's no photo yet.
export default function Avatar({
  profile,
  size = "h-28 w-28 text-3xl",
}: {
  profile: Pick<Profile, "photo_url" | "full_name">;
  size?: string;
}) {
  return profile.photo_url ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={profile.photo_url} alt={profile.full_name} className={`${size} shrink-0 rounded-full object-cover`} />
  ) : (
    <div
      aria-hidden
      className={`${size} flex shrink-0 items-center justify-center rounded-full bg-stone-200 font-bold text-stone-600 dark:bg-stone-800 dark:text-stone-300`}
    >
      {initials(profile.full_name)}
    </div>
  );
}
