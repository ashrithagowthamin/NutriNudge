import React from 'react';
import { Brain } from 'lucide-react';

const CircularScore = ({ score }) => {
  const dash = `${score}, 100`;
  return (
    <div style={{ position: 'relative', width: '250px', height: '250px', margin: '0 auto' }} role="meter" aria-valuenow={score} aria-valuemin="0" aria-valuemax="100" aria-label="Daily Nutrition Meal Score">
      <svg viewBox="0 0 36 36" className="circular-chart" style={{ transform: 'rotate(-90deg)', width: '100%', height: '100%' }}>
        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
        <path className="circle" strokeDasharray={dash} stroke={score > 80 ? "var(--accent-success)" : score > 50 ? "var(--accent-warning)" : "var(--accent-danger)"} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
      </svg>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: '4rem', fontWeight: 'bold' }} aria-live="polite">{score}</span>
        <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>Meal Score</span>
      </div>
    </div>
  );
};

export default function TodayTab({ dbUser }) {
  return (
    <section className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }} aria-label="Today's Health Overview">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h2 style={{ fontSize: '3rem', margin: 0 }}>Today's Overview</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Welcome back, {dbUser.username}!</p>
        </div>
      </header>
      <article className="bento-card" style={{ padding: '4rem 2rem', textAlign: 'center', marginBottom: '2rem' }}>
        <CircularScore score={86} />
        <div style={{ display: 'flex', justifyContent: 'space-around', margin: '3rem 0 0' }}>
          <div><div style={{ color: 'var(--text-muted)' }}>Protein</div><div style={{ fontSize: '1.5rem', fontWeight: 'bold' }} aria-label="65 grams of protein">65g / 90g</div></div>
          <div><div style={{ color: 'var(--text-muted)' }}>Fiber</div><div style={{ fontSize: '1.5rem', fontWeight: 'bold' }} aria-label="18 grams of fiber">18g / 25g</div></div>
        </div>
      </article>
      <aside className="bento-card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', borderLeft: '6px solid var(--accent-warning)' }} role="note">
        <Brain color="var(--accent-warning)" size={32} aria-hidden="true" />
        <div>
          <h3 style={{ marginBottom: '0.25rem', color: 'var(--accent-warning)' }}>Actionable Nudge</h3>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>Your fiber is running low. Consider a serving of roasted chana before dinner!</p>
        </div>
      </aside>
    </section>
  );
}
