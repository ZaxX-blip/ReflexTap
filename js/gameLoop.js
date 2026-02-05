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

        this.hitCallback = null;
        this.missCallback = null;
        this.completeCallback = null;

        this.inputHandler.setClickCallback((clickX, clickY) => this.handleClick(clickX, clickY));
    }

    start(level, maxAttempts = 10) {
        this.level = level;
        this.maxAttempts = maxAttempts;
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
