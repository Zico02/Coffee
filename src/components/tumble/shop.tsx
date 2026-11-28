"use client";

import { useEffect, useRef, useState } from "react";
import { BRAND, FOOTER, SHOP } from "../../config";

const BASE = "https://studio.smartduke.com/demo/tumble";
const price = (n: number) => `${BRAND.currency}${n}`;

/** "plain *italic* plain" → text with the starred words in <em> */
function Starred({ text }: { text: string }) {
  return <>{text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}

export function Shop() {
  const root = useRef<HTMLElement>(null);
  const [roast, setRoast] = useState(0);
  const [grind, setGrind] = useState(0);
  const [ordered, setOrdered] = useState(false);
  const [joined, setJoined] = useState(false);
  const r = SHOP.roasts[roast];

  // each block rises into place the first time it comes into view
  useEffect(() => {
    const els = root.current?.querySelectorAll("[data-rv]");
    if (!els) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section ref={root} id="shop" className="tshop">
        <div className="tshop-in">
          <div className="tshop-bag" data-rv>
            <img src={`${BASE}/img/bag.webp`} alt="" draggable={false} />
            <div className="tshop-print" aria-hidden="true">
              <small>{BRAND.name} · N° {String(roast + 1).padStart(2, "0")}</small>
              <b key={r.name}>{r.name}</b>
              <span>{r.notes}</span>
              <i>250 g</i>
            </div>
          </div>

          <div className="tshop-copy">
            <p className="tshop-eyebrow" data-rv><i />{SHOP.eyebrow}</p>
            <h2 data-rv><Starred text={SHOP.title} /></h2>
            <p className="tshop-text" data-rv>{SHOP.text}</p>

            <div className="tshop-roasts" role="radiogroup" aria-label="Roast" data-rv>
              {SHOP.roasts.map((x, i) => (
                <button key={x.name} type="button" role="radio" aria-checked={i === roast} className={i === roast ? "is-on" : ""}
                  onClick={() => { setRoast(i); setOrdered(false); }}>
                  <b>{x.name}</b>
                  <span>{x.notes}</span>
                  <small>{x.origin}</small>
                  <em>{price(x.price)}</em>
                </button>
              ))}
            </div>

            <div className="tshop-grinds" role="radiogroup" aria-label="Grind" data-rv>
              {SHOP.grinds.map((g, i) => (
                <button key={g} type="button" role="radio" aria-checked={i === grind} className={i === grind ? "is-on" : ""}
                  onClick={() => setGrind(i)}>{g}</button>
              ))}
            </div>

            <div className="tshop-buy" data-rv>
              <button type="button" className="tshop-go" onClick={() => setOrdered(true)}>
                {ordered ? `✓ ${SHOP.done}` : <>{SHOP.button} · {price(r.price)} <i aria-hidden="true">→</i></>}
              </button>
              <p aria-live="polite">{r.name}, {SHOP.grinds[grind].toLowerCase()}, every two weeks.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="tfoot">
        <div className="tfoot-in">
          <div className="tfoot-lead">
            <p className="tfoot-line"><Starred text={FOOTER.line} /></p>
            <form className="tfoot-news" onSubmit={(e) => { e.preventDefault(); setJoined(true); }}>
              <label htmlFor="tfoot-email">{FOOTER.news.label}</label>
              {joined ? (
                <p role="status">✓ {FOOTER.news.done}</p>
              ) : (
                <div>
                  <input id="tfoot-email" type="email" required autoComplete="email" placeholder={FOOTER.news.placeholder} />
                  <button type="submit">{FOOTER.news.button} <i aria-hidden="true">→</i></button>
                </div>
              )}
            </form>
          </div>

          <div className="tfoot-visit">
            <h3>{FOOTER.visit.title}</h3>
            <address>{FOOTER.visit.lines.map((l) => <span key={l}>{l}</span>)}</address>
            <dl>{FOOTER.visit.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
          </div>

          {FOOTER.columns.map((c) => (
            <nav key={c.title} className="tfoot-col" aria-label={c.title}>
              <h3>{c.title}</h3>
              {c.links.map((l) => <a key={l} href="#">{l}</a>)}
            </nav>
          ))}
        </div>

        <div className="tfoot-base">
          <a className="tfoot-brand" href="#" aria-label={BRAND.name}>{BRAND.name}<i aria-hidden="true" /></a>
          <span>{FOOTER.small}</span>
          <span className="tfoot-legal">{FOOTER.legal.map((l) => <a key={l} href="#">{l}</a>)}</span>
        </div>
      </footer>
    </>
  );
}
