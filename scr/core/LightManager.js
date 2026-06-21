import * as THREE from 'three';

export default class LightManager {
    constructor(config) {
        this.config = config;
        this.lights = {};
        this.mainLightInitialPos = null;
    }

    create(scene) {
        this.lights.ambient = this._createAmbientLight();
        scene.add(this.lights.ambient);

        this.lights.main = this._createMainLight();
        scene.add(this.lights.main);

        this.lights.fill = this._createFillLight();
        scene.add(this.lights.fill);

        this.lights.rim = this._createRimLight();
        scene.add(this.lights.rim);

        this.lights.back = this._createBackLight();
        scene.add(this.lights.back);

        if (this.lights.main) {
            this.mainLightInitialPos = this.lights.main.position.clone();
        }

        console.log('✅ LightManager: все источники света созданы');
    }

    _createAmbientLight() {
        const cfg = this.config.ambient;
        return new THREE.AmbientLight(cfg.color, cfg.intensity);
    }

    _createMainLight() {
        const cfg = this.config.main;
        const light = new THREE.DirectionalLight(cfg.color, cfg.intensity);
        light.position.set(cfg.position.x, cfg.position.y, cfg.position.z);
        if (cfg.shadow?.enabled) {
            light.castShadow = true;
            light.shadow.mapSize.width = cfg.shadow.mapSize || 1024;
            light.shadow.mapSize.height = cfg.shadow.mapSize || 1024;
            const cam = cfg.shadow.camera;
            if (cam) {
                Object.assign(light.shadow.camera, {
                    near: cam.near || 0.5,
                    far: cam.far || 20,
                    left: cam.left || -10,
                    right: cam.right || 10,
                    top: cam.top || 10,
                    bottom: cam.bottom || -10,
                });
            }
        }
        return light;
    }

    _createFillLight() {
        const cfg = this.config.fill;
        const light = new THREE.DirectionalLight(cfg.color, cfg.intensity);
        light.position.set(cfg.position.x, cfg.position.y, cfg.position.z);
        return light;
    }

    _createRimLight() {
        const cfg = this.config.rim;
        const light = new THREE.DirectionalLight(cfg.color, cfg.intensity);
        light.position.set(cfg.position.x, cfg.position.y, cfg.position.z);
        return light;
    }

    _createBackLight() {
        const cfg = this.config.back;
        const light = new THREE.DirectionalLight(cfg.color, cfg.intensity);
        light.position.set(cfg.position.x, cfg.position.y, cfg.position.z);
        return light;
    }

    update(time) {
        if (!this.lights.main || !this.mainLightInitialPos) return;
        const radius = 2.5;
        const speed = 0.3;
        const angle = time * speed;
        const x = this.mainLightInitialPos.x + Math.sin(angle) * radius;
        const z = this.mainLightInitialPos.z + Math.cos(angle) * radius;
        this.lights.main.position.set(x, this.mainLightInitialPos.y, z);
    }

    getMainLight() { return this.lights.main; }
}