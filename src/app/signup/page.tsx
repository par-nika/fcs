"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail.endsWith("@forward-college.eu")) {
      setMessage("Please use your @forward-college.eu email address.");
      return;
    }

    if (password.length < 8) {
      setMessage("Your password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/confirm`,
      },
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage(
      "Check your Forward email for a confirmation link. Your account will still need FCS approval.",
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4efea] px-6 py-12">
      <div className="w-full max-w-md rounded-2xl bg-[#f8f7f2] p-8 shadow-sm">
        <Link href="/" className="text-sm font-bold text-[#1800ad]">
          ← {"Forward's Consulting Society"}
        </Link>

        <h1 className="mt-8 font-heading text-4xl text-[#171352]">
          Create your account
        </h1>

        <p className="mt-3 text-sm leading-6 text-[#242424]">
          Register with your Forward College email. Your account will require
          approval from FCS before you can access the member portal.
        </p>

        <form onSubmit={handleSignup} className="mt-8 space-y-4">
          <label className="block text-sm font-bold">
            Forward email
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@forward-college.eu"
              className="mt-2 w-full rounded-lg border border-[#d6d2cc] bg-white px-4 py-3 font-normal outline-none focus:border-[#1800ad]"
            />
          </label>

          <label className="block text-sm font-bold">
            Password
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 8 characters"
              className="mt-2 w-full rounded-lg border border-[#d6d2cc] bg-white px-4 py-3 font-normal outline-none focus:border-[#1800ad]"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#171352] px-4 py-3 font-bold text-white transition hover:bg-[#1800ad] disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>

        {message && (
          <p role="status" className="mt-4 text-sm leading-6">
            {message}
          </p>
        )}

        <p className="mt-6 text-sm text-[#242424]">
          Already registered?{" "}
          <Link href="/login" className="font-bold text-[#1800ad]">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}