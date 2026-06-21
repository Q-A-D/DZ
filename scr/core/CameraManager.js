import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export default class CameraManager {
    constructor(config, domElement) {
        this.config = config;
        this.domElement = domElement;
        this.camera = null;
        this.controls = null;
    }

    create(aspect) {
        const { fov, near, far, position } = this.config.camera;
        this.camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
        this.camera.position.set(position.x, position.y, position.z);

        this.controls = new OrbitControls(this.camera, this.domElement);
        this._applyControlsConfig();
        const { target } = this.config.controls;
        this.controls.target.set(target.x, target.y, target.z);
        this.controls.update();

        console.log('✅ CameraManager: камера и контролы созданы');
        return this.camera;
    }

    _applyControlsConfig() {
        const cfg = this.config.controls;
        Object.assign(this.controls, {
            enableDamping: cfg.enableDamping,
            dampingFactor: cfg.dampingFactor,
            enableZoom: cfg.enableZoom,
            zoomSpeed: cfg.zoomSpeed,
            enablePan: cfg.enablePan,
            panSpeed: cfg.panSpeed,
        });
    }

    getCamera() { return this.camera; }
    getControls() { return this.controls; }
    updateControls() { this.controls?.update(); }

    onWindowResize(width, height) {
        if (this.camera) {
            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();
        }
    }
}