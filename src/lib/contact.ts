export const enquiryTypes = [
  "Parent/Caregiver",
  "School",
  "Hospital/Healthcare Professional",
  "Other",
] as const;

export type EnquiryType = (typeof enquiryTypes)[number];

export type ContactSubmission = {
  kind: "general" | "institutional";
  name: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  serviceInterest: string;
  message: string;
  consent: boolean;
  institution?: string;
  role?: string;
  institutionType?: string;
  website?: string;
  formStartedAt?: number;
};

export type ValidationResult =
  | { ok: true; submission: ContactSubmission }
  | { ok: false; errors: Record<string, string> };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactSubmission(value: unknown): ValidationResult {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, errors: { form: "Please check the form and try again." } };
  }

  const data = value as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const read = (key: string, max: number) => {
    const field = data[key];
    if (typeof field !== "string") return "";
    return field.trim().slice(0, max);
  };

  const kind = data.kind === "institutional" ? "institutional" : "general";
  const name = read("name", 120);
  const email = read("email", 254);
  const phone = read("phone", 40);
  const enquiryType = read("enquiryType", 60) as EnquiryType;
  const serviceInterest = read("serviceInterest", 160);
  const message = read("message", 3000);
  const consent = data.consent === true;

  if (name.length < 2) errors.name = "Enter your name.";
  if (!emailPattern.test(email)) errors.email = "Enter a valid email address.";
  if (phone && !/^[+\d\s().-]{7,40}$/.test(phone)) errors.phone = "Enter a valid phone number.";
  if (!enquiryTypes.includes(enquiryType)) errors.enquiryType = "Choose an enquiry type.";
  if (serviceInterest.length < 2) errors.serviceInterest = "Tell us which service you are asking about.";
  if (message.length < 10) errors.message = "Please add a little more detail (at least 10 characters).";
  if (!consent) errors.consent = "Please confirm you agree to Cedars using these details to respond.";

  const institution = read("institution", 160);
  const role = read("role", 120);
  const institutionType = read("institutionType", 120);
  if (kind === "institutional") {
    if (institution.length < 2) errors.institution = "Enter your institution's name.";
    if (role.length < 2) errors.role = "Enter your role or position.";
    if (institutionType.length < 2) errors.institutionType = "Tell us what type of institution you represent.";
  }

  if (Object.keys(errors).length) return { ok: false, errors };

  return {
    ok: true,
    submission: {
      kind,
      name,
      email,
      phone,
      enquiryType,
      serviceInterest,
      message,
      consent,
      ...(kind === "institutional" ? { institution, role, institutionType } : {}),
      website: read("website", 200),
      formStartedAt: typeof data.formStartedAt === "number" ? data.formStartedAt : undefined,
    },
  };
}

