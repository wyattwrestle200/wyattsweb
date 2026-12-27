import { lazy, Suspense } from "react";
import { BrowserRouter, MemoryRouter, Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import Portfolio from "./pages/Portfolio";
import NotFound from "./pages/NotFound";

const ExampleSite = lazy(() => import("./pages/ExampleSite"));

// The standalone preview build has no server behind it, so it keeps routes in memory.
const Router = import.meta.env.VITE_STANDALONE ? MemoryRouter : BrowserRouter;

const App = () => (
  <Router>
    <canvas id="street" aria-hidden="true" />
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/example/:slug" element={<ExampleSite />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </Router>
);

export default App;
