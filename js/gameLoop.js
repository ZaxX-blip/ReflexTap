// gameLoop.js - Boucle de jeu principale

class GameLoop {
    constructor(renderer, inputHandler, targetMovement, scoring) {
        this.renderer = renderer;
        this.inputHandler = inputHandler;
        this.targetMovement = targetMovement;
        this.scoring = scoring;

        this.isRunning = false;
        this.frameCount = 0;
        this.attemptCount = 0;
        this.maxAttempts = 10;
        this.lastClickTime = 0;
        this.level = 1;
        this.gameMode = 'follow'; // 'follow' ou 'target'

        this.hitCallback = null;
        this.missCallback = null;
        this.completeCallback = null;

        this.inputHandler.setClickCallback((clickX, clickY) => this.handleClick(clickX, clickY));
    }

    start(level, maxAttempts = 10, gameMode = 'follow') {
        this.level = level;
        this.maxAttempts = maxAttempts;
        this.gameMode = gameMode;
        this.attemptCount = 0;
        this.frameCount = 0;
        this.lastClickTime = 0;

        this.targetMovement.reset(level);
        this.scoring.resetCurrentResults();

        this.isRunning = true;
        this.gameLoopTick();
    }

    stop() {
        this.isRunning = false;
        if (this.completeCallback) {
            const stats = this.scoring.getFinalStats(this.level);
            this.completeCallback(stats);
        }
    }

    gameLoopTick() {
        if (!this.isRunning) return;

        // Mise à jour
        this.update();

        // Rendu
        this.render();

        // Prochain frame
        requestAnimationFrame(() => this.gameLoopTick());
    }

    update() {
        this.targetMovement.update();
        this.frameCount++;
    }

    render() {
        const targetPos = this.targetMovement.getPosition();
        const crosshairPos = this.inputHandler.getMousePosition();

        this.renderer.drawGameScene(targetPos, crosshairPos);

        // Afficher le compte des tentatives
        if (this.updateUICallback) {
            this.updateUICallback(this.attemptCount, this.maxAttempts, this.frameCount);
        }
    }

    handleClick(clickX, clickY) {
        if (!this.isRunning || this.attemptCount >= this.maxAttempts) return;

        const targetPos = this.targetMovement.getPosition();
        const distance = Math.sqrt(
            Math.pow(targetPos.x - clickX, 2) +
            Math.pow(targetPos.y - clickY, 2)
        );

        // Tolérance d'impact
        const hitRadius = targetPos.radius * 1.5;
        const isHit = distance < hitRadius;

        // Temps de réaction (depuis le dernier frame)
        const reactionTime = this.frameCount % 100; // Simplification pour démo

        // Enregistrer le résultat
        this.scoring.recordAttempt(isHit, reactionTime, distance, targetPos.radius);

        // Animation du tir
        this.renderer.addShootAnimation(clickX, clickY);

        // Incrémenter le compte
        this.attemptCount++;

        // Logique spécifique au mode
        if (this.gameMode === 'target') {
            // Mode "Set a new target": repositionner la cible aléatoirement si hit
            if (isHit) {
                this.repositionTargetRandomly();
            }
        }

        // Callbacks
        if (isHit && this.hitCallback) {
            this.hitCallback();
        } else if (!isHit && this.missCallback) {
            this.missCallback();
        }

        // Vérifier si c'est fini
        if (this.attemptCount >= this.maxAttempts) {
            setTimeout(() => this.stop(), 500);
        }
    }

    repositionTargetRandomly() {
        const canvasSize = this.renderer.getCanvasSize();
        const radius = 20; // Même valeur que dans TargetMovement
        const margin = 80; // Marche pour l'UI
        
        // Positionner aléatoirement avec des marges
        const minX = radius + 50;
        const maxX = canvasSize.width - radius - 50;
        const minY = radius + margin;
        const maxY = canvasSize.height - radius - 50;
        
        this.targetMovement.x = Math.random() * (maxX - minX) + minX;
        this.targetMovement.y = Math.random() * (maxY - minY) + minY;
        
        // Réinitialiser les vitesses selon le niveau (comme dans reset)
        const sensitivityMultiplier = this.targetMovement.sensitivityMultiplier;
        let speedX = 0;
        let speedY = 0;
        
        switch (this.level) {
            case 1: // Facile: horizontal lent
                speedX = 2 * sensitivityMultiplier;
                speedY = 0;
                break;
            case 2: // Moyen: X/Y zigzag
                speedX = 3 * sensitivityMultiplier;
                speedY = 2 * sensitivityMultiplier;
                break;
            case 3: // Difficile: X/Y zigzag rapide
                speedX = 5 * sensitivityMultiplier;
                speedY = 3.5 * sensitivityMultiplier;
                break;
        }
        
        // Alterner la direction : une cible sur 2 va à gauche
        if (this.attemptCount % 2 === 1) {
            speedX *= -1;
            speedY *= -1;
        }
        
        this.targetMovement.speedX = speedX;
        this.targetMovement.speedY = speedY;
    }

    setHitCallback(callback) {
        this.hitCallback = callback;
    }

    setMissCallback(callback) {
        this.missCallback = callback;
    }

    setCompleteCallback(callback) {
        this.completeCallback = callback;
    }

    setUpdateUICallback(callback) {
        this.updateUICallback = callback;
    }
}
