// targetAI.js - Cible humanoïde avec mouvements aléatoires

class TargetAI {
    constructor(scene, difficulty = 1) {
        this.scene = scene;
        this.difficulty = difficulty;
        this.group = new THREE.Group();
        this.scene.add(this.group);

        // Position initiale (au centre, loin du joueur)
        this.group.position.set(0, 0, -20);
        
        // Variables de mouvement
        this.velocity = new THREE.Vector3(0, 0, 0);
        this.movementChangeTimer = 0;
        this.movementChangeInterval = 60; // frames avant changement de direction
        
        // Limites de mouvement
        this.boundariesX = { min: -30, max: 30 };
        this.boundariesY = { min: -5, max: 15 };
        this.boundariesZ = { min: -50, max: -5 };
        
        this.createTargetModel();
        this.updateDifficultySettings();
    }

    createTargetModel() {
        // Matériau simple et lumineux (PhongMaterial pour meilleur rendu)
        const metalMaterial = new THREE.MeshPhongMaterial({
            color: 0xc0c0c0, // Silver
            shininess: 100,
            emissive: 0x111111
        });
        
        // Head (Sphère)
        const headGeometry = new THREE.SphereGeometry(0.3, 16, 16);
        this.head = new THREE.Mesh(headGeometry, metalMaterial);
        this.head.position.y = 0.8;
        this.head.castShadow = true;
        this.head.receiveShadow = true;
        this.group.add(this.head);

        // Body (Boîte au lieu de Capsule qui n'existe pas en r128)
        const bodyGeometry = new THREE.BoxGeometry(0.4, 1.2, 0.3);
        this.body = new THREE.Mesh(bodyGeometry, metalMaterial);
        this.body.position.y = 0;
        this.body.castShadow = true;
        this.body.receiveShadow = true;
        this.group.add(this.body);

        // Left arm (Cylindre)
        const limbGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.5, 8);
        const leftArm = new THREE.Mesh(limbGeometry, metalMaterial);
        leftArm.position.set(-0.3, 0.5, 0);
        leftArm.rotation.z = Math.PI / 6;
        leftArm.castShadow = true;
        leftArm.receiveShadow = true;
        this.group.add(leftArm);

        // Right arm
        const rightArm = new THREE.Mesh(limbGeometry, metalMaterial);
        rightArm.position.set(0.3, 0.5, 0);
        rightArm.rotation.z = -Math.PI / 6;
        rightArm.castShadow = true;
        rightArm.receiveShadow = true;
        this.group.add(rightArm);

        // Left leg
        const leftLeg = new THREE.Mesh(limbGeometry, metalMaterial);
        leftLeg.position.set(-0.15, -0.8, 0);
        leftLeg.castShadow = true;
        leftLeg.receiveShadow = true;
        this.group.add(leftLeg);

        // Right leg
        const rightLeg = new THREE.Mesh(limbGeometry, metalMaterial);
        rightLeg.position.set(0.15, -0.8, 0);
        rightLeg.castShadow = true;
        rightLeg.receiveShadow = true;
        this.group.add(rightLeg);
    }

    updateDifficultySettings() {
        switch (this.difficulty) {
            case 1: // Facile
                this.baseSpeed = 1.5;
                this.maxRandomSpeed = 2.5;
                this.movementChangeInterval = 120; // Changes less frequently
                break;
            case 2: // Moyen
                this.baseSpeed = 3;
                this.maxRandomSpeed = 4.5;
                this.movementChangeInterval = 80;
                break;
            case 3: // Difficile
                this.baseSpeed = 5;
                this.maxRandomSpeed = 7;
                this.movementChangeInterval = 40; // Chages rapidly
                break;
        }
    }

    update() {
        this.movementChangeTimer++;
        
        // Changer de direction periodiquement
        if (this.movementChangeTimer >= this.movementChangeInterval) {
            this.changeDirection();
            this.movementChangeTimer = 0;
        }
        
        // Mettre à jour position
        this.group.position.add(this.velocity);
        
        // Appliquer les limites (bouncing)
        this.applyBoundaries();
    }

    changeDirection() {
        // Direction aléatoire 3D (sauf Z car la cible doit rester visible)
        const speedVariance = Math.random() * this.maxRandomSpeed - (this.maxRandomSpeed / 2);
        
        this.velocity.x = (Math.random() - 0.5) * (this.baseSpeed + speedVariance);
        this.velocity.y = (Math.random() - 0.5) * (this.baseSpeed * 0.5); // Moins de mouvement vertical
        this.velocity.z = (Math.random() - 0.5) * (this.baseSpeed * 0.3); // Peu de mouvement en Z
    }

    applyBoundaries() {
        // Rebond X
        if (this.group.position.x <= this.boundariesX.min || this.group.position.x >= this.boundariesX.max) {
            this.velocity.x *= -1;
            this.group.position.x = Math.max(this.boundariesX.min, Math.min(this.boundariesX.max, this.group.position.x));
        }
        
        // Rebond Y
        if (this.group.position.y <= this.boundariesY.min || this.group.position.y >= this.boundariesY.max) {
            this.velocity.y *= -1;
            this.group.position.y = Math.max(this.boundariesY.min, Math.min(this.boundariesY.max, this.group.position.y));
        }
        
        // Rebond Z
        if (this.group.position.z <= this.boundariesZ.min || this.group.position.z >= this.boundariesZ.max) {
            this.velocity.z *= -1;
            this.group.position.z = Math.max(this.boundariesZ.min, Math.min(this.boundariesZ.max, this.group.position.z));
        }
    }

    getHeadPosition() {
        return this.head.getWorldPosition(new THREE.Vector3());
    }

    getBodyPosition() {
        return this.body.getWorldPosition(new THREE.Vector3());
    }

    getGroup() {
        return this.group;
    }

    changeDifficulty(difficulty) {
        this.difficulty = difficulty;
        this.updateDifficultySettings();
    }
}
