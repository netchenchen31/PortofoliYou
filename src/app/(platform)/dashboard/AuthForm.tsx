"use client";

// Email + password form for /login and /signup.

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp } from "./actions";
import { emptyLoginState } from "./state";
import { inputClass, primaryButton } from "./ui";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [state, formAction, pending] = useActionState(mode === "login" ? signIn : signUp, emptyLoginState);
  const isLogin = mode === "login";

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="font-medium">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" defaultValue={state.email} className={inputClass} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="font-medium">Password</label>
        <input id="password" name="password" type="password" autoComplete={isLogin ? "current-password" : "new-password"} className={inputClass} />
        {!isLogin && <p className="text-sm text-stone-500 dark:text-stone-400">At least 8 characters.</p>}
      </div>
      {state.error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{state.error}</p>}
      {state.notice && <p role="status" className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800 dark:bg-green-950 dark:text-green-200">{state.notice}</p>}
      <button type="submit" disabled={pending} className={primaryButton}>
        {pending ? (isLogin ? "Logging in…" : "Creating account…") : isLogin ? "Log in" : "Create account"}
      </button>
      <p className="text-center text-sm text-stone-600 dark:text-stone-400">
        {isLogin ? "New here? " : "Already have an account? "}
        <Link href={isLogin ? "/signup" : "/login"} className="font-medium underline">
          {isLogin ? "Create your portfolio" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
