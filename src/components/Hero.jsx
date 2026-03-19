import React from 'react';
import { GiPizzaSlice, GiTacos, GiNoodles, GiSushis, GiKnifeFork } from "react-icons/gi";
import { FaHamburger } from "react-icons/fa";
import { LuSalad } from "react-icons/lu";

const Hero = () => {
  return (
    <section id="accueil" className="hero">
      <div className="hero-content">
        <h1>
          Digitalisez votre <span className="brand">Restaurant</span> facilement.
        </h1>
        <p className="hero-sub">
          Générez votre menu QR code en un clic. Vos clients scannent, choisissent, et vous recevez leurs commandes directement sur votre tableau de bord web.
        </p>
        <div className="hero-cta">
          <a href="#inscription" className="btn btn-primary">Créer mon espace</a>
          <a href="#info" className="btn btn-outline">Voir comment ça marche</a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <strong>100%</strong>
            <span>Sans contact</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <strong>+30%</strong>
            <span>Gain de temps</span>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <svg
          width="340" height="340"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          style={{ animation: 'fadeIn 0.8s 0.3s both', filter: 'drop-shadow(0 12px 30px rgba(144,190,68,0.3))' }}
        >
          <defs>
            <clipPath id="circleClip">
              <circle cx="100" cy="100" r="95" />
            </clipPath>
          </defs>

          {/* Base circle background */}
          <circle cx="100" cy="100" r="95" fill="#F4F8EC" stroke="#90BE44" strokeWidth="1" />

          {/* Top-left diagonal split */}
          {/* <path d="M0 0 L200 0 L0 200 Z" fill="#90BE44" clipPath="url(#circleClip)" /> */}

          {/* Smartphone body */}
          <rect x="65" y="65" width="50" height="85" rx="6" fill="#ffffff" stroke="#90BE44" strokeWidth="2" />
          {/* Smartphone screen top line */}
          <line x1="75" y1="72" x2="105" y2="72" stroke="#90BE44" strokeWidth="1.5" strokeLinecap="round" />
          {/* Smartphone content lines */}
          <line x1="72" y1="80" x2="90" y2="80" stroke="#90BE44" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="72" y1="88" x2="85" y2="88" stroke="#90BE44" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="72" y1="96" x2="80" y2="96" stroke="#90BE44" strokeWidth="1.5" strokeLinecap="round" />
          {/* Smartphone home button */}
          <circle cx="90" cy="140" r="4" fill="#90BE44" />

          {/* QR Code Magnifier / Circle overlay */}
          <circle cx="110" cy="105" r="30" fill="#ffffff" stroke="#90BE44" strokeWidth="2.5" />

          {/* Fake QR Code Pattern */}
          <rect x="92" y="87" width="10" height="10" fill="none" stroke="#90BE44" strokeWidth="1.5" />
          <rect x="118" y="87" width="10" height="10" fill="none" stroke="#90BE44" strokeWidth="1.5" />
          <rect x="92" y="113" width="10" height="10" fill="none" stroke="#90BE44" strokeWidth="1.5" />
          <rect x="118" y="113" width="10" height="10" fill="#90BE44" />

          <rect x="95" y="90" width="4" height="4" fill="#90BE44" />
          <rect x="121" y="90" width="4" height="4" fill="#90BE44" />
          <rect x="95" y="116" width="4" height="4" fill="#90BE44" />

          {/* Inner dots */}
          <rect x="106" y="87" width="8" height="8" fill="#90BE44" />
          <rect x="106" y="99" width="8" height="8" fill="#90BE44" />
          <rect x="92" y="101" width="10" height="8" fill="#90BE44" />
          <rect x="115" y="102" width="13" height="7" fill="#90BE44" />
          <rect x="106" y="111" width="8" height="12" fill="#90BE44" />

          {/* Fork (Left) */}
          <path d="M 45 80 V 105 Q 45 110 50 110 V 140 M 50 80 V 95 M 55 80 V 105 Q 55 110 50 110" stroke="#90BE44" strokeWidth="2" fill="none" strokeLinecap="round" />

          {/* Spoon (Right) */}
          <path d="M 155 80 Q 142 80 142 98 Q 142 110 155 110 Q 168 110 168 98 Q 168 80 155 80 Z" fill="#90BE44" />
          <line x1="155" y1="110" x2="155" y2="140" stroke="#90BE44" strokeWidth="2.5" strokeLinecap="round" />

          {/* Arrow pointing to Spoon from QR */}
          <path d="M 137 78 A 35 35 0 0 1 155 106" fill="none" stroke="#90BE44" strokeWidth="2" />
          <polygon points="155,106 148,100 160,98" fill="#90BE44" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
