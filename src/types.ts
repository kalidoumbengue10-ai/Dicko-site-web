export interface Service {
  id: string;
  title: string;
  description: string;
  details: string[];
  imageUrl: string;
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'portes' | 'fenetres' | 'vitrines' | 'garde-corps' | 'autre';
  location: string;
  imageUrl: string;
  description: string;
  dimensions?: string;
  year?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  content: string;
  projectType: string;
}
