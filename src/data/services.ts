export type ServiceOffering = {
  id: string;
  name: string;
  description: string;
  href: string;
};

export type ServiceDetailSection = {
  heading: string;
  body: string;
};

export type ServiceCategory = {
  id: string;
  number: string;
  title: string;
  route: string;
  description: string;
  fullDescription: string;
  heroTitle: string;
  ctaLabel: string;
  ctaHref: string;
  offerings: ServiceOffering[];
  relatedIds: string[];
  detailSections?: ServiceDetailSection[];
};

export const consultationBookingUrl = "https://cal.com/cedarsconsult/consultation-virtual";

export function createWhatsAppHref(subject = "") {
  const enquiry = subject
    ? "Hello Cedars Special Needs Consult, I would like to enquire about " + subject + "."
    : "Hello Cedars Special Needs Consult, I would like to make an enquiry.";
  return "https://wa.me/2348135618486?text=" + encodeURIComponent(enquiry);
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "therapy-intervention",
    number: "01",
    title: "Therapy & Intervention",
    route: "/services/therapy-intervention",
    description: "Personalised therapeutic and educational support for communication, behaviour, learning and development.",
    fullDescription: "Personalised, evidence-based therapeutic and educational interventions designed to support communication, behaviour, emotional regulation, learning, social participation and everyday independence.",
    heroTitle: "Personalised Therapy. Meaningful Development.",
    ctaLabel: "Schedule a Consultation",
    ctaHref: consultationBookingUrl,
    offerings: [
      {
        id: "aba",
        name: "Applied Behaviour Analysis (ABA)",
        description: "Individualised behavioural interventions designed to support meaningful skill development, positive behaviour, communication and everyday functioning.",
        href: "/services/therapy-intervention#aba",
      },
      {
        id: "language-communication",
        name: "Language & Communication Therapy",
        description: "Targeted therapeutic support for individuals experiencing difficulties with language development, communication and social interaction.",
        href: "/services/therapy-intervention#language-communication",
      },
      {
        id: "educational-interventions",
        name: "Targeted Educational Interventions",
        description: "Personalised educational support designed to address learning difficulties, strengthen foundational academic skills and help learners overcome barriers to learning.",
        href: "/services/therapy-intervention#educational-interventions",
      },
    ],
    relatedIds: ["assessment", "pmt-workshops"],
  },
  {
    id: "pmt-workshops",
    number: "02",
    title: "PMT & Workshops",
    route: "/services/pmt-workshops",
    description: "Practical knowledge and strategies to help parents and caregivers support development at home.",
    fullDescription: "Equipping parents and caregivers with practical knowledge, evidence-based strategies and essential skills to confidently manage behavioural challenges and support developmental progress beyond therapy sessions.",
    heroTitle: "Empowering Parents. Supporting Development Beyond Therapy.",
    ctaLabel: "Enquire About PMT & Workshops",
    ctaHref: createWhatsAppHref("PMT & Workshops"),
    offerings: [
      {
        id: "parent-management-training",
        name: "Parent Management Training (PMT)",
        description: "Structured training that equips parents and caregivers with practical strategies to understand behaviour, respond effectively to behavioural challenges and reinforce developmental progress at home.",
        href: "/services/pmt-workshops#parent-management-training",
      },
      {
        id: "workshops",
        name: "Parent and Caregiver Workshops",
        description: "Educational and practical learning sessions designed to strengthen parents' and caregivers' understanding of child development, behaviour, communication and learning needs.",
        href: "/services/pmt-workshops#workshops",
      },
    ],
    relatedIds: ["therapy-intervention", "assessment"],
  },
  {
    id: "assessment",
    number: "03",
    title: "Assessment",
    route: "/services/assessment",
    description: "Understand individual strengths, challenges and the appropriate path forward.",
    fullDescription: "Comprehensive assessments designed to identify individual strengths, developmental challenges, behavioural needs and learning difficulties, providing a clear foundation for personalised therapy, educational intervention and appropriate support.",
    heroTitle: "From Insight to Impact.",
    ctaLabel: "Schedule an Assessment Consultation",
    ctaHref: consultationBookingUrl,
    offerings: [
      {
        id: "assessment",
        name: "Autism, ADHD, Dyslexia and other learning difficulty assessment.",
        description: "Our assessment services help individuals, families, educators and healthcare professionals better understand developmental and learning needs and identify appropriate pathways for intervention and support.",
        href: "/services/assessment",
      },
    ],
    relatedIds: ["therapy-intervention", "pmt-workshops", "inclusion-consulting-iep"],
    detailSections: [
      {
        heading: "Developmental Assessment",
        body: "A comprehensive evaluation of a child's developmental milestones, abilities and overall functioning. It helps identify developmental delays, communication difficulties, social interaction challenges and areas requiring specialised support.",
      },
      {
        heading: "Sensory Assessment",
        body: "An evaluation of how an individual processes and responds to sensory information, including sound, touch, movement, light and other environmental stimuli. It helps identify sensory processing difficulties that may affect attention, emotional regulation, behaviour, learning and participation in everyday activities.",
      },
      {
        heading: "Behavioural Assessment",
        body: "A structured evaluation designed to understand an individual's behaviour, the factors influencing it and the underlying needs that behaviour may communicate. The findings guide the development of personalised, evidence-based behavioural interventions that promote functional skills, emotional regulation, positive behaviour and independence.",
      },
      {
        heading: "Academic Assessment",
        body: "A psychoeducational assessment can help identify learning difficulties in individuals of all ages, from young children to adults. It explores cognitive abilities, academic performance, attention, memory, information processing and learning needs. It can help identify difficulties associated with dyslexia, dyscalculia, dysgraphia and other learning challenges. The findings inform targeted educational interventions, Individualised Education Plans (IEPs) and appropriate learning accommodations.",
      },
    ],
  },
  {
    id: "inclusion-consulting-iep",
    number: "04",
    title: "Inclusion Consulting & IEP Development",
    route: "/services/inclusion-consulting-iep",
    description: "Professional SEN consultancy and educational support for sustainable and inclusive learning environments.",
    fullDescription: "Helping educational institutions establish effective, sustainable and inclusive learning environments through professional SEN consultancy, individualised educational planning, institutional support and staff capacity development.",
    heroTitle: "Building Sustainable and Inclusive Learning Environments.",
    ctaLabel: "Request a School Needs Analysis",
    ctaHref: createWhatsAppHref("school inclusion consulting and IEP development"),
    offerings: [
      {
        id: "school-retainers",
        name: "School Retainers (Outsourced SEN Department)",
        description: "Ongoing professional SEN support designed to help schools address diverse developmental, behavioural and learning needs through a structured outsourced SEN department model.",
        href: "/services/inclusion-consulting-iep#school-retainers",
      },
      {
        id: "iep-development",
        name: "Individualised Education Plan (IEP) Development",
        description: "Development of personalised educational plans that outline individual learning goals, intervention strategies, appropriate accommodations and measurable educational milestones.",
        href: "/services/inclusion-consulting-iep#iep-development",
      },
      {
        id: "sen-unit-setup",
        name: "In-House SEN Unit Setup",
        description: "Professional consultancy and implementation guidance to help educational institutions establish structured internal Special Educational Needs units.",
        href: "/services/inclusion-consulting-iep#sen-unit-setup",
      },
      {
        id: "teacher-training",
        name: "Teacher Training & Staff Capacity Development",
        description: "Professional development programmes designed to equip teachers and school staff with practical, evidence-based strategies for inclusive education, behaviour management and supporting learners with diverse educational needs.",
        href: "/services/inclusion-consulting-iep#teacher-training",
      },
    ],
    relatedIds: ["assessment", "therapy-intervention"],
  },
];

export function getServiceCategory(id: string) {
  return serviceCategories.find((category) => category.id === id);
}
