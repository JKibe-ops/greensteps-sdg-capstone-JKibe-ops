import { randomUUID } from "node:crypto";
import { calculateImpact } from "./impact.js";
import { InMemoryStore } from "./store.js";
import type { Challenge, DashboardStats, Pledge } from "./types.js";

export const seedChallenges: Challenge[] = [
  { id: "bike-week", title: "Bike for a week", description: "Replace short car trips with walking or cycling for seven days.", category: "transport", impactKg: 18, durationDays: 7, difficulty: "Medium", participants: 1248, isFeatured: true },
  { id: "meatless-month", title: "30 meatless meals", description: "Choose plant-based meals and discover lower-impact recipes.", category: "food", impactKg: 36, durationDays: 30, difficulty: "Challenge", participants: 892, isFeatured: true },
  { id: "waste-free", title: "Waste-free challenge", description: "Track your waste and keep a reusable kit for 14 days.", category: "waste", impactKg: 12, durationDays: 14, difficulty: "Easy", participants: 2134, isFeatured: false },
  { id: "power-down", title: "Power down", description: "Audit standby devices and cut electricity use across a month.", category: "energy", impactKg: 22, durationDays: 30, difficulty: "Medium", participants: 756, isFeatured: false },
  { id: "cold-wash", title: "Switch to cold wash", description: "Wash clothes in cold water and air-dry for cleaner laundry habits.", category: "energy", impactKg: 9, durationDays: 14, difficulty: "Easy", participants: 1540, isFeatured: false },
  { id: "bring-your-own", title: "Bring your own", description: "Avoid single-use cups and containers for 21 days.", category: "waste", impactKg: 7, durationDays: 21, difficulty: "Easy", participants: 1032, isFeatured: false }
];

export class GreenStepsService {
  constructor(public store: InMemoryStore = new InMemoryStore(seedChallenges)) {}

  listChallenges(category?: string, search?: string) {
    return this.store.listChallenges(category, search);
  }

  getChallenge(id: string) {
    return this.store.getChallenge(id);
  }

  createPledge(name: string, challengeId: string, completionPercent = 100): Pledge {
    const challenge = this.store.getChallenge(challengeId);
    if (!challenge) throw new Error("CHALLENGE_NOT_FOUND");
    if (!name.trim()) throw new Error("NAME_REQUIRED");

    const pledge: Pledge = {
      id: randomUUID(),
      name: name.trim(),
      challengeId,
      createdAt: new Date().toISOString(),
      estimatedImpactKg: calculateImpact(challenge.impactKg, completionPercent)
    };
    this.store.addPledge(pledge);
    return pledge;
  }

  stats(): DashboardStats {
    const communityPledges = this.store.pledges.length + this.store.challenges.reduce((sum, item) => sum + item.participants, 0);
    const estimatedImpactKg = this.store.pledges.reduce((sum, pledge) => sum + pledge.estimatedImpactKg, 0);
    return {
      activeChallenges: this.store.challenges.length,
      communityPledges,
      estimatedImpactKg: Math.round(estimatedImpactKg),
      treesEquivalent: Math.round(communityPledges / 300)
    };
  }
}
