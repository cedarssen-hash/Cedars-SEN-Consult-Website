export type Programme = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  details: string[];
};

export const programmes: Programme[] = [
  {
    slug: "parents-playbook",
    title: "The Parent's Playbook",
    kind: "Parent-focused webinar programme",
    summary:
      "A webinar programme about child development, behaviour, parenting and related topics.",
    details: [
      "Parent-focused learning",
      "Topics related to child development and behaviour",
      "Programme information and event details shared when confirmed",
    ],
  },
  {
    slug: "quarterly-outreach",
    title: "Quarterly Outreach",
    kind: "Community awareness initiative",
    summary:
      "An awareness and community outreach initiative offering information and free consultation opportunities.",
    details: [
      "Community awareness and outreach",
      "Information and free consultation opportunities",
      "Dates, eligibility and locations shared when confirmed",
    ],
  },
];

export function getProgramme(slug: string) {
  return programmes.find((programme) => programme.slug === slug);
}

