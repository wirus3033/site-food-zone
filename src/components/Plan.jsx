import React from 'react';
import { FaCheck, FaTimes } from 'react-icons/fa';

const Plan = () => {
  return (
    <section id="plan" className="section section-green">
      <div className="container">
        <div className="section-header light">
          {/* <span className="tag tag-white">Nos Offres</span> */}
          <h2>Choisissez votre Plan</h2>
          <p>Des formules adaptées aux besoins de votre établissement.</p>
        </div>

        <div className="pricing-grid">
          {/* Plan Standard */}
          <div className="pricing-card reveal">
            <div className="pricing-header">
              <h3>Menu Digital</h3>
              <div className="price"><span>19€</span>/mois</div>
              <p>Idéal pour remplacer vos cartes papier.</p>
            </div>
            <ul className="pricing-features">
              <li><FaCheck color="var(--green)" /> Menu digital illimité</li>
              <li><FaCheck color="var(--green)" /> Génération des QR Codes</li>
              <li><FaCheck color="var(--green)" /> Support client par email</li>
              <li className="disabled"><FaTimes /> Prise de commande web</li>
              <li className="disabled"><FaTimes /> Dashboard de réception</li>
            </ul>
            <a href="#inscription" className="btn btn-white pricing-btn" style={{ background: 'transparent', color: 'white', border: '2px solid white' }}>Essayer</a>
          </div>

          {/* Plan Premium */}
          <div className="pricing-card premium reveal">
            <div className="pricing-badge">Populaire</div>
            <div className="pricing-header">
              <h3>Plateforme Complète</h3>
              <div className="price"><span>49€</span>/mois</div>
              <p>Commandes table & web en temps réel.</p>
            </div>
            <ul className="pricing-features">
              <li><FaCheck color="var(--green)" /> Menu en QR Code interactif</li>
              <li><FaCheck color="var(--green)" /> Prise de commande mobile client</li>
              <li><FaCheck color="var(--green)" /> Tableau de bord web de réception</li>
              <li><FaCheck color="var(--green)" /> Suivi des statistiques</li>
              <li><FaCheck color="var(--green)" /> Support prioritaire VIP</li>
            </ul>
            <a href="#inscription" className="btn btn-primary pricing-btn">Choisir Complet</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plan;
