import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="responsive-footer-container" style={styles.container}>
        <div className="responsive-footer-col" style={styles.brandCol}>
          <h2 style={styles.logo}>WATERMELON BRAND</h2>
          <p style={styles.tagline}>Redefining refreshment.</p>
        </div>
        
        <div className="responsive-footer-col" style={styles.linksCol}>
          <h4 style={styles.columnTitle}>Company</h4>
          <ul style={styles.list}>
            <li><a href="#" style={styles.link}>About Us</a></li>
            <li><a href="#" style={styles.link}>Careers</a></li>
            <li><a href="#" style={styles.link}>Contact</a></li>
          </ul>
        </div>
        
        <div className="responsive-footer-col" style={styles.linksCol}>
          <h4 style={styles.columnTitle}>Legal</h4>
          <ul style={styles.list}>
            <li><a href="#" style={styles.link}>Privacy Policy</a></li>
            <li><a href="#" style={styles.link}>Terms of Service</a></li>
            <li><a href="#" style={styles.link}>Shipping & Returns</a></li>
          </ul>
        </div>

        <div className="responsive-footer-col" style={styles.socialCol}>
          <a href="#" style={styles.socialIcon} dangerouslySetInnerHTML={{__html: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>'}}></a>
          <a href="#" style={styles.socialIcon} dangerouslySetInnerHTML={{__html: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>'}}></a>
          <a href="#" style={styles.socialIcon} dangerouslySetInnerHTML={{__html: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>'}}></a>
        </div>
      </div>
      
      <div style={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Watermelon Brand. All rights reserved.</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#000',
    color: '#fff',
    padding: '80px 5vw 40px',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '40px',
    marginBottom: '80px',
  },
  brandCol: {
    flex: '1 1 300px',
  },
  logo: {
    fontSize: '1.2rem',
    letterSpacing: '4px',
    fontWeight: 800,
    marginBottom: '16px',
  },
  tagline: {
    color: 'var(--text-muted)',
    fontSize: '1rem',
  },
  linksCol: {
    flex: '1 1 150px',
  },
  columnTitle: {
    fontSize: '1rem',
    fontWeight: 600,
    marginBottom: '20px',
    textTransform: 'uppercase',
    letterSpacing: '2px',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  link: {
    color: 'var(--text-muted)',
    textDecoration: 'none',
    transition: 'color 0.2s',
  },
  socialCol: {
    flex: '1 1 150px',
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
  },
  socialIcon: {
    color: '#fff',
    transition: 'opacity 0.2s',
  },
  bottom: {
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    paddingTop: '20px',
    textAlign: 'center',
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
  }
};

export default Footer;
