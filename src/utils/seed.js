// Données de démonstration : 5 éléments créés au premier lancement.
import { writeItems } from '../config/db.js';

const donnees = [
  {
    titre: "Paris",
    lieu: "Centre historique",
    prix: 180,
    surface: "3 jours"
  },
  {
    titre: "Lyon",
    lieu: "Vieux Lyon",
    prix: 140,
    surface: "2 jours"
  },
  {
    titre: "Bordeaux",
    lieu: "Chartrons",
    prix: 160,
    surface: "3 jours"
  },
  {
    titre: "Nice",
    lieu: "Vieux Nice",
    prix: 220,
    surface: "4 jours"
  },
  {
    titre: "Lille",
    lieu: "Vieux Lille",
    prix: 120,
    surface: "2 jours"
  }
];

export function seed() {
  const items = donnees.map((d, i) => ({
    _id: 'seed' + String(i + 1).padStart(21, '0'),
    creeLe: new Date().toISOString(),
    ...d
  }));
  writeItems(items);
  console.log('Seed terminé : ' + items.length + ' éléments.');
}

if (process.argv[1] && process.argv[1].endsWith('seed.js')) seed();
