import React, { useState, useEffect } from 'react';
import { getProjets, supprimerProjet } from '../api';
import Projet from './Projet';
import AjouterProjet from './AjouterProjet';
import DetaillerProjet from './DetaillerProjet';
import './Dossier.css';

function Dossier() {
  const [projets, setProjets]               = useState([]);
  const [projetSelectionne, setSelectionne] = useState(null);
  const [recherche, setRecherche]           = useState('');
  const [chargement, setChargement]         = useState(true);
  const [erreur, setErreur]                 = useState(null);
  const [showForm, setShowForm]             = useState(false);

  useEffect(() => {
    chargerProjets();
  }, []);

  async function chargerProjets() {
    try {
      setChargement(true);
      setErreur(null);
      const data = await getProjets();
      // ✅ sécurité : s'assurer que c'est bien un tableau
      setProjets(Array.isArray(data) ? data : []);
    } catch (e) {
      setErreur('⚠️ Impossible de joindre le serveur sur http://localhost:5000');
    } finally {
      setChargement(false);
    }
  }

  async function handleSupprimer(id) {
    if (!window.confirm('Supprimer ce projet ?')) return;
    try {
      await supprimerProjet(id);
      // ✅ _id au lieu de id
      setProjets(prev => prev.filter(p => p._id !== id));
      if (projetSelectionne?._id === id) setSelectionne(null);
    } catch {
      alert('Erreur lors de la suppression');
    }
  }

  function handleAjouter(nouveauProjet) {
    setProjets(prev => [...prev, nouveauProjet]);
    setShowForm(false);
  }

  function handleModifier(projetMaj) {
    // ✅ _id des deux côtés
    setProjets(prev => prev.map(p => p._id === projetMaj._id ? projetMaj : p));
    setSelectionne(projetMaj);
  }

  // ✅ technologies (tableau) au lieu de technologie (string)
  const projetsFiltres = Array.isArray(projets) ? projets.filter(p =>
    p.titre?.toLowerCase().includes(recherche.toLowerCase()) ||
    p.technologies?.join(' ').toLowerCase().includes(recherche.toLowerCase())
  ) : [];

  return (
    <div className="dossier">
      <div className="dossier-toolbar">
        <div className="toolbar-left">
          <h2 className="dossier-title">
            Mes Projets
            <span className="badge">{projets.length}</span>
          </h2>
          <div className="search-wrap">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Rechercher un projet…"
              value={recherche}
              onChange={e => setRecherche(e.target.value)}
              className="search-input"
            />
            {recherche && (
              <button className="search-clear" onClick={() => setRecherche('')}>×</button>
            )}
          </div>
        </div>
        <button
          className={`btn-ajouter ${showForm ? 'active' : ''}`}
          onClick={() => { setShowForm(v => !v); setSelectionne(null); }}
        >
          {showForm ? '✕ Annuler' : '＋ Nouveau projet'}
        </button>
      </div>

      {showForm && (
        <AjouterProjet onAjouter={handleAjouter} />
      )}

      {projetSelectionne && (
        <DetaillerProjet
          projet={projetSelectionne}
          onAnnuler={() => setSelectionne(null)}
          onModifier={handleModifier}
        />
      )}

      {chargement && (
        <div className="loader-wrap">
          <div className="spinner" />
          <p>Connexion au serveur…</p>
        </div>
      )}

      {erreur && (
        <div className="erreur-box">
          <p>{erreur}</p>
          <button onClick={chargerProjets} className="btn-retry">↺ Réessayer</button>
        </div>
      )}

      {!chargement && !erreur && (
        <>
          {projetsFiltres.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📂</div>
              <p>{recherche ? 'Aucun projet trouvé' : 'Aucun projet. Ajoutez-en un !'}</p>
            </div>
          ) : (
            <div className="projets-grid">
              {projetsFiltres.map(projet => (
                <Projet
                  key={projet._id}
                  projet={projet}
                  onSupprimer={handleSupprimer}
                  onSelectionner={() => setSelectionne(projet)}
                  estSelectionne={projetSelectionne?._id === projet._id}
                />
              ))}
            </div>
          )}
          {recherche && projetsFiltres.length > 0 && (
            <p className="search-result-info">
              {projetsFiltres.length} résultat(s) pour « {recherche} »
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default Dossier;