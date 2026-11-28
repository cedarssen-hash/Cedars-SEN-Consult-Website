export type Audience = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  areas: { title: string; description: string }[];
};

export const audiences: Audience[] = [
  {
    slug: "families",
    title: "Parents and Families",
    summary: "Information about services and how to ask Cedars for support.",
    intro:
      "Parents and families can contact Cedars to discuss the services listed on this website and ask what may be appropriate for their situation.",
    areas: [
      {
        title: "Assessment and behavioural support",
        description:
          "Cedars lists assessment services, behavioural assessment and behavioural therapy.",
      },
      {
        title: "Communication and language",
        description: "Communication and language therapy is among the listed services.",
      },
      {
        title: "Parent and educational support",
        description:
          "The service list includes Parent Management Training and Special Educational Needs support.",
      },
    ],
  },
  {
    slug: "schools",
    title: "Schools",
    summary: "Information about SEN support, teacher training and school consultancy.",
    intro:
      "Cedars works with K–12 schools. School staff can contact Cedars to discuss the listed SEN support, training and consultancy services.",
    areas: [
      {
        title: "Special Educational Needs support",
        description:
          "The listed support includes remedial education, bridge courses, individualised educational support, IEPs, goals and milestones.",
      },
      {
        title: "Teacher training",
        description: "Teacher training is one of Cedars' listed service areas.",
      },
      {
        title: "School consultancy",
        description:
          "The service list includes consultation, school consultancy and SEN facility setup.",
      },
    ],
  },
  {
    slug: "hospitals",
    title: "Children's Hospitals and Healthcare Institutions",
    summary: "Information about assessment, therapy, training and consultation services.",
    intro:
      "Cedars works with children's hospitals and healthcare institutions. Contact Cedars to discuss whether the listed services or a consultation may fit your institution's needs.",
    areas: [
      {
        title: "Assessment and therapy services",
        description:
          "The listed services include assessment services, behavioural assessment and therapy, and communication and language therapy.",
      },
      {
        title: "Parent Management Training",
        description: "Parent Management Training (PMT) is included in the service list.",
      },
      {
        title: "Consultation",
        description:
          "Healthcare institutions can contact Cedars to discuss consultation or potential collaboration.",
      },
    ],
  },
];

export function getAudience(slug: string) {
  return audiences.find((audience) => audience.slug === slug);
}

