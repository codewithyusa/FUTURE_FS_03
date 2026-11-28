export type ClassType = 'Strength' | 'Cardio' | 'Yoga' | 'HIIT' | 'Boxing';
export type PlanName = 'Basic' | 'Pro' | 'Elite';
export type MemberStatus = 'new' | 'contacted' | 'joined';

export interface GymClass {
  id: number;
  name: string;
  type: ClassType;
  time: string;
  days: string;
  level: string;
}

export interface Trainer {
  id: number;
  name: string;
  role: string;
  bio: string;
}

export interface Plan {
  name: PlanName;
  price: number;
  features: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  result: string;
  quote: string;
}

export interface Member {
  _id: string;
  name: string;
  email: string;
  phone: string;
  plan: PlanName;
  goal: string;
  message: string;
  status: MemberStatus;
  createdAt: string;
}

export interface Stats {
  total: number;
  new: number;
  contacted: number;
  joined: number;
}