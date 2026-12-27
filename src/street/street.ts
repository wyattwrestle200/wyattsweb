import * as THREE from "three";
import type { Trade } from "@/site/content";
import { clamp01, Kit, mix, smooth } from "./kit";
import { carKit, treeKit } from "./props";
import { paintSketch, SKETCH } from "./sketch";
import { SHOP, Shop, time, type ShopLook } from "./shop";

const tradeLooks: Record<Trade["id"], ShopLook> = {
  restaurant: { facade: "#1f6468", trim: "#fff1da", awning: "#e2382f", roof: "arch", prop: "pizza" },
  bakery: { facade: "#a93e68", trim: "#fff1e6", awning: "#ff9ec2", roof: "arch", prop: "donut" },
  contractor: { facade: "#34467a", trim: "#fff1da", awning: "#f58b1f", roof: "arch", prop: "hardhat" },
  landscaper: { facade: "#2f7a4b", trim: "#fff6dc", awning: "#ffc540", roof: "arch", prop: "tree" },
  auto: { facade: "#c43a2c", trim: "#fff1da", awning: "#3c93dd", roof: "arch", prop: "car" },
  salon: { facade: "#7350a0", trim: "#fff1f2", awning: "#ffa9c6", roof: "arch", prop: "scissors" },
};

export interface SampleShopInfo { slug: string; sign: string; image: string }
const sampleLooks: Record<string, ShopLook> = {
  "old-stone-deli": { facade: "#9c3a2c", trim: "#fff1da", awning: "#ffc540", roof: "flat", prop: "sandwich" },
  "ridgeline-tree": { facade: "#3d6f4c", trim: "#f3ead2", awning: "#9ad63f", roof: "gable", roofColor: "#6b4632", prop: "tree" },
  "bramble-pet-spa": { facade: "#e06b42", trim: "#fff4e8", awning: "#45b8a9", roof: "arch", prop: "bone" },
  "hollow-pine-stables": { facade: "#a83029", trim: "#fff6ea", awning: "#33527a", roof: "barn", roofColor: "#4a4560", prop: "horseshoe" },
};
const GAP = 9.5;
const LOT_X = GAP * 5 + 1;

interface Shot { x: number; y: number; z: number; yaw: number; pitch: number; w: number; h: number; sx: number; sy: number; useW: number }
const keys = ["x", "y", "z", "yaw", "pitch", "w", "h", "sx", "sy", "useW"] as const;

// How the light changes from the top of the page to the bottom.
const hours = [
  { at: 0, top: "#5fb3ea", low: "#dff3fb", sun: "#fff1d6", power: 3.1, fill: 1.55, ground: "#b7cfa0", night: 0 },
  { at: 3, top: "#7fb7e2", low: "#ffe2b8", sun: "#ffdca6", power: 3.0, fill: 1.4, ground: "#c4bd8d", night: 0 },
  { at: 5, top: "#6f78bd", low: "#ffb38a", sun: "#ffac78", power: 2.5, fill: 1.25, ground: "#a08a94", night: 0.35 },
  { at: 7, top: "#2b2f6e", low: "#e0768a", sun: "#ff8f86", power: 1.3, fill: 1.0, ground: "#5d5480", night: 0.8 },
  { at: 8, top: "#0f1440", low: "#4b4596", sun: "#8f9bff", power: 0.9, fill: 0.85, ground: "#3c3a72", night: 1 },
].map((h) => ({ ...h, top: new THREE.Color(h.top), low: new THREE.Color(h.low), sun: new THREE.Color(h.sun), ground: new THREE.Color(h.ground) }));

export class Street {
  /** Set by the page: how far along the street the reader has scrolled, 0 to 8. */
  progress = () => 0;
  visible = () => true;
  /** Pixels scrolled past the last stop, so the scene can slide away with the text. */
  past = () => 0;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(30, 1, 0.1, 140);
  private sun = new THREE.DirectionalLight("#fff", 3);
  private fill = new THREE.HemisphereLight("#fff", "#b7cfa0", 1.5);
  private lampLight = new THREE.PointLight("#ffc987", 0, 13, 1.6);
  private sky: THREE.ShaderMaterial;
  private hero: Shop;
  private lot: Shop;
  private samples: Record<string, Shop> = {};
  private all: Shop[] = [];
  private globes = new THREE.MeshStandardMaterial({ color: "#fff6df", emissive: "#ffd48a", emissiveIntensity: 0 });
  private panes = new THREE.MeshStandardMaterial({ color: "#a9d5e8", emissive: "#ffce7a", emissiveIntensity: 0, roughness: 0.3 });
  private halos: THREE.SpriteMaterial;
  private plan = new THREE.Group();
  private train = new THREE.Group();
  private car: THREE.Mesh;
  private clouds = new THREE.Group();
  private stars: THREE.Points;
  private p = 0;
  private intro = 0;
  private raf = 0;
  private last = 0;
  private running = false;
  private pointer = new THREE.Vector2();
  private look = new THREE.Vector2();
  private flight: { shop: Shop; t: number; dir: 1 | -1; done?: () => void } | null = null;
  private sketch: { canvas: HTMLCanvasElement; texture: THREE.CanvasTexture };
  private name = "";
  private trade?: Trade;
  private job = 0;
  private calm: boolean;
  private slow = 0;

  constructor(private canvas: HTMLCanvasElement, samples: SampleShopInfo[], private onReady: () => void) {
    this.calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = Math.min(innerWidth, innerHeight) < 640;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 2 : 1.75));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.02;

    this.sun.castShadow = true;
    this.sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
    Object.assign(this.sun.shadow.camera, { left: -15, right: 15, top: 13, bottom: -9, near: 1, far: 50 });
    this.sun.shadow.radius = 5;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.035;
    this.scene.add(this.sun, this.sun.target, this.fill, this.lampLight);
    this.scene.fog = new THREE.Fog("#dff3fb", 34, 96);

    this.sky = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color() }, low: { value: new THREE.Color() } },
      vertexShader: "varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
      fragmentShader: "uniform vec3 top; uniform vec3 low; varying vec3 d; void main(){ float h = normalize(d).y; gl_FragColor = vec4(mix(low, top, smoothstep(-.02, .42, h)), 1.);\n#include <colorspace_fragment>\n}",
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(110, 32, 20), this.sky);
    dome.name = "dome";
    this.scene.add(dome);

    const sc = document.createElement("canvas");
    sc.width = SKETCH.W; sc.height = SKETCH.H;
    this.sketch = { canvas: sc, texture: new THREE.CanvasTexture(sc) };
    this.prep(this.sketch.texture);

    this.hero = this.addShop(new Shop({ ...tradeLooks.restaurant }, this.sketch.texture), 0);
    this.hero.build = 0;
    const loader = new THREE.TextureLoader();
    samples.forEach((s, i) => {
      const shop = this.addShop(new Shop(sampleLooks[s.slug], this.prep(loader.load(s.image))), GAP * (i + 1));
      shop.sign.set(s.sign);
      shop.userData.slug = s.slug;
      this.samples[s.slug] = shop;
    });
    this.lot = this.addShop(new Shop({ ...tradeLooks.restaurant }, this.sketch.texture), LOT_X);
    this.halos = this.makeHalo();
    this.buildTown();
    this.car = carKit("#ffc540").mesh();
    this.scene.add(this.car);
    this.stars = this.makeStars();
    this.scene.add(this.stars);

    this.resize();
    addEventListener("resize", this.resize);
    addEventListener("pointermove", this.move, { passive: true });
    document.addEventListener("visibilitychange", this.wake);
    (canvas as HTMLCanvasElement & { street?: Street }).street = this;
  }

  private prep(t: THREE.Texture) {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    return t;
  }
  private addShop(shop: Shop, x: number) {
    shop.position.x = x;
    this.scene.add(shop);
    this.all.push(shop);
    return shop;
  }

  private makeHalo() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    r.addColorStop(0, "rgba(255,214,140,.9)"); r.addColorStop(0.3, "rgba(255,190,110,.32)"); r.addColorStop(1, "rgba(255,180,100,0)");
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    return new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, fog: false });
  }

  private makeStars() {
    const p: number[] = [];
    for (let i = 0; i < 260; i++) {
      const a = Math.random() * Math.PI, y = 8 + Math.random() * 60;
      p.push(Math.cos(a) * 90, y, -Math.sin(a) * 60 - 25);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({ color: "#fff7df", size: 0.34, transparent: true, opacity: 0, fog: false }));
  }

  private buildTown() {
    const long = 130, mid = LOT_X / 2;
    const flat = (w: number, d: number, color: string, y: number, z: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ color, roughness: 0.95 }));
      m.rotation.x = -Math.PI / 2;
      m.position.set(mid, y, z);
      m.receiveShadow = true;
      this.scene.add(m);
    };
    flat(long, 70, "#8cc873", -0.03, -33);
    flat(long, 60, "#2f2c52", -0.02, 32);
    const k = new Kit();
    k.box(long, 0.22, 4.6, "#eadfd0", { p: [mid, -0.05, -0.1] }, 0.1);
    k.box(long, 0.2, 0.26, "#cfc3b8", { p: [mid, -0.03, 2.28] }, 0.09);
    for (let x = -30; x < 90; x += 3.4) k.box(1.7, 0.03, 0.16, "#ffd45e", { p: [x, 0, 7.2] }, 0.01);

    // Rolling hills
    const hill = (x: number, z: number, r: number, h: number, c: string) => k.add(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), c, { p: [x, -0.4, z], s: [r, h, r * 0.62] });
    for (let i = 0; i < 9; i++) {
      hill(-26 + i * 14, -31 - (i % 3) * 5, 13 + (i % 4) * 2, 3.4 + (i % 3) * 1.2, ["#7fbf6c", "#93cc78", "#72b368"][i % 3]);
      hill(-20 + i * 15, -47, 18, 6 + (i % 2) * 2, ["#a5d6b4", "#b7dfc1"][i % 2]);
    }
    // A hill the train tunnels through, which also keeps the view calm behind the headline
    hill(-14.5, -12.4, 14.5, 4.3, "#93cc78");
    hill(-36, -13, 17, 5.4, "#86c471");
    // Train line
    k.box(long, 0.7, 2.6, "#b9a48c", { p: [mid, 0.2, -13] }, 0.25);
    for (const z of [-13.5, -12.5]) k.box(long, 0.1, 0.1, "#6d6a86", { p: [mid, 0.6, z] }, 0.03);

    // Lamps, benches, small neighbors between the shops
    const globe = new THREE.SphereGeometry(0.2, 18, 12);
    const spots = [4.75, ...[1.5, 2.5, 3.5].map((i) => i * GAP), GAP * 4.5 + 0.4, LOT_X + 4.6];
    spots.forEach((x, i) => {
      k.rod(0.16, 0.3, "#2f2c52", { p: [x, 0.15, 1.75] }, 0.11).rod(0.055, 2.9, "#2f2c52", { p: [x, 1.6, 1.75] });
      const g = new THREE.Mesh(globe, this.globes);
      g.position.set(x, 3.2, 1.75);
      const halo = new THREE.Sprite(this.halos);
      halo.scale.setScalar(3.1);
      halo.position.copy(g.position);
      this.scene.add(g, halo);
      if (i % 2) k.box(1.3, 0.1, 0.42, "#b9743f", { p: [x + 0.1, 0.5, 1.2] }, 0.05).box(1.3, 0.34, 0.09, "#b9743f", { p: [x + 0.1, 0.8, 0.98] }, 0.04).box(0.1, 0.45, 0.36, "#2f2c52", { p: [x - 0.4, 0.25, 1.2] }).box(0.1, 0.45, 0.36, "#2f2c52", { p: [x + 0.6, 0.25, 1.2] });
    });
    // Deli chalkboard, stable fence
    const deli = GAP;
    k.box(0.75, 1.05, 0.08, "#8a5a3c", { p: [deli + 3.2, 0.58, 1.5], r: [-0.16, -0.3, 0] }).box(0.6, 0.86, 0.09, "#24433a", { p: [deli + 3.2, 0.6, 1.51], r: [-0.16, -0.3, 0] });
    for (let i = 0; i < 4; i++) for (const m of [-1, 1]) {
      const x = GAP * 4 + m * (3.0 + i * 0.5);
      if (i < 3) k.box(0.12, 0.95, 0.12, "#fff6ea", { p: [x, 0.5, 0.4] }, 0.04);
    }
    for (const m of [-1, 1]) for (const y of [0.42, 0.76]) k.box(1.25, 0.11, 0.07, "#fff6ea", { p: [GAP * 4 + m * 3.5, y, 0.44] }, 0.03);
    this.scene.add(k.mesh());

    // Little houses beyond the tracks with windows that light up
    const homes = new Kit(), panes = new Kit();
    const wall = ["#f4c9a4", "#cfe0ea", "#f0dcae", "#e4a8a0", "#c9d9b2"], roofs = ["#a14d3f", "#5d5a86", "#7c5a45"];
    for (let i = 0; i < 15; i++) {
      const x = 4 + i * 5.2 + Math.sin(i * 9) * 1.4, z = -19 - (i % 3) * 2.4, w = 2.3 + (i % 2) * 0.5, h = 1.9 + (i % 3) * 0.4;
      homes.box(w, h, 2.2, wall[i % 5], { p: [x, h / 2, z] }, 0.12);
      for (const m of [-1, 1]) homes.box(w * 0.72, 0.16, 2.6, roofs[i % 3], { p: [x + m * w * 0.27, h + 0.42, z], r: [0, 0, -m * 0.72] }, 0.07);
      homes.box(w * 0.5, 0.8, 2.1, wall[i % 5], { p: [x, h + 0.1, z] }, 0.1);
      for (const m of [-1, 1]) panes.box(0.44, 0.55, 0.08, "#fff", { p: [x + m * 0.55, h * 0.58, z + 1.1] }, 0.05);
    }
    this.scene.add(homes.mesh());
    const pg = panes.geometry();
    pg.deleteAttribute("color");
    this.scene.add(new THREE.Mesh(pg, this.panes));

    // Trees
    const place = (tone: number, list: [number, number, number][]) => {
      const m = new THREE.InstancedMesh(treeKit(tone).geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), list.length);
      const o = new THREE.Object3D();
      list.forEach(([x, z, s], i) => {
        o.position.set(x, 0, z); o.scale.setScalar(s); o.rotation.y = x * 3; o.updateMatrix(); m.setMatrixAt(i, o.matrix);
      });
      m.castShadow = m.receiveShadow = true;
      this.scene.add(m);
    };
    const T: [number, number, number][][] = [[], [], []];
    for (let i = 9; i < 46; i++) T[i % 7 === 3 ? 2 : i % 2].push([-19 + i * 2.15 + Math.sin(i * 5) * 0.9, -9.6 - ((i * 13) % 5) * 0.4 - (i % 4 === 0 ? 6.4 : 0), 0.95 + ((i * 7) % 6) * 0.13]);
    T[0].push([GAP * 1.5, -1.2, 1.15], [GAP * 2 - 3.7, -0.6, 1.3], [GAP * 2 + 3.6, -1.4, 1.5], [LOT_X + 5.6, -1, 1.3]);
    T[1].push([GAP * 3.5, -1.4, 1.2], [GAP * 2 + 4.4, -0.4, 1.0], [LOT_X - 4.4, -2.2, 1.1]);
    T[2].push([4.7, -1.6, 1.25]);
    T.forEach((l, i) => place(i, l));

    // Clouds
    const puff = new Kit().ball(1, "#fff").ball(0.75, "#fff", { p: [1.05, -0.12, 0.1] }).ball(0.7, "#fff", { p: [-1.05, -0.15, 0] }).ball(0.5, "#fff", { p: [1.8, -0.3, 0] }).ball(0.6, "#fff", { p: [0.35, 0.45, 0] }).geometry();
    const cloudMat = new THREE.MeshStandardMaterial({ color: "#fff", roughness: 1, emissive: "#fff", emissiveIntensity: 0.18, fog: false });
    for (let i = 0; i < 11; i++) {
      const c = new THREE.Mesh(puff, cloudMat);
      c.position.set(-24 + i * 9.5, 10.5 + (i % 3) * 2.2, -26 - (i % 4) * 4);
      c.scale.set(1.5 + (i % 3) * 0.4, 0.85, 0.9);
      this.clouds.add(c);
    }
    this.scene.add(this.clouds);

    // The Harlem Line
    for (let i = 0; i < 4; i++) {
      const c = new Kit();
      c.box(5.6, 1.6, 1.5, "#dfe6ee", { p: [0, 1.05, 0] }, 0.34).box(5.64, 0.26, 1.54, "#1f5fc4", { p: [0, 0.62, 0] }, 0.1).box(5.0, 0.18, 1.1, "#aab6c6", { p: [0, 1.86, 0] }, 0.08);
      for (const x of [-1.8, 1.8]) for (const z of [-0.5, 0.5]) c.rod(0.24, 0.2, "#3a375c", { p: [x, 0.16, z], r: [Math.PI / 2, 0, 0] });
      const w = new Kit();
      for (let n = 0; n < 6; n++) w.box(0.6, 0.5, 1.56, "#fff", { p: [-2.1 + n * 0.84, 1.24, 0] }, 0.12);
      const wg = w.geometry();
      wg.deleteAttribute("color");
      const car = new THREE.Group();
      car.add(c.mesh(), new THREE.Mesh(wg, this.panes));
      car.position.x = -i * 5.85;
      this.train.add(car);
    }
    this.train.position.set(-60, 0.62, -13);
    this.scene.add(this.train);

    // The empty lot where the visitor's shop goes up: a blueprint on the ground
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 768;
    const g = c.getContext("2d")!;
    g.fillStyle = "#2b62c9"; g.beginPath(); g.roundRect(0, 0, 1024, 768, 70); g.fill();
    g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 3;
    for (let i = 64; i < 1024; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 768); g.moveTo(0, i); g.lineTo(1024, i); g.stroke(); }
    g.strokeStyle = "#fff"; g.lineWidth = 11; g.lineCap = "round"; g.setLineDash([34, 26]);
    g.strokeRect(96, 90, 832, 588); g.setLineDash([]);
    g.strokeRect(150, 600, 420, 78);
    g.beginPath(); g.arc(700, 678, 130, -Math.PI, -Math.PI / 2); g.stroke();
    const t = this.prep(new THREE.CanvasTexture(c));
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.8), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.9 }));
    sheet.rotation.x = -Math.PI / 2;
    sheet.position.set(0, 0.09, -0.9);
    sheet.receiveShadow = true;
    const stakes = new Kit();
    for (const x of [-3.4, 3.4]) for (const z of [-3.5, 1.7]) stakes.rod(0.07, 1, "#b9743f", { p: [x, 0.5, z] }).ball(0.12, "#ffc540", { p: [x, 1.02, z] });
    for (const x of [-3.4, 3.4]) stakes.rod(0.022, 5.2, "#ffffff", { p: [x, 0.86, -0.9], r: [Math.PI / 2, 0, 0] });
    for (const z of [-3.5]) stakes.rod(0.022, 6.8, "#ffffff", { p: [0, 0.86, z], r: [0, 0, Math.PI / 2] });
    this.plan.add(sheet, stakes.mesh());
    this.plan.position.x = LOT_X;
    this.scene.add(this.plan);
  }

  /** Put the visitor's business on the sign and in the window. */
  setBusiness(name: string, trade: Trade) {
    const first = !this.trade, turned = this.trade?.id !== trade.id;
    this.trade = trade;
    this.name = name;
    if (turned) {
      const job = ++this.job;
      const swap = () => this.paint(job);
      this.hero.restyle(tradeLooks[trade.id], swap, first || this.calm);
      this.lot.restyle(tradeLooks[trade.id], () => {}, true);
    } else this.paint(++this.job);
    this.hero.sign.set(name, first ? 0.05 : 0);
    this.lot.sign.set(name);
  }
  private paint(job: number) {
    void paintSketch(this.sketch.canvas.getContext("2d")!, this.name, this.trade!, () => job === this.job).then((ok) => {
      if (ok) this.sketch.texture.needsUpdate = true;
    });
  }

  shopAt(clientX: number, clientY: number): string | undefined {
    const r = this.canvas.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1), this.camera);
    const hit = ray.intersectObjects(Object.values(this.samples).map((s) => s.screen))[0];
    return hit && Object.entries(this.samples).find(([, s]) => s.screen === hit.object)?.[0];
  }

  /** Fly through the shop window. Resolves when the screen fills the view. */
  enter(slug: string) {
    return new Promise<void>((done) => {
      if (this.calm || !this.samples[slug] || !this.running) return done();
      this.flight = { shop: this.samples[slug], t: 0, dir: 1, done };
    });
  }
  /** Come back out of a window onto the street. */
  leave(slug: string) {
    if (this.samples[slug] && !this.calm) this.flight = { shop: this.samples[slug], t: 1, dir: -1 };
    this.p = this.progress();
  }

  private shots(): Shot[] {
    const tall = this.camera.aspect < 0.9;
    const wide = clamp01((this.camera.aspect - 1.2) / 0.6);
    const s = (o: Partial<Shot>): Shot => ({ x: 0, y: 2.7, z: 0, yaw: 0, pitch: 0.06, w: 6.6, h: 8.4, sx: 0, sy: 0, useW: 1, ...o });
    const sample = (i: number, yaw: number) =>
      s(tall ? { x: GAP * i, yaw: yaw * 0.7, w: 6.5, y: 2.9, sy: -0.09 } : { x: GAP * i, yaw, w: 9.5, h: 10.6, y: 2.95, sy: -0.075 });
    const lot = (yaw: number) => s(tall ? { x: LOT_X, yaw: yaw * 0.7, w: 7.0, y: 2.9, sy: -0.08 } : { x: LOT_X, yaw, w: 10, h: 11.4, y: 3.05, sy: -0.07 });
    return [
      tall ? s({ yaw: -0.26, w: 7.7, y: 2.75, sy: 0.285 }) : s({ yaw: -0.42, w: 7.6, h: 9.9, useW: mix(0.6, 0.5, wide), sx: mix(0.2, 0.225, wide), y: 3.3, sy: 0.045 }),
      sample(1, 0.3), sample(2, -0.28), sample(3, 0.26), sample(4, -0.3),
      lot(0.36), lot(0), lot(-0.32),
      tall ? s({ x: LOT_X, y: 3.2, yaw: 0.36, pitch: 0.07, w: 7.4, sy: -0.13 }) : s({ x: LOT_X - 0.6, y: 3.3, yaw: 0.6, pitch: 0.09, w: 9.5, h: 12.4, useW: 0.55, sx: -0.22, sy: -0.13 }),
    ];
  }

  private frame(dt: number) {
    const target = this.progress();
    this.p = this.calm ? target : this.p + (target - this.p) * (1 - Math.exp(-dt * 5.2));
    if (Math.abs(target - this.p) > 2.5 && !this.flight) this.p = target - Math.sign(target - this.p) * 0.8;
    const p = this.p;
    if (!this.calm) time.value += dt;
    const t = time.value;
    this.intro = this.calm ? 1 : Math.min(1, this.intro + dt / 1.9);

    // Light
    let i = 0;
    while (i < hours.length - 2 && p > hours[i + 1].at) i++;
    const a = hours[i], b = hours[i + 1], h = clamp01((p - a.at) / (b.at - a.at));
    const u = this.sky.uniforms;
    u.top.value.lerpColors(a.top, b.top, h);
    u.low.value.lerpColors(a.low, b.low, h);
    (this.scene.fog as THREE.Fog).color.copy(u.low.value);
    this.sun.color.lerpColors(a.sun, b.sun, h);
    this.sun.intensity = mix(a.power, b.power, h);
    this.fill.color.copy(u.top.value).lerp(new THREE.Color("#fff"), 0.55);
    this.fill.groundColor.lerpColors(a.ground, b.ground, h);
    this.fill.intensity = mix(a.fill, b.fill, h) * 1.35;
    const night = mix(a.night, b.night, h);
    this.globes.emissiveIntensity = night * 2.2;
    this.panes.emissiveIntensity = night * 1.5;
    this.halos.opacity = night * 0.75;
    (this.stars.material as THREE.PointsMaterial).opacity = smooth(0.7, 1, night) * 0.9;

    // Buildings
    this.hero.build = this.intro;
    this.lot.build = clamp01(p >= 7 ? 1 : p < 5.05 ? 0 : p < 6 ? smooth(5.1, 6, p) * 0.46 : 0.46 + smooth(6.05, 6.95, p) * 0.54);
    this.plan.visible = p > 3.5;
    this.plan.children[1].visible = this.lot.build < 0.6;
    for (const s of this.all) {
      s.visible = Math.abs(s.position.x - this.camera.position.x) < 60;
      s.step(dt, t, night);
    }

    // Camera
    const shots = this.shots();
    const n = Math.min(shots.length - 2, Math.max(0, Math.floor(p)));
    const f = clamp01(p - n);
    const from = shots[n], to = shots[n + 1];
    const s = {} as Shot;
    for (const k of keys) s[k] = mix(from[k], to[k], f);
    this.look.lerp(this.pointer, 1 - Math.exp(-dt * 3));
    const yaw = s.yaw + this.look.x * 0.07, pitch = s.pitch + this.look.y * 0.025;
    const vt = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const dist = Math.max(s.h / (2 * vt), s.w / (2 * vt * this.camera.aspect * s.useW)) + Math.sin(f * Math.PI) * 1.6;
    const aim = new THREE.Vector3(s.x, s.y, s.z);
    this.camera.position.set(aim.x + Math.sin(yaw) * Math.cos(pitch) * dist, aim.y + Math.sin(pitch) * dist, aim.z + Math.cos(yaw) * Math.cos(pitch) * dist);
    this.camera.lookAt(aim);
    let shiftX = s.sx, shiftY = s.sy - (this.past() / this.canvas.clientHeight) * (this.camera.aspect < 0.9 ? 1 : 0.62);

    if (this.flight) {
      const fl = this.flight;
      fl.t = clamp01(fl.t + (dt / 1.15) * fl.dir);
      const e = fl.t < 0.5 ? 4 * fl.t ** 3 : 1 - Math.pow(-2 * fl.t + 2, 3) / 2;
      const c = fl.shop.windowCenter();
      const near = Math.min(SHOP.SCREEN.h / (2 * vt), SHOP.SCREEN.w / (2 * vt * this.camera.aspect)) * 0.96;
      const eye = c.clone().add(new THREE.Vector3(0, 0, near));
      const q = this.camera.quaternion.clone();
      this.camera.position.lerp(eye, e);
      this.camera.quaternion.copy(q.slerp(new THREE.Quaternion(), e));
      shiftX *= 1 - e; shiftY *= 1 - e;
      if (fl.dir > 0 && fl.t >= 1) { fl.done?.(); fl.done = undefined; }
      if (fl.dir < 0 && fl.t <= 0) this.flight = null;
    }
    const w = this.canvas.clientWidth, hh = this.canvas.clientHeight;
    this.camera.setViewOffset(w, hh, -shiftX * w, -shiftY * hh, w, hh);
    this.scene.getObjectByName("dome")!.position.copy(this.camera.position).setY(0);
    this.stars.position.x = this.camera.position.x;

    // Everything that keeps moving
    this.sun.target.position.set(aim.x, 0, -1);
    this.sun.position.set(aim.x - 9, 17, 12);
    this.lampLight.position.set(aim.x + 1.2, 3.4, 3.4);
    this.lampLight.intensity = night * 30;
    this.car.position.set(mix(s.x + 6.4, s.x + 7, Math.sin(f * Math.PI)), 0.02 + Math.abs(Math.sin(t * 6)) * 0.012, 3.7);
    this.car.rotation.z = Math.sin(t * 5) * 0.006;
    this.train.position.x = -45 + ((t * 7.5) % 165);
    this.clouds.position.x = Math.sin(t * 0.03) * 6;
  }

  private tick = (now: number) => {
    this.raf = requestAnimationFrame(this.tick);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (!this.visible() && !this.flight) return;
    // Drop resolution on devices that can't keep up
    this.slow = dt > 0.03 ? this.slow + 1 : Math.max(0, this.slow - 0.5);
    if (this.slow > 45 && this.renderer.getPixelRatio() > 1) {
      this.renderer.setPixelRatio(Math.max(1, this.renderer.getPixelRatio() - 0.35));
      this.slow = 0;
    }
    this.draw(dt);
  };
  draw(dt: number) {
    this.frame(dt);
    this.renderer.render(this.scene, this.camera);
    if (this.onReady) { this.onReady(); this.onReady = undefined as never; }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }
  stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }
  private wake = () => { this.last = performance.now(); };
  private move = (e: PointerEvent) => {
    if (e.pointerType === "mouse") this.pointer.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
  };
  private resize = () => {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };
  dispose() {
    this.stop();
    removeEventListener("resize", this.resize);
    removeEventListener("pointermove", this.move);
    document.removeEventListener("visibilitychange", this.wake);
    this.renderer.dispose();
  }
}
