import * as THREE from "three";
import { Font, type FontData } from "three/examples/jsm/loaders/FontLoader.js";
import data from "@/assets/site/caprasimo.json";
import { Spring } from "./kit";

const font = new Font(data as unknown as FontData);
const glyphs = (data as { glyphs: Record<string, { ha: number }> }).glyphs;
const advance = (c: string) => (glyphs[c]?.ha ?? 0) / data.resolution;
const cache = new Map<string, THREE.BufferGeometry | null>();

const letter = (c: string) => {
  if (!cache.has(c)) {
    const shapes = c.trim() && glyphs[c] ? font.generateShapes(c, 1) : [];
    let g: THREE.BufferGeometry | null = null;
    if (shapes.length) {
      g = new THREE.ExtrudeGeometry(shapes, { depth: 0.16, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 6 });
      g.translate(-advance(c) / 2, 0, 0);
    }
    cache.set(c, g);
  }
  return cache.get(c)!;
};

interface Glyph { c: string; mesh: THREE.Mesh; x: Spring; y: Spring; s: Spring; pop: Spring; wait: number; leaving?: boolean }

/** Solid letters on the shop front. Each one springs in as it is typed. */
export class Letters extends THREE.Group {
  material = new THREE.MeshStandardMaterial({ color: "#fff6e3", emissive: "#ffdf9e", emissiveIntensity: 0, roughness: 0.5 });
  private live: Glyph[] = [];
  private gone: Glyph[] = [];
  private text = "";

  constructor(private maxWidth: number, private maxHeight: number) {
    super();
  }

  set(text: string, stagger = 0) {
    text = [...text].filter((c) => c === " " || glyphs[c]).join("");
    if (text === this.text) return;
    this.text = text;
    const widthOf = (s: string) => [...s].reduce((w, c) => w + advance(c), 0);
    let lines = [text];
    if (text.length > 13 && text.includes(" ")) {
      const words = text.split(" ");
      let best = Infinity;
      for (let i = 1; i < words.length; i++) {
        const pair = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
        const w = Math.max(...pair.map(widthOf));
        if (w < best) { best = w; lines = pair; }
      }
    }
    const cap = 0.72;
    const size = Math.min(this.maxWidth / Math.max(...lines.map(widthOf), 0.1), this.maxHeight / (lines.length === 1 ? cap * 1.25 : cap * 2 + 0.36), 0.92);
    const spots: { c: string; x: number; y: number }[] = [];
    lines.forEach((line, i) => {
      let x = -widthOf(line) / 2;
      const y = lines.length === 1 ? -cap / 2 : i === 0 ? 0.13 : -cap - 0.16;
      for (const c of line) {
        if (c !== " ") spots.push({ c, x: (x + advance(c) / 2) * size, y: y * size });
        x += advance(c);
      }
    });
    const next: Glyph[] = spots.map((spot, i) => {
      let g = this.live[i];
      if (!g || g.c !== spot.c) {
        if (g) this.drop(g);
        const mesh = new THREE.Mesh(letter(spot.c)!, this.material);
        mesh.castShadow = true;
        mesh.scale.setScalar(0.001);
        this.add(mesh);
        g = { c: spot.c, mesh, x: new Spring(spot.x), y: new Spring(spot.y), s: new Spring(size), pop: new Spring(0, 1, 260, 15), wait: i * stagger };
      }
      g.x.to = spot.x; g.y.to = spot.y; g.s.to = size;
      return g;
    });
    this.live.slice(spots.length).forEach((g) => this.drop(g));
    this.live = next;
  }

  private drop(g: Glyph) {
    g.leaving = true;
    g.pop.to = 0;
    this.gone.push(g);
  }

  step(dt: number) {
    for (const g of [...this.live, ...this.gone]) {
      if (g.wait > 0) { g.wait -= dt; continue; }
      const pop = g.pop.step(dt);
      g.mesh.position.set(g.x.step(dt), g.y.step(dt) + (1 - pop) * 0.5, 0);
      g.mesh.rotation.z = (1 - pop) * 0.5;
      g.mesh.scale.setScalar(Math.max(0.001, g.s.step(dt) * pop));
    }
    this.gone = this.gone.filter((g) => {
      if (g.pop.x > 0.03) return true;
      this.remove(g.mesh);
      return false;
    });
  }
}
