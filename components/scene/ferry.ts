import * as THREE from 'three';

/** Low-poly WSF-inspired ferry. Roughly 1.6 units long, faces +X. */
export function createFerry(): THREE.Group {
  const g = new THREE.Group();

  const hullMat = new THREE.MeshStandardMaterial({ color: '#f4f6f8', roughness: 0.65, metalness: 0.05 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#0c6cb5', roughness: 0.5 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#0a548a', roughness: 0.55 });
  const winMat  = new THREE.MeshStandardMaterial({ color: '#0b1220', roughness: 0.35, metalness: 0.4 });

  // hull
  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.16, 0.5), hullMat);
  hull.position.y = 0.0;
  g.add(hull);

  // pointed bow (front)
  const bow = new THREE.Mesh(new THREE.CylinderGeometry(0.0, 0.25, 0.4, 3), hullMat);
  bow.rotation.z = -Math.PI / 2;
  bow.rotation.y = Math.PI;
  bow.position.set(0.95, 0.0, 0);
  bow.scale.set(1, 1, 1.0);
  g.add(bow);

  // window stripe along the side
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 0.52), winMat);
  stripe.position.y = 0.10;
  g.add(stripe);

  // upper deck
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.18, 0.40), trimMat);
  cabin.position.y = 0.22;
  g.add(cabin);

  // wheelhouse
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.34), darkMat);
  top.position.set(0.2, 0.39, 0);
  g.add(top);

  // smokestack
  const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.22, 16), darkMat);
  stack.position.set(-0.25, 0.43, 0);
  g.add(stack);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 16), trimMat);
  cap.position.set(-0.25, 0.555, 0);
  g.add(cap);

  // soft shadow blob beneath
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, 24),
    new THREE.MeshBasicMaterial({ color: 0x05223a, transparent: true, opacity: 0.18 }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.09;
  g.add(shadow);

  g.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) o.castShadow = false;
  });
  return g;
}
