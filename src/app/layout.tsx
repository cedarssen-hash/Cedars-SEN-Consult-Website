import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: {
    default: "Cedars Special Needs Consult",
    template: "%s | Cedars Special Needs Consult",
  },
  description:
    "Information about services and support for children, families, schools and healthcare institutions.",
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Cedars Special Needs Consult",
    title: "Cedars Special Needs Consult",
    description:
      "Information about services and support for children, families, schools and healthcare institutions.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

