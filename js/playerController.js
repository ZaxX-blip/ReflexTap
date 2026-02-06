// playerController.js - Handles FPS camera and mouse controls

class PlayerController {
    constructor(camera) {
        this.camera = camera;

        // Euler angles for FPS-style rotation
        this.euler = new THREE.Euler(0, 0, 0, 'YXZ');
        this.PI_2 = Math.PI / 2; // Half of PI for clamping vertical rotation

        // Mouse sensitivity (radians per pixel)
        this.mouseSensitivity = 0.003;

        // Vertical rotation limits
        this.minPolarAngle = 0; // Upward limit
        this.maxPolarAngle = Math.PI; // Downward limit

        // Mouse movement tracking
        this.mouseX = 0; // Last known mouse X position
        this.mouseY = 0; // Last known mouse Y position
        this.movementX = 0; // Horizontal movement delta
        this.movementY = 0; // Vertical movement delta

        this.setupMouseListeners();
    }

    /**
     * Sets up event listeners for mouse movement and pointer lock.
     */
    setupMouseListeners() {
        document.addEventListener('mousemove', (e) => this.onMouseMove(e), false);

        // Enable pointer lock for immersive gameplay
        document.addEventListener('click', () => {
            const requestPointerLock = document.body.requestPointerLock || document.body.mozRequestPointerLock;
            if (requestPointerLock) {
                requestPointerLock.call(document.body);
            } else {
                console.error('Pointer Lock API is not supported by this browser.');
            }
        });

        // Handle pointer lock state changes
        document.addEventListener('pointerlockchange', () => {
            if (document.pointerLockElement === document.body) {
                console.log('Pointer locked');
            } else {
                console.log('Pointer unlocked');
            }
        });

        document.addEventListener('pointerlockerror', () => {
            console.error('Error while attempting to lock pointer.');
        });
    }

    /**
     * Handles mouse movement events to update camera rotation.
     * @param {MouseEvent} event - The mouse movement event.
     */
    onMouseMove(event) {
        if (document.pointerLockElement === document.body) {
            // Use relative movement when pointer is locked
            this.movementX = event.movementX || 0;
            this.movementY = event.movementY || 0;
        } else {
            // Fallback: Calculate movement based on absolute mouse position
            const deltaX = event.clientX - this.mouseX;
            const deltaY = event.clientY - this.mouseY;
            this.movementX = deltaX;
            this.movementY = deltaY;
            this.mouseX = event.clientX;
            this.mouseY = event.clientY;
        }

        // Apply movement to camera rotation
        this.euler.y -= this.movementX * this.mouseSensitivity;
        this.euler.x -= this.movementY * this.mouseSensitivity;
        this.euler.x = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this.euler.x));

        this.camera.quaternion.setFromEuler(this.euler);
    }

    /**
     * Updates the camera rotation based on the latest mouse movement.
     * This method is called in the game loop.
     */
    update() {
        // Apply rotation based on mouse movement deltas
        const moveX = this.movementX * this.mouseSensitivity;
        const moveY = this.movementY * this.mouseSensitivity;

        // Update Euler angles from the camera's current orientation
        this.euler.setFromQuaternion(this.camera.quaternion);

        // Adjust angles based on movement
        this.euler.rotateY(-moveX);
        this.euler.rotateX(-moveY);

        // Clamp vertical rotation to prevent flipping
        this.euler.rotateX(0); // Ensure smooth rotation
        if (this.euler.x > this.PI_2) {
            this.euler.x = this.PI_2;
        } else if (this.euler.x < -this.PI_2) {
            this.euler.x = -this.PI_2;
        }

        // Apply the updated orientation to the camera
        this.camera.quaternion.setFromEuler(this.euler);

        // Reset movement deltas for the next frame
        this.movementX = 0;
        this.movementY = 0;
    }

    /**
     * Retrieves the camera instance controlled by this class.
     * @returns {THREE.Camera} The camera instance.
     */
    getCamera() {
        return this.camera;
    }

    /**
     * Adjusts the mouse sensitivity.
     * @param {number} value - A multiplier for the base sensitivity (0.5 to 2.0).
     */
    setSensitivity(value) {
        this.mouseSensitivity = 0.003 * value;
    }
}
