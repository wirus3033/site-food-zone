import React, { useState, useEffect } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header id="header" className={scrolled ? 'scrolled' : ''}>
      <div className="nav-container">
        <a href="#accueil" className="logo" onClick={closeMenu}>
          <img src="/image/foodzone.png" alt="Food Zone" className="logo-img" />
          <span className="logo-text">Food-<strong>Zone</strong></span>
        </a>

        <nav>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`} id="navLinks">
            <li><a href="#accueil" className="nav-link" onClick={closeMenu}>Accueil</a></li>
            <li><a href="#info" className="nav-link" onClick={closeMenu}>Info</a></li>
            <li><a href="#plan" className="nav-link" onClick={closeMenu}>Plan</a></li>
            <li><a href="#inscription" className="nav-link" onClick={closeMenu}>Inscription</a></li>
            <li><a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a></li>
          </ul>
        </nav>

        <button 
          className={`burger ${menuOpen ? 'open' : ''}`} 
          id="burger" 
          aria-label="Menu" 
          onClick={toggleMenu}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
