import type { NextConfig } from "next";

// PREVIEW=1 produces plain files for a private preview link.
const preview = process.env.PREVIEW === "1";

const config: NextConfig = {
  ...(preview ? { output: "export" as const } : {}),
  env: { NEXT_PUBLIC_PREVIEW: preview ? "1" : "" },
};

export default config;
