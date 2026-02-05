// inputHandler.js - Gestion des entrées souris

class InputHandler {
    constructor(canvas, callback) {
        this.canvas = canvas;
        this.mouseX = 0;
        this.mouseY = 0;
        this.clickCallback = callback;
        this.isMouseDown = false;
        this.shootInterval = null;
        this.shootRate = 150; // ms entre chaque tir (mitraillage)

        this.setupEventListeners();
    }

    setupEventListeners() {
        // Mouvement souris
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouseX = e.clientX - rect.left;
            this.mouseY = e.clientY - rect.top;
        });

        // Bouton appuyé (maintien)
        this.canvas.addEventListener('mousedown', (e) => {
            this.isMouseDown = true;
            const rect = this.canvas.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const clickY = e.clientY - rect.top;
            
            // Premier tir immédiat
            if (this.clickCallback) {
                this.clickCallback(clickX, clickY);
            }

            // Mitraillage (tir continu)
            this.shootInterval = setInterval(() => {
                if (this.isMouseDown && this.clickCallback) {
                    this.clickCallback(clickX, clickY);
                }
            }, this.shootRate);
        });

        // Bouton relâché
        document.addEventListener('mouseup', () => {
            this.isMouseDown = false;
            if (this.shootInterval) {
                clearInterval(this.shootInterval);
                this.shootInterval = null;
            }
        });

        // Garder les coordonnées à jour même en dehors du canvas
        document.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouseX = e.clientX - rect.left;
            this.mouseY = e.clientY - rect.top;
        });
    }

    getMousePosition() {
        return { x: this.mouseX, y: this.mouseY };
    }

    setClickCallback(callback) {
        this.clickCallback = callback;
    }
}
