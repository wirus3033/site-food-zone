import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Info from './components/Info';
import Plan from './components/Plan';
import Inscription from './components/Inscription';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  // Intersection Observer for scroll reveal and active links
  useEffect(() => {
    // Reveal Elements Observer
    // Sélectionne tous les éléments avec la classe 'reveal' qui a été mise dans les JSX
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Active Section Observer for Nav Links
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-link');

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navItems.forEach(a => {
            a.classList.toggle('active', a.dataset.section === entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => sectionObserver.observe(s));
    
    // Smooth scroll polyfill natively in App.css / index.css using html { scroll-behavior: smooth }
    // which was copied over successfully.

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <div className="App">
      <Header />
      <Hero />
      <Info />
      <Plan />
      <Inscription />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
