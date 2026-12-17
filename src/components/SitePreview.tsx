import { useEffect, useRef, useState } from "react";

interface SitePreviewProps {
  slug: string;
  domain: string;
  /** Width the sample site is rendered at before scaling down (desktop by default). */
  renderWidth?: number;
  /** Visible height as a ratio of the width. */
  aspect?: number;
}

/**
 * Shows a live, scaled-down render of a sample site inside a browser frame.
 * Uses an iframe so the sample lays out at true desktop width.
 */
const SitePreview = ({ slug, domain, renderWidth = 1280, aspect = 0.62 }: SitePreviewProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / renderWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [renderWidth]);

  const renderHeight = renderWidth * aspect;

  return (
    <div className="rounded-xl overflow-hidden border border-border/40 bg-card shadow-2xl shadow-black/40">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-secondary/60 border-b border-border/30">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="flex-1 mx-3 h-5 rounded-md bg-background/60 flex items-center px-3 text-[10px] text-muted-foreground font-mono truncate">
          {domain}
        </span>
      </div>
      <div ref={boxRef} className="relative w-full overflow-hidden bg-white" style={{ height: renderHeight * scale }}>
        <iframe
          src={`/example/${slug}?preview=1`}
          title={`${domain} preview`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden
          scrolling="no"
          className="absolute top-0 left-0 border-0 pointer-events-none origin-top-left"
          style={{ width: renderWidth, height: renderHeight, transform: `scale(${scale})` }}
        />
      </div>
    </div>
  );
};

export default SitePreview;
