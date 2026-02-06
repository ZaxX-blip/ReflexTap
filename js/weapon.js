// weapon.js - Modèle et contrôle de l'arme

class Weapon {
    constructor(scene, camera) {
        this.scene = scene;
        this.camera = camera;
        this.weaponGroup = new THREE.Group();
        
        // Position relative à la caméra (bas de l'écran)
        this.weaponGroup.position.set(0.3, -0.4, -0.5);
        this.camera.add(this.weaponGroup);
        
        this.createWeapon();
        this.isRecoilting = false;
        this.recoilAmount = 0.02;
    }

    createWeapon() {
        // Materials (MeshPhongMaterial pour cohérence)
        const metalMaterial = new THREE.MeshPhongMaterial({
            color: 0x333333,
            shininess: 100,
            emissive: 0x0a0a0a
        });
        
        const stockMaterial = new THREE.MeshPhongMaterial({
            color: 0x1a1a1a,
            shininess: 20,
            emissive: 0x050505
        });
        
        // Barrel (canon)
        const barrelGeometry = new THREE.CylinderGeometry(0.03, 0.03, 0.4, 8);
        const barrel = new THREE.Mesh(barrelGeometry, metalMaterial);
        barrel.position.z = -0.2;
        barrel.castShadow = true;
        this.weaponGroup.add(barrel);

        // Stock (crosse)
        const stockGeometry = new THREE.BoxGeometry(0.08, 0.1, 0.3);
        const stock = new THREE.Mesh(stockGeometry, stockMaterial);
        stock.position.set(-0.05, -0.05, 0.05);
        stock.castShadow = true;
        this.weaponGroup.add(stock);

        // Scope base
        const scopeGeometry = new THREE.BoxGeometry(0.04, 0.04, 0.15);
        const scope = new THREE.Mesh(scopeGeometry, metalMaterial);
        scope.position.set(0, 0.08, -0.1);
        scope.castShadow = true;
        this.weaponGroup.add(scope);

        // Trigger guard
        const guardGeometry = new THREE.BoxGeometry(0.06, 0.08, 0.1);
        const guard = new THREE.Mesh(guardGeometry, metalMaterial);
        guard.position.set(0, -0.05, 0.05);
        guard.castShadow = true;
        this.weaponGroup.add(guard);
    }

    fire() {
        if (this.isRecoilting) return;
        
        // Animation de recul
        this.isRecoilting = true;
        const originalPosition = this.weaponGroup.position.clone();
        
        // Recoil animation
        let recoilFrames = 0;
        const recoilDuration = 10; // frames
        
        const recoilAnimation = () => {
            if (recoilFrames < recoilDuration / 2) {
                // Recoil vers l'arrière
                this.weaponGroup.position.z -= this.recoilAmount;
            } else if (recoilFrames < recoilDuration) {
                // Retour à la position
                this.weaponGroup.position.z += this.recoilAmount;
            } else {
                // Animation terminée
                this.weaponGroup.position.copy(originalPosition);
                this.isRecoilting = false;
                return;
            }
            
            recoilFrames++;
            requestAnimationFrame(recoilAnimation);
        };
        
        requestAnimationFrame(recoilAnimation);

        // Retourner le point de tir (centre de l'écran / caméra)
        return this.getFirePoint();
    }

    getFirePoint() {
        // Le tir vient du centre de la caméra
        return {
            origin: this.camera.position.clone(),
            direction: new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion)
        };
    }

    update() {
        // Peut être utilisé pour d'autres animations
    }
}
