import React, { useState } from 'react';
import { modifierProjet } from '../api';
import './DetaillerProjet.css';

function DetaillerProjet({ projet, onAnnuler, onModifier }) {
  const [modeEdit, setModeEdit] = useState(false);
  const [form, setForm]         = useState({
    ...projet,
    // ✅ technologies est un tableau → convertir en string pour l'input
    technologies: Array.isArray(projet.technologies)
      ? projet.technologies.join(', ')
      : projet.technologies || ''
  });
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur]   = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSauvegarder(e) {
    e.preventDefault();
    if (!form.titre.trim()) { setErreur('Le titre est obligatoire.'); return; }
    try {
      setLoading(true);
      setErreur('');
      // ✅ reconvertir technologies en tableau avant envoi
      const payload = {
        ...form,
        technologies: form.technologies
          ? form.technologies.split(/[,/]/).map(t => t.trim()).filter(Boolean)
          : []
      };
      const maj = await modifierProjet(projet._id, payload);
      onModifier(maj);
      setModeEdit(false);
    } catch {
      setErreur('Impossible de sauvegarder. Vérifiez le serveur Express.');
    } finally {
      setLoading(false);
    }
  }

  function handleAnnulerEdit() {
    setForm({
      ...projet,
      technologies: Array.isArray(projet.technologies)
        ? projet.technologies.join(', ')
        : projet.technologies || ''
    });
    setModeEdit(false);
    setErreur('');
  }

  // ── Utiliser l'année saisie, sinon celle de création ──
  const annee = projet.annee || (projet.createdAt
    ? new Date(projet.createdAt).getFullYear()
    : '');

  // ────────────────── MODE LECTURE ──────────────────
  if (!modeEdit) {
    return (
      <div className="detail-wrap">
        <div className="detail-header">
          <div className="detail-header-text">
            <div className="detail-breadcrumb">Projets / Détail</div>
            <h2 className="detail-titre">{projet.titre}</h2>
          </div>
          <div className="detail-header-actions">
            <button className="btn-edit" onClick={() => setModeEdit(true)}>
              ✏ Editer
            </button>
            <button className="btn-annuler-header" onClick={onAnnuler}>
              ✕ Annuler
            </button>
          </div>
        </div>

        <div className="detail-body">
          {projet.image && (
            <div className="detail-image-wrap">
              <img src={projet.image} alt={projet.titre} className="detail-image" />
            </div>
          )}

          <div className="detail-infos">
            <div className="detail-meta-grid">

              {/* ✅ technologies est un tableau */}
              {projet.technologies?.length > 0 && (
                <div className="meta-item">
                  <span className="meta-label">Technologies</span>
                  <span className="meta-value tech">
                    {projet.technologies.join(', ')}
                  </span>
                </div>
              )}

              {/* ✅ année saisie ou année de création */}
              {annee && (
                <div className="meta-item">
                  <span className="meta-label">Année</span>
                  <span className="meta-value">{annee}</span>
                </div>
              )}

              {projet.lien && (
                <div className="meta-item">
                  <span className="meta-label">Lien</span>
                  <a href={projet.lien} target="_blank" rel="noreferrer" className="meta-link">
                    {projet.lien} ↗
                  </a>
                </div>
              )}
            </div>

            {projet.description && (
              <div className="detail-description">
                <h4>Description</h4>
                <p>{projet.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ────────────────── MODE ÉDITION ──────────────────
  return (
    <div className="detail-wrap edit-mode">
      <div className="detail-header">
        <div className="detail-header-text">
          <div className="detail-breadcrumb">Projets / Édition</div>
          <h2 className="detail-titre">Modifier le projet</h2>
        </div>
        <div className="detail-header-actions">
          <button className="btn-save" onClick={handleSauvegarder} disabled={loading}>
            {loading ? '⏳ Sauvegarde…' : '✓ Sauvegarder'}
          </button>
          <button className="btn-annuler-header" onClick={handleAnnulerEdit}>
            ✕ Annuler
          </button>
        </div>
      </div>

      <form className="edit-form" onSubmit={handleSauvegarder} noValidate>
        <div className="form-row">
          <div className="form-group required">
            <label>Titre</label>
            <input name="titre" value={form.titre || ''} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          {/* ✅ name="technologies" et placeholder avec virgules */}
          <div className="form-group">
            <label>Technologies (séparées par des virgules)</label>
            <input
              name="technologies"
              value={form.technologies || ''}
              onChange={handleChange}
              placeholder="React, Node.js, MongoDB"
            />
          </div>
          <div className="form-group">
            <label>Lien</label>
            <input name="lien" type="url" value={form.lien || ''} onChange={handleChange} />
          </div>
        </div>

        <div className="form-group">
          <label>URL Image</label>
          <input name="image" type="url" value={form.image || ''} onChange={handleChange} />
          {form.image && (
            <div className="image-preview-sm">
              <img src={form.image} alt="aperçu" onError={e => e.target.style.display='none'} />
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={form.description || ''} onChange={handleChange} rows={4} />
        </div>

        {erreur && <p className="form-erreur">{erreur}</p>}
      </form>
    </div>
  );
}

export default DetaillerProjet;
