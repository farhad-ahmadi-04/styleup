import { getSupabaseBrowserClient } from "@/lib/supabase/browserClient";

async function signupUser({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const { data, error } = await getSupabaseBrowserClient().auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${window.location.origin}/` },
  });

  return { data, error };
}

export default signupUser;
