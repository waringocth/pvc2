// ============================================================
//  Tip Tanımlamaları
// ============================================================

export interface Service {
  id: string;
  title: string;
  shortTitle: string;
  slug: string;
  href: string;
  icon: string;
  description: string;
  shortDescription: string;
  features: readonly string[];
  imageAlt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export type ContactType = "phone" | "whatsapp" | "address";

export interface ContactInfo {
  type: ContactType;
  label: string;
  value: string;
  href: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix: string;
}

export interface NavChild {
  label: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface WorkingHours {
  mondayThroughSaturday: string;
  sunday: string;
}

export interface CompanyInfo {
  name: string;
  shortName: string;
  slogan: string;
  description: string;
  phone: string;
  phoneFormatted: string;
  whatsapp: string;
  whatsappFormatted: string;
  address: string;
  mapEmbedUrl: string;
  workingHours: WorkingHours;
  socialMedia: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  founded: string;
  experience: string;
  projectsCompleted: string;
  satisfiedCustomers: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  service: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export type PageParams = {
  params: {
    slug: string;
  };
};
