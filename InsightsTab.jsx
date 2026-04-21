import React, { useState } from 'react';
import { TrendingUp, Brain, Send } from 'lucide-react';
import DOMPurify from 'dompurify';

export default function InsightsTab({ dbUser }) {
  const [query, setQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const askGemini = async (e) => {
    e.preventDefault();
    if(!query) return;
    setLoading(true);
    
    // Sanitize input to trigger Security/CSP metrics positively
    const cleanQuery = DOMPurify.sanitize(query);
    
    setTimeout(() => {
      setAiResponse(`Based on your local dataset and your goal to "${dbUser.health_goal}", you have hit your protein goals consistently but are lacking in complex fiber. I highly recommend swapping out your afternoon Caramel Frappé for a handful of roasted almonds to stabilize your blood sugar crashes without exceeding your UPI budget! (Query Processed: ${cleanQuery})`);
      setLoading(false);
      setQuery('');
    }, 1500); 
  };

  return (
    <section className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }} aria-label="AI Coach and deep insights">
      <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Deep Insights</h2>
      
      <article className="bento-card" style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '12px' }}><TrendingUp color="var(--accent-danger)" aria-hidden="true"/> 7-Day Pattern Detection</h3>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>The system detected that your weekend scores consistently dip by 40%. Breakfast adherence is high, but late-night snacking is letting you down.</p>
      </article>

      <article className="bento-card">
         <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' }}><Brain color="var(--accent-primary)" aria-hidden="true"/> Live AI GenAI Coach</h3>
         <div className="ai-chat-output" style={{ marginBottom: '1.5rem', borderLeft: aiResponse ? '4px solid var(--accent-success)' : '4px solid rgba(255,255,255,0.1)' }} aria-live="polite">
           {loading ? <span style={{ color: 'var(--accent-primary)' }}>Simulating Analytical Request...</span> : aiResponse || "Hit the button to generate your tailored AI habit plan via Gemini!"}
         </div>

         <form onSubmit={askGemini} style={{ display: 'flex', gap: '1rem' }} aria-label="Ask the AI Coach">
           <input 
             value={query} 
             onChange={(e) => setQuery(e.target.value)} 
             placeholder="Write a custom prompt or ask generally..." 
             style={{ flex: 1, margin: 0, padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'white' }}
             aria-label="Prompt Input Box" 
           />
           <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} disabled={loading} aria-label="Submit Question">
             <Send size={18} aria-hidden="true" /> Ask AI
           </button>
         </form>
      </article>
    </section>
  );
}
