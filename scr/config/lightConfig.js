export default {
    ambient: {
        color: 0x404060,
        intensity: 0.5,
    },
    main: {
        color: 0xffeedd,
        intensity: 1.8,
        position: { x: 5, y: 8, z: 6 },
        shadow: {
            enabled: true,
            mapSize: 1024,
            camera: {
                near: 0.5,
                far: 20,
                left: -10,
                right: 10,
                top: 10,
                bottom: -10,
            },
        },
    },
    fill: {
        color: 0x4488ff,
        intensity: 0.6,
        position: { x: -4, y: 2, z: -3 },
    },
    rim: {
        color: 0xffaa66,
        intensity: 0.4,
        position: { x: -2, y: 1, z: 7 },
    },
    back: {
        color: 0x66aaff,
        intensity: 0.3,
        position: { x: 0, y: 1, z: -6 },
    },
};