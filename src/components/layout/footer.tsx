import Link from "next/link";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div className="footer-brand">
            <p className="footer-name">Cedars Special Needs Consult</p>
            <p>Practical information and support for children and the people around them.</p>
          </div>
          <div>
            <h2 className="footer-heading">Explore</h2>
            <ul className="footer-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/#services">Services</Link></li>
              <li><Link href="/who-we-work-with">Who We Work With</Link></li>
              <li><Link href="/programmes">Programmes</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/resources">Resources</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="footer-heading">Contact</h2>
            <ul className="footer-links">
              <li><a href="tel:+2348135618486">+234 813 561 8486</a></li>
              <li><a href="mailto:Cedars.sen@gmail.com">Cedars.sen@gmail.com</a></li>
              <li>Suite 3, Legislative Arcade, Irewolede, New Yidi Road, Ilorin, Kwara State</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Cedars Special Needs Consult</span>
          <span>Every child deserves the opportunity to thrive.</span>
        </div>
      </Container>
    </footer>
  );
}
