import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function PendingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4efea] px-6 py-12">
      <div className="w-full max-w-lg rounded-2xl bg-[#f8f7f2] p-8 shadow-sm">
        <h1 className="font-heading text-4xl text-[#171352]">
          Awaiting approval
        </h1>

        <p className="mt-4 leading-7 text-[#242424]">
          Your email has been confirmed. Your FCS membership is still awaiting
          approval from an administrator.
        </p>

        {user?.email && (
          <p className="mt-3 text-sm text-[#5b5b5b]">
            Signed in as {user.email}
          </p>
        )}

        <p className="mt-4 text-sm leading-6 text-[#5b5b5b]">
          Once your membership is approved, you’ll be able to access the member
          portal.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-lg bg-[#171352] px-5 py-3 font-bold text-white hover:bg-[#1800ad]"
        >
          Back to FCS
        </Link>
      </div>
    </main>
  );
}