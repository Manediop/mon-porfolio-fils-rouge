import React from 'react';
import './Projet.css';

function Projet(props) {
  var projet = props.projet;
  var onSupprimer = props.onSupprimer;
  var onSelectionner = props.onSelectionner;
  var estSelectionne = props.estSelectionne;

  return (
    <div className="projet-card">
      <div className="projet-body">
        <a href="#" className="projet-titre" onClick={function(e) {
          e.preventDefault();
          onSelectionner();
        }}>
          {projet.titre}
        </a>
        <div className="projet-actions">
          <button className="btn-detail" onClick={onSelectionner}>
            Voir les details
          </button>
          <button className="btn-supprimer" onClick={function() {
            onSupprimer(projet._id);
          }}>
            Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

export default Projet;