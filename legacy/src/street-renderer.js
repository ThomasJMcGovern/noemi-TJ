import * as THREE from 'three';
import { streets, depthAt, streetAt, anchors, nearestStop } from './walk-route.js';

export function createStreetRenderer(container, onError) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, .1, 150);
  const tan = Math.tan(25 * Math.PI / 180);
  const geometry = new THREE.PlaneGeometry(1, 1, 110, 75);
  const pos = geometry.attributes.position, uv = geometry.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i), v = 1 - uv.getY(i), d = depthAt(u, v);
    pos.setXYZ(i, (u - .5) * 2 * d * tan * 1.5, (.5 - v) * 2 * d * tan, -d);
  }
  geometry.computeBoundingSphere();
  const loader = new THREE.TextureLoader();
  const meshes = streets.map((street, i) => {
    const material = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthTest: false, depthWrite: false, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geometry, material); mesh.renderOrder = i; mesh.visible = false; mesh.userData.ready = false;
    loader.load(street.src, texture => { texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy()); material.map = texture; material.needsUpdate = true; mesh.userData.ready = true; }, undefined, () => onError(i));
    scene.add(mesh); return mesh;
  });
  let w = innerWidth, h = innerHeight;
  function resize() { w = innerWidth; h = innerHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  resize(); window.addEventListener('resize', resize);
  let focus = .5;
  const vector = new THREE.Vector3();
  function draw(progress, look, still, dt) {
    const state = streetAt(progress);
    const desired = w / h < 1 ? anchors[nearestStop(progress)][0] : .5;
    focus += (desired - focus) * Math.min(1, dt * 2);
    // Off-axis framing preserves the photo's perspective while following the current landmark on narrow screens.
    camera.setViewOffset(Math.max(w, h * 1.5), h, (Math.max(w, h * 1.5) - w) * focus, 0, w, h);
    meshes.forEach((mesh, i) => {
      mesh.visible = mesh.userData.ready && (i === state.index || (i === state.index + 1 && state.blend > 0));
      mesh.material.opacity = i === state.index ? 1 : state.blend;
      const local = i === state.index ? state.local : 0;
      mesh.position.z = still ? 0 : local * 3.4;
      mesh.position.x = still ? 0 : look.x * .15;
      mesh.position.y = still ? 0 : look.y * .08;
      mesh.updateMatrixWorld();
    });
    renderer.render(scene, camera);
    return state;
  }
  function project(u, v, progress) {
    const { index } = streetAt(progress), mesh = meshes[index], d = depthAt(u, v);
    vector.set((u - .5) * 2 * d * tan * 1.5, (.5 - v) * 2 * d * tan, -d).applyMatrix4(mesh.matrixWorld).project(camera);
    return { x: (vector.x + 1) * w / 2, y: (1 - vector.y) * h / 2 };
  }
  renderer.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); container.hidden = true; onError(-1); });
  return { draw, project };
}
