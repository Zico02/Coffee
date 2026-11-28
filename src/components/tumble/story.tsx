"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BEATS, BRAND, HERO, NAV, ROOMS } from "../../config";

/** set when the site is served from a sub-path (the studio demo); empty otherwise */
const BASE = "https://studio.smartduke.com/demo/tumble";
const img = (file: string) => `${BASE}/img/${file}`;

/** "plain *italic* plain" → text with the starred words in <em> */
function Starred({ text }: { text: string }) {
  return <>{text.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}

/**
 * The falling beans. `x` is how far to the side each one starts and
 * `drift` how far it wanders on the way (stage units); `at` is when it
 * lets go (0–1 within the fall); `turn` is how far it spins.
 */
const BEANS = [
  { file: "bean-2.webp", x: -7, drift: 9, at: 0.0, turn: 300, size: 5.6 },
  { file: "bean-3.webp", x: -2, drift: -8, at: 0.07, turn: -340, size: 6.4 },
  { file: "bean-5.webp", x: -5, drift: 5, at: 0.14, turn: 240, size: 5 },
  { file: "bean-4.webp", x: 0, drift: 11, at: 0.21, turn: -280, size: 5.8 },
  { file: "bean-2.webp", x: -8, drift: -11, at: 0.28, turn: 360, size: 4.6 },
  { file: "bean-5.webp", x: -3, drift: 7, at: 0.36, turn: -300, size: 6.2 },
  { file: "bean-3.webp", x: 1, drift: -6, at: 0.44, turn: 260, size: 4.8 },
  { file: "bean-4.webp", x: -6, drift: 10, at: 0.52, turn: -220, size: 5.4 },
  { file: "bean-2.webp", x: -1, drift: -9, at: 0.6, turn: 320, size: 4.4 },
  { file: "bean-5.webp", x: -4, drift: 6, at: 0.68, turn: -260, size: 5.2 },
];
/**
 * The ground coffee pouring from the grinder: many small grains, one after
 * another, so it reads as a stream. Each is the photograph of the grounds,
 * very small. `at` is when it leaves the spout (0–1), `x` how far off the
 * middle of the stream it is, `land` where in the basket it ends (both in
 * stage units), `size` its width.
 */
const GRAINS = Array.from({ length: 120 }, (_, i) => {
  const r = (n: number) => { const v = Math.sin((i + 1) * 12.9898 * n) * 43758.5453; return v - Math.floor(v); }; // the same "random" numbers every time
  return { at: (i + r(5) * 0.8) / 120, x: (r(1) - 0.5) * 1.3, land: (r(2) - 0.5) * 9, size: 0.6 + r(3) * 0.9, turn: (r(4) - 0.5) * 500 };
});

export function Story() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const phone = () => window.innerWidth <= 860;
      // one stage unit: a hundredth of the stage's shorter side, so the pictures keep their size on any screen
      const u = () => Math.min(window.innerWidth, window.innerHeight * 1.05) / 100;
      /* The story is laid out on one tall strip, like a real drop: the scoop at the
         top, then the grinder, the basket, the machine and the cup, one screen
         apart. Scrolling moves a camera down the strip. Nothing slides in from the
         sides: the only things that move on their own are the things that fall. */
      const S = () => window.innerHeight * (phone() ? 0.9 : 0.96); // from one station to the next
      const at = (station: number, units = 0) => () => station * S() + units * u();
      const U = (n: number) => () => n * u();

      gsap.set(q(".ts-obj, .ts-word"), { xPercent: -50, yPercent: -50 });
      // where things stand on the strip
      gsap.set(q(".ts-scoop"), { x: U(10), y: U(-24), rotation: -8 });
      gsap.set(q(".ts-grinder"), { y: at(1) });      gsap.set(q(".ts-portafilter"), { x: U(19.3), y: at(2) }); // measured from the pictures: the middle of its basket is straight under the grinder's outlet
      gsap.set(q(".ts-machine"), { y: at(3) });
      gsap.set(q(".ts-saucer"), { y: at(4) });
      /* The cup that flies is the cup in the machine: it starts exactly over it (the place
         and size were measured from the two pictures) and ends on the saucer. */
      const CUP = { x: -4.5, y: 17.2, scale: 0.468 };
      gsap.set(q(".ts-fly"), { x: U(CUP.x), y: at(3, CUP.y), scale: CUP.scale, autoAlpha: 0 });
      // each huge word stands behind its picture, a little above the middle
      q(".ts-word").forEach((w, i) => gsap.set(w, { y: at(i + 1, -9) }));
      // the soft shadow each standing picture casts on the floor: [station, how far below its middle, width]
      const floor = [[1, 33.5, 34], [3, 37, 66], [4, 22, 62]];
      q(".ts-shadow").forEach((sh, i) => gsap.set(sh, { xPercent: -50, yPercent: -50, y: at(floor[i][0], floor[i][1]), width: U(floor[i][2]) }));
      // On a wide screen the words sit in one column on the left and the figures in one on
      // the right, the same place at every stop. On a phone the words go under the picture.
      const half = [34, 12, 38, 26], factsDrop = [0, 17, 12, 0];
      const edge = () => Math.min(52, Math.max(18, window.innerWidth * 0.034)); // the page's side margin
      q(".ts-cap").forEach((c, i) => {
        gsap.set(c, phone()
          ? { xPercent: -50, yPercent: 0, x: 0, y: at(i + 1, half[i] + 5) }
          : { xPercent: 0, yPercent: -50, x: () => edge() - window.innerWidth / 2, y: at(i + 1) });
      });
      q(".ts-facts").forEach((f, i) => gsap.set(f, { xPercent: -100, yPercent: -50, x: () => window.innerWidth / 2 - edge(), y: at(i + 1, factsDrop[i]) }));
      q(".ts-stage")[0].classList.add("is-ready");

      // on a phone the camera stops a little low, so the picture sits above its caption
      const hold = () => (phone() ? 15 : 0);
      const cam = (station: number, units = 0) => () => -(station * S() + (station ? hold() + units : units) * u());

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: reduced ? true : 0.9, invalidateOnRefresh: true },
      });

      /* ── the camera: it travels between stations and almost rests at each one ── */
      const world = q(".ts-world");
      tl.fromTo(world, { y: cam(0, 0) }, { y: cam(0, 5), duration: 5 }, 0);
      tl.to(world, { y: cam(1, -2), duration: 21, ease: "sine.inOut" }, 5);
      tl.to(world, { y: cam(1, 3), duration: 8 }, 26);
      tl.to(world, { y: cam(2, -2), duration: 18, ease: "sine.inOut" }, 34);
      tl.to(world, { y: cam(2, 3), duration: 6 }, 52);
      tl.to(world, { y: cam(3, -2), duration: 16, ease: "sine.inOut" }, 58);
      tl.to(world, { y: cam(3, 3), duration: 15 }, 74);
      tl.to(world, { y: cam(4, 0), duration: 11, ease: "sine.inOut" }, 89);

      tl.to(q(".ts-cue"), { autoAlpha: 0, duration: 3 }, 0.5);

      /* ── the room changes colour on the way to each stop ── */
      const room = q(".ts-room");
      gsap.set(room, { backgroundColor: ROOMS[0] });
      [[9, 11], [37, 10], [60, 10], [89, 9]].forEach(([start, len], i) => tl.to(room, { backgroundColor: ROOMS[i + 1], duration: len, ease: "sine.inOut" }, start));

      /* ── the rail on the right shows which stop you are at ── */
      const ticks = q(".ts-rail li"), stops = [[14, 34], [42, 58], [66, 89], [93, 101]];
      ticks.forEach((t, i) => {
        tl.fromTo(t, { opacity: 0.35 }, { opacity: 1, duration: 3 }, stops[i][0]);
        if (i < ticks.length - 1) tl.to(t, { opacity: 0.35, duration: 3 }, stops[i][1]);
      });

      /* ── the scoop tips, and the beans fall with the camera into the hopper ── */
      tl.to(q(".ts-scoop"), { rotation: -58, x: U(9), duration: 7, ease: "power2.inOut" }, 1);
      q(".ts-bean").forEach((bean, i) => {
        const b = BEANS[i], start = 4 + b.at * 14;
        tl.fromTo(bean, { x: U(b.x - 3), y: U(-13), rotation: 0, autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 1 }, start);
        // gravity: slow off the scoop, fast into the grinder; they end behind the hopper's glass
        tl.to(bean, { y: at(1, -20), rotation: b.turn, duration: 11, ease: "power1.in" }, start);
        tl.to(bean, { x: U(b.x + b.drift), duration: 5.5, ease: "sine.out" }, start);
        tl.to(bean, { x: U(b.x * 0.2), duration: 5.5, ease: "sine.in" }, start + 5.5);
        tl.to(bean, { autoAlpha: 0, duration: 0.8 }, start + 10.4);
      });

      /* ── the grounds pour from the outlet in a thin stream and land in the basket ──
         The outlet is 26 units below the grinder's middle; the basket's middle is the
         portafilter's own middle. Both were measured from the pictures. */
      q(".ts-grain").forEach((grain, i) => {
        const g = GRAINS[i], start = 33 + g.at * 15;
        tl.fromTo(grain, { x: U(g.x), y: at(1, 25.5), rotation: 0, autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, start);
        tl.to(grain, { y: at(2, -0.6), rotation: g.turn, duration: 6.5, ease: "power1.in" }, start);
        tl.to(grain, { x: U(g.land), duration: 2.2, ease: "sine.in" }, start + 4.3); // it spreads out only as it reaches the basket
        tl.to(grain, { autoAlpha: 0, duration: 0.5 }, start + 6.2);
      });

      /* ── the basket travels down and locks into the machine ── */
      // it swings out to the side on the way down, then slides in under the group head from the right
      tl.to(q(".ts-portafilter"), { y: at(3, -6.3), scale: 0.94, duration: 12, ease: "sine.inOut" }, 58.5);
      tl.to(q(".ts-portafilter"), { x: U(56), duration: 7, ease: "sine.inOut" }, 58.5);
      tl.to(q(".ts-portafilter"), { x: U(18), duration: 6.5, ease: "power2.inOut" }, 66);
      tl.to(q(".ts-portafilter"), { autoAlpha: 0, duration: 1.8 }, 72.2);

      /* ── the shot: empty cup, pouring, full ── */
      tl.fromTo(q(".ts-m2"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.5 }, 75.5);
      tl.fromTo(q(".ts-m3"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2.5 }, 83.5);

      /* ── the basket fills while the grounds pour into it ── */
      tl.fromTo(q(".ts-pf-full"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 9, ease: "sine.inOut" }, 39);

      /* ── the cup leaves the machine, flies down and settles on its saucer ──
         At 86 the flying cup appears exactly over the cup in the picture and the
         picture swaps to the machine with an empty tray, so nothing seems to change. */
      const fly = q(".ts-fly");
      tl.to(fly, { autoAlpha: 1, duration: 0.6 }, 85.6);
      tl.fromTo(q(".ts-m0"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 86);
      tl.to(fly, { y: at(3, CUP.y - 5), scale: CUP.scale * 1.08, duration: 2.4, ease: "sine.inOut" }, 86.4); // lifted off the tray
      tl.to(fly, { y: at(4), scale: 1, duration: 10, ease: "power2.inOut" }, 88.6);
      tl.to(fly, { x: U(12), rotation: 9, duration: 5, ease: "sine.inOut" }, 88.6);    // a slow arc out…
      tl.to(fly, { x: 0, rotation: 0, duration: 5, ease: "sine.inOut" }, 93.6);        // …and back in over the saucer
      tl.fromTo(q(".ts-saucer"), { scale: 0.9 }, { scale: 1, duration: 9, ease: "power2.out" }, 90);

      /* ── the huge words drift sideways the whole way down ── */
      q(".ts-word").forEach((w, i) => tl.fromTo(w, { x: U(i % 2 ? -22 : 22) }, { x: U(i % 2 ? 22 : -22), duration: 100 }, 0));

      // the timeline is exactly 100 long, so a position reads as a percentage of the scroll
      tl.to({}, { duration: 0.001 }, 100);
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="tumble" aria-label={`${BRAND.name}: from the bean to the cup`}>
      <div className="ts-stage">
        <header className="ts-head">
          <a className="ts-brand" href="#" aria-label={BRAND.name}>{BRAND.name}<i aria-hidden="true" /></a>
          <nav className="ts-nav" aria-label="Main">{NAV.map((n) => <a key={n} href="#shop">{n}</a>)}</nav>
          <a className="ts-cta" href="#shop">Subscribe</a>
        </header>

        <div className="ts-room" aria-hidden="true" />
        <ol className="ts-rail" aria-hidden="true">{BEATS.map((b) => <li key={b.step}><i />{b.step}</li>)}</ol>

        {/* the strip the camera travels down: everything in it moves together */}
        <div className="ts-window"><div className="ts-world">
          <div className="ts-hero">
            <p className="ts-eyebrow">{HERO.eyebrow}</p>
            <h1 className="ts-title"><Starred text={HERO.title} /></h1>
            <p className="ts-sub">{HERO.sub}</p>
          </div>

          <div className="ts-scene">
            {/* the huge words, behind the pictures */}
            {BEATS.map((b) => <span key={b.word} className="ts-word" aria-hidden="true">{b.word}</span>)}

            <i className="ts-shadow" aria-hidden="true" /><i className="ts-shadow" aria-hidden="true" /><i className="ts-shadow" aria-hidden="true" />

            {/* beans and grounds are drawn before what they fall into, so they disappear inside it */}
            {BEANS.map((b, i) => (
              <img key={i} className="ts-obj ts-bean" src={img(b.file)} alt="" aria-hidden="true" draggable={false} style={{ width: `calc(var(--u) * ${b.size})` }} />
            ))}
            <img className="ts-obj ts-scoop" src={img("scoop.webp")} alt="" aria-hidden="true" draggable={false} />
            <img className="ts-obj ts-grinder" src={img("grinder.webp")} alt="" aria-hidden="true" draggable={false} />
            <div className="ts-obj ts-portafilter" aria-hidden="true">
              <img src={img("portafilter-empty.webp")} alt="" draggable={false} />
              <img className="ts-pf-full" src={img("portafilter.webp")} alt="" draggable={false} />
            </div>
            {GRAINS.map((g, i) => (
              <img key={i} className="ts-obj ts-grain" src={img("grounds.webp")} alt="" aria-hidden="true" draggable={false} style={{ width: `calc(var(--u) * ${g.size.toFixed(2)})` }} />
            ))}
            <div className="ts-obj ts-machine" aria-hidden="true">
              <img src={img("machine-1.webp")} alt="" draggable={false} />
              <img className="ts-m2" src={img("machine-2.webp")} alt="" draggable={false} />
              <img className="ts-m3" src={img("machine-3.webp")} alt="" draggable={false} />
              <img className="ts-m0" src={img("machine-0.webp")} alt="" draggable={false} />
            </div>
            <img className="ts-obj ts-saucer" src={img("saucer.webp")} alt="" aria-hidden="true" draggable={false} />
            <img className="ts-obj ts-fly" src={img("cup-solo.webp")} alt="" aria-hidden="true" draggable={false} />

            {BEATS.map((b) => (
              <div key={b.step} className="ts-cap">
                <p className="ts-step">{b.step} <i /> {b.word}</p>
                <h2>{b.title}</h2>
                <p>{b.text}</p>
              </div>
            ))}
            {BEATS.map((b) => (
              <dl key={b.step} className="ts-facts">
                {b.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
            ))}
          </div>
        </div></div>

        <p className="ts-cue" aria-hidden="true">Scroll <i>↓</i></p>
      </div>
    </section>
  );
}
