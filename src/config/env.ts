export const env = {
  BASE_URL: process.env.NEXT_PUBLIC_WEB_SERVICES || "",
  ENCRYPTION_TOKEN: process.env.NEXT_PUBLIC_PUBLIC_KEY,
  DECRYPTION_TOKEN: process.env.NEXT_PRIVATE_KEY,
  BASE_DASH : process.env.NEXT_PUBLIC_SERVICE_DASH || ""
};
