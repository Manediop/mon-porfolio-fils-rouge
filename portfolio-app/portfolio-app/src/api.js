const API_URL = 'http://localhost:5000/api/projects';

function normaliserProjet(projet) {
  const technologies = Array.isArray(projet.technologies)
    ? projet.technologies
    : (projet.technologies || projet.technologie || '')
        .split(/[,/]/)
        .map(tech => tech.trim())
        .filter(Boolean);

  return {
    titre: projet.titre,
    description: projet.description,
    image: projet.image,
    lien: projet.lien,
    annee: projet.annee,
    technologies,
  };
}

export async function getProjets() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Erreur serveur');
  const json = await res.json();
  return json.data; // ← extraire .data
}

export async function ajouterProjet(projet) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(normaliserProjet(projet)),
  });
  if (!res.ok) throw new Error("Erreur ajout");
  const json = await res.json();
  return json.data; // ← extraire .data
}

export async function supprimerProjet(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error("Erreur suppression");
  return true;
}

export async function modifierProjet(id, projet) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(normaliserProjet(projet)),
  });
  if (!res.ok) throw new Error("Erreur modification");
  const json = await res.json();
  return json.data; // ← extraire .data
}
