import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.harusakai.com"),
  title: "Haru Sakai, full stack .NET developer",
  description:
    "Haru Sakai builds web applications with C#, ASP.NET Core and TypeScript. Experience, projects and contact.",
  openGraph: {
    title: "Haru Sakai",
    description: "Full stack .NET developer. C#, ASP.NET Core and TypeScript.",
    url: "https://www.harusakai.com",
    siteName: "Haru Sakai",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0d10",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        {children}
        <Analytics />
        <SpeedInsights />
        {/* ConvoCraft chat bubble, answering visitors' questions about me. Loads once the page is idle. */}
        <Script src="https://convocraft.harusakai.com/embed.js" data-bot="LPZ4Y-D2Q8el" strategy="lazyOnload" />
      </body>
    </html>
  );
}
