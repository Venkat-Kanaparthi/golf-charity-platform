export interface Charity {
  id: string;
  name: string;
  description: string | null;
  websiteUrl: string | null;
  logoUrl: string | null;
  totalDonated: number;
  createdAt: string;
}
