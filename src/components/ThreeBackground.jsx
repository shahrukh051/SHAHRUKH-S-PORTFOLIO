import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Full-viewport Three.js WebGL background with wireframe torus, starfield,
 * floating geometric shapes, scroll-linked camera motion, and pointer parallax.
 */
export default function ThreeBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true
      });
    } catch {
      return undefined;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x151515);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.setZ(30);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const pointLight = new THREE.PointLight(0xebe0c9, 1.3, 0, 0);
    pointLight.position.set(12, 10, 18);

    const accentLight = new THREE.PointLight(0x3ba6b8, 0.95, 0, 0);
    accentLight.position.set(-14, -8, 12);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(pointLight, accentLight, ambientLight);

    const torusGeometry = new THREE.TorusGeometry(13, 3.2, 16, 96);
    const torusMaterial = new THREE.MeshStandardMaterial({
      color: 0x3ba6b8,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.z = -5;
    scene.add(torus);

    const starCount = 450;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
      starPositions[i] = THREE.MathUtils.randFloatSpread(110);
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({
      color: 0xefe4ce,
      size: 0.22,
      transparent: true,
      opacity: 0.75
    });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    const baseGeometries = [
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.SphereGeometry(0.55, 20, 20),
      new THREE.ConeGeometry(0.55, 1.1, 20)
    ];

    const shapeMaterials = [];
    const shapes = [];
    for (let i = 0; i < 20; i++) {
      const geometry = baseGeometries[i % baseGeometries.length];
      const material = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x00d4ff : 0xefe4ce,
        wireframe: Math.random() > 0.4,
        transparent: true,
        opacity: 0.5
      });
      shapeMaterials.push(material);

      const shape = new THREE.Mesh(geometry, material);
      shape.position.set(
        THREE.MathUtils.randFloatSpread(95),
        THREE.MathUtils.randFloatSpread(95),
        THREE.MathUtils.randFloatSpread(95)
      );
      shape.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);

      shapes.push(shape);
      scene.add(shape);
    }

    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (event) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let scrollRotationTarget = 0;
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      camera.position.z = 30 + scrollY * 0.01;
      camera.position.x = scrollY * 0.0005;
      camera.rotation.y = scrollY * 0.0002;
      scrollRotationTarget = scrollY * 0.003;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(animate);
      }

      const delta = Math.min(clock.getDelta(), 0.1);

      if (!prefersReducedMotion) {
        torus.rotation.x += 0.32 * delta;
        torus.rotation.y += 0.18 * delta;
        torus.rotation.z += 0.24 * delta;

        for (const shape of shapes) {
          shape.rotation.x += 0.35 * delta;
          shape.rotation.y += 0.35 * delta;
        }
      }

      torus.position.x += (pointerX * 1.8 - torus.position.x) * 0.05;
      torus.position.y += (-pointerY * 1.2 - torus.position.y) * 0.05;
      stars.rotation.y = scrollRotationTarget * 0.25;

      renderer.render(scene, camera);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', handleResize);

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      torusGeometry.dispose();
      torusMaterial.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      for (const geo of baseGeometries) geo.dispose();
      for (const mat of shapeMaterials) mat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} id="bg" aria-hidden="true" />;
}

