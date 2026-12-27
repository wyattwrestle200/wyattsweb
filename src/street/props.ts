import * as THREE from "three";
import { Kit, polygon, roundRect } from "./kit";

export type PropId = "pizza" | "donut" | "hardhat" | "tree" | "car" | "scissors" | "sandwich" | "bone" | "horseshoe";

export const carKit = (color: string) => {
  const k = new Kit();
  k.box(2.1, 0.55, 1.05, color, { p: [0, 0.5, 0] }, 0.25);
  k.box(1.25, 0.6, 0.92, "#fff8ee", { p: [-0.1, 0.95, 0] }, 0.26);
  k.box(1.28, 0.3, 0.7, "#8fc9e2", { p: [-0.1, 0.96, 0] }, 0.12);
  k.box(0.95, 0.3, 0.95, "#8fc9e2", { p: [-0.1, 0.96, 0] }, 0.1);
  for (const x of [-0.65, 0.65]) for (const z of [-0.5, 0.5]) {
    k.rod(0.27, 0.2, "#2b2947", { p: [x, 0.27, z], r: [Math.PI / 2, 0, 0] });
    k.rod(0.13, 0.22, "#fff8ee", { p: [x, 0.27, z], r: [Math.PI / 2, 0, 0] });
  }
  for (const z of [-0.32, 0.32]) k.ball(0.1, "#ffe38a", { p: [1.02, 0.54, z] }).ball(0.08, "#ff6b5e", { p: [-1.03, 0.54, z] });
  return k;
};

export const treeKit = (tone = 0) => {
  const [a, b, c] = [["#4f9f58", "#5fb164", "#3f8a4c"], ["#74b04f", "#86c05c", "#5f9a43"], ["#e39a3b", "#f0b04b", "#cc7f2c"]][tone];
  const k = new Kit();
  k.rod(0.13, 1.1, "#8a5a3c", { p: [0, 0.5, 0] }, 0.09);
  k.ball(0.75, a, { p: [0, 1.55, 0] }).ball(0.52, b, { p: [0.45, 1.95, 0.15] }).ball(0.5, c, { p: [-0.45, 1.8, 0.1] }).ball(0.45, b, { p: [0, 2.3, -0.05] });
  return k;
};

/** Giant roadside objects that sit on the roof and tell you what the place sells. */
export const makeProp = (id: PropId): Kit => {
  const k = new Kit();
  if (id === "tree") return treeKit(0);
  k.rod(0.08, 0.5, "#e9e4da", { p: [0, 0.1, 0] });
  if (id === "pizza") {
    const s = new THREE.Shape();
    s.moveTo(0, -0.95);
    s.quadraticCurveTo(0.12, -0.95, 0.2, -0.75);
    s.lineTo(0.78, 0.62);
    s.quadraticCurveTo(0, 0.98, -0.78, 0.62);
    s.lineTo(-0.2, -0.75);
    s.quadraticCurveTo(-0.12, -0.95, 0, -0.95);
    k.slab(s, 0.16, "#ffc94f", { p: [0, 1.25, -0.08] });
    for (const [x, y] of [[-0.6, 0.72], [-0.3, 0.85], [0, 0.9], [0.3, 0.85], [0.6, 0.72]]) k.ball(0.22, "#c9803e", { p: [x, 1.25 + y, 0] });
    for (const [x, y] of [[-0.3, 0.38], [0.32, 0.42], [0, -0.05], [0.02, -0.5]]) k.rod(0.17, 0.44, "#d63a2f", { p: [x, 1.25 + y, 0], r: [Math.PI / 2, 0, 0] });
  }
  if (id === "donut") {
    k.ring(0.68, 0.36, "#d9974f", { p: [0, 1.3, 0] });
    k.ring(0.68, 0.34, "#ff9ec2", { p: [0, 1.3, 0.09], s: [1, 1, 0.95] });
    const cols = ["#fff", "#ffd34d", "#6cc6e8", "#e2382f"];
    for (let i = 0; i < 26; i++) {
      const a = i * 2.4, r = 0.48 + ((i * 37) % 40) / 100;
      k.rod(0.032, 0.17, cols[i % 4], { p: [Math.cos(a) * r, 1.3 + Math.sin(a) * r, 0.09 + Math.sqrt(Math.max(0, 0.1156 - (r - 0.68) ** 2))], r: [0, 0, i * 1.3] });
    }
  }
  if (id === "hardhat") {
    k.add(new THREE.SphereGeometry(0.85, 30, 16, 0, Math.PI * 2, 0, Math.PI / 2), "#ffbf2e", { p: [0, 0.72, 0] });
    k.rod(1.02, 0.1, "#ffbf2e", { p: [0, 0.72, 0.06] });
    k.ring(0.86, 0.1, "#ffd261", { p: [0, 0.72, 0], r: [0, Math.PI / 2, 0] }, Math.PI);
    for (const x of [-0.4, 0.4]) k.ring(0.76, 0.05, "#ffd261", { p: [x, 0.72, 0], r: [0, Math.PI / 2, 0] }, Math.PI);
  }
  if (id === "car") {
    k.rod(0.85, 0.36, "#2b2947", { p: [0, 1.15, 0], r: [Math.PI / 2, 0, 0] }).ring(0.72, 0.2, "#2b2947", { p: [0, 1.15, 0] });
    k.rod(0.5, 0.44, "#f2f5f8", { p: [0, 1.15, 0], r: [Math.PI / 2, 0, 0] });
    for (let i = 0; i < 5; i++) k.box(0.14, 0.42, 0.5, "#9fb0c2", { p: [Math.sin(i * 1.2566) * 0.26, 1.15 + Math.cos(i * 1.2566) * 0.26, 0], r: [0, 0, -i * 1.2566] }, 0.05);
    k.rod(0.13, 0.54, "#e2382f", { p: [0, 1.15, 0], r: [Math.PI / 2, 0, 0] });
  }
  if (id === "scissors") {
    const blade = polygon([[-0.13, 0], [0.13, 0], [0.1, 0.95], [0, 1.15], [-0.08, 0.9]]);
    for (const m of [-1, 1]) {
      k.slab(blade, 0.07, "#e4ebf2", { p: [m * 0.02, 1.1, m * 0.06], r: [0, 0, -m * 0.3] }, 0.02);
      k.ring(0.27, 0.09, "#ff7fa8", { p: [m * 0.36, 0.72, m * 0.06] });
      k.box(0.13, 0.4, 0.12, "#ff7fa8", { p: [m * 0.13, 1.02, m * 0.06], r: [0, 0, m * 0.5] }, 0.05);
    }
    k.rod(0.08, 0.34, "#ffcf4a", { p: [0, 1.2, 0], r: [Math.PI / 2, 0, 0] });
  }
  if (id === "sandwich") {
    k.box(1.7, 0.34, 1.05, "#dba05c", { p: [0, 0.52, 0] }, 0.16);
    k.box(1.8, 0.1, 1.15, "#6cb85a", { p: [0, 0.72, 0], r: [0.03, 0, 0.02] }, 0.04);
    k.box(1.62, 0.13, 1.08, "#e2574a", { p: [0, 0.83, 0] }, 0.05);
    k.box(1.74, 0.08, 1.12, "#ffd257", { p: [0, 0.93, 0], r: [0, 0.09, 0] }, 0.03);
    k.box(1.68, 0.14, 1.06, "#f2b8a8", { p: [0, 1.03, 0] }, 0.06);
    k.box(1.7, 0.46, 1.05, "#e5ad69", { p: [0, 1.29, 0] }, 0.22);
    k.rod(0.03, 0.75, "#f7ead2", { p: [0, 1.75, 0] }).ball(0.13, "#7f9b3c", { p: [0, 1.75, 0] }).ball(0.08, "#e2382f", { p: [0, 2.12, 0] });
  }
  if (id === "bone") {
    k.rod(0.2, 1.1, "#fff8ee", { p: [0, 1.1, 0], r: [0, 0, 1.25] });
    for (const m of [-1, 1]) for (const n of [-1, 1]) k.ball(0.28, "#fff8ee", { p: [m * 0.62 - n * m * 0.07, 1.1 - m * -0.2 + n * 0.21, 0] });
  }
  if (id === "horseshoe") {
    k.ring(0.66, 0.17, "#ffcf4a", { p: [0, 1.25, 0], r: [0, 0, -Math.PI * 0.32 + Math.PI * 2 * 0 - 0.24] , s: [1, 1.12, 0.75] }, Math.PI * 1.55);
  }
  return k;
};
export { roundRect };
