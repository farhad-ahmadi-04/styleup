"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingCart,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getSupabaseBrowserClient } from "@/lib/supabase/browserClient";
import { useAuthStore } from "@/stores/auth-store";

const MENU_ITEMS = [
  { label: "داشبورد", href: "/dashboard", icon: LayoutDashboard },
  { label: "سفارشات", href: "/orders", icon: Package },
  { label: "سبد خرید", href: "/cart", icon: ShoppingCart },
  { label: "پروفایل", href: "/profile", icon: User },
] as const;

export function UserMenu() {
  const router = useRouter();
  const { status, user } = useAuthStore();
  const supabase = getSupabaseBrowserClient();

  // signout
  async function handleSignOut() {
    await supabase.auth.signOut();
    useAuthStore.setState({ status: "anonymous", user: null });
    router.replace("/");
    router.refresh();
  }

  if (status === "loading") {
    return (
      <div className="h-9 w-28 animate-pulse rounded-md bg-muted" aria-hidden />
    );
  }

  if (status === "anonymous" || !user) {
    return (
      <Button variant={"outline"} asChild>
        <Link href="/signup">ورود | ثبت نام</Link>
      </Button>
    );
  }

  const label =
    user.userProfile?.email?.split("@")[0].trim() ||
    user.user?.email?.split("@")[0].trim() ||
    "حساب کاربری";

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-full lg:w-fit lg:max-w-48 gap-2">
          {label}
          <ChevronDown className="rotate-180 lg:rotate-0 size-4 shrink-0 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {MENU_ITEMS.map(({ label, href, icon: Icon }) => (
          <DropdownMenuItem key={href} asChild className="cursor-pointer gap-2">
            <Link href={href}>
              <Icon className="size-4" />
              {label}
            </Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={handleSignOut}
          className="cursor-pointer gap-2 text-destructive focus:text-destructive"
        >
          <LogOut className="size-4" />
          خروج از حساب
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
