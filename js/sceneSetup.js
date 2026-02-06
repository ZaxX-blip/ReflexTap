// sceneSetup.js - Initialisation de la scène Three.js

class SceneSetup {
    constructor(canvasContainer) {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0e27);
        this.scene.fog = new THREE.Fog(0x0a0e27, 100, 500);

        // Camera (FPS style - première personne)
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.camera.position.set(0, 5, 20);
        this.camera.lookAt(0, 0, -20);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
        canvasContainer.appendChild(this.renderer.domElement);

        // Lights
        this.setupLights();

        // Ground plane
        this.createGround();

        // Raycaster for hit detection
        this.raycaster = new THREE.Raycaster();
        this.mouseCoords = new THREE.Vector2(0.5, 0.5); // Centré (viseur)

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());

        // Add a spotlight to illuminate the target
        const spotlight = new THREE.SpotLight(0xffffff, 1.5);
        spotlight.position.set(0, 10, 10);
        spotlight.target.position.set(0, 0, -20);
        spotlight.castShadow = true;
        this.scene.add(spotlight);
        this.scene.add(spotlight.target);
    }

    setupLights() {
        // Ambient light - base pour toute la scène
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        this.scene.add(ambientLight);

        // Directional light (light frontal et bright)
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
        dirLight.position.set(10, 20, 10);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 2048;
        dirLight.shadow.mapSize.height = 2048;
        dirLight.shadow.camera.near = 0.5;
        dirLight.shadow.camera.far = 500;
        dirLight.shadow.camera.left = -100;
        dirLight.shadow.camera.right = 100;
        dirLight.shadow.camera.top = 100;
        dirLight.shadow.camera.bottom = -100;
        this.scene.add(dirLight);

        // Point light (accent light)
        const pointLight = new THREE.PointLight(0x66ddff, 1.0, 300);
        pointLight.position.set(20, 15, 0);
        this.scene.add(pointLight);
    }

    createGround() {
        const groundGeometry = new THREE.PlaneGeometry(150, 150);
        const groundMaterial = new THREE.MeshPhongMaterial({
            color: 0x1a1f3a,
            shininess: 10,
            side: THREE.DoubleSide
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -5;
        ground.receiveShadow = true;
        this.scene.add(ground);
    }

    onWindowResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    render() {
        this.renderer.render(this.scene, this.camera);
    }

    getScene() {
        return this.scene;
    }

    getCamera() {
        return this.camera;
    }

    getRenderer() {
        return this.renderer;
    }

    getRaycaster() {
        return this.raycaster;
    }

    setMouseCoords(x, y) {
        // Convertir les coordonnées de souris en coordonnées normalisées (-1 à 1)
        this.mouseCoords.x = (x / window.innerWidth) * 2 - 1;
        this.mouseCoords.y = -(y / window.innerHeight) * 2 + 1;
    }

    getMouseCoords() {
        return this.mouseCoords;
    }
}
