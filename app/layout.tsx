import type { Metadata, Viewport } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import { Announcement } from "@/components/Announcement";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Notice } from "@/components/Notice";
import "./globals.css";

const serif = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--serif" });
const sans = Figtree({ subsets: ["latin"], variable: "--sans" });

// Netlify supplies the site's address. Search engines are asked to stay away until LAUNCHED is true.
const LAUNCHED = false;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
  robots: LAUNCHED ? undefined : { index: false, follow: false },
  title: {
    default: "Toronto Church on the Rock Ministries | Church in Oshawa",
    template: "%s | Toronto Church on the Rock Ministries",
  },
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
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Announcement />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Notice />
      </body>
    </html>
  );
}
