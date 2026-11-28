# Annonces immobilières — Projet 47

Application complète écrite en français, inspirée du dépôt [safak/youtube](https://github.com/safak/youtube) mais avec un code original.

## Démarrage

```powershell
cd "C:\Users\hp Zbook 15 G5\Documents\99projet\47-immobilier"
node server.js
```

Ouvre `http://localhost:6047`. Les données sont créées automatiquement dans `data/items.json` avec 5 exemples.

## Structure

```text
47-immobilier/
├── README.md
├── start.ps1 / status.ps1
├── server.js
├── src/
│   ├── app.js
│   ├── config/db.js
│   ├── models/Item.js
│   ├── controllers/itemController.js
│   ├── routes/itemRoutes.js
│   ├── middleware/errorMiddleware.js
│   └── utils/seed.js
├── public/ (index.html, style.css, app.js)
└── docs/ (GUIDE, FICHES, RECONSTRUCTION, EXAMEN, CORRIGE, ORAL)
```

## API

| Méthode | URL | Action |
|---|---|---|
| GET | `/api/immobilier` | Lister (et `?q=` pour chercher) |
| POST | `/api/immobilier` | Créer |
| PUT | `/api/immobilier/:id` | Modifier |
| DELETE | `/api/immobilier/:id` | Supprimer |
| GET | `/api/sante` | Vérification |

## Documentation

Commence par `docs/FICHES.md`, puis `docs/GUIDE.md`. Passe `docs/EXAMEN.md` (noté /40) avant d'ouvrir `docs/CORRIGE.md`.
