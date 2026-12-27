import { useEffect } from "react";
import { Link } from "react-router-dom";
import { sampleSites } from "@/data/sampleSites";
import { Footer, Header, SectionLink } from "@/site/Chrome";
import Tilt from "@/site/Tilt";

const Portfolio = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="ws page">
      <Header />
      <main className="wrap gallery">
        <div className="gallery-head">
          <h1>Ten made-up businesses, ten different looks</h1>
          <p className="lede">Open any of them and scroll through the whole site.</p>
        </div>
        {sampleSites.map((s) => (
          <Link key={s.slug} to={`/example/${s.slug}`} className="shot">
            <Tilt>
              <img src={s.image} alt={`Homepage of the ${s.name} sample site`} width={1120} height={700} loading="lazy" />
            </Tilt>
            <h2>{s.name}</h2>
            <p>{s.description}</p>
          </Link>
        ))}
        <div className="gallery-end">
          <h2>Yours could be next</h2>
          <SectionLink id="contact" className="btn">Get my free preview</SectionLink>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
