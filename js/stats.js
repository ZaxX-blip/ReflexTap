// stats.js - Gestion des statistiques de session

class StatsManager {
    constructor() {
        this.sessionHistory = [];
        this.loadFromStorage();
    }

    recordSession(difficulty, hitCount, missCount, headshotCount, bodyshotCount, duration) {
        const session = {
            timestamp: new Date().toISOString(),
            difficulty: difficulty,
            totalShots: hitCount + missCount,
            hits: hitCount,
            misses: missCount,
            headshots: headshotCount,
            bodyshots: bodyshotCount,
            accuracy: hitCount + missCount > 0 ? 
                Math.round((hitCount / (hitCount + missCount)) * 100) : 0,
            duration: duration,
            score: this.calculateScore(hitCount, missCount, headshotCount, duration)
        };

        this.sessionHistory.push(session);
        this.saveToStorage();
        
        return session;
    }

    calculateScore(hits, misses, headshots, duration) {
        // Formule de score simple
        const hitPoints = hits * 10;
        const missPoints = misses * -5;
        const headshotBonus = headshots * 25;
        const timeBonus = Math.max(0, (60 - duration) * 2); // Bonus si rapide
        
        return Math.max(0, hitPoints + missPoints + headshotBonus + timeBonus);
    }

    getSessionHistory() {
        return this.sessionHistory;
    }

    getBestScore() {
        if (this.sessionHistory.length === 0) return 0;
        return Math.max(...this.sessionHistory.map(s => s.score));
    }

    getAverageAccuracy() {
        if (this.sessionHistory.length === 0) return 0;
        const avgAccuracy = this.sessionHistory.reduce((sum, s) => sum + s.accuracy, 0) / this.sessionHistory.length;
        return Math.round(avgAccuracy);
    }

    getStatsByDifficulty(difficulty) {
        const sessions = this.sessionHistory.filter(s => s.difficulty === difficulty);
        if (sessions.length === 0) return null;

        return {
            sessionCount: sessions.length,
            avgAccuracy: Math.round(sessions.reduce((sum, s) => sum + s.accuracy, 0) / sessions.length),
            avgHeadshots: Math.round(sessions.reduce((sum, s) => sum + s.headshots, 0) / sessions.length),
            bestScore: Math.max(...sessions.map(s => s.score))
        };
    }

    saveToStorage() {
        try {
            localStorage.setItem('reflextap_sessions', JSON.stringify(this.sessionHistory));
        } catch (e) {
            console.warn('Could not save to localStorage:', e);
        }
    }

    loadFromStorage() {
        try {
            const stored = localStorage.getItem('reflextap_sessions');
            if (stored) {
                this.sessionHistory = JSON.parse(stored);
            }
        } catch (e) {
            console.warn('Could not load from localStorage:', e);
        }
    }

    clearHistory() {
        this.sessionHistory = [];
        localStorage.removeItem('reflextap_sessions');
    }
}
