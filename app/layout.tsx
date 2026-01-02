import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Parallax | App Trust & Transparency for Ubuntu Touch",
  description:
    "Parallax helps users understand the trustworthiness of apps on their device — calmly, transparently, and locally. An open-source project by Pollux Studio.",
  keywords: [
    "Ubuntu Touch",
    "App Trust",
    "Security",
    "Privacy",
    "Open Source",
    "Pollux Studio",
    "Mobile Linux",
    "Risk Analysis",
  ],
  authors: [{ name: "Pollux Studio", url: "https://github.com/Pollux-Studio" }],
  openGraph: {
    title: "Parallax | App Trust & Transparency for Ubuntu Touch",
    description:
      "Parallax helps users understand the trustworthiness of apps on their device — calmly, transparently, and locally.",
    url: "https://parallax.pollux.studio", // Assuming a placeholder URL or the repo URL if no domain yet
    siteName: "Parallax",
    images: [
      {
        url: "/logo.svg", // Using logo as a placeholder OG image, ideally should be a larger banner
        width: 800,
        height: 600,
        alt: "Parallax Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parallax | App Trust & Transparency for Ubuntu Touch",
    description:
      "Parallax helps users understand the trustworthiness of apps on their device — calmly, transparently, and locally.",
    images: ["/logo.svg"],
  },
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
