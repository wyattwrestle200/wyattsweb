import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type V3 = [number, number, number];
export interface Place { p?: V3; r?: V3; s?: V3 | number }

export const clay = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 });

/** Collects colored pieces and fuses them into one mesh, so a whole shop costs one draw call. */
export class Kit {
  private parts: THREE.BufferGeometry[] = [];

  add(geo: THREE.BufferGeometry, color: string, { p = [0, 0, 0], r = [0, 0, 0], s = 1 }: Place = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.applyMatrix4(
      new THREE.Matrix4().compose(
        new THREE.Vector3(...p),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),
        typeof s === "number" ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s)
      )
    );
    Object.keys(g.attributes).forEach((k) => k !== "position" && k !== "normal" && g.deleteAttribute(k));
    const c = new THREE.Color(color);
    const n = g.attributes.position.count;
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) c.toArray(colors, i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    g.clearGroups();
    this.parts.push(g);
    return this;
  }
  box(w: number, h: number, d: number, color: string, at?: Place, radius = 0.08) {
    return this.add(new RoundedBoxGeometry(w, h, d, 3, Math.min(radius, w / 2.01, h / 2.01, d / 2.01)), color, at);
  }
  ball(r: number, color: string, at?: Place) {
    return this.add(new THREE.SphereGeometry(r, 22, 16), color, at);
  }
  rod(r: number, h: number, color: string, at?: Place, r2 = r) {
    return this.add(new THREE.CylinderGeometry(r2, r, h, 20), color, at);
  }
  ring(r: number, tube: number, color: string, at?: Place, arc = Math.PI * 2) {
    return this.add(new THREE.TorusGeometry(r, tube, 14, 36, arc), color, at);
  }
  slab(shape: THREE.Shape, depth: number, color: string, at?: Place, bevel = 0.06) {
    return this.add(extrude(shape, depth, bevel), color, at);
  }
  geometry() {
    return mergeGeometries(this.parts)!;
  }
  mesh(material: THREE.Material = clay) {
    const m = new THREE.Mesh(this.geometry(), material);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}

export const extrude = (shape: THREE.Shape, depth: number, bevel = 0.06) =>
  new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 20 });

export const roundRect = (w: number, h: number, r: number, x = -w / 2, y = -h / 2) => {
  const s = new THREE.Shape();
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return s;
};

export const polygon = (points: [number, number][]) => {
  const s = new THREE.Shape();
  points.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
};

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const outBack = (x: number) => {
  const t = clamp01(x) - 1;
  return 1 + 2.4 * t * t * t + 1.4 * t * t;
};

/** A little damped spring, for anything that should bounce into place. */
export class Spring {
  v = 0;
  constructor(public x: number, public to = x, private k = 190, private d = 17) {}
  step(dt: number) {
    const n = Math.max(1, Math.ceil(dt / 0.012));
    for (let i = 0; i < n; i++) {
      this.v += ((this.to - this.x) * this.k - this.v * this.d) * (dt / n);
      this.x += this.v * (dt / n);
    }
    return this.x;
  }
}
