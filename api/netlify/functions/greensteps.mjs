const challenges = [
  { id: "bike-week", title: "Bike for a week", description: "Replace short car trips with walking or cycling for seven days.", category: "transport", impactKg: 18, durationDays: 7, difficulty: "Medium", participants: 1248, isFeatured: true },
  { id: "meatless-month", title: "30 meatless meals", description: "Choose plant-based meals and discover lower-impact recipes.", category: "food", impactKg: 36, durationDays: 30, difficulty: "Challenge", participants: 892, isFeatured: true },
  { id: "waste-free", title: "Waste-free challenge", description: "Track your waste and keep a reusable kit for 14 days.", category: "waste", impactKg: 12, durationDays: 14, difficulty: "Easy", participants: 2134, isFeatured: false },
  { id: "power-down", title: "Power down", description: "Audit standby devices and cut electricity use across a month.", category: "energy", impactKg: 22, durationDays: 30, difficulty: "Medium", participants: 756, isFeatured: false },
  { id: "cold-wash", title: "Switch to cold wash", description: "Wash clothes in cold water and air-dry for cleaner laundry habits.", category: "energy", impactKg: 9, durationDays: 14, difficulty: "Easy", participants: 1540, isFeatured: false },
  { id: "bring-your-own", title: "Bring your own", description: "Avoid single-use cups and containers for 21 days.", category: "waste", impactKg: 7, durationDays: 21, difficulty: "Easy", participants: 1032, isFeatured: false }
];

let pledgeCount = 0;
let pledgedImpact = 0;

function response(statusCode, body) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    body: JSON.stringify(body)
  };
}

export async function handler(event) {
  const path = (event.path || "").replace(/^.*\/api/, "/api");
  const method = event.httpMethod || "GET";

  if (path === "/api/health" && method === "GET") {
    return response(200, { status: "ok", service: "GreenSteps API" });
  }

  if (path === "/api/challenges" && method === "GET") {
    const params = new URLSearchParams(event.rawQuery || "");
    const category = params.get("category");
    const search = (params.get("search") || "").toLowerCase();
    const filtered = challenges.filter((item) =>
      (!category || category === "all" || item.category === category) &&
      (!search || `${item.title} ${item.description}`.toLowerCase().includes(search))
    );
    return response(200, { challenges: filtered });
  }

  const challengeMatch = path.match(/^\/api\/challenges\/([^/]+)$/);
  if (challengeMatch && method === "GET") {
    const challenge = challenges.find((item) => item.id === challengeMatch[1]);
    return challenge ? response(200, { challenge }) : response(404, { message: "Challenge not found" });
  }

  if (path === "/api/pledges" && method === "POST") {
    try {
      const body = JSON.parse(event.body || "{}");
      const challenge = challenges.find((item) => item.id === body.challengeId);
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const completion = Math.max(0, Math.min(100, Number(body.completionPercent ?? 100)));
      if (!name || name.length > 80) return response(400, { message: "Invalid pledge" });
      if (!challenge) return response(404, { message: "Challenge not found" });
      const impact = Math.round(challenge.impactKg * (completion / 100) * 10) / 10;
      pledgeCount += 1;
      pledgedImpact += impact;
      return response(201, {
        pledge: {
          id: crypto.randomUUID(),
          name,
          challengeId: challenge.id,
          createdAt: new Date().toISOString(),
          estimatedImpactKg: impact
        }
      });
    } catch {
      return response(400, { message: "Invalid pledge" });
    }
  }

  if (path === "/api/stats" && method === "GET") {
    const communityPledges = pledgeCount + challenges.reduce((sum, item) => sum + item.participants, 0);
    return response(200, {
      activeChallenges: challenges.length,
      communityPledges,
      estimatedImpactKg: Math.round(pledgedImpact),
      treesEquivalent: Math.round(communityPledges / 300)
    });
  }

  return response(404, { message: "Not found" });
}
