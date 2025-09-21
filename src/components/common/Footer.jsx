import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div style={{ textAlign: 'center' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            SmartTransport Malaysia
          </h3>
          <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>Digital Government Services</p>
        </div>
        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.2)', paddingTop: '1.5rem' }}>
          <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>
            © 2024 SmartTransport Malaysia. All rights reserved.
          </p>
          <p style={{ fontSize: '0.75rem', opacity: 0.6, marginTop: '0.5rem' }}>
            Powered by AI Technology | Secure & Reliable
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;