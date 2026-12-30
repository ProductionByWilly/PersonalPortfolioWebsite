import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const wix = localFont({
  src: "./fonts/WixMadeforDisplay.woff2",
  weight: "400 800",
  variable: "--font-wix",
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
      <body className={`${wix.variable} bg-white font-sans text-[1.0625rem] leading-relaxed text-ink sm:text-[1.1875rem]`}>
        {children}
      </body>
    </html>
  );
}
