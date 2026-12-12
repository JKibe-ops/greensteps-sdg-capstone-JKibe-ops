import type { Challenge, Pledge } from "./types.js";

export class InMemoryStore {
  challenges: Challenge[];
  pledges: Pledge[] = [];

  constructor(challenges: Challenge[] = []) {
    this.challenges = challenges;
  }

  listChallenges(category?: string, search?: string) {
    return this.challenges.filter((challenge) => {
      const categoryMatches = !category || category === "all" || challenge.category === category;
      const searchMatches = !search ||
        `${challenge.title} ${challenge.description}`.toLowerCase().includes(search.toLowerCase());
      return categoryMatches && searchMatches;
    });
  }

  getChallenge(id: string) {
    return this.challenges.find((challenge) => challenge.id === id);
  }

  addPledge(pledge: Pledge) {
    this.pledges.push(pledge);
    const challenge = this.getChallenge(pledge.challengeId);
    if (challenge) challenge.participants += 1;
  }
}
