import React, { useState } from 'react';
import { ajouterProjet } from '../api';
import './AjouterProjet.css';

// ╔══════════════════════════════════════════════════════════╗
// ║  ÉTAPE 5 — Composant AjouterProjet                       ║
// ║  • Formulaire contrôlé (useState par champ)              ║
// ║  • Appel POST vers Express via api.js                    ║
// ║  • Remonte le nouveau projet au Dossier via onAjouter    ║
// ╚══════════════════════════════════════════════════════════╝

const FORM_VIDE = {
  titre: '',
  description: '',
  image: '',
  technologies: '',
  annee: new Date().getFullYear().toString(),
  lien: '',
};

function AjouterProjet({ onAjouter }) {
  const [form, setForm]       = useState(FORM_VIDE);
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur]   = useState('');

  // Mise à jour générique des champs
  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  // Soumission du formulaire → POST /projets
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.titre.trim()) {
      setErreur('Le titre est obligatoire.');
      return;
    }
    try {
      setLoading(true);
      setErreur('');
      const nouveau = await ajouterProjet(form);
      onAjouter(nouveau);        // remonte au Dossier
      setForm(FORM_VIDE);       // reset formulaire
    } catch {
      setErreur("Impossible d'ajouter le projet. Verifiez que le serveur Express est lance.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ajouter-wrap">
      <div className="ajouter-header">
        <h3 className="ajouter-title">＋ Nouveau Projet</h3>
        <p className="ajouter-sub">Remplissez les informations ci-dessous</p>
      </div>

      <form className="ajouter-form" onSubmit={handleSubmit} noValidate>
        
        {/* ── Ligne 1 : Titre + Année ── */}
        <div className="form-row">
          <div className="form-group required">
            <label>Titre du projet</label>
            <input
              type="text"
              name="titre"
              value={form.titre}
              onChange={handleChange}
              placeholder="ex: Application E-Commerce"
              maxLength={80}
            />
          </div>
          <div className="form-group form-group--sm">
            <label>Année</label>
            <input
              type="number"
              name="annee"
              value={form.annee}
              onChange={handleChange}
              min="2000"
              max="2099"
              placeholder="2024"
            />
          </div>
        </div>

        {/* ── Ligne 2 : Technologie + Lien ── */}
        <div className="form-row">
          <div className="form-group">
            <label>Technologies</label>
            <input
              type="text"
              name="technologies"
              value={form.technologies}
              onChange={handleChange}
              placeholder="ex: React, Node.js, MongoDB"
            />
          </div>
          <div className="form-group">
            <label>Lien du projet</label>
            <input
              type="url"
              name="lien"
              value={form.lien}
              onChange={handleChange}
              placeholder="https://…"
            />
          </div>
        </div>

        {/* ── URL Image ── */}
        <div className="form-group">
          <label>URL de l'image</label>
          <input
            type="url"
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="https://images.unsplash.com/…"
          />
          {form.image && (
            <div className="image-preview">
              <img src={form.image} alt="Aperçu" onError={e => e.target.style.display='none'} />
            </div>
          )}
        </div>

        {/* ── Description ── */}
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            placeholder="Décrivez votre projet en quelques lignes…"
          />
        </div>

        {/* ── Erreur ── */}
        {erreur && <p className="form-erreur">{erreur}</p>}

        {/* ── Soumettre ── */}
        <div className="form-footer">
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? '⏳ Enregistrement…' : '✓ Ajouter le projet'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AjouterProjet;
