// Shared TypeScript interfaces for Aaffinity Sports Infra

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  features: string[];
  image?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  features: string[];
  image?: string;
  specifications?: Record<string, string>;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  image?: string;
  count: number;
}

export interface Project {
  id: string;
  title: string;
  location: string;
  type: string;
  description: string;
  image?: string;
  year: number;
}

export interface Client {
  id: string;
  name: string;
  logo?: string;
  sector?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  description: string;
  image?: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export interface TeamMember {
  name: string;
  designation: string;
  message?: string;
  image?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface ContactInfo {
  address: string[];
  phones: string[];
  email: string;
  website: string;
  mapUrl?: string;
}
