import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isPastHero, setIsPastHero] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsPastHero(window.scrollY > window.innerHeight * 3);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.5 });

    const sections = ['product', 'ingredients', 'nutrition', 'reviews', 'faq'];
    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const navLinks = ['Product', 'Ingredients', 'Nutrition', 'Reviews', 'FAQ'];

  return (
    <>
      <motion.nav 
        style={{
          ...styles.nav,
          backgroundColor: isPastHero ? '#050505' : 'transparent',
          borderBottom: isPastHero ? '1px solid rgba(255, 255, 255, 0.05)' : 'none'
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div style={styles.logo}>WATERMELON BRAND</div>
        
        <button 
          className="mobile-menu-btn" 
          onClick={() => setMenuOpen(true)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>

        <ul style={styles.links} className="desktop-links">
          {navLinks.map(link => {
            const id = link.toLowerCase();
            return (
              <li key={link} style={styles.linkItem}>
                <a 
                  href={`#${id}`} 
                  className={`nav-link ${activeSection === id ? 'active' : ''}`}
                  onClick={() => setActiveSection(id)}
                >
                  {link}
                </a>
              </li>
            );
          })}
          <li>
            <button style={styles.contactBtn}>Contact</button>
          </li>
        </ul>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="mobile-nav-overlay">
          <button 
            className="mobile-menu-btn" 
            style={{ position: 'absolute', top: '24px', right: '5vw' }}
            onClick={() => setMenuOpen(false)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
          {navLinks.map(link => {
            const id = link.toLowerCase();
            return (
              <a 
                key={link}
                href={`#${id}`} 
                className={`nav-link ${activeSection === id ? 'active' : ''}`}
                style={{ fontSize: '1.5rem', fontWeight: 600 }}
                onClick={() => {
                  setActiveSection(id);
                  setMenuOpen(false);
                }}
              >
                {link}
              </a>
            );
          })}
          <button style={{...styles.contactBtn, marginTop: '20px', fontSize: '1.2rem', padding: '12px 32px'}}>Contact</button>
        </div>
      )}
    </>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    padding: '24px 5vw',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 100,
    transition: 'all 0.3s ease',
  },
  logo: {
    fontSize: '1rem',
    fontWeight: 800,
    letterSpacing: '2px',
    color: '#fff',
  },
  links: {
    display: 'flex',
    listStyle: 'none',
    gap: '32px',
    alignItems: 'center',
  },
  linkItem: {
    fontSize: '0.9rem',
    fontWeight: 500,
  },
  link: {
    color: '#e5e5e5',
    textDecoration: 'none',
    transition: 'color 0.2s',
  },
  contactBtn: {
    padding: '10px 24px',
    borderRadius: '100px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    backgroundColor: 'transparent',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '0.9rem',
    transition: 'all 0.2s ease',
  }
};

export default Navbar;
