export type ResourceCategory = {
  id: string;
  title: string;
  description: string;
};

export type ResourceSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ResourceArticle = {
  slug: string;
  title: string;
  description: string;
  categoryId: string;
  publishedAt: string;
  updatedAt?: string;
  introduction: string;
  sections: ResourceSection[];
  image?: { src: string; alt: string; width: number; height: number };
};

export const resourceCategories: ResourceCategory[] = [
  { id: "child-development", title: "Child Development", description: "Information about learning, development and everyday growth." },
  { id: "behaviour-parenting", title: "Behaviour and Parenting", description: "Practical learning for parents and caregivers." },
  { id: "autism-neurodevelopment", title: "Autism and Neurodevelopment", description: "Reviewed information about neurodevelopment and support." },
  { id: "communication-language", title: "Communication and Language", description: "Information about communication and language support." },
  { id: "learning-disabilities", title: "Learning Disabilities", description: "Resources about learning differences and educational support." },
  { id: "special-education", title: "Special Education", description: "Guidance for families and professionals navigating special education." },
  { id: "inclusive-schools", title: "Inclusive Schools", description: "Ideas and information for more inclusive learning environments." },
  { id: "parent-education", title: "Parent Education", description: "Parent and caregiver learning materials from Cedars." },
];

// Publish only articles that have been written and reviewed by Cedars.
export const resourceArticles: ResourceArticle[] = [];
