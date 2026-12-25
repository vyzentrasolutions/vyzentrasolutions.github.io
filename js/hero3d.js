(function () {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.THREE) return;

  const THREE = window.THREE;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(0, 0.2, 8.2);

  const group = new THREE.Group();
  scene.add(group);

  const teal = new THREE.Color("#1fd4c8");
  const navy = new THREE.Color("#2a6fd6");

  const particleCount = window.innerWidth < 700 ? 280 : 620;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }
  const particles = new THREE.Points(
    new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(positions, 3)),
    new THREE.PointsMaterial({ color: 0x9ad7ff, size: 0.028, transparent: true, opacity: 0.7 })
  );
  scene.add(particles);

  function ring(radius, color, x, y, z, rx) {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.018, 12, 120),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 })
    );
    mesh.position.set(x, y, z);
    mesh.rotation.x = rx;
    group.add(mesh);
    return mesh;
  }

  const rings = [
    ring(2.4, teal, 2.1, 0.2, -1.2, 1.1),
    ring(1.7, navy, 2.4, -0.3, -0.6, 0.6),
    ring(3.1, teal, -2.6, 0.8, -2.2, 1.4)
  ];

  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.55, 0.16, 140, 16),
    new THREE.MeshStandardMaterial({
      color: 0x1fd4c8,
      metalness: 0.45,
      roughness: 0.25,
      emissive: 0x083834,
      transparent: true,
      opacity: 0.9
    })
  );
  knot.position.set(-2.8, -1.3, 0.2);
  group.add(knot);

  const ico = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.42, 0),
    new THREE.MeshStandardMaterial({ color: 0x2a6fd6, metalness: 0.3, roughness: 0.35, wireframe: true })
  );
  ico.position.set(3.1, 1.5, 0.4);
  group.add(ico);

  scene.add(new THREE.AmbientLight(0x88aacc, 0.7));
  const key = new THREE.PointLight(0x1fd4c8, 18, 20);
  key.position.set(3, 2, 4);
  scene.add(key);
  const fill = new THREE.PointLight(0x2a6fd6, 12, 20);
  fill.position.set(-4, -1, 3);
  scene.add(fill);

  const pointer = { x: 0, y: 0 };
  window.addEventListener("pointermove", (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  });

  function resize() {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  const clock = new THREE.Clock();
  function tick() {
    const t = clock.getElapsedTime();
    particles.rotation.y = t * 0.03;
    rings.forEach((mesh, i) => {
      mesh.rotation.z = t * (0.12 + i * 0.04);
      mesh.rotation.y = t * 0.08;
    });
    knot.rotation.x = t * 0.35;
    knot.rotation.y = t * 0.22;
    ico.rotation.x = t * 0.4;
    ico.rotation.y = t * 0.28;
    group.rotation.y += ((pointer.x * 0.18) - group.rotation.y) * 0.04;
    group.rotation.x += ((-pointer.y * 0.1) - group.rotation.x) * 0.04;
    camera.position.x += ((pointer.x * 0.35) - camera.position.x) * 0.04;
    camera.position.y += ((-pointer.y * 0.2) - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  tick();
})();
