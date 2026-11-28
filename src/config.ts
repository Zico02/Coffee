/**
 * Everything you would change to make this yours lives here: the
 * brand, the words of the story, and what is for sale at the end.
 * The pictures are cut-outs in /public/img.
 */

export const BRAND = {
  name: "Tumble",
  tagline: "Small-batch roasters · Porto",
  currency: "€",
};

export const NAV = ["Coffee", "Roastery", "Subscribe", "Visit"];

export const HERO = {
  eyebrow: "Roasted on Tuesdays, gone by Friday",
  /** words inside *stars* are set in italic, in the accent colour */
  title: "Good things *fall* into place.",
  sub: "Scroll, and follow one handful of beans all the way to the cup.",
};

/**
 * The four beats of the story. `word` is the huge word that crosses
 * the screen behind the pictures; the rest is the small caption.
 */
export const BEATS = [
  { word: "Fresh", step: "01", title: "Beans, by the handful", text: "Picked ripe in Huila and Sidama, roasted in ten-kilo batches, and never older than a week when they reach you.",
    facts: [["Origin", "Huila · Sidama"], ["Roasted", "Every Tuesday"], ["Batch", "10 kg"]] },
  { word: "Ground", step: "02", title: "Ground to order", text: "Burrs, not blades. Coarse for the press, fine for the machine, and only ever seconds before the water.",
    facts: [["Burrs", "64 mm, flat"], ["Dose", "18 g"], ["Grind", "Fine"]] },
  { word: "Pulled", step: "03", title: "Twenty-eight seconds", text: "Eighteen grams in, thirty-six out. Nine bars of pressure and a little patience.",
    facts: [["Pressure", "9 bar"], ["Yield", "36 g"], ["Time", "28 s"]] },
  { word: "Yours", step: "04", title: "And then it is yours", text: "Short, dark and sweet, with a crema the colour of toffee.",
    facts: [["Serve", "At 65 °C"], ["Notes", "Cocoa, toffee"], ["Best", "Right now"]] },
];

/** The colour of the room at each stop: the opening, then one for each beat. */
export const ROOMS = ["#19110c", "#a23d1c", "#1c3a2d", "#12161d", "#99601a"];

export const SHOP = {
  eyebrow: "Take it home",
  title: "A bag on your doorstep, *every other week.*",
  text: "Whole bean or ground for how you brew. Skip, pause or cancel whenever you like.",
  /** the first one is selected when the page opens */
  roasts: [
    { name: "Daybreak", notes: "Honey, apricot, black tea", origin: "Sidama, Ethiopia", price: 14 },
    { name: "Slow Hand", notes: "Cocoa, hazelnut, brown sugar", origin: "Huila, Colombia", price: 13 },
    { name: "Night Shift", notes: "Dark chocolate, cherry, smoke", origin: "A blend, roasted dark", price: 13 },
  ],
  grinds: ["Whole bean", "Espresso", "Filter", "Press"],
  button: "Start my subscription",
  done: "You’re in. The first bag ships Tuesday.",
};

export const FOOTER = {
  /** words inside *stars* are set in italic, in the accent colour */
  line: "See you at the *counter.*",
  news: { label: "One email, every roast day", placeholder: "you@example.com", button: "Join", done: "You’re on the list." },
  visit: {
    title: "The roastery",
    lines: ["Rua do Almada 112", "4050-031 Porto"],
    hours: [["Tue – Fri", "8 – 18"], ["Sat – Sun", "9 – 16"], ["Mon", "Closed"]],
  },
  columns: [
    { title: "Coffee", links: ["Daybreak", "Slow Hand", "Night Shift", "Gift a bag"] },
    { title: "Tumble", links: ["Our farmers", "Brew guides", "Wholesale", "Careers"] },
    { title: "Follow", links: ["Instagram", "TikTok", "YouTube"] },
  ],
  small: "© Tumble Coffee. A fictional roaster.",
  legal: ["Privacy", "Terms"],
};
