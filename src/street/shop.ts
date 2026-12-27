import * as THREE from "three";
import { clamp01, Kit, outBack, polygon, roundRect, Spring } from "./kit";
import { Letters } from "./letters";
import { makeProp, type PropId } from "./props";

export const time = { value: 0 };
const W = 5.4, H = 4.5, D = 3.4;
const SCREEN = { w: 3.36, h: 2.1, x: -0.72, y: 1.62 };

export interface ShopLook { facade: string; trim: string; awning: string; roof: "arch" | "flat" | "gable" | "barn"; roofColor?: string; prop: PropId }

const swaying = (color: string) => {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = time;
    s.vertexShader = ("attribute float sway;\nuniform float uTime;\n" + s.vertexShader).replace(
      "#include <begin_vertex>",
      "#include <begin_vertex>\ntransformed.z += sin(uTime * 2.1 + position.x * 2.3) * 0.055 * sway;\ntransformed.y += cos(uTime * 1.7 + position.x * 1.9) * 0.018 * sway;"
    );
  };
  return m;
};

/** Curved cloth with a scalloped edge. Built stripe by stripe so the colors stay crisp. */
const awningGeometry = (width: number, odd: boolean) => {
  const stripes = 11, cols = 8, rows = 14;
  const pos: number[] = [], sway: number[] = [], idx: number[] = [];
  const sw = width / stripes;
  for (let s = odd ? 1 : 0; s < stripes; s += 2) {
    const base = pos.length / 3;
    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const u = c / cols;
        const x = -width / 2 + (s + u) * sw;
        const flare = 1 + (r / rows) * 0.035;
        if (r <= 9) {
          const t = r / 9;
          pos.push(x * flare, -0.52 * Math.pow(t, 1.5), 1.05 * Math.sin((t * Math.PI) / 2.15));
          sway.push(t * 0.25);
        } else {
          const t = (r - 9) / 5;
          const drop = 0.12 + 0.2 * Math.sqrt(Math.max(0, 1 - (u * 2 - 1) ** 2));
          pos.push(x * flare, -0.52 - t * drop, 1.045 + t * 0.03);
          sway.push(0.25 + t * 0.75);
        }
      }
    }
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const a = base + r * (cols + 1) + c, b = a + cols + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("sway", new THREE.Float32BufferAttribute(sway, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
};
const stripesA = awningGeometry(W + 0.1, false);
const stripesB = awningGeometry(W + 0.1, true);

const screenGeometry = (() => {
  const g = new THREE.ShapeGeometry(roundRect(SCREEN.w, SCREEN.h, 0.16), 8);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / SCREEN.w + 0.5, p.getY(i) / SCREEN.h + 0.5);
  return g;
})();

const facadeGeometry = (roof: ShopLook["roof"]) => {
  const k = new Kit();
  k.box(W, H, D, "#fff", { p: [0, H / 2, -D / 2] }, 0.22);
  if (roof === "arch") {
    const s = new THREE.Shape();
    s.moveTo(-W / 2 + 0.06, 0);
    s.lineTo(W / 2 - 0.06, 0);
    s.lineTo(W / 2 - 0.06, 0.22);
    s.bezierCurveTo(W / 2 - 0.9, 0.3, 1.35, 1.12, 0, 1.12);
    s.bezierCurveTo(-1.35, 1.12, -W / 2 + 0.9, 0.3, -W / 2 + 0.06, 0.22);
    k.slab(s, 0.42, "#fff", { p: [0, H - 0.2, -0.5] });
  }
  if (roof === "gable") k.slab(polygon([[-W / 2 + 0.05, 0], [W / 2 - 0.05, 0], [0, 1.7]]), D - 0.3, "#fff", { p: [0, H - 0.16, -D + 0.1] });
  if (roof === "barn") k.slab(polygon([[-W / 2 + 0.05, 0], [W / 2 - 0.05, 0], [W / 2 - 0.75, 1.15], [0, 1.95], [-W / 2 + 0.75, 1.15]]), D - 0.3, "#fff", { p: [0, H - 0.16, -D + 0.1] });
  const g = k.geometry();
  g.deleteAttribute("color");
  return g;
};
const facades = new Map<string, THREE.BufferGeometry>();

const trimKit = (look: ShopLook) => {
  const k = new Kit(), t = look.trim, roof = look.roofColor ?? "#3b3a5c";
  k.box(W + 0.14, 0.42, D + 0.14, t, { p: [0, 0.24, -D / 2] }, 0.1);
  if (look.roof === "arch" || look.roof === "flat") k.box(W + 0.26, 0.2, D + 0.24, t, { p: [0, H - 0.05, -D / 2] }, 0.09);
  if (look.roof === "arch") k.ball(0.17, t, { p: [0, H + 1.08, -0.28] });
  if (look.roof === "flat") {
    k.box(W + 0.42, 0.24, D + 0.4, t, { p: [0, H + 0.16, -D / 2] }, 0.11);
    k.box(0.62, 1.1, 0.62, "#a9583f", { p: [1.75, H + 0.7, -2.4] }, 0.06).box(0.76, 0.16, 0.76, t, { p: [1.75, H + 1.25, -2.4] });
  }
  const plank = (x1: number, y1: number, x2: number, y2: number) => {
    const len = Math.hypot(x2 - x1, y2 - y1);
    k.box(len + 0.22, 0.2, D + 0.7, roof, { p: [(x1 + x2) / 2, H - 0.05 + (y1 + y2) / 2, -D / 2 + 0.08], r: [0, 0, Math.atan2(y2 - y1, x2 - x1)] }, 0.09);
  };
  if (look.roof === "gable") {
    plank(-W / 2 - 0.3, -0.18, 0, 1.72);
    plank(0, 1.72, W / 2 + 0.3, -0.18);
    k.add(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 30), t, { p: [0, H + 0.62, 0.02], r: [Math.PI / 2, 0, 0] });
    k.add(new THREE.CylinderGeometry(0.31, 0.31, 0.13, 30), "#bfe4f2", { p: [0, H + 0.62, 0.03], r: [Math.PI / 2, 0, 0] });
  }
  if (look.roof === "barn") {
    plank(-W / 2 - 0.22, -0.22, -W / 2 + 0.72, 1.18);
    plank(-W / 2 + 0.72, 1.18, 0, 1.98);
    plank(0, 1.98, W / 2 - 0.72, 1.18);
    plank(W / 2 - 0.72, 1.18, W / 2 + 0.22, -0.22);
    k.box(1.15, 0.95, 0.1, t, { p: [0, H + 0.62, 0] }).box(0.95, 0.75, 0.14, "#7d1f1c", { p: [0, H + 0.62, 0.01] });
    for (const a of [0.66, -0.66]) k.box(1.1, 0.1, 0.06, t, { p: [0, H + 0.62, 0.09], r: [0, 0, a] }, 0.02);
  }
  // Window frame, sill and a planter of flowers
  const frame = roundRect(SCREEN.w + 0.34, SCREEN.h + 0.34, 0.28);
  frame.holes.push(roundRect(SCREEN.w, SCREEN.h, 0.16));
  k.slab(frame, 0.12, t, { p: [SCREEN.x, SCREEN.y + 0.12, 0.0] }, 0.035);
  k.box(SCREEN.w + 0.5, 0.3, 0.42, "#8a5a3c", { p: [SCREEN.x, 0.47, 0.32] }, 0.1);
  for (let i = 0; i < 13; i++) {
    const x = SCREEN.x - SCREEN.w / 2 + 0.05 + (i / 12) * (SCREEN.w - 0.1);
    k.ball(0.16, i % 2 ? "#4f9a5b" : "#3f874d", { p: [x, 0.64, 0.32 + (i % 3) * 0.04], s: [1, 0.8, 1] });
    if (i % 2 === 0) k.ball(0.075, ["#ffd34d", "#ff7d7d", "#ffffff"][(i / 2) % 3], { p: [x + 0.03, 0.78, 0.4] });
  }
  // Front step
  k.box(1.35, 0.16, 0.7, "#e9e4da", { p: [1.86, 0.1, 0.36] }, 0.07);
  return k;
};

const doorKit = (look: ShopLook) => {
  const k = new Kit();
  const door = roundRect(1.02, 2.15, 0.3), glass = roundRect(0.66, 1.05, 0.24);
  k.slab(roundRect(1.24, 2.34, 0.38), 0.04, look.trim, { p: [0, 1.17, 0] }, 0.04);
  k.slab(door, 0.08, look.awning, { p: [0, 1.12, 0.03] }, 0.03);
  k.slab(glass, 0.03, "#bfe4f2", { p: [0, 1.5, 0.12] }, 0.02);
  k.ball(0.07, "#ffcf4a", { p: [-0.36, 0.95, 0.2] });
  return k;
};

/** One building. `build` runs 0 to 1 and drops each piece into place. */
export class Shop extends THREE.Group {
  sign = new Letters(W - 0.55, 0.9);
  screen: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  spin = new Spring(0, 0, 60, 11);
  build = 1;
  private pieces: { o: THREE.Object3D; from: number; y: number; drop: number }[] = [];
  private spinner = new THREE.Group();
  private facadeMat = new THREE.MeshStandardMaterial({ roughness: 0.82 });
  private cloth = swaying("#fff");
  private prop = new THREE.Group();
  private propPop = new Spring(1, 1, 170, 11);
  private door = new THREE.Group();
  private trim = new THREE.Group();
  private pending?: () => void;
  private facadeTo = new THREE.Color();
  private clothTo = new THREE.Color();

  constructor(private look: ShopLook, texture: THREE.Texture) {
    super();
    if (!facades.has(look.roof)) facades.set(look.roof, facadeGeometry(look.roof));
    const facade = new THREE.Mesh(facades.get(look.roof)!, this.facadeMat);
    facade.castShadow = facade.receiveShadow = true;
    this.facadeMat.color.set(look.facade);
    this.cloth.color.set(look.awning);
    this.facadeTo.set(look.facade);
    this.clothTo.set(look.awning);

    this.screen = new THREE.Mesh(screenGeometry, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
    this.screen.position.set(SCREEN.x, SCREEN.y + 0.12, 0.05);
    const awning = new THREE.Group();
    for (const [g, m] of [[stripesA, this.cloth], [stripesB, swaying("#fff8ee")]] as const) {
      const mesh = new THREE.Mesh(g, m);
      mesh.castShadow = mesh.receiveShadow = true;
      awning.add(mesh);
    }
    this.sign.position.set(0, 3.95, 0.05);
    this.fillLook();

    const add = (o: THREE.Object3D, from: number, y: number, drop: number) => {
      o.position.y = y;
      this.pieces.push({ o, from, y, drop });
      this.spinner.add(o);
    };
    const shell = new THREE.Group();
    shell.add(facade, this.trim);
    const front = new THREE.Group();
    front.add(this.screen);
    add(shell, 0, 0, -5.5);
    add(front, 0.2, 0, 2.4);
    add(this.door, 0.5, 0.16, 3);
    add(awning, 0.58, 3.42, 4);
    add(this.sign, 0.68, 3.95, 0);
    add(this.prop, 0.78, look.roof === "arch" ? H + 1.0 : look.roof === "flat" ? H + 0.3 : H + 1.65, 5);
    this.door.position.x = 1.86;
    this.door.position.z = 0.02;
    this.prop.position.z = look.roof === "arch" ? -0.3 : -1.2;
    if (look.roof === "flat") this.prop.position.x = -1.1;
    // Turn around the middle of the building, not its front wall.
    this.spinner.children.forEach((c) => (c.position.z += D / 2));
    this.spinner.position.z = -D / 2;
    this.add(this.spinner);
  }

  private fillLook() {
    this.trim.clear();
    this.trim.add(trimKit(this.look).mesh());
    this.door.clear();
    this.door.add(doorKit(this.look).mesh());
    this.prop.clear();
    if (this.look.roof === "arch" || this.look.roof === "flat") this.prop.add(makeProp(this.look.prop).mesh());
  }

  /** Spin the building once and come back around as a different kind of business. */
  restyle(look: Partial<ShopLook>, swap: () => void, instant = false) {
    this.look = { ...this.look, ...look };
    const apply = () => {
      this.fillLook();
      this.facadeTo.set(this.look.facade);
      this.clothTo.set(this.look.awning);
      swap();
      this.propPop.x = 0;
      this.propPop.v = 0;
    };
    if (instant) {
      apply();
      this.facadeMat.color.copy(this.facadeTo);
      this.cloth.color.copy(this.clothTo);
    } else {
      this.pending = apply;
      this.spin.x -= Math.PI * 2;
    }
  }

  step(dt: number, t: number, night: number) {
    const angle = this.spin.step(dt);
    if (this.pending && angle > -Math.PI) {
      this.pending();
      this.pending = undefined;
    }
    this.spinner.rotation.y = angle;
    this.facadeMat.color.lerp(this.facadeTo, 1 - Math.exp(-dt * 9));
    this.cloth.color.lerp(this.clothTo, 1 - Math.exp(-dt * 9));
    for (const { o, from, y, drop } of this.pieces) {
      const p = clamp01((this.build - from) / 0.24);
      o.visible = p > 0.001;
      const e = outBack(p);
      o.position.y = y + (1 - e) * drop;
      const s = drop < 0 ? 1 : 0.4 + 0.6 * e;
      o.scale.setScalar(s);
    }
    const pop = this.propPop.step(dt);
    this.prop.scale.multiplyScalar(Math.max(0.001, pop * 0.82));
    this.prop.rotation.y = Math.sin(t * 0.7 + this.position.x) * 0.45;
    this.prop.position.y += Math.sin(t * 1.4 + this.position.x) * 0.05;
    this.sign.material.emissiveIntensity = night * 0.85;
    this.sign.step(dt);
  }

  /** World-space center of the shop window. */
  windowCenter(out = new THREE.Vector3()) {
    return this.screen.getWorldPosition(out);
  }
}
export const SHOP = { W, H, D, SCREEN };
