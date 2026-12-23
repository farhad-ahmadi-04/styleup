import { getSupabaseBrowserClient } from "@/lib/supabase/browserClient";

export async function getUserById(userId: string) {
  let { data: user, error } = await getSupabaseBrowserClient()
    .from("users")
    .select("*")
    .eq("id", userId);

  if (error) throw new Error(error.message);
  return user;
}
