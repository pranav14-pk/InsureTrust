import React, { useState } from 'react';
import { motion } from 'framer-motion';

const HeroRight = () => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    type: ''
  });

  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.type) {
      setError('Please fill all fields');
      return;
    }
    if (!/^\d{10}$/.test(form.phone)) {
      setError('Enter valid 10-digit number');
      return;
    }

    setError('');
    console.log(form);
  };

  return (
    <div style={styles.wrapper}>

      {}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        style={styles.card}
      >
        <h3 style={styles.heading}>Compare & Save Instantly</h3>

        <input
          placeholder="Full Name"
          style={styles.input}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Mobile Number"
          style={styles.input}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <select
          style={styles.input}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="">Select Insurance</option>
          <option>Health Insurance</option>
          <option>Car Insurance</option>
          <option>Life Insurance</option>
        </select>

        {error && <p style={styles.error}>{error}</p>}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          style={styles.cta}
        >
          Compare the Best For You
        </motion.button>
      </motion.div>

      {}
      <motion.div
        whileHover={{ y: -5 }}
        
        style={styles.savings}
      >
        <div style={styles.icon}>✔</div>
        <div>
          <h3 style={styles.saveTitle}>Save ₹15,000+</h3>
          <p style={styles.saveSub}>Average savings per policy</p>
        </div>
      </motion.div>

      {}
      <div style={styles.trust}>
        <span>⭐ 4.8 Rating</span>
        <span>👥 10M+ Users</span>
        <span>🔒 Secure</span>
      </div>

      {}
      <div style={styles.benefits}>
        {[
          'Instant Approval',
          'No Hidden Charges',
          '24x7 Support',
          'Fast Claims'
        ].map((item, i) => (
          <motion.div key={i} whileHover={{ y: -4 }} style={styles.benefit}>
            {item}
          </motion.div>
        ))}
      </div>

    </div>
  );
};

const styles = {
  wrapper: {
    width: '100%',
    maxWidth: '460px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },

  card: {
    background: 'white',
    padding: '22px',
    borderRadius: '18px',
    boxShadow: '0 20px 50px rgba(0,0,0,0.1)'
  },

  heading: {
    marginBottom: '14px',
    fontSize: '18px',
    fontWeight: '700'
  },

  input: {
    width: '100%',
    padding: '11px',
    marginBottom: '10px',
    borderRadius: '10px',
    border: '1px solid #ddd'
  },

  error: {
    color: 'red',
    fontSize: '12px',
    marginBottom: '8px'
  },

  cta: {
    width: '100%',
    padding: '13px',
    borderRadius: '12px',
    border: 'none',
    background: 'linear-gradient(135deg,#2563eb,#1e40af)',
    color: 'white',
    fontWeight: '600',
    cursor: 'pointer'
  },

  savings: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    background: 'white',
    padding: '16px',
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.08)'
  },

  icon: {
    fontSize: '22px',
    background: '#2563eb',
    color: 'white',
    borderRadius: '10px',
    padding: '8px'
  },

  saveTitle: {
    fontSize: '20px',
    fontWeight: '800'
  },

  saveSub: {
    fontSize: '13px',
    color: '#6b7280'
  },

  trust: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    color: '#374151'
  },

  benefits: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px'
  },

  benefit: {
    background: 'white',
    padding: '10px',
    borderRadius: '10px',
    textAlign: 'center',
    fontSize: '13px',
    fontWeight: '600',
    boxShadow: '0 8px 20px rgba(0,0,0,0.06)'
  }
};

export default HeroRight;