import { createClient } from "@supabase/supabase-js";
import { config } from "@/config/config";

export const supabase = createClient(
  config.storage.url,
  config.storage.secretKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  },
);