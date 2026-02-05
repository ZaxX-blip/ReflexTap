// uiRenderer.js - Rendu du jeu sur le canvas

class UIRenderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.resizeCanvas();
        this.shootAnimations = []; // Animations des tirs
        window.addEventListener('resize', () => this.resizeCanvas());
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    clear() {
        // Fond dégradé
        const gradient = this.ctx.createLinearGradient(0, 0, this.canvas.width, this.canvas.height);
        gradient.addColorStop(0, '#0a0e27');
        gradient.addColorStop(1, '#1a1f3a');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawTarget(x, y, radius) {
        // Cible: cercle avec contour
        this.ctx.strokeStyle = '#ff0055';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.stroke();

        // Centre rempli
        this.ctx.fillStyle = 'rgba(255, 0, 85, 0.3)';
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();

        // Point central
        this.ctx.fillStyle = '#ff0055';
        this.ctx.beginPath();
        this.ctx.arc(x, y, 3, 0, Math.PI * 2);
        this.ctx.fill();

        // Glow effet
        this.ctx.shadowColor = '#ff0055';
        this.ctx.shadowBlur = 15;
        this.ctx.strokeStyle = 'rgba(255, 0, 85, 0.5)';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius + 5, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.shadowColor = 'transparent';
    }

    drawGameScene(targetPos, crosshairPos) {
        this.clear();
        this.drawTarget(targetPos.x, targetPos.y, targetPos.radius);
        this.updateAndDrawShootAnimations();
        // Le viseur est maintenant le curseur natif de la souris
    }

    addShootAnimation(x, y) {
        this.shootAnimations.push({
            x,
            y,
            duration: 20, // frames
            age: 0,
            maxRadius: 30
        });
    }

    updateAndDrawShootAnimations() {
        // Mettre à jour et dessiner les animations
        this.shootAnimations = this.shootAnimations.filter(anim => {
            anim.age++;
            
            // Cercle d'expansion
            const progress = anim.age / anim.duration;
            const radius = 5 + (anim.maxRadius * progress);
            const opacity = 1 - progress;

            // Cercle principal
            this.ctx.strokeStyle = `rgba(255, 200, 0, ${opacity})`;
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(anim.x, anim.y, radius, 0, Math.PI * 2);
            this.ctx.stroke();

            // Point central plus grand
            this.ctx.fillStyle = `rgba(255, 255, 0, ${opacity})`;
            this.ctx.beginPath();
            this.ctx.arc(anim.x, anim.y, 4, 0, Math.PI * 2);
            this.ctx.fill();

            // Garder si pas fini
            return anim.age < anim.duration;
        });
    }

    getCanvasSize() {
        return {
            width: this.canvas.width,
            height: this.canvas.height
        };
    }
}
