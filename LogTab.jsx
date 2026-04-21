import React from 'react';

export default function LogTab({ menuData }) {
  const displayGrid = [...menuData, ...menuData].reverse();
  
  return (
    <section className="animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto' }} aria-label="Food Database Logging">
      <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Quick Log Database</h2>
      
      <div role="search">
        <input 
          aria-label="Search food datasets"
          placeholder="Search global FSSAI & OpenFoodFacts datasets..." 
          style={{ padding: '1.5rem', fontSize: '1.2rem', borderRadius: '16px', marginBottom: '2rem', width: '100%', border: '1px solid var(--border-color)', background: 'var(--card-bg)', color: 'white' }} 
        />
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }} role="list">
        {displayGrid.map((food, i) => (
          <article 
            key={`${food.id}-${i}`} 
            className="bento-card" 
            style={{ transition: 'transform 0.1s', cursor: 'pointer' }} 
            onClick={() => alert(`Logged ${food.name} to Today's Dashboard!`)}
            role="listitem"
            tabIndex="0"
          >
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '1.5rem' }} aria-hidden="true">{food.emoji}</span> {food.name}
            </h3>
            <div style={{ display: 'flex', gap: '8px' }}>
               <span aria-label={`Health Score ${food.category === 'Junk' ? 35 : 92}`} style={{ background: food.category === 'Junk' ? 'var(--accent-danger)' : 'var(--accent-success)', color: '#fff', padding: '4px 12px', borderRadius: '12px', fontWeight: 'bold', fontSize: '0.9rem' }}>
                 Score {food.category === 'Junk' ? 35 : 92}
               </span>
               <span aria-label={`${food.nutrition?.calories} Calories`} style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', padding: '4px 12px', borderRadius: '12px', fontWeight: 'bold', fontSize: '0.9rem' }}>
                 {food.nutrition?.calories} Cal
               </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
