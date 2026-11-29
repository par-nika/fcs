"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type LoginFormProps = {
  // Message shown on arrival, e.g. after following an email confirmation link.
  notice?: string;
};

export default function LoginForm({ notice }: LoginFormProps) {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    router.push("/portal");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4efea] px-6 py-12">
      <div className="w-full max-w-md rounded-2xl bg-[#f8f7f2] p-8 shadow-sm">
        <Link href="/" className="text-sm font-bold text-[#1800ad]">
          ← {"Forward's Consulting Society"}
        </Link>

        <h1 className="mt-8 font-heading text-4xl text-[#171352]">
          Member sign in
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#242424]">
          Sign in with the Forward email you registered with.
        </p>

        {notice && !message && (
          <p
            role="status"
            className="mt-6 rounded-lg border border-[#171352]/15 bg-white px-4 py-3 text-sm leading-6 text-[#171352]"
          >
            {notice}
          </p>
        )}

        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          <label className="block text-sm font-bold">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full rounded-lg border border-[#d6d2cc] bg-white px-4 py-3 font-normal outline-none focus:border-[#1800ad]"
            />
          </label>

          <label className="block text-sm font-bold">
            Password
            <input
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-lg border border-[#d6d2cc] bg-white px-4 py-3 font-normal outline-none focus:border-[#1800ad]"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#171352] px-4 py-3 font-bold text-white transition hover:bg-[#1800ad] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        {message && (
          <p role="alert" className="mt-4 text-sm leading-6">
            {message}
          </p>
        )}

        <p className="mt-6 text-sm text-[#242424]">
          Need an account?{" "}
          <Link href="/signup" className="font-bold text-[#1800ad]">
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}