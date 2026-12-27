import { useEffect, useRef, useState } from "react";
import { sampleSites } from "@/data/sampleSites";
import type { Trade } from "@/site/content";
import type { Street } from "./street";

export const featured = sampleSites.filter((s) => s.featured);
let shared: Promise<Street | null> | null = null;

/** The scene is built once and kept, so coming back from a sample site is instant. */
const getStreet = () =>
  (shared ??= import("./street")
    .then(({ Street }) => {
      const canvas = document.getElementById("street") as HTMLCanvasElement;
      return new Street(canvas, featured.map((s) => ({ slug: s.slug, sign: s.sign ?? s.name, image: s.image })), () => canvas.classList.add("is-ready"));
    })
    .catch((e) => {
      console.warn("3D street unavailable, showing pictures instead:", e);
      document.documentElement.classList.add("no-3d");
      return null;
    }));

/** Scroll position as a place on the street: 0 at the first stop, 1 at the second, and so on. */
const progressFrom = (stops: HTMLElement[]) => () => {
  const mid = window.innerHeight / 2;
  const centers = stops.map((el) => {
    const r = el.getBoundingClientRect();
    return Math.min(r.top + r.height / 2, r.top + mid) - mid;
  });
  if (centers[0] >= 0) return 0;
  for (let i = 0; i < centers.length - 1; i++) {
    if (centers[i + 1] > 0) {
      const f = -centers[i] / (centers[i + 1] - centers[i]);
      const t = Math.max(0, Math.min(1, (f - 0.14) / 0.72));
      return i + t * t * (3 - 2 * t);
    }
  }
  return centers.length - 1;
};

export const useStreet = (name: string, trade: Trade, cameFrom?: string) => {
  const [street, setStreet] = useState<Street | null>(null);
  const from = useRef(cameFrom);

  useEffect(() => {
    let live = true;
    let mine: Street | null = null;
    const stops = [...document.querySelectorAll<HTMLElement>("[data-stop]")];
    const sheet = document.getElementById("sheet")!;
    void getStreet().then((s) => {
      if (!live || !s) return;
      mine = s;
      s.progress = progressFrom(stops);
      s.past = () => Math.min(window.innerHeight * 1.2, Math.max(0, -stops[stops.length - 1].getBoundingClientRect().top));
      s.visible = () => {
        if (document.hidden) return false;
        const r = sheet.getBoundingClientRect();
        return !(r.top < -60 && r.bottom > window.innerHeight + 60);
      };
      if (from.current) s.leave(from.current);
      s.start();
      setStreet(s);
    });
    return () => {
      live = false;
      mine?.stop();
    };
  }, []);

  useEffect(() => street?.setBusiness(name, trade), [street, name, trade]);
  return street;
};
