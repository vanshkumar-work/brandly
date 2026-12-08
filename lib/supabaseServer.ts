import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cachedSupabaseClient: SupabaseClient | null = null;

/**
 * Returns a server-only Supabase client authenticated with the Service Role key.
 * Never import this module from a Client Component.
 */
export function getSupabaseServerClient(): SupabaseClient {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error("Missing server Supabase configuration.");
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    throw new Error("Invalid server Supabase URL configuration.");
  }

  if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
    throw new Error("Invalid server Supabase URL protocol.");
  }

  if (!cachedSupabaseClient) {
    cachedSupabaseClient = createClient(parsedUrl.toString(), serviceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  }

  return cachedSupabaseClient;
}

/**
 * Derives a direct link to the Supabase project dashboard from `SUPABASE_URL`,
 * falling back cleanly to the general Supabase dashboard URL.
 */
export function getSupabaseDashboardUrl(): string {
  const rawUrl = process.env.SUPABASE_URL;
  if (!rawUrl) {
    return "https://supabase.com/dashboard";
  }

  try {
    const hostname = new URL(rawUrl).hostname;
    const match = hostname.match(/^([a-z0-9-]+)\.supabase\.co$/i);
    if (match?.[1]) {
      return `https://supabase.com/dashboard/project/${match[1]}`;
    }
  } catch {
    // Fall back safely
  }

  return "https://supabase.com/dashboard";
}
