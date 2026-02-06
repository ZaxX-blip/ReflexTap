// collision.js - Détection des hits (raycast)

class CollisionDetector {
    constructor(sceneSetup, target) {
        this.sceneSetup = sceneSetup;
        this.target = target;
        this.raycaster = sceneSetup.getRaycaster();
    }

    // Vérifier quel hit type (head ou body)
    checkHit(firePoint) {
        const raycaster = this.raycaster;
        const direction = firePoint.direction.normalize();
        
        raycaster.set(firePoint.origin, direction);

        // Récupérer les objets cibles (head et body)
        const targetGroup = this.target.getGroup();
        const intersects = raycaster.intersectObject(targetGroup, true);

        if (intersects.length > 0) {
            const hitObject = intersects[0].object;
            const distance = intersects[0].distance;

            // Déterminer si c'est un headshot ou un bodyshot
            if (hitObject === this.target.head) {
                return {
                    hit: true,
                    type: 'headshot',
                    distance: distance,
                    position: intersects[0].point
                };
            } else if (hitObject === this.target.body || hitObject === this.target.body.parent) {
                return {
                    hit: true,
                    type: 'bodyshot',
                    distance: distance,
                    position: intersects[0].point
                };
            }
        }

        return {
            hit: false,
            type: 'miss',
            distance: null,
            position: null
        };
    }

    // Feedback visuel au hit (ajouter une effet sur la cible)
    addHitEffect(position, type) {
        // Créer une sphère de couleur au point d'impact
        const radius = type === 'headshot' ? 0.15 : 0.2;
        const color = type === 'headshot' ? 0xff6600 : 0xffcc00;
        
        const geometry = new THREE.SphereGeometry(radius, 8, 8);
        const material = new THREE.MeshBasicMaterial({ color: color });
        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.copy(position);
        
        this.sceneSetup.getScene().add(sphere);

        // Supprimer l'effet après un délai
        setTimeout(() => {
            this.sceneSetup.getScene().remove(sphere);
        }, 200);
    }
}
