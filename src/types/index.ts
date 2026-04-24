export interface Category {
  id: number;
  name: string;
  description: string;
  icon: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  profession: string;
  rating: number;
  text: string;
  image: string;
}

export interface Differential {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface ContactInfo {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
}

export interface AboutUs {
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface MockData {
  categories: Category[];
  products: Product[];
  testimonials: Testimonial[];
  differentials: Differential[];
  contact: ContactInfo;
  aboutUs: AboutUs;
}