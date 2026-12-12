import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/footer";
import { SITE_URL } from "@/data/site";
import { Header } from "@/components/layout/header";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cedars Special Needs Consult",
    template: "%s | Cedars Special Needs Consult",
  },
  description:
    "Support and practical guidance for children, families, schools and healthcare institutions in Ilorin, Kwara State.",
  applicationName: "Cedars Special Needs Consult",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Cedars Special Needs Consult",
    title: "Cedars Special Needs Consult",
    description: "Support and practical guidance for children, families, schools and healthcare institutions in Ilorin, Kwara State.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cedars Special Needs Consult" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cedars Special Needs Consult",
    description: "Support and practical guidance for children, families, schools and healthcare institutions in Ilorin, Kwara State.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: process.env.VERCEL_ENV === "production",
    follow: process.env.VERCEL_ENV === "production",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#15552D",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
