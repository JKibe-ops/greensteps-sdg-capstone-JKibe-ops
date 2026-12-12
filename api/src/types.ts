export type ChallengeCategory = "transport" | "energy" | "waste" | "food";

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: ChallengeCategory;
  impactKg: number;
  durationDays: number;
  difficulty: "Easy" | "Medium" | "Challenge";
  participants: number;
  isFeatured: boolean;
}

export interface Pledge {
  id: string;
  name: string;
  challengeId: string;
  createdAt: string;
  estimatedImpactKg: number;
}

export interface DashboardStats {
  activeChallenges: number;
  communityPledges: number;
  estimatedImpactKg: number;
  treesEquivalent: number;
}
