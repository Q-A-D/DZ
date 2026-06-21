import * as THREE from 'three';

export default class SceneManager {
    constructor(config) {
        this.config = config;
        this.scene = null;
    }

    create() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(this.config.background);

        if (this.config.fog?.enabled) {
            this.scene.fog = new THREE.FogExp2(
                this.config.fog.color,
                this.config.fog.density
            );
        }

        this._createFloor();
        this._createGrid();

        console.log('✅ SceneManager: сцена создана');
        return this.scene;
    }

    _createFloor() {
        const geometry = new THREE.PlaneGeometry(12, 12);
        const material = new THREE.MeshStandardMaterial({
            color: 0x1a1a3a,
            roughness: 0.7,
            metalness: 0.1,
            transparent: true,
            opacity: 0.5,
            side: THREE.DoubleSide,
        });
        const floor = new THREE.Mesh(geometry, material);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -1.2;
        floor.receiveShadow = true;
        this.scene.add(floor);
    }

    _createGrid() {
        const grid = new THREE.GridHelper(20, 20, 0x4488ff, 0x335588);
        grid.position.y = -1.15;
        this.scene.add(grid);
    }

    getScene() {
        return this.scene;
    }

    update(time) {
        // Здесь можно обновлять элементы сцены, если нужно
    }
}