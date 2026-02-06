# 🔧 Guide de Débogage - Scène 3D Noire

## Problème corrigé

**Cause** : `THREE.CapsuleGeometry` n'existe pas dans Three.js r128. Cette géométrie a été ajoutée bien après cette version.

## ✅ Corrections appliquées

### 1. **targetAI.js**

- ❌ Remplacé : `CapsuleGeometry` → ✅ `BoxGeometry`
- ❌ Remplacé : `MeshStandardMaterial` → ✅ `MeshPhongMaterial`
- ✅ Ajouté : `receiveShadow` sur tous les éléments

### 2. **weapon.js**

- ❌ Remplacé : `MeshStandardMaterial` → ✅ `MeshPhongMaterial`

### 3. **sceneSetup.js**

- ✅ Augmenté : Intensité des lumières (Ambient 0.8, Directional 1.2)
- ✅ Ajusté : Position des lumières (plus proche, meilleur angle)
- ❌ Remplacé : Ground material → ✅ `MeshPhongMaterial`
- 🎯 **Ajouté** : Cube test magenta visible pour confirmation

## 🎮 Test rapide

### Option 1 : Test minimal Three.js

```bash
# Ouvrir test-three.html dans votre navigateur
# Vous devriez voir un CUBE VERT et une SPHÈRE ROUGE qui tournent
# → Cela confirme que Three.js fonctionne
```

### Option 2 : Test complet du jeu

```bash
# 1. Ouvrir index.html
# 2. Cliquer "Jouer"
# 3. Sélectionner "Facile"
# → Vous devriez voir :
#    ✅ Crosshair au centre
#    ✅ Stats panel (Hits/Misses/Accuracy) en haut à gauche
#    ✅ UN CUBE MAGENTA à droite (test de rendu)
#    ✅ UN PETIT CUBE ARGENT/GRIS au centre (la cible) 
#    ✅ SOL gris foncé (plan horizontal)
```

## 🔍 Si le problème persiste

### Étape 1 : Console du navigateur

```javascript
// Ouvrir DevTools (F12) → Console
// Vérifier qu'il n'y a pas d'erreurs rouges
// Les avertissements jaunes (warnings) sont OK
```

### Étape 2 : Vérifier la caméra

```javascript
// Dans la console, après avoir lancé le jeu :
console.log("Scene children:", game.sceneSetup.scene.children.length);
// Devrait afficher : 5+ (lights + ground + target + weapon + stars)
```

### Étape 3 : Vérifier le Renderer

```javascript
// La fonction render() est appelée à chaque frame
// Vérifier dans la boucle de jeu (main.js, gameLoop())
```

### Étape 4 : Vérifier les matériaux

- ✅ Tous les matériaux sont maintenant `MeshPhongMaterial`
- ✅ Tous les meshes ont `castShadow = true` et `receiveShadow = true`
- ✅ Les lumières sont assez fortes pour éclairer les surfaces

## 📊 Composants visibles attendus

| Composant           | Couleur       | Position          | Visible?            |
| ------------------- | ------------- | ----------------- | ------------------- |
| **Cube test** | Magenta       | (5, 0, -10)       | ✅ OUI (debug)      |
| **Cible**     | Gris metallic | (0, 0, -20)       | ✅ OUI              |
| **Sol**       | Bleu foncé   | (0, -5, 0)        | ✅ OUI (horizontal) |
| **Arme**      | Noir/gris     | Attachée caméra | (Viewmodel)         |

## 🚀 Après confirmation du rendu

1. **Snapshot du problème** : Prendre une capture d'écran de ce que vous voyez
2. **État attendu** : Vous devriez voir au minimum :
   - ✅ Fond noir (0x0a0e27)
   - ✅ Crosshair blanc au centre
   - ✅ Stats panel en haut à gauche
   - ✅ UN OBJET 3D VISIBLE (cube magenta ou cible)

## 🐛 Piste de débogage avancée

Si vous ne voyez TOUJOURS rien :

### Vérifier le branchement du renderer :

```javascript
// main.js, dans initializeGame()
console.log("Canvas size:", this.sceneSetup.renderer.domElement.clientWidth);
console.log("Scene children:", this.sceneSetup.scene.children.length);
```

### Vérifier la boucle de rendu :

```javascript
// gameLoop() devrait appeler renderer.render(scene, camera) à chaque frame
// Vérifier que c'est réellement appelé en ajoutant beaucoup de logs
```

### Nuclear option : réinitialiser le contexte

```javascript
// Si tout échoue, rechargez la page SANS cache :
// Ctrl+Shift+R (Windows/Linux) ou Cmd+Shift+R (Mac)
```

---

**Version** : Debug Phase 1
**Dernière mise à jour** : 2026-02-06
