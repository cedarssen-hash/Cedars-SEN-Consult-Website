import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Cedars Special Needs Consult",
    template: "%s | Cedars Special Needs Consult",
  },
  description:
    "Support and practical guidance for children, families, schools and healthcare institutions in Ilorin, Kwara State.",
  applicationName: "Cedars Special Needs Consult",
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
