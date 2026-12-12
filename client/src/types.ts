export type Category = "all" | "transport" | "energy" | "waste" | "food";

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: Exclude<Category, "all">;
  impactKg: number;
  durationDays: number;
  difficulty: "Easy" | "Medium" | "Challenge";
  participants: number;
  isFeatured: boolean;
}

export interface Stats {
  activeChallenges: number;
  communityPledges: number;
  estimatedImpactKg: number;
  treesEquivalent: number;
}
