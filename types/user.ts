export type SubscriptionStatus = 'active' | 'inactive' | 'past_due' | 'canceled';

export interface User {
  id: string; // Matches auth.users UUID
  email: string;
  fullName: string | null;
  stripeCustomerId: string | null;
  subscriptionStatus: SubscriptionStatus;
  charityId: string | null;
  charityContributionPercent: number; // e.g. 10 to 100
  role: 'user' | 'admin';
  createdAt: string;
}
