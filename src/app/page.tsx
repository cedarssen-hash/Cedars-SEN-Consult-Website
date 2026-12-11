import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button-link";

export default function HomePage() {
  return (
    <main id="main-content" className="foundation-main">
      <Container>
        <section className="foundation-intro" aria-labelledby="foundation-title">
          <p className="eyebrow">Cedars Special Needs Consult · Ilorin, Nigeria</p>
          <h1 id="foundation-title">
            A welcoming place to find support and information.
          </h1>
          <p className="foundation-copy">
            Cedars supports children and the families, schools and healthcare
            professionals around them. Explore the site to learn about the
            support and guidance available.
          </p>
          <div className="button-row">
            <ButtonLink href="/contact">Get in touch</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore services
            </ButtonLink>
          </div>
        </section>
      </Container>
    </main>
  );
}
