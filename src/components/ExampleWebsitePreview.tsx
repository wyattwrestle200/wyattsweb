import { motion } from "framer-motion";

interface ExampleWebsitePreviewProps {
  title: string;
  category: string;
  accentHue: number;
}

const ExampleWebsitePreview = ({ title, category, accentHue }: ExampleWebsitePreviewProps) => {
  const firstName = title.split(" ")[0];
  const restName = title.split(" ").slice(1).join(" ");

  return (
    <div className="w-full h-full bg-[hsl(220,20%,6%)] text-foreground overflow-hidden flex flex-col select-none pointer-events-none">
      {/* Mini navbar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border/50">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: `hsl(${accentHue}, 70%, 55%)` }} />
          <span className="text-[10px] font-display font-bold tracking-tight">{firstName}</span>
        </div>
        <div className="flex gap-3">
          {["Home", "About", "Services"].map((item) => (
            <span key={item} className="text-[8px] text-muted-foreground">{item}</span>
          ))}
        </div>
        <div
          className="text-[7px] px-2 py-0.5 rounded-full font-medium"
          style={{ backgroundColor: `hsl(${accentHue}, 70%, 55% / 0.2)`, color: `hsl(${accentHue}, 70%, 65%)` }}
        >
          Contact
        </div>
      </div>

      {/* Hero area */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 text-center relative">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[100px] rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: `hsl(${accentHue}, 70%, 55%)` }}
        />
        <span
          className="text-[8px] font-medium mb-1.5 tracking-widest uppercase"
          style={{ color: `hsl(${accentHue}, 70%, 65%)` }}
        >
          {category}
        </span>
        <h3 className="font-display text-lg font-bold leading-tight mb-1">
          {firstName}
        </h3>
        <p className="font-display text-sm text-muted-foreground mb-1">
          {restName}
        </p>
        <p className="text-[8px] text-muted-foreground max-w-[180px] mb-3 leading-relaxed">
          Premium {category.toLowerCase()} services built for your success.
        </p>
        <div
          className="text-[8px] px-3 py-1 rounded-full font-semibold"
          style={{ backgroundColor: `hsl(${accentHue}, 70%, 55%)`, color: `hsl(220, 20%, 4%)` }}
        >
          Get Started
        </div>
      </div>

      {/* Bottom feature bar */}
      <div className="grid grid-cols-3 gap-px bg-border/30">
        {["Fast", "Modern", "Reliable"].map((f) => (
          <div key={f} className="bg-card/50 text-center py-1.5">
            <span className="text-[7px] text-muted-foreground">{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExampleWebsitePreview;
