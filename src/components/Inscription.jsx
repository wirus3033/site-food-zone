import React, { useState } from 'react';
import { GiPartyPopper } from 'react-icons/gi';

const Inscription = () => {
  const [formData, setFormData] = useState({
    restaurant: '',
    responsable: '',
    email: '',
    telephone: '',
    type: '',
    newsletter: false,
    cgv: false
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    let valid = true;

    if (!formData.restaurant.trim()) {
      newErrors.restaurant = 'Le nom du restaurant est requis.';
      valid = false;
    }
    if (!formData.responsable.trim()) {
      newErrors.responsable = 'Le nom du responsable est requis.';
      valid = false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      newErrors.email = 'Veuillez entrer un e-mail valide.';
      valid = false;
    }
    if (!formData.cgv) {
      newErrors.cgv = 'Vous devez accepter les conditions générales.';
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      setSuccess(true);
      // Optional: scroll to success message
    }
  };

  return (
    <section id="inscription" className="section section-white">
      <div className="container">
        <div className="section-header">
          {/* <span className="tag">Inscription</span> */}
          <h2>Ouvrez votre <span className="green">Tableau de bord</span></h2>
          <p>Inscrivez votre restaurant pour commencer à recevoir des commandes digitales via QR code instantanément.</p>
        </div>
        <div className="form-wrapper">
          {!success ? (
            <form id="inscriptionForm" className="form" noValidate onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="restaurant">Nom du Restaurant *</label>
                  <input
                    type="text"
                    id="restaurant"
                    name="restaurant"
                    placeholder="Nom de l'établissement"
                    value={formData.restaurant}
                    onChange={handleChange}
                    className={errors.restaurant ? 'error' : ''}
                  />
                  <span className="error-msg">{errors.restaurant}</span>
                </div>
                <div className="form-group">
                  <label htmlFor="responsable">Responsable *</label>
                  <input
                    type="text"
                    id="responsable"
                    name="responsable"
                    placeholder="Prénom & Nom"
                    value={formData.responsable}
                    onChange={handleChange}
                    className={errors.responsable ? 'error' : ''}
                  />
                  <span className="error-msg">{errors.responsable}</span>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Adresse e-mail *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="exemple@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                />
                <span className="error-msg">{errors.email}</span>
              </div>
              <div className="form-group">
                <label htmlFor="telephone">Téléphone</label>
                <input
                  type="tel"
                  id="telephone"
                  name="telephone"
                  placeholder="+33 6 00 00 00 00"
                  value={formData.telephone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="type">Type d'établissement</label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="">-- Choisissez --</option>
                  <option value="restaurant">Restaurant traditionnel</option>
                  <option value="fastfood">Fast Food / Snack</option>
                  <option value="bar">Bar / Brasserie</option>
                  <option value="cafe">Café / Salon de thé</option>
                  <option value="hotel">Hôtel</option>
                </select>
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleChange}
                  />
                  <span className="checkmark"></span>
                  Je souhaite être recontacté(e) pour une démo personnalisée
                </label>
              </div>
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="cgv"
                    checked={formData.cgv}
                    onChange={handleChange}
                  />
                  <span className="checkmark"></span>
                  J'accepte les <a href="#info" className="link-green">conditions générales</a> *
                </label>
                <span className="error-msg">{errors.cgv}</span>
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                <span className="btn-text">Créer mon compte</span>
                <span className="btn-icon">→</span>
              </button>
            </form>
          ) : (
            <div className="form-success show">
              <div className="success-icon"><GiPartyPopper /></div>
              <h3>Inscription réussie !</h3>
              <p>Félicitations ! Votre espace restaurant <strong>Food Zone</strong> est prêt à être configuré. Nos équipes vous contacteront sous 24h.</p>
              <button className="btn btn-primary" onClick={() => setSuccess(false)}>
                Retour à l'accueil
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Inscription;
