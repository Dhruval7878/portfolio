import type { Metadata, Viewport } from "next";
import { Ubuntu } from "next/font/google";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Analytics from "@/components/Analytics";
import "./globals.css";

const sans = Ubuntu({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dhruval.dev"),
  title: "Dhruval Patadiya — full-stack engineer in Bengaluru",
  description:
    "Dhruval Patadiya is a full-stack engineer in Bengaluru. Mobile apps with Flutter, Node.js backends, WebRTC calling and applied AI.",
  alternates: { canonical: "/" },
  authors: [{ name: "Dhruval Patadiya", url: "https://dhruval.dev" }],
  openGraph: {
    title: "Dhruval Patadiya — full-stack engineer in Bengaluru",
    description: "Build things, break things, repeat.",
    url: "https://dhruval.dev",
    siteName: "Dhruval Patadiya",
    type: "website",
    images: [
      {
        url: "/og.png?v=20260929",
        width: 1200,
        height: 630,
        alt: "Dhruval — full-stack engineer. Build things, break things, repeat.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhruval Patadiya — full-stack engineer in Bengaluru",
    description: "Build things, break things, repeat.",
    images: ["/og.png?v=20260929"],
  },
  icons: {
    icon:
      "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='20' fill='%232450C8'/><g fill='white'><rect x='46' y='6' width='8' height='14'/><rect x='37' y='13' width='26' height='6'/><circle cx='50' cy='26' r='7'/><rect x='44' y='33' width='12' height='5'/><polygon points='42,38 58,38 76,84 24,84'/><rect x='16' y='84' width='68' height='7' rx='3'/></g></svg>",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" className={sans.variable}>
      <body>
        {children}
        <VercelAnalytics />
        <SpeedInsights />
      </body>
      {gaId && <Analytics gaId={gaId} />}
    </html>
  );
}
