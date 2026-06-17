const SHORTLIST_APP_URL = "https://www.shortlistai.co.in";

function unquote(value: string | undefined) {
  const trimmed = (value ?? "").trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function cleanAppUrl(rawValue: string | undefined) {
  const rawUrl = unquote(rawValue) || SHORTLIST_APP_URL;

  try {
    const url = new URL(rawUrl);
    url.search = "";
    url.hash = "";
    url.pathname = url.pathname.replace(/\/$/, "");
    return url.toString().replace(/\/$/, "");
  } catch {
    return SHORTLIST_APP_URL;
  }
}

function cleanSupabaseUrl(rawValue: string | undefined) {
  const rawUrl = unquote(rawValue);
  if (!rawUrl) return "";

  try {
    const url = new URL(rawUrl);
    url.pathname = url.pathname
      .replace(/\/$/, "")
      .replace(/\/rest\/v1$/, "")
      .replace(/\/auth\/v1$/, "");
    url.search = "";
    url.hash = "";
    return url.toString().replace(/\/$/, "");
  } catch {
    return rawUrl.replace(/\/$/, "");
  }
}

export function validateSupabaseUrl(value: string) {
  if (!value) return "NEXT_PUBLIC_SUPABASE_URL is missing.";

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return "NEXT_PUBLIC_SUPABASE_URL must be a full URL like https://project-ref.supabase.co.";
  }

  if (url.protocol !== "https:") {
    return "NEXT_PUBLIC_SUPABASE_URL must start with https://.";
  }

  if (url.hostname === "www.shortlistai.co.in" || url.hostname === "shortlistai.co.in") {
    return "NEXT_PUBLIC_SUPABASE_URL must use the Supabase project domain, not the app domain.";
  }

  if (!url.hostname.endsWith(".supabase.co")) {
    return "NEXT_PUBLIC_SUPABASE_URL must end with .supabase.co.";
  }

  if (url.pathname && url.pathname !== "/") {
    return "NEXT_PUBLIC_SUPABASE_URL must not include /rest/v1, /auth/v1, or any path.";
  }

  return null;
}

export const appUrl = cleanAppUrl(process.env.NEXT_PUBLIC_APP_URL).replace(
  "https://shortlistai.co.in",
  SHORTLIST_APP_URL,
);

export const supabaseUrl = cleanSupabaseUrl(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
);
export const supabaseAnonKey = unquote(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
export const supabaseServiceRoleKey = unquote(
  process.env.SUPABASE_SERVICE_ROLE_KEY,
);

export const supabaseConfigError =
  validateSupabaseUrl(supabaseUrl) ??
  (!supabaseAnonKey ? "NEXT_PUBLIC_SUPABASE_ANON_KEY is missing." : null);

export const isSupabaseConfigured = !supabaseConfigError;

export function getSupabaseDebugInfo() {
  const authUrl = supabaseUrl ? `${supabaseUrl}/auth/v1/authorize` : "";
  return {
    appUrl,
    supabaseUrl,
    authUrl,
    isValid: isSupabaseConfigured,
    error: supabaseConfigError,
  };
}

export function assertSupabaseConfigured() {
  if (supabaseConfigError) {
    throw new Error(supabaseConfigError);
  }
}
