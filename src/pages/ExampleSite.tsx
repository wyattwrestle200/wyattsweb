import { Suspense, useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getSampleSite } from "@/data/sampleSites";
import { SectionLink } from "@/site/Chrome";
import NotFound from "./NotFound";

// Only the sample sites use these fonts, so the main pages never download them.
const SAMPLE_FONTS =
  "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter+Tight:wght@300;400;500;600;700;800;900&family=Fraunces:ital,wght@0,600;0,900;1,600;1,900&family=Caveat:wght@500&family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600&family=Fredoka:wght@500;600&family=Nunito:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap";

const ExampleSite = () => {
  const { slug } = useParams<{ slug: string }>();
  const [params] = useSearchParams();
  const site = getSampleSite(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!site) return <NotFound />;
  const SiteComponent = site.component;
  const sample = (
    <div className="sample-body">
      <link rel="stylesheet" href={SAMPLE_FONTS} />
      <Suspense fallback={<div className="sample-loading" />}>
        <SiteComponent />
      </Suspense>
    </div>
  );

  // Bare render, used to capture the thumbnails
  if (params.get("preview") === "1") return sample;

  return (
    <div className="sample-page">
      <div className="ws sample-bar">
        {site.featured ? <Link to={`/#${site.slug}`} state={{ from: site.slug }}>Back to the street</Link> : <Link to="/portfolio">All samples</Link>}
        <span>Sample for a made-up business</span>
        <SectionLink id="contact" className="btn btn-small">Get one like this</SectionLink>
      </div>
      {sample}
      <div className="ws sample-end">
        <h2>Want a site like this for your business?</h2>
        <p className="lede">Tell me about it and I'll design your homepage for free, before you pay anything.</p>
        <SectionLink id="contact" className="btn">Get my free preview</SectionLink>
      </div>
    </div>
  );
};

export default ExampleSite;
