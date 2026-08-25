export type ServiceCategory = 'sofa' | 'curtain' | 'mattress' | 'carpet';

export interface CleaningService {
  id: string;
  category: ServiceCategory;
  title: string;
  tagline: string;
  description: string;
  startingPrice: number;
  priceUnit: string;
  duration: string;
  dryingTime: string;
  rating: number;
  reviewCount: number;
  popular?: boolean;
  image: string;
  features: string[];
  fabricsHandled: string[];
  processSteps: {
    step: number;
    title: string;
    description: string;
  }[];
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: ServiceCategory;
  tag: string;
  beforeImage: string;
  afterImage: string;
  stainType: string;
  fabricType: string;
  timeSpent: string;
  stainRemovalRate: string;
  customerFeedback: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice: number;
  popular?: boolean;
  recommendedFor: string;
  warranty: string;
  features: {
    name: string;
    included: boolean;
  }[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  service: string;
  comment: string;
  verified: boolean;
  avatar: string;
  cleanResultImage?: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface BookingSubmission {
  id?: string;
  fullName: string;
  phone: string;
  email?: string;
  service: ServiceCategory | 'custom';
  serviceDetails?: string;
  address: string;
  pincode: string;
  city: string;
  preferredDate: string;
  preferredTimeSlot: string;
  specialInstructions?: string;
  packageType?: 'basic' | 'standard' | 'premium' | 'custom';
  estimatedAmount?: number;
  honeypot?: string; // Bot trap
  timestamp?: string;
  status?: 'Confirmed' | 'Technician Assigned' | 'In Progress' | 'Completed' | 'Cancelled';
  technicianName?: string;
  technicianPhone?: string;
  otp?: string;
}
