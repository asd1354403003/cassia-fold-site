'use strict';

const products = [
  {
    "id": "sharon",
    "num": "01",
    "name": "Sharon’s Bloom",
    "price": 52,
    "subtitle": "Flower Agate, Amazonite & Garnet Bracelet",
    "tag": "Warm & Botanical",
    "studio": "images/sku-01-sharon.png",
    "real": "images/sku-01-sharon-real.jpg",
    "cardFront": "For the good things beginning to open.",
    "cardBack": "Wood · Grain Rain — A green leaf opens after rain.",
    "cardRef": "Song 2:1",
    "story": [
      "The first flowers are easy to miss. Look closely and a whole field opens in the curve of a single bead.",
      "Clouds of petal pink drift through large rounds of flower agate, broken by cool green amazonite and tiny garnet spacers. In the Chinese tradition of the five elements, Wood belongs to spring, when a folded leaf begins to open. A little red among the greens hints at the warmer days ahead.",
      "Turn the bracelet slowly to find a bloom you like best. Give it to someone starting a garden, a new job, or a life in a different city."
    ]
  },
  {
    "id": "lydia",
    "num": "02",
    "name": "Lydia’s Thread",
    "price": 56,
    "subtitle": "Amethyst & Clear Quartz Bracelet (Silver-Tone Caps)",
    "tag": "Amethyst & Quartz",
    "studio": "images/sku-02-lydia.png",
    "real": "images/sku-02-lydia-real.jpg",
    "cardFront": "For the table where there is always another chair.",
    "cardBack": "Metal · White Dew — Clear water along a quiet bank.",
    "cardRef": "Acts 16:14",
    "story": [
      "Imagine a length of purple cloth laid out by a river. Along one edge, the water stitches a fine line of light.",
      "Amethyst and clear quartz meet at a pale green focal bead framed by patterned silver-tone caps. The contrast recalls White Dew, an early autumn turning point in the Chinese calendar. Metal is the element of that season, echoed here in the fine edges of the bead caps.",
      "Slip the bracelet just below a white cuff and let a sliver of violet show as you move. It makes a thoughtful thank-you for someone who always finds room for another place at the table."
    ]
  },
  {
    "id": "ophir",
    "num": "03",
    "name": "Ophir Light",
    "price": 62,
    "subtitle": "Golden Rutilated Quartz Bracelet",
    "tag": "Golden Rutilated",
    "studio": "images/sku-03-ophir.png",
    "real": "images/sku-03-ophir-real.jpg",
    "cardFront": "For the wisdom worth more than gold.",
    "cardBack": "Earth · Late Summer — Grain heavy on the stem.",
    "cardRef": "Job 28:16",
    "story": [
      "Some things are worth more than their weight in gold. A good question, for instance, or an afternoon with the person who taught you to ask it.",
      "Fine strands of rutile cross the large quartz beads at different angles, catching light like straw left in a field. In Chinese thought, yellow is the color of Earth, one of the five elements. Here it takes the color of late summer, when the grain is heavy on the stem.",
      "Roll a bead beneath your thumb and watch a single thread come into view. Tuck a line of hard-won advice into the box for a graduate."
    ]
  }
];

const founder = [
  "At my market table, I like to turn a bead slowly in the light. Sometimes a flower appears in the agate just as I’m about to put it down.",
  "I’m the founder of Cassia Fold. I hold a doctorate in Chinese medicine. What stays with me after years of reading the old texts is the patience of their authors. One writer paused over a strip of cassia bark, noting the crease where it curled.",
  "I still think of the five phases when I choose colors. A sliver of white between two deep violets reminds me of autumn light coming through thinning leaves.",
  "As a Christian, I see each stone as a small part of the order of creation. In quiet prayer, I try to discern who might be waiting for a word from me. Sometimes my thumb comes to rest on a bead and I remember a name.",
  "In a psalm I love, the king’s robes carry the scent of cassia. I imagine it lingering in a fold of cloth. That’s how I came to name this shop.",
  "Inside each folded card, I’ve left room for a line only the two of you will understand.",
  "— Founder, Cassia Fold"
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const product = id => products.find(item => item.id === id);
const main = $('#content');
const dialog = $('#overlay');
const sizes = { S: '6.0"', M: '6.5"', L: '7.0"', XL: '7.5"' };
const sizeNotes = { S: 'Petite / Snug', M: 'Most Common', L: 'Relaxed / Standard', XL: 'Generous Fit' };
const sizeLabel = size => `${size} · ${sizes[size]}`;
const badge = 'Sample Layout · Verified customer reviews go live after launch';
const paragraphs = copy => copy.map(text => `<p>${text}</p>`).join('');
const paths = {
  menu: 'M2 5h20M2 12h20M2 19h20',
  left: 'M15 5l-7 7 7 7', right: 'M9 5l7 7-7 7',
  arrow: 'M2 12h19m-6-6 6 6-6 6', upRight: 'M5 19 19 5M6 5h13v13',
  close: 'm5 5 14 14M19 5 5 19', plus: 'M4 12h16M12 4v16', minus: 'M4 12h16',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5.5 5.5',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21c0-4.7 3.5-7.4 8-7.4s8 2.7 8 7.4',
  bag: 'M4.6 7.5h14.8L21 22H3L4.6 7.5Zm4 1V5.6a3.4 3.4 0 0 1 6.8 0v2.9',
  gift: 'M2 8h20v4H2zM4 12v9h16v-9M12 8v13M12 8c-9 0-8-5.5-5-5.5 2.6 0 4 3 5 5.5Zm0 0c9 0 8-5.5 5-5.5-2.6 0-4 3-5 5.5Z',
  truck: 'M2 6h12v12H8m-5 0H2v-6m12-3h4l4 5v4h-2m-4 0h-2M1 9h6M4 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm12 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z',
  photo: 'M7 3h14v14H7zM3 7v14h14M8 15l5-5 3 3 2-2 3 3M17 7h.1',
  zoom: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5.5 5.5M7 10.5h7M10.5 7v7',
  gem: 'M2 9l5-5h10l5 5-10 12ZM2 9h20M7 4 6 9l6 12 6-12-1-5M6 9l6-5 6 5',
  thread: 'M16 9c6-8 9-8 3 0L6 20ZM5 17C0 12 5 3 11 4m-2 18c5 0 10-2 12-7M3 13a2 2 0 1 1 4 0 2 2 0 1 1-4 0ZM6 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0Z',
  return: 'M3 9a9.3 9.3 0 1 1 .3 7M3 4v5h5m0 3 3 3 5-6',
  check: 'M4 13l5 5L20 6',
  instagram: 'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5Zm8 9a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM17 7h.2',
  tiktok: 'M13 3h3a6 6 0 0 0 5 5v3a9 9 0 0 1-5-2v7a6 6 0 1 1-7-6v3.1a3 3 0 1 0 4 2.9Z',
  copy: 'M8 8h12v13H8zM4 16V3h11'
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
const sprig = `<svg class="sprig" viewBox="0 0 82 42" aria-hidden="true">
  <path d="M3 36C27 32 50 21 70 7M20 32C13 23 14 17 14 12 25 17 25 26 20 32ZM31 28Q27 11 39 4Q41 17 31 28ZM44 22Q44 9 56 3Q54 16 44 22ZM58 15Q66 3 80 4 72 14 58 15ZM24 31Q36 28 49 37Q36 41 24 31ZM40 24Q58 20 65 27Q52 31 40 24ZM54 18Q69 14 77 19Q65 24 54 18Z"/>
  <path d="M19 32 16 19m15 9 5-17m8 11 8-13m6 6 15-8M25 31l17 5m-2-12 18 2m-4-8 16 1"/>
</svg>`;
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

function read(key, fallback) {
  try { return JSON.parse(sessionStorage.getItem('cf.' + key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { sessionStorage.setItem('cf.' + key, JSON.stringify(value)); }
  catch { /* The preview also works with storage disabled. */ }
}

let cart = read('cart', []);
let welcomeApplied = read('discount', false);
let joined = read('joined', false);
let sizeChoice = 'M';
let qty = 1;
let currentPhoto = 'studio';
let currentProduct;
let filter = 'all';
let sortBy = 'featured';
const pair = [{id:'sharon',size:'M',qty:1}, {id:'lydia',size:'M',qty:1}];

function sizePills(selected = 'M') {
  return `<div class="sizes" role="group" aria-label="Wrist size">${Object.keys(sizes).map(s =>
    `<button data-size="${s}" aria-pressed="${selected === s}">${sizeLabel(s)}</button>`
  ).join('')}</div>`;
}

function sizeSelect(label, selected = 'M') {
  return `<select aria-label="${label} wrist size">${Object.keys(sizes).map(s =>
    `<option value="${s}" ${selected === s ? 'selected' : ''}>${sizeLabel(s)}</option>`
  ).join('')}</select>`;
}

function card(p) {
  return `<article class="product-card">
    <div class="photo">
      <a href="#product/${p.id}" aria-label="View ${p.name}">
        <img src="${p.studio}" alt="${p.name} — ${p.subtitle}" width="1152" height="864">
        <img class="alternate" src="${p.real}" loading="lazy" alt="${p.name} in natural light">
      </a>
      <button class="swap icon" data-swap aria-pressed="false" aria-label="Toggle natural-light photo of ${p.name}" title="Switch photos">${icon('photo')}</button>
    </div>
    <a class="product-title" href="#product/${p.id}"><h3><small>${p.num} ·</small> ${p.name}</h3><span>$${p.price}</span></a>
    <p class="sub">${p.subtitle}</p>
    ${sizePills()}
    <button class="btn outline" data-add="${p.id}">${icon('plus')}Quick Add</button>
  </article>`;
}

const heading = title => `<h2 class="ornament">${title}</h2>`;
function reviews(list) {
  const samples = {
    sharon: 'In the afternoon sun I can see a tiny pink flower in one of the beads.',
    lydia: 'I left a line inside the card for my sister. She keeps it on her bookshelf.',
    ophir: 'Every time I turn my wrist, a different gold thread catches the light.'
  };
  return `<section class="reviews section wrap">
    ${heading('Customer Reviews')}
    <div class="grid">${list.map(p => `<article>
      <span class="sample">${badge}</span><blockquote>“${samples[p.id]}”</blockquote>
      <div class="eyebrow">${p.name}</div></article>`).join('')}</div>
  </section>`;
}

function note(p) {
  return `<div class="paper">${sprig}<blockquote>${p.cardFront}</blockquote>
    <span>${p.cardBack}</span><small>${p.cardRef}</small></div>`;
}

function founderNote() {
  return `<section class="founder section">
    <div class="prose"><div class="center">${sprig}<h2>Founder’s Note</h2></div>
    ${paragraphs(founder)}</div></section>`;
}

function newsletter() {
  if (joined) return `<div class="joined" role="status">Welcome to the Fold. Your first-order code is ready.
    <button class="text-link" data-apply>${icon('copy')} Copy &amp; Apply WELCOME15</button></div>`;
  return `<form class="newsletter"><h3>Join the Fold — 15% Off Your First Order</h3>
    <div class="field"><input aria-label="Email address" type="email" required autocomplete="email" placeholder="Email address">
    <button aria-label="Join the Fold">Join ${icon('arrow')}</button></div></form>`;
}

function home() {
  return `<section class="hero">
    <a class="hero-image" href="#product/sharon" aria-label="Shop Sharon’s Bloom">
      <img src="images/hero-sharon.png" alt="Sharon’s Bloom in a sunlit palm" width="2172" height="724" fetchpriority="high">
    </a>
    <div class="hero-copy">
      ${sprig}
      <h1>A stone to keep.<br><em>A note to unfold.</em></h1>
      <p>Natural stone bracelets, hand-strung to order.</p>
      <div class="actions"><a class="btn" href="#shop">Shop the Opening Trio ${icon('arrow')}</a>
        <a href="#bundles" class="text-link">Build a 2-Bracelet Pair</a></div>
    </div>
  </section>
  <section class="opening wrap">
    ${heading('The Opening Trio')}
    <div class="grid">${products.map(card).join('')}</div>
  </section>
  <section class="pair-promo section center">
    <div class="wrap"><div class="eyebrow">Bundles &amp; Offers</div>
    <h2>Pair Any Two Bracelets</h2>
    <p>Unlock Free US Shipping ($75+) &amp; Automatic $15 Off Orders $100+</p>
    <div class="pair-example"><span>Sharon’s Bloom + Lydia’s Thread</span><span><s>$108</s> → $93 + Free Shipping</span></div>
    <a href="#bundles" class="btn">Build Your Pair ${icon('arrow')}</a></div>
  </section>
  <section class="gift wrap section split">
    <div class="stationery">${note(products[0])}</div>
    <div class="copy"><div class="eyebrow">Inside every box</div>
      <h2>The gift box &amp; <br>folded note</h2>
      <p>Each bracelet rests in a linen drawstring pouch, tucked into a rigid keepsake box. A folded reflection card pairs the colors of the stones with a season and a verse.</p>
      <p>Open it to find space for a line in your own handwriting.</p>
      <a class="text-link" href="#product/sharon">Discover Sharon’s Bloom ${icon('arrow')}</a>
    </div>
  </section>
  ${founderNote()}
  <section class="trust" aria-label="Our commitments">${[
    ['gem','Natural Unheated Stones'],['thread','Hand-Strung to Order'],
    ['truck','Free US Shipping $75+'],['return','30-Day Returns · 90-Day Restringing']
  ].map(([id,label]) => `<div>${icon(id)}<span>${label}</span></div>`).join('')}</section>
  ${reviews(products)}
  <section class="community center"><h2>Follow @cassiafold</h2>${$('.socials').innerHTML}</section>
  <section class="capture center section">${sprig}<div class="signup">${newsletter()}</div></section>`;
}

function shop() {
  return `<section class="wrap view"><div class="page-title"><h1>Shop All</h1>
    <p>Natural stone bracelets, hand-strung to order.</p></div>
    <div class="filters">
      <div class="chips" role="group" aria-label="Filter by stone or tone">
      ${[{id:'all',tag:'All (3)'},...products].map(p =>
        `<button data-filter="${p.id}" aria-pressed="${filter === p.id}">${p.tag}</button>`).join('')}
      </div>
      <label>Sort by <select id="sort">
        ${[['featured','Featured'],['asc','Price: Low to High'],['desc','Price: High to Low']].map(([id,label]) =>
          `<option value="${id}" ${sortBy === id ? 'selected' : ''}>${label}</option>`).join('')}
      </select></label>
    </div><div class="grid" id="collection" aria-live="polite">${collection()}</div></section>`;
}

function collection() {
  const list = products.filter(p => filter === 'all' || p.id === filter);
  if (sortBy !== 'featured') list.sort((a,b) => (a.price - b.price) * (sortBy === 'asc' ? 1 : -1));
  return list.map(card).join('');
}


const care = 'Roll the bracelet over your hand without tugging the cord. Take it off before bathing or swimming. Keep it away from perfume, wipe the beads with a soft dry cloth, and store it in its linen pouch.';
const provenance = 'We select natural, unheated stones for their color and markings, then string each bracelet to order. Our names draw on verses and seasons. They do not identify a mine or country of origin.';
const variation = 'Each bead has its own color, veining and inclusions. The studio and natural-light photos show how the same design can look in different light. Your bracelet will have its own pattern.';
const restringing = 'Restringing is complimentary for 90 days after delivery. Save any loose beads and reply to your order confirmation with your wrist measurement and a photo of the bracelet.';
const shipping = 'Tracked USPS Ground Advantage is complimentary on US merchandise subtotals of $75 or more, before discounts. Shipping is $5.95 below $75. Allow an estimated 2–5 days in transit after dispatch. Some destinations take longer.';
const returns = 'Returns are welcome within 30 days of delivery. Reply to your order confirmation with the piece you’d like to return for instructions.';
const support = 'Your confirmation email includes your order number. Reply to that email for help with sizing, a return or a change to your order. Once your bracelet ships, you’ll receive a tracking link by email.';
const faq = [
  ['How long does US shipping take?', shipping],
  ['Will my bracelet look exactly like the photographs?', variation],
  ['How do I choose a wrist size?', 'Measure just below your wrist bone and use our <a href="#sizing-care">wrist size calculator</a> to choose a snug or relaxed fit.'],
  ['Do you offer free restringing?', restringing],
  ['Can I return my bracelet?', returns],
  ['What comes in the gift box? Can I personalize the note?', 'Every bracelet comes in a linen drawstring pouch and rigid keepsake box with a folded reflection card. We leave space inside for you to add a handwritten message before gifting.'],
  ['How do I get help with my order?', support]
];

const accordions = rows => `<div class="accordions">${rows.map(([label,body]) =>
  `<details><summary>${label}</summary><p>${body}</p></details>`).join('')}</div>`;

function stepper(value, index = '') {
  return `<div class="stepper" data-line="${index}">
    <button data-change="-1" aria-label="Decrease quantity" ${value === 1 ? 'disabled' : ''}>${icon('minus')}</button>
    <output>${value}</output>
    <button data-change="1" aria-label="Increase quantity">${icon('plus')}</button>
  </div>`;
}

function companion(p, upsell = false) {
  const other = products[(products.indexOf(p)+1) % products.length];
  return `<div class="companion">
    <strong>${upsell ? 'Add a bracelet for free US shipping &amp; $15 off' : 'Complete the Pair (+$15 Off $100+)'}</strong>
    <div class="suggestion">
      <a href="#product/${other.id}"><img src="${other.studio}" alt="${other.name}"></a>
      <div><a class="suggest-title" href="#product/${other.id}">${other.name} · $${other.price}</a>
        <div class="selection">${sizeSelect(other.name)}
          <button class="btn" data-add="${other.id}">${upsell ? `Add ($${other.price})` : 'Add Companion'}</button>
        </div>
      </div>
    </div>
  </div>`;
}

function detail(p) {
  currentProduct = p;
  currentPhoto = 'studio';
  sizeChoice = 'M';
  qty = 1;
  return `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a> / <a href="#shop">Shop All</a> / ${p.name}</nav>
    <section class="pdp split">
      <div class="gallery">
        <button class="main-photo" data-open="zoom" aria-label="Zoom ${p.name}">
          <img src="${p.studio}" alt="${p.name} studio photograph"><span>${icon('zoom')}</span>
        </button>
        <div class="thumbs">${['studio','real'].map(key =>
          `<button data-photo="${key}" aria-pressed="${key === 'studio'}"><img src="${p[key]}" alt="">${key === 'studio' ? 'Studio' : 'Natural light'}</button>`).join('')}
        </div>
      </div>
      <div class="buy">
        <p class="shipping-tag">${icon('truck')} Ships Free with Any 2nd Bracelet</p>
        <h1>${p.name}</h1><p class="subtitle">${p.subtitle}</p><p class="price">$${p.price}</p>
        <div class="between"><b>Wrist Size</b><button class="text-link" data-open="guide">Wrist Size Guide</button></div>
        ${sizePills()}
        <div class="purchase">${stepper(qty)}<button class="btn" data-add="${p.id}">Add to Cart ${icon('bag')}</button></div>
        ${companion(p)}
        <div class="fold"><div class="eyebrow">The folded note</div>${note(p)}</div>
      </div>
    </section>
    <section class="detail-story split section">
      <article><h2>The story</h2>${paragraphs(p.story)}</article>
      ${accordions([
        ['Natural Stone & Provenance',provenance],
        ['Wrist Sizing Guide','Wrap a soft tape around your wrist just below the wrist bone. <button data-open="guide" class="text-link">Find your size</button>'],
        ['Care & Natural Variation Notice', care + ' ' + variation + ' ' + restringing],
        ['US Shipping & 30-Day Returns', shipping + ' ' + returns]
      ])}
    </section>
  </div>
  ${reviews([p])}
  <section class="related wrap section">${heading('You May Also Pair With')}
    <div class="grid">${products.filter(other => other !== p).map(card).join('')}</div>
  </section>`;
}

function calculator(modal = false) {
  return `<div class="calculator">
    <h2>Wrist Size Calculator</h2>
    <ol>
      <li>Wrap a soft tape or a strip of paper just below your wrist bone.</li>
      <li>Keep it level and close to your skin. Read the tape or mark the paper and measure it against a ruler.</li>
      <li>Enter the measurement in inches and choose how you like to wear your bracelet.</li>
    </ol>
    <form class="fit-form">
      <label>Wrist circumference (inches)<input name="wrist" type="number" inputmode="decimal" min="1" max="20" step="any" placeholder="e.g. 6.5" required></label>
      <fieldset><legend>Preferred fit</legend>
        <label><input type="radio" name="fit" value="snug" checked> Snug</label>
        <label><input type="radio" name="fit" value="relaxed"> Relaxed</label>
      </fieldset>
      <button class="btn">Find My Size</button>
      <output aria-live="polite"></output>
      ${modal ? '<button type="button" class="text-link" data-use-size hidden></button>' : ''}
    </form>
    <table><caption>Wrist measurements by fit</caption>
      <thead><tr><th>Size</th><th>Snug</th><th>Relaxed</th></tr></thead>
      <tbody>${Object.keys(sizes).map((s,i) => `<tr><td>${sizeLabel(s)}<small>${sizeNotes[s]}</small></td><td>${sizes[s]}</td><td>${(5.5 + i * .5).toFixed(1)}"</td></tr>`).join('')}</tbody>
    </table>
    <p class="muted">Choose the closest size for a snug fit. For a relaxed fit, add half an inch first. Between two sizes, round up at the midpoint.</p>
  </div>`;
}

function recommend(form) {
  const wrist = Number(form.elements.wrist.value);
  const result = $('output',form);
  const use = $('[data-use-size]',form);
  if (use) use.hidden = true;
  if (!form.checkValidity()) { result.textContent = ''; return; }
  const preferred = wrist + (form.elements.fit.value === 'relaxed' ? .5 : 0);
  const size = Object.keys(sizes)[Math.min(3,Math.max(0,Math.round((preferred - 6) * 2)))];
  const outside = preferred < 5.75 || preferred > 7.5;
  result.textContent = outside
    ? `Closest available size: ${sizeLabel(size)}. Your preferred fit is outside our usual range. Please confirm sizing before ordering.`
    : `Recommended size: ${sizeLabel(size)}`;
  if (use) {
    use.dataset.useSize = size;
    use.hidden = false;
    use.textContent = `Select ${sizeLabel(size)}`;
  }
}

function info(title, content) {
  return `<section class="view prose"><div class="page-title">${sprig}<h1>${title}</h1></div>${content}</section>`;
}
function story() {
  return `<div class="story-page"><h1>Our Story</h1>${founderNote()}
    <section class="prose section"><h2>The name Cassia Fold</h2>
      <p>Two readings gave our shop its name. In the <em>Compendium of Materia Medica</em>, a piece of cassia bark curls in on itself. In Psalm 45:8, the scent of cassia lingers in the king’s robes.</p>
      <p>That small fold found its way into every box. A reflection on the season and a verse frame a blank space for words of your own.</p>
      <a class="text-link" href="#shop">Explore the Opening Trio ${icon('arrow')}</a>
    </section></div>`;
}

const sizingPage = () => info('Sizing & Care', `${calculator()}
  <h2>Natural Stone Care</h2><p>${care}</p><p>${variation}</p>
  <h2>90-Day Free Restringing</h2><p>${restringing}</p><a href="#shop" class="text-link">Shop All ${icon('arrow')}</a>`);
const shippingPage = () => info('Shipping & Returns', `<h2>US Shipping</h2><p>${shipping}</p>
  <h2>30-Day Returns</h2><p>${returns}</p><h2>Order Info</h2><p>${support}</p>
  <h2>90-Day Restringing</h2><p>${restringing}</p><a class="text-link" href="#faq">More questions ${icon('arrow')}</a>`);
const policiesPage = () => info('Privacy & Terms', `<h2>Privacy</h2>
  <p>This preview keeps your cart, offer and signup status in this browser tab for the session. Your email address is neither saved nor sent. Following a social link opens a separate site with its own privacy policy.</p>
  <h2>Shopping terms</h2><p>Prices are shown in US dollars. Natural stones vary in pattern and color. This preview does not submit orders, process payments or reserve inventory.</p>
  <h2>Offers</h2><p>Merchandise subtotals determine free shipping and automatic savings. WELCOME15 takes 15% off the remaining merchandise total after the automatic discount on a first order.</p>
  <a class="text-link" href="#shipping-returns">Shipping &amp; Returns ${icon('arrow')}</a>`);


// All calculations use integer cents. Both thresholds use the original merchandise subtotal.
function totals(lines) {
  const subtotal = lines.reduce((sum, line) => sum + product(line.id).price * line.qty * 100, 0);
  const automatic = subtotal >= 10000 ? 1500 : 0;
  const promo = welcomeApplied ? Math.round((subtotal - automatic) * 15 / 100) : 0;
  const shippingFee = !subtotal || subtotal >= 7500 ? 0 : 595;
  return {subtotal, automatic, promo, shippingFee, total: subtotal - automatic - promo + shippingFee};
}
const money = cents => '$' + (cents / 100).toFixed(2);
const row = (title, value, cls = '') => `<div class="between ${cls}"><span>${title}</span><span>${value}</span></div>`;

function amounts(lines, pairQuote = false) {
  const {subtotal,automatic,promo,shippingFee,total} = totals(lines);
  return `<div class="amounts">
    ${row(pairQuote ? 'Combined Subtotal' : 'Subtotal',money(subtotal))}
    ${automatic ? row('Automatic $15 Off $100+', '−' + money(automatic), 'saving') : ''}
    ${promo ? row('WELCOME15 · 15% off ' + (automatic ? 'after $15 savings' : 'subtotal'), '−' + money(promo), 'saving') : ''}
    ${row('US Shipping',shippingFee ? money(shippingFee) : 'Free')}
    ${row(pairQuote ? 'Final Pair Price' : 'Total',money(total),'total')}
  </div>`;
}

function bundleSlot(line, i) {
  const p = product(line.id);
  return `<div class="slot" data-slot="${i}">
    <label for="bracelet-${i}">Choose Bracelet ${i+1}</label>
    <img src="${p.studio}" alt="${p.name}">
    <select id="bracelet-${i}">${products.map(option =>
      `<option value="${option.id}" ${option === p ? 'selected' : ''}>${option.name} — $${option.price}</option>`).join('')}</select>
    <div class="between"><b>Wrist Size</b><button data-open="guide" class="text-link">Wrist Size Guide</button></div>
    ${sizePills(line.size)}
  </div>`;
}

function bundles() {
  return `<section class="wrap view">
    <div class="page-title"><div class="eyebrow">Bundles &amp; Offers</div>
      <h1>Build a Pair</h1><p>Choose two bracelets. Save $15 automatically and enjoy complimentary US shipping.</p>
    </div>
    <div class="builder grid">${pair.map(bundleSlot).join('')}
      <div class="quote"><h2>Your pair</h2>
        <p class="shipping-tag">${icon('check')} Free US Shipping Unlocked</p>
        <div id="quote" aria-live="polite">${amounts(pair,true)}</div>
        <button class="btn" data-pair>Add Pair to Cart ${icon('bag')}</button>
        <p class="muted">One $15 saving per qualifying order. Your cart recalculates offers on all items together.</p>
      </div>
    </div>
    <section class="offers section">${heading('Store Offers')}<div class="grid">
      <article><h3>WELCOME15</h3><p>15% Off Your First Order, applied after automatic savings.</p>
        <button class="text-link" data-apply>${welcomeApplied ? 'Applied to Cart' : 'Apply to Cart'} ${icon('arrow')}</button></article>
      <article><h3>Auto $15 Off $100+</h3><p>Save $15 when your merchandise subtotal reaches $100. No code required.</p></article>
      <article><h3>Free US Shipping $75+</h3><p>Complimentary tracked USPS Ground Advantage. $5.95 below $75.</p></article>
    </div></section>
  </section>`;
}

function updateCount() {
  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  $('#count').textContent = count;
  $('button.cart').setAttribute('aria-label', `Open cart, ${count} ${count === 1 ? 'item' : 'items'}`);
  save('cart',cart);
}

function addLines(lines) {
  for (const line of lines) {
    const match = cart.find(item => item.id === line.id && item.size === line.size);
    if (match) match.qty += line.qty;
    else cart.push({...line});
  }
  updateCount();
  openPanel('cart');
}

function lineItems(readOnly = false) {
  return cart.map(({id,size,qty},i) => {
    const p = product(id);
    return `<div class="line">
      <a href="#product/${id}"><img src="${p.studio}" alt="${p.name}"></a>
      <div>
        <div class="between"><a href="#product/${id}">${p.name}</a><span>${money(p.price * qty * 100)}</span></div>
        <p>${sizeLabel(size)} · $${p.price} each${readOnly ? ' · Qty ' + qty : ''}</p>
        ${readOnly ? '' : `<div class="between">${stepper(qty,i)}<button class="text-link" data-remove="${i}">Remove</button></div>`}
      </div>
    </div>`;
  }).join('');
}

function promoField() {
  return welcomeApplied
    ? `<div class="applied">${icon('check')} WELCOME15 applied<button class="icon" data-unapply aria-label="Remove WELCOME15">${icon('close')}</button></div>`
    : `<form id="promo"><div class="field"><input aria-label="Promo code" placeholder="Promo code" name="code" autocomplete="off" required>
        <button>Apply</button></div><p role="alert"></p></form>`;
}

function cartBody() {
  const {subtotal} = totals(cart);
  return `<div class="shipping-meter">
    <div>${icon('truck')} <span>${subtotal >= 7500 ? 'You’ve unlocked complimentary US shipping!' :
      `Add <b>${money(7500-subtotal)}</b> more for complimentary US shipping`}</span></div>
    <div class="track" role="progressbar" aria-label="Free US shipping" aria-valuenow="${Math.min(75,subtotal/100)}" aria-valuemin="0" aria-valuemax="75"><div></div></div>
  </div>
  ${cart.length ? `<div class="lines">${lineItems()}</div>
    ${subtotal < 10000 ? companion(product(cart[0].id), true) : ''}
    ${promoField()}${amounts(cart)}
    <button class="btn checkout" data-open="checkout">Proceed to Checkout Preview ${icon('arrow')}</button>
    <button class="continue text-link" data-close>Continue shopping</button>` :
    `<div class="center empty">${sprig}<h3>Your cart is empty.</h3>
      <a class="btn" href="#shop">Shop the Opening Trio ${icon('arrow')}</a></div>${promoField()}`}`;
}

function checkout() {
  return `<div class="preview-banner">Storefront Preview Only — Live checkout runs via Shopify Payments once published.</div>
    <h3>Order Summary</h3>${lineItems(true)}
    <div class="address"><b>Shipping address</b><p>Recipient · Street address · City, State ZIP · United States</p>
    <p>Tracked USPS Ground Advantage</p></div>
    ${amounts(cart)}
    <button class="btn" data-open="cart">Return to Cart</button>`;
}

function refreshCart() {
  const previous = $('.track div', dialog)?.style.width;
  const scroll = dialog.scrollTop;
  const focused = document.activeElement;
  const line = focused.closest('[data-line]')?.dataset.line;
  updateCount();
  $('.panel-body',dialog).innerHTML = cartBody();
  dialog.scrollTop = scroll;
  if (line != null) {
    const control = $(`[data-line="${line}"] [data-change="${focused.dataset.change}"]:not(:disabled)`,dialog);
    (control || $(`[data-line="${line}"] [data-change="1"]`,dialog))?.focus({preventScroll:true});
  }
  progress(previous);
}

function progress(previous = '0%') {
  const fill = $('.track div', dialog);
  fill.style.width = previous;
  fill.getBoundingClientRect();
  fill.style.width = Math.min(100,totals(cart).subtotal / 75) + '%';
}

function setPromo(enabled) {
  welcomeApplied = enabled;
  save('discount',enabled);
  if (enabled) save('welcomeSeen',true);
  positionOffer();
  if ($('#quote')) {
    $('#quote').innerHTML = amounts(pair,true);
    $('.offers [data-apply]').innerHTML = (enabled ? 'Applied to Cart' : 'Apply to Cart') + icon('arrow');
  }
  if (dialog.open && dialog.dataset.panel === 'cart') refreshCart();
}

let toastTimer;
function toast(message) {
  const box = $('#notice');
  clearTimeout(toastTimer);
  box.textContent = message;
  toastTimer = setTimeout(() => box.textContent = '',3600);
}

async function copyOffer() {
  setPromo(true);
  if (dialog.open) dialog.close();
  let copied = false;
  try {
    await navigator.clipboard.writeText('WELCOME15');
    copied = true;
  } catch {
    const field = document.createElement('textarea');
    field.value = 'WELCOME15';
    field.style.cssText = 'position:fixed;opacity:0;inset:0 auto auto 0';
    document.body.append(field);
    field.select();
    try { copied = document.execCommand('copy'); } catch { /* Manual copy still available. */ }
    field.remove();
  }
  toast(copied ? 'WELCOME15 copied & applied to cart.' : '15% off applied to cart. Your code is WELCOME15.');
}


const announcements = [
  `<a href="#shipping-returns">${icon('truck')}<span>Complimentary US Shipping on Orders $75+</span></a>`,
  `<button data-apply>${icon('gift')}<span>15% Off Your First Order · Code: WELCOME15</span></button>`,
  '<a href="#bundles">Pair Any Two Bracelets · Automatic $15 Off Orders $100+</a>'
];
let slide = 0;
let rotation;
function announce(delta = 0) {
  slide = (slide + delta + announcements.length) % announcements.length;
  $('#announcement').innerHTML = announcements[slide];
  clearInterval(rotation);
  rotation = setInterval(() => {
    if (!document.hidden && !dialog.open && !$('#announcement').matches(':hover, :focus-within')) announce(1);
  },5000);
}

const normalize = str => str.toLowerCase().replace(/['’]/g,'').trim();
function results(value = '') {
  const query = normalize(value).split(/\s+/);
  const matches = products.filter(p => {
    const text = normalize([p.name,p.tag,p.subtitle,p.cardFront,p.cardBack,p.cardRef,...p.story].join(' '));
    return query.every(term => text.includes(term));
  });
  if (!matches.length) return '<p>No bracelets found. Try a stone name or a phrase from a note.</p>';
  return `<div class="eyebrow">${value.trim() ? 'Results' : 'The Opening Trio'} (${matches.length})</div>` +
    matches.map(p => `<a class="result" href="#product/${p.id}">
      <img src="${p.studio}" alt=""><div><h3>${p.name}</h3><p>${p.subtitle}</p></div><span>$${p.price}</span>
    </a>`).join('');
}

const menuLinks = [
  ['shop','Shop All'], ['bundles','Bundles & Offers'], ['story','Our Story'], ['sizing-care','Sizing & Care'],
  ['faq','FAQ'], ['shipping-returns','Orders / Info'], ['policies','Privacy & Terms']
];
const panels = {
  menu: ['Menu',() => `<nav class="drawer-nav">${menuLinks.map(([path,title]) =>
    `<a href="#${path}">${title}${icon('right')}</a>`).join('')}</nav>`],
  search: ['Search',() => `<div class="field">${icon('search')}<input type="search" id="query" aria-label="Search" placeholder="Search by bracelet, stone or note" autofocus></div>
    <div id="results" aria-live="polite">${results()}</div>`],
  cart: ['Your Cart', cartBody],
  checkout: ['Checkout Preview', checkout],
  guide: ['Wrist Size Guide', () => calculator(true)],
  welcome: ['Welcome to Cassia Fold',() => `${sprig}<p class="eyebrow">Join the Fold</p>
    <h2>15% Off Your<br>First Order</h2><p>Use code <strong>WELCOME15</strong> for your first bracelet or pair.</p>
    <button class="btn" data-apply>${icon('copy')} Copy &amp; Apply WELCOME15</button>
    <button class="continue text-link" data-close>No thanks</button>`],
  zoom: ['Photo detail',() => `<button data-zoom aria-label="Toggle magnification"><img src="${currentProduct[currentPhoto]}" alt="${currentProduct.name}"></button>`]
};

let guideSource;
function openPanel(name, trigger) {
  if (name === 'welcome') save('welcomeSeen',true);
  if (name === 'guide') guideSource = trigger.closest('.buy,.slot');
  const [title, body] = panels[name];
  const simple = name === 'welcome' || name === 'zoom';
  dialog.dataset.panel = name;
  dialog.className = ['cart','menu','search'].includes(name) ? 'drawer' : 'modal';
  dialog.setAttribute('aria-label', title);
  dialog.innerHTML = `<div class="panel-head ${simple ? 'simple' : ''}">${simple ? '' : `<h2>${title}</h2>`}
    <button class="icon" data-close aria-label="Close ${title}">${icon('close')}</button></div>
    <div class="panel-body">${body()}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  ($('#query',dialog) || $('[data-close]', dialog)).focus({preventScroll:true});
  if (name === 'cart') progress();
}

function navigate() {
  const route = location.hash.slice(1) || 'home';
  const views = {
    home,shop,bundles,story,
    faq: () => info('Frequently Asked Questions',accordions(faq)),
    'sizing-care':sizingPage,'shipping-returns':shippingPage,policies:policiesPage
  };
  if (dialog.open) dialog.close();
  const p = route.startsWith('product/') && product(route.slice(8));
  currentProduct = null;
  main.innerHTML = p ? detail(p) : Object.hasOwn(views,route) ? views[route]() : home();
  const title = p?.name || menuLinks.find(([key]) => key === route)?.[1];
  document.title = title ? title + ' · Cassia Fold' : 'Cassia Fold — Natural Stone Bracelets';
  $$('header nav a').forEach(link => {
    if (link.hash === location.hash) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  window.scrollTo(0,0);
  positionOffer();
}

function selectSize(button) {
  const group = button.closest('.sizes');
  $$('button',group).forEach(b => b.setAttribute('aria-pressed',b === button));
  const slot = group.closest('.slot');
  if (slot) pair[slot.dataset.slot].size = button.dataset.size;
  if (group.closest('.buy')) sizeChoice = button.dataset.size;
}

document.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    return;
  }
  const a = event.target.closest('a');
  if (a) {
    if (a.classList.contains('skip')) {
      event.preventDefault();
      main.focus();
    } else if (a.hash) {
      if (dialog.open) dialog.close();
      if (a.hash === location.hash) { event.preventDefault(); window.scrollTo(0,0); }
    }
    return;
  }
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;
  if ('close' in data) dialog.close();
  else if (data.open) openPanel(data.open,button);
  else if (data.slide) announce(Number(data.slide));
  else if ('apply' in data) copyOffer();
  else if ('unapply' in data) setPromo(false);
  else if (data.filter) {
    filter = data.filter;
    $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === button));
    $('#collection').innerHTML = collection();
  } else if ('swap' in data) {
    const photo = button.closest('.photo');
    photo.classList.add('manual');
    button.setAttribute('aria-pressed',photo.classList.toggle('show-real'));
  } else if (data.photo) {
    currentPhoto = data.photo;
    const image = $('.main-photo img');
    image.src = currentProduct[currentPhoto];
    image.alt = currentProduct.name + (currentPhoto === 'studio' ? ' studio photograph' : ' in natural light');
    $$('.thumbs button').forEach(b => b.setAttribute('aria-pressed', b === button));
  } else if ('zoom' in data) {
    const image = $('img',button);
    const x = event.offsetX / image.clientWidth, y = event.offsetY / image.clientHeight;
    if (button.classList.toggle('zoomed')) {
      dialog.scrollLeft = x * image.clientWidth - dialog.clientWidth / 2;
      dialog.scrollTop = y * image.clientHeight - dialog.clientHeight / 2;
    }
  } else if (data.size) selectSize(button);
  else if (data.useSize) {
    selectSize($(`[data-size="${data.useSize}"]`,guideSource));
    dialog.close();
  } else if (data.add) {
    const suggestion = button.closest('.suggestion');
    const article = button.closest('.product-card');
    const size = suggestion ? $('select',suggestion).value : article ? $('[data-size][aria-pressed="true"]',article).dataset.size : sizeChoice;
    addLines([{id:data.add, size, qty: suggestion || article ? 1 : qty}]);
  } else if ('pair' in data) addLines(pair);
  else if (data.change) {
    const step = button.closest('.stepper');
    const line = step.dataset.line;
    const delta = Number(data.change);
    if (line === '') {
      qty = Math.max(1,qty + delta);
      $('output',step).textContent = qty;
      $('[data-change="-1"]',step).disabled = qty === 1;
    } else {
      cart[line].qty = Math.max(1,cart[line].qty + delta);
      refreshCart();
    }
  } else if ('remove' in data) {
    cart.splice(Number(data.remove),1);
    refreshCart();
  }
});

document.addEventListener('input', ({target}) => {
  if (target.id === 'query') $('#results').innerHTML = results(target.value);
  if (target.closest('.fit-form')) recommend(target.form);
});
document.addEventListener('change', ({target}) => {
  if (target.id === 'sort') {
    sortBy = target.value;
    $('#collection').innerHTML = collection();
  }
  if (target.matches('.slot select')) {
    const slot = target.closest('.slot');
    pair[slot.dataset.slot].id = target.value;
    const p = product(target.value);
    $('img',slot).src = p.studio;
    $('img',slot).alt = p.name;
    $('#quote').innerHTML = amounts(pair,true);
  }
});
document.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  if (form.matches('.fit-form')) recommend(form);
  if (form.id === 'promo') {
    if (form.elements.code.value.trim().toUpperCase() === 'WELCOME15') setPromo(true);
    else $('[role="alert"]',form).textContent = 'That code isn’t recognized. Check the spelling and try again.';
  }
  if (form.matches('.newsletter')) {
    joined = true;
    save('joined',true);
    save('welcomeSeen',true);
    $$('.signup,#footer-news').forEach(el => el.innerHTML = newsletter());
  }
});

window.addEventListener('hashchange',navigate);
$('#footer-news').innerHTML = newsletter();
function positionOffer() {
  $('#offer').hidden = welcomeApplied || (innerWidth <= 900 && (!$('#content .hero') || scrollY > 100));
}
window.addEventListener('scroll',positionOffer,{passive:true});
window.addEventListener('resize',positionOffer);
announce();
navigate();
updateCount();
if (!read('welcomeSeen',false)) {
  setTimeout(() => {
    if (!read('welcomeSeen',false) && !welcomeApplied && !dialog.open && !document.hidden &&
        !document.activeElement.matches('input,select,textarea') && !window.scrollY &&
        (!location.hash || location.hash === '#home')) openPanel('welcome');
  },3500);
}

