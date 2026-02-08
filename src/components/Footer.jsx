import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--primary-dark)',
      color: 'white',
      padding: '2rem 0',
      textAlign: 'center'
    }}>
      <div className="container">
        <p style={{ marginBottom: '0.5rem' }}>&copy; {new Date().getFullYear()} Madhumitha T R. All rights reserved.</p>
        {/* <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Built with React, CSS & EmailJS</p> */}
      </div>
    </footer>
  );
};

export default Footer;
