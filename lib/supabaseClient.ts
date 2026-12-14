import { createClient } from "@supabase/supabase-js";

// Nunca hardcodear credenciales o llaves reales como fallback en código fuente público.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() || "";

if (!supabaseUrl || !supabaseAnonKey) {
  if (typeof window === "undefined") {
    console.warn(
      "[SupabaseClient] Faltan NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_ANON_KEY en variables de entorno."
    );
  }
}

export const supabase = createClient(
  supabaseUrl || "https://invalid-unconfigured.supabase.co",
  supabaseAnonKey || "unconfigured-anon-key"
);
