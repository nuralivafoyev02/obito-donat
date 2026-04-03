function toBoolean(value: string | undefined, fallback = false) {
  if (value === undefined) {
    return fallback;
  }

  return value === "true";
}

export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  adminBasicUser: process.env.ADMIN_BASIC_USER ?? "admin",
  adminBasicPassword: process.env.ADMIN_BASIC_PASSWORD ?? "change-me",
  paymentSandboxFallback: toBoolean(process.env.PAYMENT_SANDBOX_FALLBACK, true),
  uzumApiBase: process.env.UZUM_API_BASE ?? "https://developer.uzumbank.uz",
  uzumApiKey: process.env.UZUM_API_KEY,
  uzumTerminalId: process.env.UZUM_TERMINAL_ID,
  uzumCallbackSecret: process.env.UZUM_CALLBACK_SECRET,
  octoApiBase: process.env.OCTO_API_BASE ?? "https://secure.octo.uz",
  octoShopId: process.env.OCTO_SHOP_ID,
  octoSecret: process.env.OCTO_SECRET,
  octoMode: process.env.OCTO_MODE ?? "sandbox",
  octoWebhookSecret: process.env.OCTO_WEBHOOK_SECRET
} as const;

export function isSupabaseConfigured() {
  return Boolean(
    env.supabaseUrl && env.supabaseAnonKey && env.supabaseServiceRoleKey
  );
}

export function isOctoConfigured() {
  return Boolean(env.octoShopId && env.octoSecret);
}

export function isUzumConfigured() {
  return Boolean(env.uzumApiKey && env.uzumTerminalId);
}

export function resolveAppUrl(path: string) {
  return new URL(path, env.siteUrl).toString();
}
