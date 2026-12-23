"use client";

import { getUserById } from "@/actions/auth/getUser";
import { getSupabaseBrowserClient } from "@/lib/supabase/browserClient";
import { useAuthStore } from "@/stores/auth-store";
import { useEffect } from "react";

export function useAuthSync() {
  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    let cancelled = false;

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        const authUser = session?.user ?? null;
        if (!authUser) {
          useAuthStore.setState({ status: "anonymous", user: null });
          return;
        }

        if (event === "TOKEN_REFRESHED") return;

        setTimeout(async () => {
          try {
            const profile = await getUserById(authUser.id);
            if (cancelled) return;

            useAuthStore.setState({
              status: "authenticated",
              user: { user: authUser, userProfile: profile?.[0] ?? null },
            });
          } catch (e) {
            console.error("profile fetch failed:", e);
            if (cancelled) return;

            useAuthStore.setState({
              status: "authenticated",
              user: { user: authUser, userProfile: null },
            });
          }
        }, 0);
      },
    );

    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, []);
}
