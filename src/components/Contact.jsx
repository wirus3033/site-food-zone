import React, { useState } from 'react';
import { FaTwitter, FaLinkedinIn, FaInstagram, FaDribbble } from 'react-icons/fa';

const CONTACT_EMAIL = 'tovondray@outlook.fr';

const Contact = () => {
  const [formData, setFormData] = useState({ nom: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');

    const nom = formData.nom.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    const subject = encodeURIComponent(`Nouveau message de ${nom}`);
    const body = encodeURIComponent(
      `Nom: ${nom}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    try {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      setStatus('success');
      setFormData({ nom: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact-new-section">
      <div className="contact-new-container">
        <div className="contact-new-left reveal">
          <h2 className="contact-new-title">Contactez-nous</h2>
          <p className="contact-new-subtitle">
            N'hesitez pas a nous ecrire, nous vous
            <br />
            repondrons dans les plus brefs delais.
          </p>

          <form className="contact-new-form" onSubmit={handleSubmit}>
            <div className="contact-input-group">
              <label htmlFor="nom">Nom</label>
              <input
                type="text"
                id="nom"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact-input-group">
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact-input-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
              />
            </div>
            <button type="submit" className="contact-new-btn" disabled={status === 'loading'}>
              {status === 'loading' ? 'Preparation...' : 'Envoyer'}
            </button>
            {status === 'success' && (
              <p className="contact-status contact-status-success">
                Votre application e-mail a ete ouverte avec un message pre-rempli pour {CONTACT_EMAIL}.
              </p>
            )}
            {status === 'error' && (
              <p className="contact-status contact-status-error">
                Impossible d'ouvrir votre application e-mail. Ecrivez-nous directement a {CONTACT_EMAIL}.
              </p>
            )}
          </form>
        </div>

        <div className="contact-new-right reveal">
          <div className="contact-new-info">
            <h3>Notre adresse</h3>
            <p>
              101
              <br />
              Antananarivo
            </p>
          </div>

          <div className="contact-new-info">
            <h3>Telephone & Email</h3>
            <p>
              +261 38 41 536 96
              <br />
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>

          <div className="contact-new-socials">
            <a href="#twitter"><FaTwitter /></a>
            <a href="#linkedin"><FaLinkedinIn /></a>
            <a href="#instagram"><FaInstagram /></a>
            <a href="#dribbble"><FaDribbble /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
