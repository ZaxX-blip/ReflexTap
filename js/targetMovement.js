// targetMovement.js - Gestion du mouvement de la cible selon le niveau

class TargetMovement {
    constructor(canvasWidth, canvasHeight) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.targetRadius = 20;
        this.sensitivityMultiplier = 1.0;
        this.reset(1); // Commencer au niveau 1
    }

    setSensitivity(multiplier) {
        this.sensitivityMultiplier = multiplier;
    }

    reset(level) {
        this.level = level;
        this.x = this.canvasWidth / 2;
        this.y = this.canvasHeight / 2;

        // Configuration selon le niveau
        switch (level) {
            case 1: // Facile: horizontal lent
                this.speedX = 2 * this.sensitivityMultiplier;
                this.speedY = 0;
                this.maxSpeed = 2;
                break;
            case 2: // Moyen: X/Y zigzag
                this.speedX = 3 * this.sensitivityMultiplier;
                this.speedY = 2 * this.sensitivityMultiplier;
                this.maxSpeed = 3;
                break;
            case 3: // Difficile: X/Y zigzag rapide
                this.speedX = 5 * this.sensitivityMultiplier;
                this.speedY = 3.5 * this.sensitivityMultiplier;
                this.maxSpeed = 5;
                break;
        }
    }

    update() {
        // Mouvement horizontal (toujours actif)
        this.x += this.speedX;

        // Mouvement vertical (niveaux 2 et 3)
        if (this.level >= 2) {
            this.y += this.speedY;
        }

        // Rebond horizontal
        const leftBound = this.targetRadius;
        const rightBound = this.canvasWidth - this.targetRadius;

        if (this.x <= leftBound || this.x >= rightBound) {
            this.speedX *= -1;
            // Clamper pour éviter de sortir trop
            this.x = Math.max(leftBound, Math.min(rightBound, this.x));
        }

        // Rebond vertical (niveaux 2 et 3)
        if (this.level >= 2) {
            const topBound = this.targetRadius + 80; // Laisser de l'espace pour l'UI
            const bottomBound = this.canvasHeight - this.targetRadius;

            if (this.y <= topBound || this.y >= bottomBound) {
                this.speedY *= -1;
                this.y = Math.max(topBound, Math.min(bottomBound, this.y));
            }
        }
    }

    getPosition() {
        return { x: this.x, y: this.y, radius: this.targetRadius };
    }

    getDistance(x, y) {
        const dx = this.x - x;
        const dy = this.y - y;
        return Math.sqrt(dx * dx + dy * dy);
    }
}
