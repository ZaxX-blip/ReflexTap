// main.js - Orchestration principale du jeu FPS

class ReflexTapPro {
    constructor() {
        this.currentDifficulty = 1;
        this.isPaused = false;
        this.isGameRunning = false;
        
        // Composants 3D
        this.sceneSetup = null;
        this.playerController = null;
        this.weapon = null;
        this.target = null;
        this.collisionDetector = null;
        
        // UI
        this.uiOverlay = null;
        this.statsManager = new StatsManager();
        
        // DOM elements
        this.homeScreen = document.getElementById('homeScreen');
        this.difficultyScreen = document.getElementById('difficultyScreen');
        this.gameScreen = document.getElementById('gameScreen');
        this.resultsScreen = document.getElementById('resultsScreen');
        this.pauseMenu = document.getElementById('pauseMenu');
        this.canvasContainer = document.getElementById('canvas-container');
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Home screen
        document.getElementById('playBtn').addEventListener('click', () => this.showDifficultyScreen());
        
        // Difficulty selection
        document.getElementById('easyBtn').addEventListener('click', () => this.startGame(1));
        document.getElementById('mediumBtn').addEventListener('click', () => this.startGame(2));
        document.getElementById('hardBtn').addEventListener('click', () => this.startGame(3));
        document.getElementById('backFromDifficultyBtn').addEventListener('click', () => this.showHomeScreen());
        
        // Game controls
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('exitBtn').addEventListener('click', () => this.exitGame());
        document.getElementById('resumeBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('exitFromPauseBtn').addEventListener('click', () => this.exitGame());
        
        // Results screen
        document.getElementById('restartBtn').addEventListener('click', () => this.startGame(this.currentDifficulty));
        document.getElementById('homeBtn').addEventListener('click', () => this.showHomeScreen());
        
        // Game click
        window.addEventListener('click', (e) => this.handleGameClick(e));
        
        // Keyboard
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
    }

    showScreen(screen) {
        [this.homeScreen, this.difficultyScreen, this.gameScreen, this.resultsScreen].forEach(s => {
            s.classList.add('hidden');
        });
        screen.classList.remove('hidden');
    }

    showHomeScreen() {
        if (this.isGameRunning) {
            this.stopGame();
        }
        this.showScreen(this.homeScreen);
    }

    showDifficultyScreen() {
        this.showScreen(this.difficultyScreen);
    }

    showGameScreen() {
        this.showScreen(this.gameScreen);
    }

    showResultsScreen() {
        this.showScreen(this.resultsScreen);
    }

    startGame(difficulty) {
        this.currentDifficulty = difficulty;
        this.isGameRunning = true;
        this.isPaused = false;
        this.pauseMenu.classList.add('hidden');
        
        this.showGameScreen();
        
        // Initialiser les composants 3D
        this.initializeGame();
    }

    initializeGame() {
        // Vider le conteneur
        while (this.canvasContainer.firstChild) {
            this.canvasContainer.removeChild(this.canvasContainer.firstChild);
        }
        
        // Créer la scène
        this.sceneSetup = new SceneSetup(this.canvasContainer);
        
        // Créer le contrôleur joueur
        this.playerController = new PlayerController(this.sceneSetup.getCamera());
        
        // Créer l'arme
        this.weapon = new Weapon(this.sceneSetup.getScene(), this.sceneSetup.getCamera());
        
        // Créer la cible
        this.target = new TargetAI(this.sceneSetup.getScene(), this.currentDifficulty);
        
        // Créer le détecteur de collision
        this.collisionDetector = new CollisionDetector(this.sceneSetup, this.target);
        
        // Créer l'UI
        this.uiOverlay = new UIOverlay();
        this.uiOverlay.setDifficulty(this.currentDifficulty);
        this.uiOverlay.reset();
        
        // Lancer la boucle de jeu
        this.gameLoop();
    }

    gameLoop() {
        if (!this.isGameRunning) return;
        
        if (!this.isPaused) {
            // Update
            this.playerController.update();
            this.target.update();
            this.weapon.update();
            
            // Render
            this.sceneSetup.render();
        }
        
        requestAnimationFrame(() => this.gameLoop());
    }

    handleGameClick(event) {
        if (!this.isGameRunning || this.isPaused || event.button !== 0) return;
        
        // Lancer le tir
        const firePoint = this.weapon.fire();
        
        // Créer un flash d'écran
        this.createMuzzleFlash();
        
        // Vérifier le hit
        const hitResult = this.collisionDetector.checkHit(firePoint);
        
        if (hitResult.hit) {
            this.uiOverlay.recordHit(hitResult.type);
            this.uiOverlay.showHitFeedback(hitResult.type);
            this.collisionDetector.addHitEffect(hitResult.position, hitResult.type);
        } else {
            this.uiOverlay.recordHit('miss');
        }
    }

    createMuzzleFlash() {
        const geometry = new THREE.SphereGeometry(0.1, 8, 8);
        const material = new THREE.MeshBasicMaterial({ color: 0xffaa00 });
        const flash = new THREE.Mesh(geometry, material);
        flash.position.copy(this.playerController.getCamera().position);
        flash.position.z -= 0.5;
        
        this.sceneSetup.getScene().add(flash);
        
        // Fade out rapidement
        let opacity = 1;
        const fadeOut = setInterval(() => {
            opacity -= 0.2;
            material.opacity = opacity;
            if (opacity <= 0) {
                clearInterval(fadeOut);
                this.sceneSetup.getScene().remove(flash);
            }
        }, 10);
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        if (this.isPaused) {
            this.pauseMenu.classList.remove('hidden');
        } else {
            this.pauseMenu.classList.add('hidden');
        }
    }

    exitGame() {
        const stats = this.uiOverlay.getStats();
        
        // Enregistrer la session
        this.statsManager.recordSession(
            this.currentDifficulty,
            stats.hitCount,
            stats.missCount,
            stats.headshotCount,
            stats.bodyshotCount,
            stats.sessionDuration
        );
        
        // Afficher les résultats
        this.displayResults(stats);
        this.stopGame();
    }

    stopGame() {
        this.isGameRunning = false;
        this.pauseMenu.classList.add('hidden');
    }

    displayResults(stats) {
        document.getElementById('finalAccuracy').textContent = stats.accuracy + '%';
        document.getElementById('finalHeadshots').textContent = stats.headshotCount;
        document.getElementById('finalBodyshots').textContent = stats.bodyshotCount;
        document.getElementById('finalMisses').textContent = stats.missCount;
        
        this.showResultsScreen();
    }

    handleKeydown(event) {
        if (event.key === 'p' || event.key === 'P') {
            if (this.isGameRunning) {
                event.preventDefault();
                this.togglePause();
            }
        }
        if (event.key === 'Escape') {
            if (this.isGameRunning) {
                event.preventDefault();
                this.exitGame();
            }
        }
    }
}

// Initialiser l'app au chargement
document.addEventListener('DOMContentLoaded', () => {
    new ReflexTapPro();
});
