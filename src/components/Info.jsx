import React from 'react';
import { FaQrcode, FaMobileAlt, FaLaptop, FaRocket } from 'react-icons/fa';

const Info = () => {
  return (
    <section id="info" className="section section-white">
      <div className="container">
        <div className="section-header">
          {/* <span className="tag">Fonctionnement</span> */}
          <h2>Comment ça <span className="green">marche</span> ?</h2>
          <p>Food Zone simplifie la prise de commande en salle et modernise l'expérience de vos clients en toute simplicité.</p>
        </div>
        <div className="cards-grid">
          <div className="card reveal">
            <div className="card-icon"><FaQrcode /></div>
            <h3>1. Menu QR Code</h3>
            <p>Le client s'installe à table et scanne le QR code avec son smartphone pour découvrir votre carte digitale.</p>
          </div>
          <div className="card reveal">
            <div className="card-icon"><FaMobileAlt /></div>
            <h3>2. Commande Mobile</h3>
            <p>Sans attendre le serveur, le client navigue, choisit ses plats et valide sa commande sur son écran.</p>
          </div>
          <div className="card reveal">
            <div className="card-icon"><FaLaptop /></div>
            <h3>3. Tableau de bord Web</h3>
            <p>Vous recevez instantanément la commande sur votre interface web côté bar ou cuisine.</p>
          </div>
          <div className="card reveal">
            <div className="card-icon"><FaRocket /></div>
            <h3>4. Service Rapide</h3>
            <p>Servez plus vite, réduisez les erreurs de saisie et développez votre chiffre d'affaires.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Info;
