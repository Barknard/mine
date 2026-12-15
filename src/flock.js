// All the gulls on a beach drawn together. Each gull keeps its own jointed skeleton of empty groups (gullModel(true)),
// which gulls.js poses as before; once a frame the flock copies every part's place into one instanced mesh per part.
// Six gulls cost the same handful of draw calls as one (about 17 in all, was 24 per gull plus 24 more for shadows).
import * as THREE from 'three';
import { PartBuilder, outlineMaterial, bakedToon } from './toon.js';
import { gullModel, mats } from './models.js';

const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

const flocks = new WeakMap();
export function flockOf(scene) {
  if (!flocks.has(scene)) flocks.set(scene, new Flock(scene));
  return flocks.get(scene);
}

export class Flock {
  constructor(scene, cap = 8) {
    this.scene = scene;
    this.cap = cap;
    this.members = [];
    this.kinds = [];          // one entry per part of the gull skeleton: the meshes that draw that part for every gull
    const proto = gullModel(true);
    proto.root.traverse((g) => {
      if (!g.userData.part) return;
      const { fn, thick } = g.userData.part;
      const pb = new PartBuilder();
      fn(pb, mats());
      const tmp = pb.build(new THREE.Group(), { thickness: thick, shadows: false });
      const meshes = [];
      for (const src of tmp.children) {
        const im = new THREE.InstancedMesh(src.geometry, src.material, cap);
        im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        im.frustumCulled = false;            // the gulls go everywhere; the whole flock is always on screen anyway
        im.renderOrder = src.renderOrder;
        im.receiveShadow = src.material === bakedToon(src.material.side);
        im.count = 0;
        scene.add(im);
        meshes.push(im);
      }
      this.kinds.push(meshes);
    });
  }

  // the parts of one gull, in the same order as this.kinds
  add(m) {
    const parts = [];
    m.root.traverse((g) => { if (g.userData.part) parts.push(g); });
    this.members.push({ m, parts });
  }

  remove(m) { this.members = this.members.filter((e) => e.m !== m); }

  // copy each live gull's pose into the instances (called just before drawing)
  sync() {
    const live = [];
    for (const e of this.members) if (onStage(e.m.root, this.scene)) live.push(e);
    if (live.length > this.cap) this.grow(live.length);
    for (const e of live) e.m.root.updateMatrixWorld(true);
    for (let k = 0; k < this.kinds.length; k++) {
      const meshes = this.kinds[k];
      for (let i = 0; i < live.length; i++) {
        const p = live[i].parts[k];
        const mat = shown(p, live[i].m.root) ? p.matrixWorld : ZERO;
        for (const im of meshes) im.setMatrixAt(i, mat);
      }
      for (const im of meshes) { im.count = live.length; im.instanceMatrix.needsUpdate = true; }
    }
  }

  grow(n) {
    this.cap = Math.max(n, this.cap * 2);
    for (const meshes of this.kinds) for (let j = 0; j < meshes.length; j++) {
      const old = meshes[j];
      const im = new THREE.InstancedMesh(old.geometry, old.material, this.cap);
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      im.frustumCulled = false; im.renderOrder = old.renderOrder; im.receiveShadow = old.receiveShadow;
      this.scene.remove(old); old.dispose(); this.scene.add(im);
      meshes[j] = im;
    }
  }
}

function onStage(o, scene) {
  while (o) { if (!o.visible) return false; if (o === scene) return true; o = o.parent; }
  return false;
}
function shown(p, root) {
  for (let o = p; o && o !== root; o = o.parent) if (!o.visible) return false;
  return true;
}
