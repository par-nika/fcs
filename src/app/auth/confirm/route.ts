import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;

  const supabase = await createClient();

  // Link format used if the "Confirm signup" email template is changed to
  // `?token_hash={{ .TokenHash }}&type=email`. Works on any device.
  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });

    if (!error) {
      return NextResponse.redirect(`${origin}/portal`);
    }

    return NextResponse.redirect(`${origin}/login?error=confirmation`);
  }

  // Default link format (PKCE `?code=`).
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${origin}/portal`);
    }

    // Supabase confirms the email before redirecting here, so the email is
    // already confirmed. The exchange fails when the link is opened in a
    // different browser or device from the one used to sign up (the PKCE
    // verifier cookie only exists there), or when the link is reused.
    // Ask the user to sign in instead of showing an error.
    return NextResponse.redirect(`${origin}/login?confirmed=1`);
  }

  // No usable parameters: invalid or expired link.
  return NextResponse.redirect(`${origin}/login?error=confirmation`);
}
