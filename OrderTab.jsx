import React, { useState } from 'react';
import { ShoppingBag, Brain } from 'lucide-react';

export default function OrderTab({ dbUser, menuData, setDbUser }) {
  const [cart, setCart] = useState([]);
  const [nudge, setNudge] = useState({ active: false, triggerItem: null, altItem: null });

  const totalSpent = dbUser.spent_so_far + cart.reduce((s, c) => s + c.price_inr, 0);
  const budgetLeft = dbUser.weekly_budget - totalSpent;

  const handleAdd = (item) => {
    if (item.category === "Junk") {
      const alt = menuData.find(i => i.category === "Healthy Alternative" && i.craving_type === item.craving_type);
      if (alt) return setNudge({ active: true, triggerItem: item, altItem: alt });
    }
    pushCart(item);
  };

  const pushCart = (item) => setCart([...cart, { ...item, _cid: Math.random() }]);

  const handleCheckout = () => {
    if(cart.length === 0) return;
    setDbUser({...dbUser, spent_so_far: totalSpent});
    setCart([]);
    alert("Checkout simulated! Data captured locally.");
  };

  const infiniteScrollStorefront = [...menuData, ...menuData, ...menuData, ...menuData];

  return (
    <section className="animate-fade-in" style={{ padding: '0 2rem' }} aria-label="Restaurant Delivery Storefront">
      <header style={{ marginBottom: '3rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h2 style={{ fontSize: '3rem', margin: 0 }}>Discover Dining</h2>
        <div style={{ textAlign: 'right' }} aria-label={`UPI Budget Remaining: ${budgetLeft} Rupees`}>
           <p style={{ color: 'var(--text-muted)' }}>UPI Budget Remaining</p>
           <h3 style={{ fontSize: '2rem', color: budgetLeft > 500 ? 'var(--accent-success)' : 'var(--accent-danger)' }}>₹{budgetLeft}</h3>
        </div>
      </header>

      <div style={{ display: 'flex', gap: '3rem' }}>
        <article className="store-grid" style={{ flex: 3 }} role="list">
          {infiniteScrollStorefront.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="bento-card" style={{ display: 'flex', flexDirection: 'column' }} role="listitem">
              <div style={{ fontSize: '4rem', textAlign: 'center', marginBottom: '1rem' }} aria-hidden="true">{item.emoji}</div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{item.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flex: 1 }}>{item.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }} aria-label={`Price ${item.price_inr} Rupees`}>₹{item.price_inr}</span>
                <button onClick={() => handleAdd(item)} className="btn-primary" style={{ padding: '0.5rem 1.5rem' }} aria-label={`Add ${item.name} to Cart`}>ADD</button>
              </div>
            </div>
          ))}
        </article>

        <aside className="bento-card" style={{ flex: 1, minWidth: '350px', alignSelf: 'flex-start', position: 'sticky', top: '3rem' }} aria-label="Shopping Cart">
           <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '12px' }}><ShoppingBag aria-hidden="true" /> Your Cart</h3>
           <div style={{ minHeight: '150px' }} role="log" aria-live="polite">
              {cart.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>Empty cart...</p> : cart.map((c) => (
                <div key={c._cid} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid var(--border-color)' }}>
                  <span><span aria-hidden="true">{c.emoji}</span> {c.name}</span>
                  <span style={{ fontWeight: 'bold' }}>₹{c.price_inr}</span>
                </div>
              ))}
           </div>
           <button onClick={handleCheckout} className="btn-primary" style={{ width: '100%', marginTop: '2rem' }} disabled={cart.length === 0}>Checkout & Pay</button>
        </aside>
      </div>

      {nudge.active && (
        <div className="nudge-overlay" role="dialog" aria-modal="true" aria-labelledby="nudge-title">
          <div className="nudge-modal animate-fade-in">
            <h2 id="nudge-title" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--accent-primary)', marginBottom: '1.5rem', fontSize: '2rem' }}>
               <Brain size={32} aria-hidden="true"/> Pre-Decision AI Intercept
            </h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
               Before you add the <strong>{nudge.triggerItem.name}</strong> to your order... Swap it for <strong>{nudge.altItem.name}</strong> and save ₹{nudge.triggerItem.price_inr - nudge.altItem.price_inr} instantly!
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button onClick={() => { pushCart(nudge.altItem); setNudge({active: false}); }} className="btn-primary" style={{ flex: 2, padding: '1.5rem', fontSize: '1.2rem' }}>
                Swap to {nudge.altItem.emoji} {nudge.altItem.name}
              </button>
              <button onClick={() => { pushCart(nudge.triggerItem); setNudge({active: false}); }} className="btn-primary" style={{ flex: 1, background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                Ignore & Keep {nudge.triggerItem.emoji}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
