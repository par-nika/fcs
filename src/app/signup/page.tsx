"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { CHAPTERS, CHAPTER_LABELS, isChapter } from "@/lib/chapters";
import AuthShell from "@/components/AuthShell";
import {
  Button,
  Kicker,
  fieldInput,
  fieldLabel,
  formMessage,
} from "@/components/ui";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [chapter, setChapter] = useState("");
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

    if (!isChapter(chapter)) {
      setMessage("Please choose your chapter.");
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
        // Copied into memberships.chapter by the sign-up trigger.
        data: { chapter },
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
    <AuthShell>
      <Kicker>Member portal</Kicker>
      <h1 className="mt-3 font-heading text-[2.75rem] font-extrabold uppercase leading-[0.95] text-navy">
        Create your account
      </h1>

      <p className="mt-3 leading-relaxed text-muted">
        Register with your Forward College email. Your account will require
        approval from FCS before you can access the member portal.
      </p>

      <form onSubmit={handleSignup} className="mt-8 space-y-5">
        <label className={fieldLabel}>
          Forward email
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@forward-college.eu"
            className={fieldInput}
          />
        </label>

        <label className={fieldLabel}>
          Chapter
          <select
            required
            value={chapter}
            onChange={(event) => setChapter(event.target.value)}
            className={fieldInput}
          >
            <option value="" disabled>
              Choose your chapter
            </option>
            {CHAPTERS.map((value) => (
              <option key={value} value={value}>
                {CHAPTER_LABELS[value]}
              </option>
            ))}
          </select>
        </label>

        <label className={fieldLabel}>
          Password
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 8 characters"
            className={fieldInput}
          />
        </label>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Creating account..." : "Create account"}
        </Button>
      </form>

      {message && (
        <p role="status" className={`mt-4 ${formMessage}`}>
          {message}
        </p>
      )}

      <p className="mt-6 text-sm text-ink">
        Already registered?{" "}
        <Link
          href="/login"
          className="font-bold text-navy underline underline-offset-4 hover:text-blue"
        >
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}