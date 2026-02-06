// uiOverlay.js - Mise à jour du HUD et interface utilisateur

class UIOverlay {
    constructor() {
        this.hitCount = 0;
        this.missCount = 0;
        this.headshotCount = 0;
        this.bodyshotCount = 0;
        this.sessionStartTime = Date.now();
        
        this.hitCountEl = document.getElementById('hitCount');
        this.missCountEl = document.getElementById('missCount');
        this.accuracyEl = document.getElementById('accuracy');
        this.difficultyEl = document.getElementById('difficultyLabel');
        this.timeEl = document.getElementById('timeDisplay');
    }

    recordHit(type) {
        if (type === 'headshot') {
            this.headshotCount++;
            this.hitCount++;
        } else if (type === 'bodyshot') {
            this.bodyshotCount++;
            this.hitCount++;
        } else {
            this.missCount++;
        }
        
        this.updateUI();
    }

    updateUI() {
        this.hitCountEl.textContent = this.hitCount;
        this.missCountEl.textContent = this.missCount;
        
        const totalShots = this.hitCount + this.missCount;
        const accuracy = totalShots > 0 ? Math.round((this.hitCount / totalShots) * 100) : 0;
        this.accuracyEl.textContent = accuracy + '%';
        
        this.updateTimer();
    }

    updateTimer() {
        const elapsed = Math.floor((Date.now() - this.sessionStartTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        this.timeEl.textContent = 
            String(minutes).padStart(2, '0') + ':' + 
            String(seconds).padStart(2, '0');
    }

    setDifficulty(difficulty) {
        const names = {
            1: 'Facile',
            2: 'Moyen',
            3: 'Difficile'
        };
        this.difficultyEl.textContent = names[difficulty] || 'Inconnu';
    }

    showHitFeedback(type) {
        // Animation de feedback hit
        const element = document.createElement('div');
        element.style.position = 'fixed';
        element.style.top = '50%';
        element.style.left = '50%';
        element.style.transform = 'translate(-50%, -50%)';
        element.style.fontSize = '2em';
        element.style.fontWeight = 'bold';
        element.style.color = type === 'headshot' ? '#ff6600' : '#ffcc00';
        element.style.textShadow = '0 0 10px rgba(0, 0, 0, 0.8)';
        element.style.zIndex = '150';
        element.style.pointerEvents = 'none';
        element.textContent = type === 'headshot' ? 'HEADSHOT!' : 'HIT!';
        
        document.body.appendChild(element);
        
        // Animation d'apparition-disparition
        let opacity = 1;
        const fadeOut = setInterval(() => {
            opacity -= 0.1;
            element.style.opacity = opacity.toString();
            if (opacity <= 0) {
                clearInterval(fadeOut);
                document.body.removeChild(element);
            }
        }, 50);
    }

    getStats() {
        return {
            hitCount: this.hitCount,
            missCount: this.missCount,
            headshotCount: this.headshotCount,
            bodyshotCount: this.bodyshotCount,
            accuracy: this.hitCount + this.missCount > 0 ? 
                Math.round((this.hitCount / (this.hitCount + this.missCount)) * 100) : 0,
            sessionDuration: Math.floor((Date.now() - this.sessionStartTime) / 1000)
        };
    }

    reset() {
        this.hitCount = 0;
        this.missCount = 0;
        this.headshotCount = 0;
        this.bodyshotCount = 0;
        this.sessionStartTime = Date.now();
        this.updateUI();
    }
}
