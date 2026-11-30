export const resourceCategories = [
  "Child Development",
  "Behaviour and Parenting",
  "Autism and Neurodevelopment",
  "Communication and Language",
  "Learning Disabilities",
  "Special Education",
  "Inclusive Schools",
  "Parent Education",
] as const;

export type ResourceArticle = {
  slug: string;
  title: string;
  description: string;
  category: (typeof resourceCategories)[number];
  publishedAt: string;
  paragraphs: string[];
};

// Add only articles approved by Cedars, with accurate authorship and sources.
export const resources: ResourceArticle[] = [];

export function getResource(slug: string) {
  return resources.find((resource) => resource.slug === slug);
}

