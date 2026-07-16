"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export async function sendMagicLink(formData: FormData) {
  if (process.env.NEXT_PUBLIC_READY_DATA_MODE !== "supabase") redirect("/onboarding");
  const email = String(formData.get("email") ?? "");
  const supabase = await createClient();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: `${siteUrl}/auth/callback` } });
  if (error) redirect(`/login?error=${encodeURIComponent("We couldn’t send that link. Try again.")}`);
  redirect("/login?sent=1");
}
