import React from 'react';
import { Flame, Check } from 'lucide-react';

export default function HabitsTab({ habitsData, toggleHabit }) {
  return (
    <section className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }} aria-label="Habit Streak Tracking">
      <h2 style={{ fontSize: '3rem', margin: '0 0 2rem' }}>Habit Streaks</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '2rem' }}>Click below to check off today's behavioral requirements!</p>
      
      <div style={{ display: 'grid', gap: '2rem' }} role="list">
        {habitsData.map((habit, hIndex) => (
          <article key={hIndex} className="bento-card" role="listitem">
             <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
               <Flame color={habit.color} aria-hidden="true"/> {habit.name}
             </h3>
             <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 2rem' }} role="group" aria-label={`Weekly progress for ${habit.name}`}>
               {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, dIndex) => {
                 const isDone = habit.streaks[dIndex];
                 return (
                   <button 
                     key={dIndex} 
                     style={{ textAlign: 'center', cursor: 'pointer', transform: isDone ? 'scale(1.1)' : 'scale(1)', transition: 'all 0.2s', background: 'transparent', border: 'none' }} 
                     onClick={() => toggleHabit(hIndex, dIndex)}
                     aria-pressed={isDone}
                     aria-label={`${day} ${isDone ? 'Completed' : 'Incomplete'}`}
                   >
                     <div style={{ width: '60px', height: '60px', borderRadius: '30px', background: isDone ? 'var(--accent-success)' : 'rgba(255,255,255,0.05)', border: isDone ? 'none' : '2px dashed var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                       {isDone && <Check size={28} color="#000" aria-hidden="true" />}
                     </div>
                     <span style={{ color: isDone ? '#fff' : 'var(--text-muted)', fontWeight: isDone ? 'bold' : 'normal', display: 'block', fontFamily: 'Inter' }}>{day}</span>
                   </button>
                 );
               })}
             </div>
          </article>
        ))}
      </div>
    </section>
  );
}
