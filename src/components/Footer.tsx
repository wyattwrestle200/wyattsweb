import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 border-t border-border/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-extrabold gradient-text tracking-tight">wyattsweb</span>
          </div>
          
          <div className="flex items-center gap-8">
            {["Services", "Pricing", "About", "Contact"].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-muted-foreground hover:text-foreground transition-colors text-sm uppercase tracking-widest"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/wyattjgierer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <p className="text-muted-foreground text-sm font-light">
              © {new Date().getFullYear()} wyattsweb
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
