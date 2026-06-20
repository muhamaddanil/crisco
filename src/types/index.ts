export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureCard {
  icon: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
  popular?: boolean;
  variant: "light" | "primary" | "dark";
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  type: "card" | "video";
  videoSrc?: string;
}

export interface BlogPost {
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  href: string;
}

export interface AboutSlide {
  image: string;
  title: string;
  description: string;
  stats: { value: string; label: string }[];
}

export interface PreviewFeature {
  title: string;
  description: string;
}
