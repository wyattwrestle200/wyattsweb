import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource/caprasimo";
import "@fontsource-variable/figtree";
import "./index.css";
import "./site/site.css";

createRoot(document.getElementById("root")!).render(<App />);
