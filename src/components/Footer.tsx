import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-primary-foreground py-12 md:py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 md:gap-8 mb-10">
          {/* Brand */}
          <div>
            <span className="font-logo text-2xl md:text-3xl font-bold mb-4 block tracking-wide">Wyatt's Web</span>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              Strategic web design that helps local businesses get more customers.
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/60">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => scrollToSection("services")} 
                className="text-primary-foreground/70 hover:text-accent transition-colors text-left text-sm"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection("about")} 
                className="text-primary-foreground/70 hover:text-accent transition-colors text-left text-sm"
              >
                About
              </button>
              <Link 
                to="/portfolio" 
                className="text-primary-foreground/70 hover:text-accent transition-colors text-sm"
              >
                Portfolio
              </Link>
              <button 
                onClick={() => scrollToSection("contact")} 
                className="text-primary-foreground/70 hover:text-accent transition-colors text-left text-sm"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-primary-foreground/60">
              Get In Touch
            </h4>
            <div className="space-y-2 text-sm">
              <a 
                href="mailto:wyattswebsites@gmail.com" 
                className="flex items-center gap-1 text-primary-foreground/70 hover:text-accent transition-colors"
              >
                wyattswebsites@gmail.com
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a 
                href="tel:914-471-0267" 
                className="text-primary-foreground/70 hover:text-accent transition-colors block"
              >
                914-471-0267
              </a>
              <p className="text-primary-foreground/70">
                Westchester County, NY
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-primary-foreground/10">
          <p className="text-primary-foreground/50 text-sm text-center">
            © {currentYear} wyattsweb. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
