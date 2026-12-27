import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { EMAIL, LINKEDIN, PHONE } from "./content";
import { useGoToSection } from "./nav";

export const SectionLink = ({ id, className, children, onGo }: { id: string; className?: string; children: ReactNode; onGo?: () => void }) => {
  const go = useGoToSection();
  return (
    <a
      href={`/#${id}`}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        onGo?.();
        go(id);
      }}
    >
      {children}
    </a>
  );
};

export const Header = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className={open ? "bar is-open" : "bar"}>
      <Link to="/" className="wordmark" onClick={() => { close(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>wyattsweb</Link>
      <nav id="site-nav" aria-label="Main">
        <SectionLink id="old-stone-deli" onGo={close}>Samples</SectionLink>
        <SectionLink id="pricing" onGo={close}>Prices</SectionLink>
        <SectionLink id="about" onGo={close}>About</SectionLink>
        <a href={`tel:${PHONE}`}>{PHONE}</a>
      </nav>
      <SectionLink id="contact" className="btn btn-small" onGo={close}>Free preview</SectionLink>
      <button className="burger" aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <i /><i />
      </button>
    </header>
  );
};

export const Footer = () => (
  <footer className="foot">
    <div className="wrap">
      <span className="wordmark">wyattsweb</span>
      <nav aria-label="Footer">
        <Link to="/portfolio">All sample sites</Link>
        <SectionLink id="pricing">Prices</SectionLink>
        <SectionLink id="about">About</SectionLink>
        <a href={`mailto:${EMAIL}`}>Email</a>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </nav>
      <span>© {new Date().getFullYear()} Wyatt Gierer, North Salem, NY</span>
    </div>
  </footer>
);
