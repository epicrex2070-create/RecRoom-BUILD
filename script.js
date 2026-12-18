
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x83b6d8);
scene.fog = new THREE.Fog(0x83b6d8, 35, 100);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    200
);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

document.getElementById('game').appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x777788, 2));

const sunlight = new THREE.DirectionalLight(0xffffff, 2);
sunlight.position.set(-8, 15, 8);
sunlight.castShadow = true;
scene.add(sunlight);

// MATERIALS

function material(color, roughness = 0.85) {
    return new THREE.MeshStandardMaterial({
        color,
        roughness,
        flatShading: true
    });
}

const floorMat = material(0xaaa9a0);
const wallMat = material(0xe9e7df);
const blueMat = material(0x4a8fbd);
const woodMat = material(0x986c49);
const whiteMat = material(0xffffff);
const darkMat = material(0x42454a);
const glassMat = new THREE.MeshStandardMaterial({
    color: 0x82c8e9,
    roughness: 0.25,
    metalness: 0.1
});

// BUILDING HELPERS

const colliders = [];

function box(name, x, y, z, w, h, d, mat, solid = true) {
    const geometry = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geometry, mat);

    mesh.name = name;
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    scene.add(mesh);

    if (solid) {
        colliders.push({
            x: x,
            z: z,
            w: w,
            d: d,
            bottom: y - h / 2,
            top: y + h / 2
        });
    }

    return mesh;
}

// DORM FLOOR

box('Dorm Floor', 0, -0.15, 0, 14, 0.3, 14, floorMat, false);

// ROOM DIMENSIONS
// Room interior is approximately 12 x 12 units.

const H = 5.5;
const T = 0.35;

// BACK WALL

box('Back Wall', 0, H / 2, -6.15, 12.5, H, T, wallMat);

// LEFT WALL

box('Left Wall', -6.15, H / 2, 0, T, H, 12.5, wallMat);

// RIGHT WALL

box('Right Wall', 6.15, H / 2, 0, T, H, 12.5, wallMat);

// FRONT WALL WITH DOOR OPENING

box('Front Left', -4.4, H / 2, 6.15, 3.5, H, T, wallMat);
box('Front Right', 4.4, H / 2, 6.15, 3.5, H, T, wallMat);
box('Front Above Door', 0, 4.8, 6.15, 5.3, 1.4, T, wallMat);

// CEILING

box('Ceiling', 0, 5.65, 0, 12.5, 0.3, 12.5, whiteMat, false);

// WINDOWS

box('Window Frame', -6.0, 2.8, -1.0, 0.1, 2.5, 3.2, whiteMat, false);
box('Window Glass', -5.94, 2.8, -1.0, 0.04, 2.2, 2.9, glassMat, false);

box('Window Frame 2', 1.8, 2.8, -6.0, 3.0, 2.5, 0.1, whiteMat, false);
box('Window Glass 2', 1.8, 2.8, -5.94, 2.7, 2.2, 0.04, glassMat, false);

// DOOR

box('Door', 0, 2.1, 6.1, 2.4, 4.2, 0.12, woodMat, false);
box('Door Handle', 0.85, 2.1, 5.98, 0.12, 0.12, 0.08, darkMat, false);

// BEDROOM FURNITURE

// BED FRAME

box('Bed Base', -3.7, 0.45, -3.5, 2.8, 0.55, 4.0, woodMat);
box('Mattress', -3.7, 0.82, -3.5, 2.65, 0.3, 3.85, whiteMat);
box('Pillow', -3.7, 1.03, -5.0, 1.3, 0.22, 0.8, whiteMat);

// BED HEADBOARD

box('Headboard', -3.7, 1.4, -5.5, 2.9, 1.3, 0.18, woodMat);

// BEDROOM TABLE

box('Nightstand', -1.5, 0.65, -4.8, 1.0, 1.2, 0.9, woodMat);

// TABLE

box('Tabletop', 3.6, 1.4, -3.5, 2.3, 0.2, 1.5, woodMat);

box('Table Leg 1', 2.65, 0.7, -4.05, 0.15, 1.4, 0.15, woodMat);
box('Table Leg 2', 4.55, 0.7, -4.05, 0.15, 1.4, 0.15, woodMat);
box('Table Leg 3', 2.65, 0.7, -2.95, 0.15, 1.4, 0.15, woodMat);
box('Table Leg 4', 4.55, 0.7, -2.95, 0.15, 1.4, 0.15, woodMat);

// CHAIR

box('Chair Seat', 3.6, 0.7, -1.8, 1.2, 0.2, 1.2, blueMat);
box('Chair Back', 3.6, 1.4, -1.25, 1.2, 1.3, 0.2, blueMat);

// WALL DECORATION

box('Wall Decoration', 2.5, 3.4, -5.94, 1.6, 1.3, 0.08, blueMat, false);
box('Picture Center', 2.5, 3.4, -5.88, 0.8, 0.7, 0.05, whiteMat, false);

// LIGHT FIXTURE

box('Ceiling Light', 0, 5.35, 0, 2.2, 0.12, 1.0, whiteMat, false);

const roomLight = new THREE.PointLight(0xfff2d9, 30, 18);
roomLight.position.set(0, 4.8, 0);
scene.add(roomLight);

// PLAYER

const player = {
    position: new THREE.Vector3(0, 1.7, 3),
    velocity: new THREE.Vector3(),
    yaw: 0,
    pitch: 0,
    grounded: false
};

camera.position.copy(player.position);

// INPUT

const keys = {};

document.addEventListener('keydown', e => {
    keys[e.code] = true;

    if (e.code === 'Space') {
        e.preventDefault();
    }
});

document.addEventListener('keyup', e => {
    keys[e.code] = false;
});

// MOUSE LOOK

renderer.domElement.addEventListener('click', () => {
    renderer.domElement.requestPointerLock();
});

document.addEventListener('mousemove', e => {
    if (document.pointerLockElement !== renderer.domElement) return;

    player.yaw -= e.movementX * 0.002;
    player.pitch -= e.movementY * 0.002;

    player.pitch = THREE.MathUtils.clamp(
        player.pitch,
        -Math.PI / 2 + 0.01,
        Math.PI / 2 - 0.01
    );
});

// COLLISION

const PLAYER_RADIUS = 0.35;
const PLAYER_HEIGHT = 1.7;

function collides(x, z, feetY) {
    for (const c of colliders) {
        const overlapX =
            Math.abs(x - c.x) < c.w / 2 + PLAYER_RADIUS;

        const overlapZ =
            Math.abs(z - c.z) < c.d / 2 + PLAYER_RADIUS;

        const overlapY =
            feetY < c.top && feetY + PLAYER_HEIGHT > c.bottom;

        if (overlapX && overlapZ && overlapY) {
            return true;
        }
    }

    return false;
}

// MOVEMENT

const clock = new THREE.Clock();

const ACCELERATION = 24;
const NORMAL_SPEED = 5.2;
const SPRINT_SPEED = 7.5;
const FRICTION = 12;
const GRAVITY = 20;
const JUMP_POWER = 7;

function updatePlayer(dt) {
    const forward = new THREE.Vector3(
        -Math.sin(player.yaw),
        0,
        -Math.cos(player.yaw)
    );

    const right = new THREE.Vector3(
        Math.cos(player.yaw),
        0,
        -Math.sin(player.yaw)
    );

    const direction = new THREE.Vector3();

    if (keys['KeyW']) direction.add(forward);
    if (keys['KeyS']) direction.sub(forward);
    if (keys['KeyD']) direction.add(right);
    if (keys['KeyA']) direction.sub(right);

    if (direction.lengthSq() > 0) {
        direction.normalize();

        const sprinting = keys['ShiftLeft'] || keys['ShiftRight'];
        const speed = sprinting ? SPRINT_SPEED : NORMAL_SPEED;

        player.velocity.x += direction.x * ACCELERATION * dt;
        player.velocity.z += direction.z * ACCELERATION * dt;

        const horizontalSpeed = Math.hypot(
            player.velocity.x,
            player.velocity.z
        );

        if (horizontalSpeed > speed) {
            player.velocity.x *= speed / horizontalSpeed;
            player.velocity.z *= speed / horizontalSpeed;
        }
    } else {
        const friction = Math.max(0, 1 - FRICTION * dt);

        player.velocity.x *= friction;
        player.velocity.z *= friction;
    }

    if (keys['Space'] && player.grounded) {
        player.velocity.y = JUMP_POWER;
        player.grounded = false;
    }

    player.velocity.y -= GRAVITY * dt;

    // Horizontal movement and wall collision

    let nextX = player.position.x + player.velocity.x * dt;

    if (!collides(nextX, player.position.z, player.position.y - PLAYER_HEIGHT)) {
        player.position.x = nextX;
    } else {
        player.velocity.x = 0;
    }

    let nextZ = player.position.z + player.velocity.z * dt;

    if (!collides(player.position.x, nextZ, player.position.y - PLAYER_HEIGHT)) {
        player.position.z = nextZ;
    } else {
        player.velocity.z = 0;
    }

    // Vertical movement

    player.position.y += player.velocity.y * dt;

    if (player.position.y <= PLAYER_HEIGHT) {
        player.position.y = PLAYER_HEIGHT;
        player.velocity.y = 0;
        player.grounded = true;
    }

    camera.position.copy(player.position);

    camera.rotation.order = 'YXZ';
    camera.rotation.y = player.yaw;
    camera.rotation.x = player.pitch;
}

// RESIZE

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
});

// GAME LOOP

document.getElementById('loading').classList.add('hidden');

function animate() {
    requestAnimationFrame(animate);

    const dt = Math.min(clock.getDelta(), 0.05);

    updatePlayer(dt);

    renderer.render(scene, camera);
}

animate();
