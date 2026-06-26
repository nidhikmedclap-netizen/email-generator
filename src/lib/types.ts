export interface TemplateData {
  businessName: string;
  name: string;
  firstName: string;
  pet: string;
  petFirst: string;
  approval: string;
  today: string;
  doctor: string;
  link: string;
}

export interface EmailResult {
  subject: string;
  html: string;
  plainText: string;
}

export type TemplateId = "auto" | `${number}`;
