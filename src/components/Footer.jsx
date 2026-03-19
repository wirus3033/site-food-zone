import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <img src="/image/foodzone.png" alt="Food Zone" className="logo-img footer-logo-img" />
          <span className="logo-text">Food-<strong>Zone</strong></span>
        </div>
        <p className="footer-copy">© 2026 Food Zone. Tous droits réservés.</p>
        <div className="footer-links">
          <a href="#mentions">Mentions légales</a>
          <a href="#confidentialite">Confidentialité</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
