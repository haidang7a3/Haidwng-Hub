import * as THREE from "https://unpkg.com/three@0.163.0/build/three.module.js";

const canvas = document.querySelector("#bg");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(28);

const torusGeometry = new THREE.TorusKnotGeometry(8, 2.3, 150, 18);
const torusMaterial = new THREE.MeshStandardMaterial({
  color: 0x7c3aed,
  metalness: 0.85,
  roughness: 0.2,
  emissive: 0x2a0f68,
});
const torus = new THREE.Mesh(torusGeometry, torusMaterial);
scene.add(torus);

const ambient = new THREE.AmbientLight(0xffffff, 0.42);
scene.add(ambient);

const pointLight = new THREE.PointLight(0x80d8ff, 90, 500, 2);
pointLight.position.set(15, 12, 20);
scene.add(pointLight);

const stars = [];
for (let i = 0; i < 300; i += 1) {
  const geo = new THREE.SphereGeometry(0.1, 6, 6);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const star = new THREE.Mesh(geo, mat);
  star.position.set(
    (Math.random() - 0.5) * 220,
    (Math.random() - 0.5) * 220,
    (Math.random() - 0.5) * 220
  );
  stars.push(star);
  scene.add(star);
}

const mouse = { x: 0, y: 0 };
window.addEventListener("mousemove", (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
});

function animate() {
  requestAnimationFrame(animate);

  torus.rotation.x += 0.004;
  torus.rotation.y += 0.006;

  torus.position.x += (mouse.x * 3 - torus.position.x) * 0.02;
  torus.position.y += (mouse.y * 2 - torus.position.y) * 0.02;

  stars.forEach((star, i) => {
    star.position.z += Math.sin(Date.now() * 0.00015 + i) * 0.003;
  });

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
