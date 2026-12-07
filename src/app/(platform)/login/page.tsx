import type { Metadata } from "next";
import AuthForm from "../dashboard/AuthForm";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6 px-4 py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="text-stone-600 dark:text-stone-400">Log in to edit your portfolio.</p>
      </div>
      <AuthForm mode="login" />
    </main>
  );
}
