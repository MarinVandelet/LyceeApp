# LyceeApp

Application React Native pour exploiter des données open data sur les lycées de métropole.

## TP

Afficher plusieurs vues à partir d'un fichier JSON local :
- Liste des lycées privés sous contrat à Paris
- Nombre de lycées par académie
- Académie avec le plus de lycées professionnels
- Mails des lycées de l'académie de Créteil
- Adresses des lycées de Créteil mis à jour en 2026

## Données

Le projet utilise le fichier :
- `lycees-donnees-generales-v1.json`

## Lancer le projet

1. Installer les dépendances : npm install

2. Démarrer Expo : npm start

Si problème de cache : npx expo start --clear


## Navigation (expo-router)

Écrans dans le dossier `app/` :
- `app/index.tsx` : accueil
- `app/prives-paris.tsx`
- `app/academies.tsx`
- `app/top-pro.tsx`
- `app/creteil-mails.tsx`
- `app/creteil-2026.tsx`