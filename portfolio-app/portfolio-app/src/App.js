import React from 'react';
import Dossier from './components/Dossier';
import './App.css';

// ╔══════════════════════════════════════════╗
// ║  App — Composant racine de la SPA        ║
// ║  Monte le composant Dossier (état global) ║
// ╚══════════════════════════════════════════╝

function App() {
  return (
    <div className="app">
      {/* ── En-tête global ── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-bracket">{'{'}</span>
            <span className="logo-text">portfolio</span>
            <span className="logo-bracket">{'}'}</span>
          </div>
          <p className="header-sub">Gestion de projets — SPA React JS</p>
        </div>
        <div className="header-decoration" />
      </header>

      {/* ── Composant principal ── */}
      <main className="app-main">
        <Dossier />
      </main>

      <footer className="app-footer">
        <span>Propulsé par React JS + json-server</span>
      </footer>
    </div>
  );
}

export default App;
