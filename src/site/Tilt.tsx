import type { PointerEvent, ReactNode } from "react";

/** Leans toward the pointer in 3D, and settles back when it leaves. */
const Tilt = ({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) => {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    e.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 2 * max}deg`);
    e.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 2 * max}deg`);
    e.currentTarget.style.setProperty("--gx", `${x * 100}%`);
    e.currentTarget.style.setProperty("--gy", `${y * 100}%`);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };
  return (
    <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <div className="tilt-in">{children}</div>
    </div>
  );
};

export default Tilt;
