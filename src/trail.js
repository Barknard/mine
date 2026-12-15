// The way the kid is about to walk, shown for a moment after each tap as a line of little dots on the sand. Dots on
// slow ground are drawn in its color (brown in mud, blue in water, pale on soft sand) and dots on a boardwalk are bright,
// so a child can see at a glance when a tap is heading straight through the mud. Dots the kid has passed go away.
import * as THREE from 'three';

const MAX = 64, GAP = 0.3;
const COLORS = { sand: 0xfff6d0, wood: 0xffe36b, soft: 0xf3d79a, water: 0x2f86c8, mud: 0x5a3a1e };

export class Trail {
  constructor(scene, world) {
    this.world = world;
    const geo = new THREE.CircleGeometry(0.06, 10).rotateX(-Math.PI / 2);
    this.mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
    this.mesh = new THREE.InstancedMesh(geo, this.mat, MAX);
    this.mesh.count = 0;
    this.mesh.renderOrder = 3;
    this.mesh.frustumCulled = false;
    for (let k = 0; k < MAX; k++) this.mesh.setColorAt(k, new THREE.Color(COLORS.sand));
    scene.add(this.mesh);
    this.dist = new Float32Array(MAX);   // how far along the walk each dot sits
    this.total = 0; this.t = 9;
    this.m4 = new THREE.Matrix4(); this.c = new THREE.Color();
  }

  // show the walk from (sx, sz) along pts
  show(sx, sz, pts) {
    const w = this.world;
    let n = 0, acc = 0, x = sx, z = sz, next = GAP * 0.8;
    for (const p of pts) {
      const dx = p[0] - x, dz = p[1] - z, d = Math.hypot(dx, dz);
      while (next <= acc + d && n < MAX) {
        const f = (next - acc) / d, px = x + dx * f, pz = z + dz * f;
        const big = w.speedAt(px, pz) < 0.9 ? 1.35 : 1;
        this.m4.makeScale(big, 1, big).setPosition(px, Math.max(w.groundAt(px, pz), 0) + 0.035, pz);
        this.mesh.setMatrixAt(n, this.m4);
        this.mesh.setColorAt(n, this.c.setHex(COLORS[w.groundKind(px, pz)] || COLORS.sand));
        this.dist[n++] = next;
        next += GAP;
      }
      acc += d; x = p[0]; z = p[1];
    }
    this.mesh.count = n;
    this.total = acc;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    this.t = 0;
  }
  hide() { this.mesh.count = 0; this.t = 9; }

  // left: how far the kid still has to go (dots further back than that are gone)
  update(dt, left, moving) {
    if (!this.mesh.count) return;
    this.t += dt;
    const done = this.total - left;
    let first = 0;
    while (first < this.mesh.count && this.dist[first] < done + 0.15) first++;
    if (first && moving) {
      // drop the passed dots off the front
      const n = this.mesh.count - first;
      for (let k = 0; k < n; k++) {
        this.mesh.getMatrixAt(k + first, this.m4); this.mesh.setMatrixAt(k, this.m4);
        this.mesh.getColorAt(k + first, this.c); this.mesh.setColorAt(k, this.c);
        this.dist[k] = this.dist[k + first];
      }
      this.mesh.count = n;
      this.mesh.instanceMatrix.needsUpdate = true;
      if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    }
    // bright at first, then soft while the walk goes on, and gone a moment after the kid stops
    const a = this.t < 0.25 ? this.t / 0.25 * 0.9 : Math.max(0.55, 0.9 - (this.t - 0.25) * 0.3);
    this.mat.opacity = moving ? a : Math.max(0, this.mat.opacity - dt * 2.5);
    if (!moving && this.mat.opacity <= 0) this.hide();
  }
}
