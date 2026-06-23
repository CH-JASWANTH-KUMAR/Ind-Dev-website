import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Toji | Premium Web Development & Automation Agency",
  description: "Toji is an elite, student-built web agency from India. We design and build premium storefronts, custom CRMs, and intelligent automation systems that drive business growth.",
  keywords: [
    "Web agency", 
    "Toji", 
    "Toji agency", 
    "Nextjs agency", 
    "React developer", 
    "Shopify storefront", 
    "Automation systems", 
    "Instagram automation", 
    "Custom CRM", 
    "Student developer agency"
  ],
  authors: [{ name: "Toji Team" }],
  openGraph: {
    title: "Toji | Premium Web Development & Automation Agency",
    description: "Student-built elite web agency from India. Delivered ₹1,00,000+ across international clients with 100% retention.",
    type: "website",
    url: "https://toji.dev",
    siteName: "Toji",
  },
  twitter: {
    card: "summary_large_image",
    title: "Toji | Premium Web Development & Automation Agency",
    description: "Student-built elite web agency from India. Delivered ₹1,00,000+ across international clients.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="theme-dark">
        {children}
      </body>
    </html>
  );
}
