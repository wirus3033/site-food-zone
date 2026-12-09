import React, { useEffect, useState } from 'react';
import { GiPartyPopper } from 'react-icons/gi';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3100/api/v1';

const FALLBACK_TYPES = [
  { code: 'RESTAURANT', label: 'Restaurant traditionnel' },
  { code: 'FAST_FOOD', label: 'Fast Food / Snack' },
  { code: 'BAR', label: 'Bar / Brasserie' },
  { code: 'CAFE', label: 'Café / Salon de thé' },
  { code: 'HOTEL', label: 'Hôtel' },
];

const Inscription = () => {
  const [types, setTypes] = useState(FALLBACK_TYPES);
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
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_URL}/reference-data`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.establishmentTypes) && data.establishmentTypes.length > 0) {
          setTypes(data.establishmentTypes.map((item) => ({ code: item.code, label: item.label })));
        }
      })
      .catch(() => {
        // La liste de repli reste utilisée si le référentiel est indisponible.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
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
    setServerError('');

    if (!valid) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${API_URL}/public/registration-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          establishmentName: formData.restaurant.trim(),
          contactName: formData.responsable.trim(),
          email: formData.email.trim(),
          phone: formData.telephone.trim() || undefined,
          establishmentType: formData.type || undefined,
          wantsDemo: formData.newsletter,
          cgvAccepted: formData.cgv
        })
      });

      if (!response.ok) {
        let message = "L'envoi de la demande a échoué. Réessayez dans un instant.";
        try {
          const payload = await response.json();
          if (Array.isArray(payload.message)) {
            message = payload.message.join(' ');
          } else if (payload.message) {
            message = payload.message;
          }
        } catch {
          // Réponse non JSON : on garde le message générique.
        }
        setServerError(message);
        return;
      }

      setSuccess(true);
    } catch {
      setServerError('Impossible de joindre le service. Vérifiez votre connexion puis réessayez.');
    } finally {
      setSubmitting(false);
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
                  {types.map((item) => (
                    <option key={item.code} value={item.code}>{item.label}</option>
                  ))}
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
              {serverError && (
                <p className="contact-status contact-status-error" role="alert">{serverError}</p>
              )}
              <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
                <span className="btn-text">{submitting ? 'Envoi…' : 'Créer mon compte'}</span>
                <span className="btn-icon">→</span>
              </button>
            </form>
          ) : (
            <div className="form-success show">
              <div className="success-icon"><GiPartyPopper /></div>
              <h3>Demande envoyée !</h3>
              <p>
                Votre demande pour <strong>Food Zone</strong> a bien été enregistrée. Notre équipe la vérifie et vous
                transmet votre lien d'accès sous 24h.
              </p>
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
