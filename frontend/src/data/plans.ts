import type { Plan } from '../types';

export const plans: Plan[] = [
  {
    name: 'Basic',
    price: 1500,
    features: ['Gym floor access', 'Locker room', '2 group classes / week'],
  },
  {
    name: 'Pro',
    price: 2500,
    popular: true,
    features: ['Everything in Basic', 'Unlimited group classes', 'Monthly body check', 'Workout plan'],
  },
  {
    name: 'Elite',
    price: 4000,
    features: ['Everything in Pro', '4 personal training sessions', 'Nutrition guidance', 'Priority booking'],
  },
];