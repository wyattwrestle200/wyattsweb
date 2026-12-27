import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import wyatt from "@/assets/site/wyatt.webp";
import { sampleSites } from "@/data/sampleSites";
import { EMAIL, PHONE, total, trades, type OfferId, type TradeId } from "@/site/content";
import { Footer, Header, SectionLink } from "@/site/Chrome";
import ContactForm from "@/site/ContactForm";
import Prices from "@/site/Prices";
import Tilt from "@/site/Tilt";
import { featured, useStreet } from "@/street/useStreet";

const steps = [
  { title: "First, tell me about your business", text: "Call or send a message. I'll look over your current website and social pages too, and tell you what I'd fix. That's free." },
  { title: "Then see your homepage", text: "I design a preview made for you. You haven't paid anything yet." },
  { title: "Love it? We open.", text: "I build the rest and put it on your domain. If you don't love it, you owe nothing." },
];

const Index = () => {
  const { hash, state } = useLocation();
  const navigate = useNavigate();
  const [typed, setTyped] = useState("");
  const [tradeId, setTradeId] = useState<TradeId>("restaurant");
  const [picked, setPicked] = useState<OfferId[]>([]);
  const trade = trades.find((t) => t.id === tradeId)!;
  const business = typed.trim();
  const street = useStreet(business || "Your Name Here", trade, (state as { from?: string } | null)?.from);

  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [hash]);

  const stepInside = useCallback(
    async (slug: string) => {
      void import("./ExampleSite");
      document.body.classList.add("is-entering");
      await street?.enter(slug);
      document.body.classList.remove("is-entering");
      navigate(`/#${slug}`, { replace: true, state: { from: slug } });
      navigate(`/example/${slug}`);
    },
    [navigate, street]
  );

  // The shop windows themselves are clickable too.
  useEffect(() => {
    if (!street) return;
    const find = (e: MouseEvent) =>
      (e.target as HTMLElement).closest("a,button,input,label,textarea,.sheet,.bar,.form") ? undefined : street.shopAt(e.clientX, e.clientY);
    const click = (e: MouseEvent) => {
      const slug = find(e);
      if (slug) void stepInside(slug);
    };
    const hover = (e: MouseEvent) => (document.body.style.cursor = find(e) ? "pointer" : "");
    addEventListener("click", click);
    addEventListener("mousemove", hover, { passive: true });
    return () => {
      removeEventListener("click", click);
      removeEventListener("mousemove", hover);
      document.body.style.cursor = "";
    };
  }, [street, stepInside]);

  const { chosen, once, monthly } = total(picked);
  const draft = [
    business && `Hi Wyatt, I run ${business}, ${trade.noun}. I'd like a free homepage preview.`,
    chosen.length && `${business ? "" : "Hi Wyatt. "}I'm interested in: ${chosen.map((o) => o.name).join(", ")} ($${once} to start${monthly ? `, $${monthly} a month` : ""}).`,
  ].filter(Boolean).join("\n\n");

  return (
    <div className="ws home">
      <Header />
      <main>
        <section className="stop hero" data-stop>
          <div className="wrap">
            <div className="hero-copy">
              <h1>
                <span><b>See your new</b></span> <span><b>website before</b></span> <span><b>you pay for it.</b></span>
              </h1>
              <p className="lede">
                I'm Wyatt. I build websites and run social media for local businesses in Westchester. Type your name and watch the shop.
              </p>
              <form className="try" onSubmit={(e) => { e.preventDefault(); (document.activeElement as HTMLElement | null)?.blur(); }}>
                <div className="try-name">
                  <label htmlFor="biz" className="sr-only">Your business name</label>
                  <input id="biz" value={typed} maxLength={26} autoComplete="organization" placeholder="Your business name" onChange={(e) => setTyped(e.target.value)} />
                  <SectionLink id="contact" className="btn">Make it real, free</SectionLink>
                </div>
                <fieldset>
                  <legend className="sr-only">What kind of business?</legend>
                  {trades.map((t) => (
                    <label key={t.id} className="trade">
                      <input type="radio" name="trade" value={t.id} checked={t.id === tradeId} onChange={() => setTradeId(t.id)} />
                      <span>{t.label}</span>
                    </label>
                  ))}
                </fieldset>
              </form>
            </div>
          </div>
        </section>

        {featured.map((s, i) => (
          <section key={s.slug} id={s.slug} className="stop" data-stop>
            <div className="caption">
              <img className="flat-shot" src={s.image} alt={`Homepage of the ${s.name} sample site`} loading="lazy" />
              <h2>{s.name}</h2>
              <p>{i === 0 ? "I made up these four businesses to show what yours could look like. Every window is a full website." : s.description}</p>
              <div className="caption-go">
                <a href={`/example/${s.slug}`} className="btn btn-sun" onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); void stepInside(s.slug); }}>
                  Step inside
                </a>
                {i === featured.length - 1 && <Link to="/portfolio" className="quiet">See all {sampleSites.length} samples</Link>}
              </div>
            </div>
          </section>
        ))}

        {steps.map((s, i) => (
          <section key={s.title} id={i === 0 ? "how" : undefined} className="stop" data-stop>
            <div className="caption">
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          </section>
        ))}

        <div className="sheet" id="sheet">
          <Prices picked={picked} onChange={setPicked} />
          <section className="about wrap" id="about">
            <Tilt className="about-photo" max={12}>
              <img src={wyatt} alt="Wyatt Gierer" width={480} height={600} loading="lazy" />
            </Tilt>
            <div>
              <h2>Hi, I'm Wyatt</h2>
              <p>
                I'm a college freshman from North Salem. The number on this page is my own phone, and when something on your
                site needs changing, I'm the one who changes it.
              </p>
              <p>
                I started building online at 13. Since then I've grown a TikTok account to 16K followers and more than 800K
                likes, filming and editing every video myself. I run the Instagram for Open Stable Foundation, and as an
                intern at a beverage startup I ran a 200-person survey on marketing trends.
              </p>
              <p>
                Plenty of good local businesses have a website from years ago and a social page nobody has posted on in
                months. I fix both.
              </p>
            </div>
          </section>
        </div>

        <section className="stop contact" id="contact" data-stop>
          <div className="wrap">
            <div className="contact-copy">
              <h2>{business ? `Let's open ${business}` : "Let's open your shop"}</h2>
              <p className="lede">Tell me what you do and where you are. I'll write back within 48 hours.</p>
              <a className="phone" href={`tel:${PHONE}`}>{PHONE}</a>
              <a className="quiet" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            <ContactForm draft={draft} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
