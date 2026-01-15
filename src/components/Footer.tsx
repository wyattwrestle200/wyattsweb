import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold gradient-text">WG</span>
            <span className="text-muted-foreground">|</span>
            <span className="text-muted-foreground">Wyatt Gierer</span>
          </div>
          
          <div className="flex items-center gap-8">
            <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
              Services
            </a>
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>

          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Wyatt Gierer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
