# PIDE Stream 🎬

Plateforme de streaming — vidéos, films, lives.

## Fichiers du projet

```
pide-stream/
├── index.html              ← Page d'accueil
├── css/
│   ├── style.css           ← Styles globaux
│   └── watch.css           ← Styles page vidéo
├── js/
│   └── firebase-config.js  ← Config Firebase
├── pages/
│   ├── watch.html          ← Page de lecture vidéo
│   ├── upload.html         ← Page d'upload
│   ├── channel.html        ← Page chaîne
│   └── dashboard.html      ← Tableau de bord créateur
└── firestore.rules         ← Règles de sécurité (à coller dans Firebase)
```

## Fonctionnalités incluses

- ✅ Connexion Google
- ✅ Page d'accueil avec grille de vidéos
- ✅ Catégories (Tout, Vidéos, Films, Gratuit, Tendances)
- ✅ Upload vidéo + film avec thumbnail
- ✅ Player vidéo avec comptage de vues
- ✅ Système de likes
- ✅ Commentaires
- ✅ Abonnements à une chaîne
- ✅ Films payants (paywall)
- ✅ Page chaîne créateur
- ✅ Tableau de bord avec stats

## Mise en ligne sur GitHub

1. Crée un repo GitHub
2. Upload tous les fichiers
3. Active GitHub Pages dans Settings > Pages > Branch: main
4. Ton site sera accessible sur : https://TON-USERNAME.github.io/pide-stream

## Règles Firestore

Colle le contenu de `firestore.rules` dans :
Firebase Console > Firestore > Règles > Modifier > Publier
