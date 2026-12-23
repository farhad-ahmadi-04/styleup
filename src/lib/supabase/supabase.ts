import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";

// Shared, typed client for the app's public product and category queries.
export const supabase = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);
