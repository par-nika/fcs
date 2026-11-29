"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AuthShell from "@/components/AuthShell";
import {
  Button,
  Kicker,
  fieldInput,
  fieldLabel,
  formMessage,
} from "@/components/ui";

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
    <AuthShell>
      <Kicker>Member portal</Kicker>
      <h1 className="mt-3 font-heading text-[2.75rem] font-extrabold uppercase leading-[0.95] text-navy">
        Member sign in
      </h1>

      <p className="mt-3 leading-relaxed text-muted">
        Sign in with the Forward email you registered with.
      </p>

      {notice && !message && (
        <p role="status" className={`mt-6 ${formMessage}`}>
          {notice}
        </p>
      )}

      <form onSubmit={handleLogin} className="mt-8 space-y-5">
        <label className={fieldLabel}>
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldInput}
          />
        </label>

        <label className={fieldLabel}>
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={fieldInput}
          />
        </label>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Signing in..." : "Sign in"}
        </Button>
      </form>

      {message && (
        <p role="alert" className={`mt-4 ${formMessage}`}>
          {message}
        </p>
      )}

      <p className="mt-6 text-sm text-ink">
        Need an account?{" "}
        <Link
          href="/signup"
          className="font-bold text-navy underline underline-offset-4 hover:text-blue"
        >
          Register
        </Link>
      </p>
    </AuthShell>
  );
}