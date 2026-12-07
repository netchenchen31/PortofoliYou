import type { Metadata } from "next";
import AuthForm from "../dashboard/AuthForm";

export const metadata: Metadata = { title: "Create your portfolio", robots: { index: false } };

export default function SignupPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-4 py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Create your portfolio</h1>
        <p className="text-stone-600 dark:text-stone-400">Free. Takes about a minute to start.</p>
      </div>
      <AuthForm mode="signup" />
    </main>
  );
}
