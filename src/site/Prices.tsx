import { offers, priceText, total, type OfferId } from "./content";
import { SectionLink } from "./Chrome";

interface Props { picked: OfferId[]; onChange: (next: OfferId[]) => void }

const Prices = ({ picked, onChange }: Props) => {
  const toggle = (id: OfferId) => {
    if (picked.includes(id)) return onChange(picked.filter((x) => x !== id));
    // A business has one website, so the two sites swap places.
    const other = id === "starter" ? "business" : id === "business" ? "starter" : null;
    onChange([...picked.filter((x) => x !== other), id]);
  };
  const { chosen, once, monthly, deals } = total(picked);
  const isFull = picked.length === 3 && ["starter", "care", "social"].every((x) => picked.includes(x as OfferId));

  return (
    <section id="pricing" className="prices wrap">
      <div className="prices-head">
        <h2>Flip on what you need</h2>
        <p>These are my real prices. Switch things on to see what's included and what it adds up to.</p>
      </div>
      <div className="offers">
        {offers.map((o) => {
          const on = picked.includes(o.id);
          return (
            <div key={o.id} className={on ? "offer is-on" : "offer"}>
              <button type="button" role="switch" aria-checked={on} onClick={() => toggle(o.id)}>
                <span className="switch" aria-hidden="true"><i /></span>
                <span className="offer-name">{o.name}</span>
                <span className="offer-price">{priceText(o)}</span>
                <span className="offer-summary">{o.summary}</span>
              </button>
              <div className="offer-more" {...(on ? {} : { inert: "" })}>
                <div>
                  <ul>{o.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                  {o.note && <p>{o.note}</p>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <aside className="receipt-spot" aria-label="Your total">
        <div className="receipt">
          <p className="receipt-title">Your list</p>
          <div className="receipt-lines">
            {chosen.length === 0 && <p className="receipt-empty">Nothing on it yet. Not sure? Start with the free preview.</p>}
            {chosen.map((o) => (
              <p key={o.id} className="receipt-line"><span>{o.name}</span><span>{priceText(o)}</span></p>
            ))}
            {deals.map((d) => (
              <p key={d.name} className="receipt-line is-deal"><span>{d.name}</span><span>{d.saves}</span></p>
            ))}
          </div>
          <dl aria-live="polite">
            <div><dt>To start</dt><dd key={`o${once}`}>${once}</dd></div>
            <div><dt>Each month</dt><dd key={`m${monthly}`}>${monthly}</dd></div>
          </dl>
          <SectionLink id="contact" className="btn btn-ink">{chosen.length ? "Send Wyatt this list" : "Get my free preview"}</SectionLink>
          <p className="receipt-foot">Cancel monthly plans anytime.</p>
        </div>
        {!isFull && (
          <button type="button" className="full" onClick={() => onChange(["starter", "care", "social"])}>
            Or get the full package: website, care and social for $399, then $179 a month
          </button>
        )}
      </aside>
    </section>
  );
};

export default Prices;
