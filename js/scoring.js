// scoring.js - Système de score et calcul des stats

class Scoring {
    constructor() {
        this.currentResults = [];
        this.levelBests = {
            1: { score: 0, date: null },
            2: { score: 0, date: null },
            3: { score: 0, date: null }
        };
        this.loadFromStorage();
    }

    recordAttempt(success, reactionTime, distance, targetRadius) {
        const hitRadius = targetRadius * 1.5; // Tolérance d'impact
        const isPrecision = distance < targetRadius;

        let score = 0;

        if (success) {
            // Basé sur réaction rapide (moins c'est rapide, plus c'est bon)
            const reactionBonus = Math.max(0, 500 - reactionTime);
            const reactionScore = reactionBonus / 500 * 100; // 0-100

            // Basé sur la précision
            const precisionRatio = 1 - (distance / hitRadius);
            const precisionScore = Math.max(0, precisionRatio * 100); // 0-100

            // Score combiné avec priorité réaction
            score = Math.round(reactionScore * 0.6 + precisionScore * 0.4);
            score = Math.max(0, Math.min(100, score)); // Clamp 0-100
        } else {
            score = Math.max(0, 50 - Math.round((distance - targetRadius) / 2));
        }

        this.currentResults.push({
            success,
            reactionTime,
            distance,
            score,
            timestamp: Date.now()
        });

        return score;
    }

    getFinalStats(level) {
        if (this.currentResults.length === 0) {
            return {
                finalScore: 0,
                successRate: 0,
                avgReaction: 0,
                avgPrecision: 0,
                totalAttempts: 0
            };
        }

        const results = this.currentResults;
        const successes = results.filter(r => r.success);
        const successRate = Math.round((successes.length / results.length) * 100);

        const avgReaction = successes.length > 0
            ? Math.round(successes.reduce((sum, r) => sum + r.reactionTime, 0) / successes.length)
            : 0;

        const avgPrecision = successes.length > 0
            ? Math.round(successes.reduce((sum, r) => {
                const ratio = Math.max(0, 100 - (r.distance / 20));
                return sum + ratio;
            }, 0) / successes.length)
            : 0;

        // Score final: moyenne de tous les scores enregistrés
        const finalScore = Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length);

        // Mettre à jour le best score pour ce niveau
        if (finalScore > this.levelBests[level].score) {
            this.levelBests[level].score = finalScore;
            this.levelBests[level].date = new Date();
            this.saveToStorage();
        }

        return {
            finalScore,
            successRate,
            avgReaction,
            avgPrecision,
            totalAttempts: results.length
        };
    }

    getBestScore(level) {
        return this.levelBests[level]?.score || 0;
    }

    resetCurrentResults() {
        this.currentResults = [];
    }

    saveToStorage() {
        localStorage.setItem('reflexTap_levelBests', JSON.stringify(this.levelBests));
    }

    loadFromStorage() {
        const saved = localStorage.getItem('reflexTap_levelBests');
        if (saved) {
            try {
                this.levelBests = JSON.parse(saved);
            } catch (e) {
                console.error('Error loading scores:', e);
            }
        }
    }
}
