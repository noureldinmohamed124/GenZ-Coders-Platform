export interface Partner {

  id: string;
  name: string;
  logoText: string;
  description: string;
}

export interface ProgramOverview {
  id: string;
  name: string;
  badge: string;
  ageGroup: string;
  description: string;
  targetAudience: string;
  mainOutcome: string;
  features: string[];
  ctaText: string;
  route: string;
}

export interface Differentiator {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight?: string;
}

export interface JourneyStep {
  stepNumber: number;
  title: string;
  description: string;
  iconName: string;
}

export interface StudentProject {
  id: string;
  title: string;
  description: string;
  studentName: string;
  studentAge: string;
  program: string;
  tools: string[];
  outcome: string;
  gradient: string;
  badge: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: "Student" | "Parent";
  program: string;
  avatarText: string;
  quote: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
