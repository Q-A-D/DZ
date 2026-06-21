import * as THREE from 'three';
import SceneManager from './SceneManager.js';
import CameraManager from './CameraManager.js';
import LightManager from './LightManager.js';
import sceneConfig from '../config/sceneConfig.js';
import cameraConfig from '../config/cameraConfig.js';
import lightConfig from '../config/lightConfig.js';

export default class Game {
    constructor() {
        this.container = document.getElementById('game-container');
        this.sceneManager = null;
        this.scene = null;
        this.cameraManager = null;
        this.camera = null;
        this.controls = null;
        this.renderer = null;
        this.lightManager = null;
        this.cubes = [];
        this.spheres = [];
        this.cylinders = [];
        this.onResize = this.onResize.bind(this);
    }

    init() {
        // 1. Сцена
        this.sceneManager = new SceneManager(sceneConfig);
        this.scene = this.sceneManager.create();

        // 2. Рендерер
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.container.appendChild(this.renderer.domElement);

        // 3. Камера и контролы
        this.cameraManager = new CameraManager(cameraConfig, this.renderer.domElement);
        this.camera = this.cameraManager.create(window.innerWidth / window.innerHeight);
        this.controls = this.cameraManager.getControls();

        // 4. Освещение
        this.lightManager = new LightManager(lightConfig);
        this.lightManager.create(this.scene);

        // 5. Примитивы (кубы, сферы, цилиндры)
        this._createPrimitives();

        // 6. Оси
        const axesHelper = new THREE.AxesHelper(8);
        this.scene.add(axesHelper);

        // 7. Обработчик resize
        window.addEventListener('resize', this.onResize);

        console.log('✅ Game полностью инициализирован');
    }

    _createPrimitives() {
        // Кубы (красный и синий) – по оси X
        const cubeMatRed = new THREE.MeshStandardMaterial({ color: 0xff3333, metalness: 0.3, roughness: 0.4 });
        const cubeRed = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), cubeMatRed);
        cubeRed.position.set(-3, 0.5, 0);
        cubeRed.castShadow = true;
        cubeRed.receiveShadow = true;
        this.scene.add(cubeRed);
        this.cubes.push(cubeRed);

        const cubeMatBlue = new THREE.MeshStandardMaterial({ color: 0x3366ff, metalness: 0.3, roughness: 0.4 });
        const cubeBlue = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), cubeMatBlue);
        cubeBlue.position.set(3, 0.5, 0);
        cubeBlue.castShadow = true;
        cubeBlue.receiveShadow = true;
        this.scene.add(cubeBlue);
        this.cubes.push(cubeBlue);

        // Сферы (жёлтая и зелёная) – по оси Y
        const sphereMatYellow = new THREE.MeshStandardMaterial({ color: 0xffdd44, metalness: 0.2, roughness: 0.3 });
        const sphereYellow = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), sphereMatYellow);
        sphereYellow.position.set(0, 2.5, -2.5);
        sphereYellow.castShadow = true;
        sphereYellow.receiveShadow = true;
        this.scene.add(sphereYellow);
        this.spheres.push(sphereYellow);

        const sphereMatGreen = new THREE.MeshStandardMaterial({ color: 0x44dd88, metalness: 0.2, roughness: 0.3 });
        const sphereGreen = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), sphereMatGreen);
        sphereGreen.position.set(0, -0.8, -2.5);
        sphereGreen.castShadow = true;
        sphereGreen.receiveShadow = true;
        this.scene.add(sphereGreen);
        this.spheres.push(sphereGreen);

        // Цилиндры (чёрный и белый) – по оси Z
        const cylMatBlack = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.7, roughness: 0.2 });
        const cylBlack = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.4, 32), cylMatBlack);
        cylBlack.position.set(2.5, 0.5, -3.5);
        cylBlack.castShadow = true;
        cylBlack.receiveShadow = true;
        this.scene.add(cylBlack);
        this.cylinders.push(cylBlack);

        const cylMatWhite = new THREE.MeshStandardMaterial({ color: 0xeeeeee, metalness: 0.5, roughness: 0.3 });
        const cylWhite = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.4, 32), cylMatWhite);
        cylWhite.position.set(-2.5, 0.5, -3.5);
        cylWhite.castShadow = true;
        cylWhite.receiveShadow = true;
        this.scene.add(cylWhite);
        this.cylinders.push(cylWhite);
    }

    start() {
        this._animate(0);
    }

    _animate(time) {
        requestAnimationFrame((t) => this._animate(t));
        const seconds = time / 1000;

        this.sceneManager.update(seconds);
        this.lightManager.update(seconds);

        // Вращение кубов вокруг оси X
        this.cubes.forEach((cube, i) => {
            cube.rotation.x += 0.01 * (i + 1);
        });

        // Вращение сфер вокруг оси Y
        this.spheres.forEach((sphere, i) => {
            sphere.rotation.y += 0.015 * (i + 1);
        });

        // Вращение цилиндров вокруг оси Z
        this.cylinders.forEach((cyl, i) => {
            cyl.rotation.z += 0.012 * (i + 1);
        });

        this.cameraManager.updateControls();
        this.renderer.render(this.scene, this.camera);
    }

    onResize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        this.cameraManager.onWindowResize(width, height);
        this.renderer.setSize(width, height);
    }
}