import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.module.js';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a0a);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#bg'),
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

// Lighting
const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(5, 5, 5);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(pointLight, ambientLight);

// Create a torus geometry (you can change this to any shape)
const geometry = new THREE.TorusGeometry(10, 3, 16, 100);
const material = new THREE.MeshStandardMaterial({ 
    color: 0x00d4ff,
    wireframe: true
});
const torus = new THREE.Mesh(geometry, material);
scene.add(torus);

// Add stars
function addStar() {
    const geometry = new THREE.SphereGeometry(0.26, 24, 24);
    const material = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const star = new THREE.Mesh(geometry, material);

    const [x, y, z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread(100));
    star.position.set(x, y, z);
    scene.add(star);
}

Array(400).fill().forEach(addStar);

// Add some floating geometric shapes
const shapes = [];
for (let i = 0; i < 20; i++) {
    const geometries = [
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.SphereGeometry(0.5, 32, 32),
        new THREE.ConeGeometry(0.5, 1, 32)
    ];
    
    const randomGeometry = geometries[Math.floor(Math.random() * geometries.length)];
    const shapeMaterial = new THREE.MeshStandardMaterial({
        color: Math.random() * 0xffffff,
        wireframe: Math.random() > 0.5
    });
    
    const shape = new THREE.Mesh(randomGeometry, shapeMaterial);
    
    shape.position.x = THREE.MathUtils.randFloatSpread(100);
    shape.position.y = THREE.MathUtils.randFloatSpread(100);
    shape.position.z = THREE.MathUtils.randFloatSpread(100);
    
    shape.rotation.x = Math.random() * Math.PI;
    shape.rotation.y = Math.random() * Math.PI;
    
    shapes.push(shape);
    scene.add(shape);
}

// Handle scroll animation
function moveCamera() {
    const t = document.body.getBoundingClientRect().top;
    
    // Rotate torus on scroll
    torus.rotation.x += 0.09;
    torus.rotation.y += 0.09;
    
    // Move camera on scroll
    camera.position.z = t * -0.01 + 30;
    camera.position.x = t * -0.0002;
    camera.rotation.y = t * -0.0002;
}

document.body.onscroll = moveCamera;
moveCamera();

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate the main torus
    torus.rotation.x += 0.05;
    torus.rotation.y += 0.015;
    torus.rotation.z += 0.05;

    // Animate floating shapes
    shapes.forEach(shape => {
        shape.rotation.x += 0.01;
        shape.rotation.y += 0.01;
    });

    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start animation
animate();

// Smooth scroll for navigation
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});