import { Users } from "@/types/types";
import { User } from "@supabase/supabase-js";
import { create } from "zustand";

export type Profile = {
  user?: User | null;
  userProfile?: Users | null;
};

type AuthStatus = "loading" | "authenticated" | "anonymous";

type AuthState = {
  status: AuthStatus;
  user: Profile | null;
  setUser: (user: Profile | null | undefined) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  status: "loading",
  user: null,
  setUser: (user) =>
    set({ user, status: user ? "authenticated" : "anonymous" }),
}));
