# Classic Cars Project 
---------------------------------------------------------

🚗 Classic Cars – Frontend Web Project
---------------------------------------------------------

----Développement Web Frontend – 2024/2025----

Ce projet consiste à développer une interface web frontend permettant de gérer une collection de voitures classiques, en s’appuyant sur une API REST existante.
L’application permet d’afficher, ajouter, consulter et supprimer des voitures.

---------------------------------------------------------

🧩 Fonctionnalités

- Affichage dynamique des voitures depuis une API REST

- Ajout d’une voiture via un formulaire (modal Bootstrap)

- Suppression d’une voiture avec confirmation

- Page de détails pour chaque voiture

- Gestion des images (locales + image par défaut)

- Interface responsive avec Bootstrap

---------------------------------------------------------

📁 Structure du projet
/
├── index.html        # Page d’accueil (liste des voitures)
├── car.html          # Page de détail d’une voiture
├── index.js          # Logique JavaScript de index.html
├── car.js            # Logique JavaScript de car.html
├── images/           # Images locales des voitures
│   ├── ferrari_f40.jpg
│   ├── porsche_911.jpg
│   ├── mustang_1967.jpg
│   ├── ...
│   └── placeholder.jpg
└── README.md

---------------------------------------------------------

▶️ Lancer le projet

Prérequis :

    - VS Code

    - Extension Live Server

    - Backend API déjà fonctionnel (local)

Lancement :

    1- Ouvrir le dossier du projet dans VS Code

    2- Clic droit sur index.html

    3- Open with Live Server

    4- Le site s’ouvre automatiquement dans le navigateur

---------------------------------------------------------

🌐 Configuration API

Le frontend communique avec une API REST locale ( Il faut lancer le porgramme du tp1 REST API pour que ce frontend fonctionne ): 

    const API_BASE_URL = 'http://localhost:3000';
    const API_KEY = 'ma-super-cle-api-2024';


Toutes les requêtes utilisent le header suivant :

    x-api-key: ma-super-cle-api-2024

---------------------------------------------------------

🏠 Page d’accueil – index.html

Fonctionnalités :

    - Récupération des voitures via GET /api/cars

    - Création dynamique des cartes (DOM)

    - Bouton See more → page de détail

    - Bouton Delete → suppression avec confirmation

    - Bouton Add Car → formulaire modal

---------------------------------------------------------

➕ Ajout d’une voiture

1- Cliquer sur Add Car

2- Remplir le formulaire :

    - Brand *

    - Model *

    - Year (≥ 1900)

    - Color *

    - Price (≥ 0)

    - Mileage (≥ 0)

    - Image URL (optionnel)

    - Description (optionnel)

3- Cliquer sur Save

4- La voiture apparaît immédiatement dans la liste

✔️ Les données sont validées côté frontend avant l’envoi à l’API.

---------------------------------------------------------

🗑️ Suppression d’une voiture

1- Cliquer sur Delete sur une carte

2- Une fenêtre de confirmation s’ouvre

3- Confirmer la suppression

4- La voiture est supprimée via DELETE /api/cars/:id

5- La liste est mise à jour automatiquement

---------------------------------------------------------

📄 Page de détail – car.html

- Accès via car.html?id=XX

- Récupération des données avec GET /api/cars/:id

- Affichage :

    - Titre (année, marque, modèle)

    - Image principale

    - Spécifications

    - Highlights

    - Galerie (si disponible)

---------------------------------------------------------

🖼️ Gestion des images

- Les images sont stockées localement dans le dossier images/

- Une fonction JavaScript associe automatiquement une image à une voiture selon sa marque et son modèle

- Si aucune image ne correspond → affichage de placeholder.jpg

---------------------------------------------------------

🧪 Tests

- Le fonctionnement principal se teste directement via le site web

- Les requêtes API peuvent être testées avec Postman (optionnel)

- Aucun test Postman n’est explicitement exigé dans l’énoncé

---------------------------------------------------------

🚀 Déploiement

- Le frontend peut être déployé sur GitHub Pages

- Le backend reste inchangé (API locale ou distante selon configuration)

✅ Conclusion

Ce projet met en œuvre :

- Fetch API
- Manipulation du DOM
- Gestion de formulaires
- Communication avec une API REST
- Bonnes pratiques frontend (validation, UX, modularité)
- Il respecte l’ensemble des consignes du TP de Développement Web Frontend.