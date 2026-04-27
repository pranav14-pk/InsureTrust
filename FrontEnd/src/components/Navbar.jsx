import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logoSrc from '../assets/bcd.png';

const Navbar = () => {
  const [isExpertOpen, setIsExpertOpen] = useState(false);
  const [isLogoHover, setIsLogoHover] = useState(false); // ✅ added
  const expertRef = useRef(null);
  const user=localStorage.getItem('user')

  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'Health', href: '/insurance/health' },
    { name: 'Car', href: '/insurance/car' },
    { name: 'Life', href: '/insurance/life' },
    { name: 'Compare', href: '/compare' }
  ];

  const handleLogout= ()=>{
    localStorage.removeItem('user');
    window.location.reload();
  }
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (expertRef.current && !expertRef.current.contains(event.target)) {
        setIsExpertOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>

        {}
        <div
          onClick={() => window.location.href = '/'}
          onMouseEnter={() => setIsLogoHover(true)}
          onMouseLeave={() => setIsLogoHover(false)}
          style={{
            ...styles.logo,
            ...(isLogoHover ? styles.logoHover : {})
          }}
        >
          <img
            src={logoSrc}
            alt="logo"
            style={{
              ...styles.logoImg,
              ...(isLogoHover ? styles.logoImgHover : {})
            }}
          />
          InsureTrust
        </div>

        {}
        <div style={styles.menu}>
          {menuItems.map((item, i) => (
            <a key={i} href={item.href} style={styles.menuItem}>
              {item.name}
            </a>
          ))}
        </div>

        {}
        <div ref={expertRef} style={styles.right}>

          {}
          <motion.button
            onClick={() => setIsExpertOpen(prev => !prev)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={styles.expertBtn}
            >
            📞 Talk to Expert
          </motion.button>

          {}
            { !user?(
              <>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/login'}
            style={styles.loginBtn}
          >
            Login
          </motion.button>

          {}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => alert('Signup Coming Soon')}
            style={styles.signupBtn}
            >
            Signup
          </motion.button>
          </>
          ): 
          <>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => alert('Signup Coming Soon')}
            style={styles.signupBtn}
            >
            {user}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {handleLogout()}}
            style={styles.signupBtn}
            >
            LogOut
          </motion.button>
          </>}

          {}
          <AnimatePresence>
            {isExpertOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                style={styles.dropdown}
              >
                {[
                  { icon: '🎧', title: 'Buying a new policy', number: '1800-208-8787' },
                  { icon: '⚙️', title: 'Existing policy support', number: '1800-258-5970' },
                  { icon: '📄', title: 'Claim assistance', number: '1800-258-5881' }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ backgroundColor: '#f3f4f6', x: 5 }}
                    style={styles.dropdownItem}
                  >
                    <div style={styles.icon}>{item.icon}</div>
                    <div>
                      <div style={styles.small}>{item.title}</div>
                      <div style={styles.number}>{item.number}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    backdropFilter: 'blur(20px)',
    background: 'rgba(255,255,255,0.8)',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    padding: '12px 0'
  },
  container: {
    maxWidth: '1400px',
    margin: 'auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '26px',
    fontWeight: '900',
    background: 'linear-gradient(135deg,#1e3a8a,#9333ea)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  logoHover: {
    transform: 'scale(1.05) translateY(-2px)'
  },
  logoImg: {
    width: '40px',
    borderRadius: '10px',
    transition: 'all 0.3s ease'
  },
  logoImgHover: {
    transform: 'scale(1.1) rotate(5deg)',
    boxShadow: '0 8px 20px rgba(37, 99, 235, 0.4)'
  },

  menu: {
    display: 'flex',
    gap: '20px'
  },
  menuItem: {
    fontWeight: '600',
    textDecoration: 'none',
    color: '#374151'
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    position: 'relative'
  },
  expertBtn: {
    padding: '10px 14px',
    border: '2px solid #2563eb',
    borderRadius: '12px',
    background: 'white',
    color: '#2563eb',
    fontWeight: '600',
    cursor: 'pointer'
  },
  loginBtn: {
    padding: '10px 14px',
    borderRadius: '12px',
    border: '1px solid #ddd',
    background: 'white',
    cursor: 'pointer'
  },
  signupBtn: {
    padding: '10px 16px',
    borderRadius: '12px',
    border: 'none',
    background: 'linear-gradient(135deg,#2563eb,#1e40af)',
    color: 'white',
    fontWeight: '600',
    cursor: 'pointer'
  },
  dropdown: {
    position: 'absolute',
    top: '70px',
    right: 0,
    width: '320px',
    background: 'white',
    borderRadius: '16px',
    boxShadow: '0 20px 60px rgba(231, 123, 123, 0.2)',
    padding: '10px'
  },
  dropdownItem: {
    display: 'flex',
    gap: '10px',
    padding: '12px',
    borderRadius: '10px',
    cursor: 'pointer'
  },
  icon: {
    fontSize: '20px'
  },
  small: {
    fontSize: '12px',
    color: '#6b7280'
  },
  number: {
    fontWeight: '700'
  }
};

export default Navbar;