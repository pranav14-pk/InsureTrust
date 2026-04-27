import React from 'react';

const InsuranceCard = ({ plan }) => {
  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease',
      border: '1px solid rgba(255,255,255,0.5)',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.target.style.transform = 'translateY(-12px)';
      e.target.style.boxShadow = '0 30px 60px rgba(0,0,0,0.15)';
    }}
    onMouseLeave={(e) => {
      e.target.style.transform = 'translateY(0)';
      e.target.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
    }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '16px',
            background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <span style={{fontSize: '24px', fontWeight: 'bold', color: 'white'}}>{plan.company.charAt(0)}</span>
          </div>
          <div>
            <h3 style={{fontSize: '28px', fontWeight: '800', marginBottom: '4px', color: '#111827'}}>{plan.name}</h3>
            <p style={{fontSize: '18px', color: '#6b7280'}}>{plan.company}</p>
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: '4px', background: '#fef3c7', padding: '8px 16px', borderRadius: '24px'}}>
          <span style={{fontSize: '20px', fontWeight: '700', color: '#92400e'}}>{plan.rating}</span>
          <span style={{fontSize: '16px', color: '#92400e'}}>★</span>
        </div>
      </div>
      
      <div style={{marginBottom: '32px'}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: '8px', marginBottom: '16px'}}>
          <span style={{fontSize: '48px', fontWeight: '900', color: '#2563eb'}}>
            ₹{plan.price.toLocaleString()}
          </span>
          <span style={{fontSize: '18px', color: '#6b7280'}}>/year</span>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: '12px', color: '#059669', fontSize: '18px'}}>
          <span>✅</span>
          <span>{plan.coverage} Coverage</span>
        </div>
      </div>
      
      <div style={{marginBottom: '32px'}}>
        <h4 style={{fontSize: '20px', fontWeight: '700', marginBottom: '16px', color: '#111827'}}>Key Features</h4>
        {plan.features.map((feature, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'flex-start', gap: '12px',
            padding: '12px', background: '#f9fafb', borderRadius: '12px', marginBottom: '8px'
          }}>
            <span style={{color: '#059669', fontSize: '20px', marginTop: '2px'}}>✅</span>
            <span style={{fontSize: '16px'}}>{feature}</span>
          </div>
        ))}
      </div>
      
      <button style={{
        display: 'block', width: '100%', textAlign: 'center',
        padding: '20px', background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
        color: 'white', borderRadius: '16px', fontSize: '20px', fontWeight: '700',
        border: 'none', cursor: 'pointer'
      }}
      onClick={() => alert(`Buy ${plan.name} for ₹${plan.price}`)}
      >
        Buy Now → 
      </button>
    </div>
  );
};

export default InsuranceCard;