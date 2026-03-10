import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-display text-lg font-black tracking-tighter gradient-text">wyattsweb</span>

          <div className="flex items-center gap-6">
            {["Services", "Pricing", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-muted-foreground hover:text-foreground transition-colors text-[11px] uppercase tracking-[0.15em]"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/wyattjgierer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <p className="text-muted-foreground text-xs">
              © {new Date().getFullYear()} wyattsweb
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
