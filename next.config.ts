import type { NextConfig } from "next";

// PREVIEW=1 puts every page into one file for a private preview link.
// Files ending in .preview.tsx are only used then.
const preview = process.env.PREVIEW === "1";

const config: NextConfig = {
  ...(preview ? { output: "export" as const, pageExtensions: ["preview.tsx", "tsx", "ts"] } : {}),
  env: { NEXT_PUBLIC_PREVIEW: preview ? "1" : "" },
};

export default config;
