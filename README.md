# ReflexTap - Mode Esport

Un jeu web interactif conçu pour tester et améliorer vos réflexes. Développé en HTML5, CSS3 et JavaScript vanilla.

## 🎮 Présentation

**ReflexTap** est un jeu esport où vous devez cliquer sur des cibles mouvantes aussi rapidement que possible. Le jeu propose plusieurs niveaux de difficulté et modes de jeu pour convenir à tous les niveaux.

## 📋 Features

### Modes de Jeu
- **Mode Test** : 10 essais par niveau pour évaluer vos performances
- **Mode Entraînement** : Niveau personnalisé pour vous améliorer sans limite

### Niveaux de Difficulté
| Niveau | Nom | Difficulté | Description |
|--------|------|-----------|-------------|
| 1 | Facile | ⭐ | Mouvement horizontal lent |
| 2 | Moyen | ⭐⭐ | Mouvement X/Y en zigzag |
| 3 | Difficile | ⭐⭐⭐ | Zigzag rapide |

### Mécaniques de Jeu
- Cibles en mouvement constant
- Système de scoring en temps réel
- Feedback visuel immédiat (Hit/Miss)
- Calcul des réflexes en millisecondes
- Historique des résultats

## 🛠️ Architecture

### Structure des Fichiers
```
ReflexTap/
├── index.html              # Page principale
├── README.md              # Ce fichier
├── css/
│   └── styles.css         # Styles et animations
└── js/
    ├── main.js            # Gestion globale de l'app
    ├── gameLoop.js        # Boucle de jeu principale
    ├── inputHandler.js    # Gestion des clics
    ├── targetMovement.js  # Logique de mouvement des cibles
    ├── scoring.js         # Système de scoring
    └── uiRenderer.js      # Rendu des éléments UI
```

### Composants Principaux

**ReflexTapApp** - Classe principale
- Gère les états du jeu (accueil, sélection de niveau, jeu, résultats)
- Initialise tous les composants
- Configure les écouteurs d'événements

**GameLoop** - Boucle de jeu
- Gère la logique du jeu à 60 FPS
- Détecte les clics sur la cible
- Calcule les réflexes et le scoring

**TargetMovement** - Mouvement de la cible
- Génère des mouvements basés sur le niveau
- Calcule la position de la cible chaque frame

**InputHandler** - Gestion des entrées
- Détecte les clics sur la cible
- Valide les zones de clic

**Scoring** - Système de scoring
- Calcule les performances
- Enregistre les statistiques

**UIRenderer** - Rendu visuel
- Affiche la cible et les éléments UI
- Gère les animations

## 🚀 Utilisation

### Démarrage
1. Ouvrez `index.html` dans votre navigateur
2. Sélectionnez un mode de jeu (Test ou Entraînement)
3. Choisissez votre niveau de difficulté
4. Jouez ! Cliquez sur la cible pour marquer des points

### Instructions de Jeu
- **Objectif** : Cliquer sur la cible autant de fois que possible avant qu'elle ne disparaisse
- **Test Mode** : 10 essais par niveau
- **Training Mode** : Jouer sans limite
- **Score** : Basé sur le temps de réaction et la précision

## 💻 Prérequis

- Un navigateur web moderne (Chrome, Firefox, Edge, Safari)
- JavaScript activé

Aucune dépendance externe requise - le jeu fonctionne en standalone.

## 🎯 Contrôles

| Action | Contrôle |
|--------|----------|
| Cliquer sur la cible | Clic gauche |
| Revenir à l'accueil | Bouton "Accueil" |
| Quitter le mode test | Après 10 essais |

## 🎨 Esthétique

- Design moderne avec dégradé sombre
- Animations fluides et réactives
- Feedback visuel immédiat (Hit/Miss)
- Interface épurée et intuitive
- Langue : Français 🇫🇷

## 📊 Données Collectées

Le jeu enregistre :
- Nombre de clics réussis
- Temps de réaction (en ms)
- Précision des clics
- Scores par niveau
- Statistiques globales

## 🔧 Personnalisation

Vous pouvez modifier :
- Les couleurs dans `css/styles.css`
- La vitesse des cibles dans `js/targetMovement.js`
- Les paramètres de sensitivity dans `js/main.js`
- Les seuils de difficulté dans `js/gameLoop.js`

## 📈 Améliorations Futures

- [ ] Modes supplémentaires (Survival, Time Attack)
- [ ] Leaderboard en ligne
- [ ] Sauvegarde locale des statistiques
- [ ] Assistance pour les joueurs
- [ ] Intégration Discord pour le streaming
- [ ] Optimisation mobile

## 📝 Licence

Projet personnel - libre d'utilisation

## 👤 Auteur

**Axel Zannettacci**

---

**Bon jeu et testez vos réflexes ! 🎮**
