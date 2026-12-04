import "server-only";

// Names match the existing .env file. Only NEXT_PUBLIC_* values ever reach the browser.
export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabasePublishableKey: process.env.NEXT_Publishable_key,
  supabaseSecretKey: process.env.SUPABASE_Secret_key,
  imagekitUrl: (process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || "").replace(/\/$/, ""),
  imagekitPrivateKey: process.env.IMAGEKIT_PRIVATE_KEY,
};
