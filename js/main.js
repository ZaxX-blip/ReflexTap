// main.js - Gestion globale de l'application

class ReflexTapApp {
    constructor() {
        this.currentMode = null; // 'test' or 'training'
        this.currentLevel = 1;
        this.currentSensitivity = 1.0;

        // Éléments DOM
        this.homeScreen = document.getElementById('homeScreen');
        this.levelScreen = document.getElementById('levelScreen');
        this.gameScreen = document.getElementById('gameScreen');
        this.resultsScreen = document.getElementById('resultsScreen');

        this.canvas = document.getElementById('gameCanvas');

        // Composants du jeu
        this.renderer = new UIRenderer(this.canvas);
        this.inputHandler = new InputHandler(this.canvas);
        this.targetMovement = new TargetMovement(
            this.renderer.getCanvasSize().width,
            this.renderer.getCanvasSize().height
        );
        this.scoring = new Scoring();
        this.gameLoop = new GameLoop(this.renderer, this.inputHandler, this.targetMovement, this.scoring);

        // Configuration des callbacks
        this.setupGameCallbacks();
        this.setupUIListeners();
    }

    setupGameCallbacks() {
        // Hit
        this.gameLoop.setHitCallback(() => {
            const feedback = document.getElementById('hitFeedback');
            feedback.classList.remove('hidden');
            setTimeout(() => feedback.classList.add('hidden'), 500);
        });

        // Miss
        this.gameLoop.setMissCallback(() => {
            const feedback = document.getElementById('missFeedback');
            feedback.classList.remove('hidden');
            setTimeout(() => feedback.classList.add('hidden'), 500);
        });

        // Mise à jour UI
        this.gameLoop.setUpdateUICallback((current, max, frame) => {
            document.getElementById('hitCountDisplay').textContent = `${current} / ${max}`;
            document.getElementById('timerDisplay').textContent = `${frame}ms`;
        });

        // Fin de jeu
        this.gameLoop.setCompleteCallback((stats) => {
            this.showResults(stats);
        });
    }

    setupUIListeners() {
        // Accueil
        document.getElementById('testModeBtn').addEventListener('click', () => {
            this.currentMode = 'test';
            this.showLevelScreen();
        });

        document.getElementById('trainModeBtn').addEventListener('click', () => {
            this.currentMode = 'training';
            this.showLevelScreen();
        });

        // Sélection du niveau
        document.getElementById('level1Btn').addEventListener('click', () => {
            this.startGame(1);
        });

        document.getElementById('level2Btn').addEventListener('click', () => {
            this.startGame(2);
        });

        document.getElementById('level3Btn').addEventListener('click', () => {
            this.startGame(3);
        });

        // Sensibilité
        document.getElementById('sensitivitySlider').addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            document.getElementById('sensitivityValue').textContent = value.toFixed(1);
            this.currentSensitivity = value;
        });

        document.getElementById('backBtn').addEventListener('click', () => {
            this.showHome();
        });

        // Résultats
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.startGame(this.currentLevel);
        });

        document.getElementById('homeBtn').addEventListener('click', () => {
            this.showHome();
        });
    }

    showHome() {
        this.gameLoop.stop();
        this.showScreen(this.homeScreen);
    }

    showLevelScreen() {
        this.showScreen(this.levelScreen);
    }

    showGameScreen() {
        this.showScreen(this.gameScreen);
    }

    showResults(stats) {
        this.populateResults(stats);
        this.showScreen(this.resultsScreen);
    }

    showScreen(screen) {
        [this.homeScreen, this.levelScreen, this.gameScreen, this.resultsScreen].forEach(s => {
            s.classList.add('hidden');
        });
        screen.classList.remove('hidden');
    }

    startGame(level) {
        this.currentLevel = level;

        // Mettre à jour l'affichage du niveau
        const levelNames = ['', 'Facile', 'Moyen', 'Difficile'];
        document.getElementById('levelDisplay').textContent = `Niveau ${level} - ${levelNames[level]}`;

        // Réinitialiser le feedback
        document.getElementById('hitFeedback').classList.add('hidden');
        document.getElementById('missFeedback').classList.add('hidden');

        // Adapter la toile si nécessaire
        this.renderer.resizeCanvas();
        this.targetMovement = new TargetMovement(
            this.renderer.getCanvasSize().width,
            this.renderer.getCanvasSize().height
        );
        
        // Appliquer la sensibilité
        this.targetMovement.setSensitivity(this.currentSensitivity);
        
        this.gameLoop.targetMovement = this.targetMovement;

        // Lancer le jeu
        const maxAttempts = 10;
        const gameMode = this.currentMode === 'test' ? 'target' : 'follow';
        this.showGameScreen();
        this.gameLoop.start(level, maxAttempts, gameMode);
    }

    populateResults(stats) {
        const bestScore = this.scoring.getBestScore(this.currentLevel);

        document.getElementById('finalScore').textContent = stats.finalScore;
        document.getElementById('successRate').textContent = `${stats.successRate}%`;
        document.getElementById('avgReaction').textContent = `${stats.avgReaction}ms`;
        document.getElementById('avgPrecision').textContent = `${stats.avgPrecision}%`;
        document.getElementById('bestScore').textContent = bestScore;
    }
}

// Initialiser l'app au chargement
document.addEventListener('DOMContentLoaded', () => {
    new ReflexTapApp();
});
