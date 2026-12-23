import { getSupabaseBrowserClient } from "@/lib/supabase/browserClient";

async function signinUser({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const { error } = await getSupabaseBrowserClient().auth.signInWithPassword({
    email,
    password,
  });

  return { error };
}

export default signinUser;
