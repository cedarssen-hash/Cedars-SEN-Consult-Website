import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { ServicesMenu } from "@/components/services/services-menu";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { consultationBookingUrl } from "@/data/services";

const navigation = [
  { label: "Who We Work With", href: "/who-we-work-with" },
  { label: "Programmes", href: "/programmes" },
  { label: "Resources", href: "/resources" },
  { label: "Contact Us", href: "/contact" },
];

const whatsappUrl =
  "https://wa.me/2348135618486?text=Hello%20Cedars%20Special%20Needs%20Consult%2C%20I%20would%20like%20to%20make%20an%20enquiry.";

function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <>
      <Link href="/" className="nav-home">Home</Link>
      <Link href="/about">About Us</Link>
      <ServicesMenu mode={mobile ? "mobile" : "desktop"} />
      {navigation.map((item) => (
        <Link href={item.href} key={item.href}>{item.label}</Link>
      ))}
      {mobile && (
        <Link className="mobile-whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer">
          Chat on WhatsApp <span className="sr-only">(opens in a new tab)</span>
        </Link>
      )}
    </>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link className="brand" href="/" aria-label="Cedars Special Needs Consult home">
          <Image
            src="/images/logo/Cedars Special Needs Consult logo.jpeg"
            alt="Cedars Special Needs Consult"
            width={160}
            height={108}
            sizes="120px"
            priority
            className="brand-logo"
          />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavigationLinks />
        </nav>
        <div className="header-actions">
          <ButtonLink href={consultationBookingUrl} className="header-booking" target="_blank" rel="noreferrer">Book a consultation</ButtonLink>
          <Link className="header-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
            Chat on WhatsApp <span className="sr-only">(opens in a new tab)</span>
          </Link>
        </div>
        <MobileMenu>
          <NavigationLinks mobile />
        </MobileMenu>
      </div>
    </header>
  );
}
