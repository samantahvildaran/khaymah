/* eslint-disable @typescript-eslint/no-explicit-any */
export interface CustomerReview {
  name: string;
  short_description: string;
  description: string;
  image: string;
  id: number;
}

export interface About {
  short_description: string;
  full_description: string;
  slogan: string;
  middle_image: string | null;
  teaser_video: string | null;
  cover_video: string;
}
export interface socialMedia {
  instagram: string;
  telegram: string;
  whatsapp: string;
}
export interface Contact {
  email: string;
  phone: string;
  address: string;
  social_media: socialMedia;
}
export interface Certificate {
  title: string;
  image: string;
}
export interface Client {
  logo: string;
  id?: number;
  name?: string;
}
export interface Personnel {
  name: string;
  position: string;
  image: string;
}

export interface Achievement {
  title: string;
  value: string;
}

export interface Store {
  name: string;
  image: string;
  phone: string;
  address: string;
  postal_code: string;
  email: string;
  location: string;
}
export interface ApiResponseAbout {
  success: boolean;
  message: string | null;
  about: About;
  contact: Contact;
  certificates: Certificate[];
  clients: Client[];
  personnel: Personnel[];
  achievements: Achievement[];
  stores: Store[];
  faqs: any[];
  histories: any[];
  customer_review: CustomerReview[];
}
