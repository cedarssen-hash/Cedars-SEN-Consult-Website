import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { getResource, resources } from "@/data/resources";
import { canonicalMetadata } from "@/lib/seo";

type ResourcePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = true;

export function generateStaticParams() {
  return resources.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ResourcePageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return { title: "Resource not found" };

  return {
    title: resource.title,
    description: resource.description,
    ...canonicalMetadata(`/resources/${resource.slug}`),
  };
}

export default async function ResourceArticlePage({ params }: ResourcePageProps) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  return (
    <article className="content-page resource-article-page">
      <section className="content-page-hero">
        <Container>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/resources">Resources</Link>
          </nav>
          <p className="eyebrow">{resource.category}</p>
          <h1>{resource.title}</h1>
          <p>{resource.description}</p>
          <p className="resource-date">
            <time dateTime={resource.publishedAt}>{resource.publishedAt}</time>
          </p>
        </Container>
      </section>
      <section className="home-section resource-article-content">
        <Container>
          <div className="resource-article-body">
            {resource.paragraphs.map((paragraph, index) => (
              <p key={`${resource.slug}-${index}`}>{paragraph}</p>
            ))}
          </div>
          <Link className="card-link" href="/resources">
            ← Back to all resources
          </Link>
        </Container>
      </section>
    </article>
  );
}

