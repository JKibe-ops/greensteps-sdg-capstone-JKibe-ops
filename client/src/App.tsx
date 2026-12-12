import { useEffect, useMemo, useState } from "react";
import {
  Bike, Search, Leaf, Users, Sprout, Recycle, Zap, Utensils,
  ArrowRight, Check, Menu, X, Globe2
} from "lucide-react";
import type { Category, Challenge, Stats } from "./types";

const API = import.meta.env.VITE_API_URL || "";
const categoryIcons = {
  transport: Bike,
  energy: Zap,
  waste: Recycle,
  food: Utensils
};

function formatNumber(value: number) {
  return new Intl.NumberFormat("en").format(value);
}

export default function App() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [category, setCategory] = useState<Category>("all");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Challenge | null>(null);
  const [name, setName] = useState("");
  const [completion, setCompletion] = useState(100);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    Promise.all([
      fetch(`${API}/api/challenges`).then((response) => response.json()),
      fetch(`${API}/api/stats`).then((response) => response.json())
    ]).then(([challengeData, statsData]) => {
      setChallenges(challengeData.challenges);
      setStats(statsData);
    }).catch(() => setNotice("We could not connect to the API. Please try again."));
  }, []);

  const visibleChallenges = useMemo(() => {
    const term = search.trim().toLowerCase();
    return challenges.filter((challenge) =>
      (category === "all" || challenge.category === category) &&
      (!term || `${challenge.title} ${challenge.description}`.toLowerCase().includes(term))
    );
  }, [challenges, category, search]);

  async function submitPledge(event: React.FormEvent) {
    event.preventDefault();
    if (!selected) return;
    const response = await fetch(`${API}/api/pledges`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, challengeId: selected.id, completionPercent: completion })
    });
    if (!response.ok) {
      setNotice("Please enter your name and try again.");
      return;
    }
    const data = await response.json();
    setNotice(`Pledge complete! Your estimated impact is ${data.pledge.estimatedImpactKg} kg CO2.`);
    setSelected(null);
    setName("");
    const statsResponse = await fetch(`${API}/api/stats`);
    setStats(await statsResponse.json());
  }

  function scrollToChallenges() {
    document.getElementById("challenges")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="app">
      <header className="nav">
        <a className="brand" href="#top" aria-label="GreenSteps home">
          <span className="brand-mark"><Leaf size={20} fill="currentColor" /></span>
          <span>GreenSteps</span>
        </a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#challenges" onClick={() => setMenuOpen(false)}>Challenges</a>
          <a href="#impact" onClick={() => setMenuOpen(false)}>Our impact</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>
        <button className="nav-action" onClick={scrollToChallenges}>Take action <ArrowRight size={17} /></button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span></span> SDG 13 · Climate action</div>
            <h1>Small steps.<br /><em>Real change.</em></h1>
            <p>Turn everyday choices into measurable climate action. Join a community moving toward a cleaner, healthier planet.</p>
            <div className="hero-actions">
              <button className="primary" onClick={scrollToChallenges}>Explore challenges <ArrowRight size={18} /></button>
              <a className="text-link" href="#impact">See community impact</a>
            </div>
          </div>
          <div className="hero-art" aria-label="Illustration of a cyclist and growing plants">
            <div className="sun"></div>
            <div className="cloud cloud-one"></div>
            <div className="cloud cloud-two"></div>
            <div className="hill hill-back"></div>
            <div className="hill hill-front"></div>
            <div className="bike"><Bike size={124} strokeWidth={1.5} /></div>
            <div className="rider">●<span>♟</span></div>
            <div className="plant plant-one">🌿</div>
            <div className="plant plant-two">🌱</div>
          </div>
        </section>

        <section className="stats" id="impact">
          <div className="stat">
            <span className="stat-icon"><Sprout /></span>
            <div><strong>{formatNumber(stats?.communityPledges ?? 7682)}</strong><small>Community pledges</small></div>
          </div>
          <div className="stat">
            <span className="stat-icon"><Leaf /></span>
            <div><strong>{formatNumber(stats?.estimatedImpactKg ?? 42860)} kg</strong><small>CO₂ impact pledged</small></div>
          </div>
          <div className="stat">
            <span className="stat-icon"><Users /></span>
            <div><strong>{formatNumber(stats?.treesEquivalent ?? 143)}</strong><small>Trees equivalent</small></div>
          </div>
          <div className="stat">
            <span className="stat-icon"><Globe2 /></span>
            <div><strong>{stats?.activeChallenges ?? 6}</strong><small>Active challenges</small></div>
          </div>
        </section>

        <section className="challenge-section" id="challenges">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Choose your step</span>
              <h2>Find a challenge</h2>
            </div>
            <label className="search">
              <Search size={18} />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search challenges" />
            </label>
          </div>

          <div className="filters" aria-label="Challenge categories">
            {(["all", "transport", "energy", "waste", "food"] as Category[]).map((item) => (
              <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>
                {item === "all" ? "All challenges" : item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>

          <div className="challenge-grid">
            {visibleChallenges.map((challenge) => {
              const Icon = categoryIcons[challenge.category];
              return (
                <article className="challenge-card" key={challenge.id}>
                  <div className={`card-visual ${challenge.category}`}>
                    {challenge.isFeatured && <span className="featured">Popular</span>}
                    <Icon size={64} strokeWidth={1.3} />
                  </div>
                  <div className="card-body">
                    <span className="card-category">{challenge.category}</span>
                    <h3>{challenge.title}</h3>
                    <p>{challenge.description}</p>
                    <div className="card-meta">
                      <span><Leaf size={15} /> {challenge.impactKg} kg CO₂</span>
                      <span>{challenge.durationDays} days</span>
                    </div>
                    <button onClick={() => setSelected(challenge)}>Join challenge <ArrowRight size={16} /></button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="about" id="about">
          <div>
            <span className="section-kicker">Why it matters</span>
            <h2>Climate action works best when it starts together.</h2>
          </div>
          <p>GreenSteps turns the United Nations Sustainable Development Goal 13 into practical, trackable habits. Every pledge contributes to a shared, visible goal.</p>
        </section>
      </main>

      {notice && (
        <button className="toast" onClick={() => setNotice("")}>
          <Check size={18} /> {notice}
        </button>
      )}

      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setSelected(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="pledge-title" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><X /></button>
            <span className="section-kicker">Your pledge</span>
            <h2 id="pledge-title">{selected.title}</h2>
            <p>{selected.description}</p>
            <form onSubmit={submitPledge}>
              <label>
                Your name
                <input required maxLength={80} value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter your name" />
              </label>
              <label>
                Expected completion: <strong>{completion}%</strong>
                <input type="range" min="0" max="100" step="10" value={completion} onChange={(event) => setCompletion(Number(event.target.value))} />
              </label>
              <div className="impact-preview">
                <Leaf size={20} />
                <span>Estimated impact</span>
                <strong>{Math.round(selected.impactKg * completion / 100 * 10) / 10} kg CO₂</strong>
              </div>
              <button className="primary" type="submit">Make my pledge <Check size={18} /></button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
