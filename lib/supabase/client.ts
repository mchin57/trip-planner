import { createBrowserClient } from "@supabase/ssr"; // for supabase's function
import type { Database } from "./database.types";

export default createBrowserClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);
