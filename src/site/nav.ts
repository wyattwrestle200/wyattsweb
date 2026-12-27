import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Go to a section of the home page from any page. */
export const useGoToSection = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (id: string) => {
      if (pathname === "/") document.getElementById(id)?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" });
      else navigate(`/#${id}`);
    },
    [navigate, pathname]
  );
};
