import type { Trade } from "@/site/content";

const DISPLAY = "Caprasimo", BODY = '"Figtree Variable", sans-serif';
const W = 1120, H = 700;
const images = new Map<string, HTMLImageElement>();

const load = (src: string) =>
  new Promise<HTMLImageElement | null>((done) => {
    const hit = images.get(src);
    if (hit) return done(hit);
    const img = new Image();
    img.onload = () => (images.set(src, img), done(img));
    img.onerror = () => done(null);
    img.src = src;
  });

/** Draws the instant homepage sketch that appears in the visitor's shop window. */
export const paintSketch = async (ctx: CanvasRenderingContext2D, name: string, trade: Trade, still: () => boolean) => {
  const [photo] = await Promise.all([
    trade.photo ? load(trade.photo) : null,
    document.fonts.load(`40px ${DISPLAY}`).catch(() => null),
    document.fonts.load(`600 20px ${BODY}`).catch(() => null),
  ]);
  if (!still()) return false;

  const cover = (x: number, y: number, w: number, h: number, fy = 0.5) => {
    if (!photo) return;
    const s = Math.max(w / photo.width, h / photo.height);
    const sw = w / s, sh = h / s;
    ctx.drawImage(photo, (photo.width - sw) / 2, (photo.height - sh) * fy, sw, sh, x, y, w, h);
  };
  const pill = (x: number, y: number, label: string, bg: string, fg: string) => {
    ctx.font = `700 27px ${BODY}`;
    const w = ctx.measureText(label).width + 60;
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(x, y, w, 64, 32);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.fillText(label, x + 30, y + 41);
  };
  const lines = (text: string, max: number) => {
    const out: string[] = [];
    for (const word of text.split(" ")) {
      const last = out[out.length - 1];
      if (last && ctx.measureText(`${last} ${word}`).width <= max) out[out.length - 1] = `${last} ${word}`;
      else out.push(word);
    }
    return out;
  };
  const copy = (x: number, y: number, max: number, size: number, fg: string, bg: string, on: string) => {
    ctx.fillStyle = fg;
    ctx.font = `${size}px ${DISPLAY}`;
    for (const l of lines(trade.headline, max)) ctx.fillText(l, x, (y += size * 1.02));
    ctx.font = `500 27px ${BODY}`;
    y += 14;
    for (const l of lines(trade.line, max)) ctx.fillText(l, x, (y += 36));
    pill(x, y + 30, trade.button, bg, on);
  };
  const nav = (fg: string, links = true) => {
    ctx.fillStyle = fg;
    ctx.font = `34px ${DISPLAY}`;
    ctx.fillText(name, 52, 76, links ? 620 : 480);
    if (!links) return;
    ctx.font = `600 24px ${BODY}`;
    ctx.textAlign = "right";
    let x = W - 52;
    for (const l of [...trade.links].reverse()) {
      ctx.fillText(l, x, 74);
      x -= ctx.measureText(l).width + 36;
    }
    ctx.textAlign = "left";
  };

  ctx.clearRect(0, 0, W, H);
  if (trade.id === "restaurant") {
    cover(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "rgba(25,10,8,.65)"); g.addColorStop(0.35, "rgba(25,10,8,.2)"); g.addColorStop(1, "rgba(25,10,8,.9)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    nav("#fff"); copy(52, 350, 900, 104, "#fff", "#e2382f", "#fff");
  } else if (trade.id === "bakery") {
    ctx.fillStyle = "#ffe6ee"; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); ctx.arc(900, 420, 330, 0, 7); ctx.clip(); cover(570, 90, 660, 660); ctx.restore();
    nav("#5b1836"); copy(52, 185, 500, 80, "#5b1836", "#c93a70", "#fff");
  } else if (trade.id === "contractor") {
    ctx.fillStyle = "#24304f"; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); ctx.roundRect(560, 120, 620, 640, 60); ctx.clip(); cover(560, 120, 620, 640, 0.3); ctx.restore();
    nav("#fff"); copy(52, 165, 470, 76, "#fff", "#ff9a3d", "#24190a");
  } else if (trade.id === "landscaper") {
    ctx.fillStyle = "#d9f0fb"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#ffd257"; ctx.beginPath(); ctx.arc(905, 260, 70, 0, 7); ctx.fill();
    const hill = (c: string, y: number, a: number, o: number) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 20) ctx.lineTo(x, y + Math.sin(x / 190 + o) * a);
      ctx.lineTo(W, H); ctx.fill();
    };
    hill("#8ecb74", 470, 40, 2); hill("#5fae62", 550, 34, 0.4);
    for (const [x, y, s] of [[700, 520, 1], [800, 545, 1.3], [985, 525, 1.15], [1070, 545, 0.8]]) {
      ctx.fillStyle = "#8a5a3c"; ctx.fillRect(x - 7 * s, y, 14 * s, 60 * s);
      ctx.fillStyle = "#2f7d49"; for (const [a, b, r] of [[0, -20, 52], [-34, 8, 38], [34, 8, 38]]) { ctx.beginPath(); ctx.arc(x + a * s, y + b * s, r * s, 0, 7); ctx.fill(); }
    }
    hill("#3f8f51", 640, 18, 1.6);
    nav("#123f28"); copy(52, 145, 620, 92, "#123f28", "#123f28", "#fff");
  } else if (trade.id === "auto") {
    ctx.fillStyle = "#10233d"; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); ctx.moveTo(640, 0); ctx.quadraticCurveTo(470, 350, 600, H); ctx.lineTo(W, H); ctx.lineTo(W, 0); ctx.clip(); cover(470, 0, 650, H); ctx.restore();
    nav("#fff", false); copy(52, 190, 440, 78, "#fff", "#ffc83d", "#10233d");
  } else {
    ctx.fillStyle = "#f7effb"; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); ctx.roundRect(600, 120, 460, 700, 230); ctx.clip(); cover(600, 120, 460, 580, 0.6); ctx.restore();
    nav("#3b2152"); copy(52, 185, 500, 76, "#3b2152", "#6b3f97", "#fff");
  }
  return true;
};
export const SKETCH = { W, H };
