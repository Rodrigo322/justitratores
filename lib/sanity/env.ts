const requiredEnv = ["NEXT_PUBLIC_SANITY_PROJECT_ID", "NEXT_PUBLIC_SANITY_DATASET"] as const;

export const sanityEnv = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2025-10-01",
  useCdn: process.env.NODE_ENV === "production",
};

export const isSanityConfigured = requiredEnv.every((envKey) => {
  const value = process.env[envKey];
  return typeof value === "string" && value.trim().length > 0;
});

