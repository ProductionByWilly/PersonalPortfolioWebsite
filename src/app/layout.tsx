import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "William Dorry | AI Evaluation Specialist & Developer";
const description =
  "Computer Information Systems graduate in San Diego who uses AI to turn messy data and manual steps into simple tools.";

export const metadata: Metadata = {
  metadataBase: new URL("https://williamdorry.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    images: [{ url: "/images/link-preview.jpg", width: 1200, height: 630, alt: "William Dorry" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/link-preview.jpg"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gradient-to-b from-black to-[#1a0b2e] overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
