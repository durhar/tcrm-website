import type { Metadata, Viewport } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import "./globals.css";

const serif = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--serif" });
const sans = Figtree({ subsets: ["latin"], variable: "--sans" });

export const metadata: Metadata = {
  title: "Toronto Church on the Rock Ministries | Church in Oshawa",
  description:
    "A multicultural, non-denominational church at 890 Simcoe Street South, Oshawa. Join us Sundays at 10:30 AM in person or live on YouTube.",
  openGraph: {
    title: "You Are Welcome Here | Toronto Church on the Rock Ministries",
    description: "Join us Sundays at 10:30 AM in Oshawa or live on YouTube.",
    locale: "en_CA",
    type: "website",
  },
};
export const viewport: Viewport = { themeColor: "#0d1d3a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
