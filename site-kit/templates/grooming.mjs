// templates/grooming.mjs: photo-led spine for local service brands (first used for Furry Fanny's).
// Markup only. Site CSS/JS live in templates/grooming.css + grooming.js and are copied next to the page.
// The CCC engine (_shared/premium2.*) still provides Lenis, cursor, grain, reveals and the footer aurora + particles.

const pad = (n) => String(n).padStart(2, '0');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- the four furry fannies (redrawn from the banner: bulldog, pug, schnauzer, corgi) ----------
const K = {
  ginger: 'oklch(0.64 0.11 55)', gingerD: 'oklch(0.56 0.1 50)', cream: 'oklch(0.93 0.03 78)',
  fawn: 'oklch(0.8 0.05 68)', fawnD: 'oklch(0.67 0.06 58)', brown: 'oklch(0.4 0.04 45)',
  grey: 'oklch(0.53 0.022 290)', greyL: 'oklch(0.67 0.018 290)',
  orange: 'oklch(0.67 0.13 52)', white: 'oklch(0.965 0.012 80)', pink: 'oklch(0.8 0.06 25)',
};
const dog = {
  bulldog: `<ellipse class="shd" cx="0" cy="1" rx="46" ry="5"/>
    <ellipse cx="-28" cy="-92" rx="12" ry="8" transform="rotate(-25 -28 -92)" fill="${K.gingerD}"/>
    <ellipse cx="28" cy="-92" rx="12" ry="8" transform="rotate(25 28 -92)" fill="${K.gingerD}"/>
    <ellipse cx="0" cy="-90" rx="28" ry="19" fill="${K.ginger}"/>
    <path d="M-50 -18C-56 -62 -38 -84 0 -84C38 -84 56 -62 50 -18C47 -2 30 2 0 2C-30 2 -47 -2 -50 -18Z" fill="${K.ginger}"/>
    <rect x="-47" y="-22" width="24" height="24" rx="10" fill="${K.gingerD}"/><rect x="23" y="-22" width="24" height="24" rx="10" fill="${K.gingerD}"/>
    <path d="M0 -66C19 -66 29 -50 27 -35C25 -20 14 -12 0 -12C-14 -12 -25 -20 -27 -35C-29 -50 -19 -66 0 -66Z" fill="${K.cream}"/>
    <g class="tail"><ellipse cx="0" cy="-71" rx="6.5" ry="8.5" fill="${K.ginger}"/></g>`,
  pug: `<ellipse class="shd" cx="0" cy="1" rx="34" ry="4.5"/>
    <ellipse cx="-21" cy="-80" rx="8" ry="12" transform="rotate(32 -21 -80)" fill="${K.brown}"/>
    <ellipse cx="21" cy="-80" rx="8" ry="12" transform="rotate(-32 21 -80)" fill="${K.brown}"/>
    <ellipse cx="0" cy="-80" rx="21" ry="15" fill="${K.fawn}"/>
    <path d="M-36 -14C-40 -52 -28 -70 0 -70C28 -70 40 -52 36 -14C34 0 20 2 0 2C-20 2 -34 0 -36 -14Z" fill="${K.fawn}"/>
    <rect x="-34" y="-18" width="18" height="20" rx="8" fill="${K.fawnD}"/><rect x="16" y="-18" width="18" height="20" rx="8" fill="${K.fawnD}"/>
    <ellipse cx="0" cy="-36" rx="19" ry="22" fill="${K.cream}"/>
    <g class="tail"><path class="stroke" d="M0 -58c-9 0 -11 -11 -3 -13c7 -2 10 6 4 9" fill="none" stroke="${K.fawnD}" stroke-width="5.5" stroke-linecap="round"/></g>`,
  schnauzer: `<ellipse class="shd" cx="0" cy="1" rx="28" ry="4.5"/>
    <path d="M-13 -150L-11 -173L-2 -154Z" fill="${K.grey}"/><path d="M13 -150L11 -173L2 -154Z" fill="${K.grey}"/>
    <ellipse cx="0" cy="-146" rx="15" ry="14" fill="${K.grey}"/>
    <path d="M-25 -76L-23 0L-10 0L-8 -64Z" fill="${K.grey}"/><path d="M25 -76L23 0L10 0L8 -64Z" fill="${K.grey}"/>
    <path d="M-24 -28L-23 0L-10 0L-9 -28Z" fill="${K.greyL}"/><path d="M24 -28L23 0L10 0L9 -28Z" fill="${K.greyL}"/>
    <path d="M-26 -66C-30 -108 -20 -136 0 -136C20 -136 30 -108 26 -66C24 -56 12 -52 0 -52C-12 -52 -24 -56 -26 -66Z" fill="${K.grey}"/>
    <ellipse cx="0" cy="-86" rx="11" ry="14" fill="${K.greyL}"/>
    <g class="tail"><path class="stroke" d="M0 -122C1 -138 6 -150 4 -165" fill="none" stroke="${K.grey}" stroke-width="7" stroke-linecap="round"/></g>`,
  corgi: `<ellipse class="shd" cx="0" cy="1" rx="44" ry="5"/>
    <path d="M-27 -94L-20 -130L-3 -102Z" fill="${K.orange}"/><path d="M27 -94L20 -130L3 -102Z" fill="${K.orange}"/>
    <path d="M-21 -100L-17 -121L-9 -103Z" fill="${K.pink}"/><path d="M21 -100L17 -121L9 -103Z" fill="${K.pink}"/>
    <ellipse cx="0" cy="-94" rx="25" ry="17" fill="${K.orange}"/>
    <path d="M-46 -16C-50 -56 -34 -80 0 -80C34 -80 50 -56 46 -16C42 0 24 2 0 2C-24 2 -42 0 -46 -16Z" fill="${K.orange}"/>
    <rect x="-40" y="-16" width="20" height="18" rx="8" fill="${K.white}"/><rect x="20" y="-16" width="20" height="18" rx="8" fill="${K.white}"/>
    <path class="heart" d="M0 -12C-28 -26 -40 -44 -31 -58C-23 -69 -8 -67 0 -55C8 -67 23 -69 31 -58C40 -44 28 -26 0 -12Z" fill="${K.white}"/>`,
};
// positions on the hill: [kind, x, y(feet), scale]
const lineup = [['bulldog', 92, 260, 0.82], ['pug', 170, 256, 0.82], ['schnauzer', 246, 256, 0.82], ['corgi', 322, 261, 0.82]];
const dogsSVG = () => lineup.map(([k, x, y, s], i) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><g class="dog dog${i + 1}" style="--i:${i}"><g class="dg">${dog[k]}</g></g></g>`).join('');

// loader scene: arch window, sky, clouds, two hills, the four dogs rising from behind the front hill
const scene = (id) => `<svg class="scene" viewBox="0 0 400 320" role="img" aria-label="Four dogs seen from behind on a green hill, the Furry Fanny's sign">
  <defs>
    <clipPath id="${id}a"><path d="M20 320V190A180 180 0 0 1 380 190V320Z"/></clipPath>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="oklch(0.84 0.06 232)"/><stop offset="1" stop-color="oklch(0.94 0.03 215)"/></linearGradient>
  </defs>
  <g class="arch"><g clip-path="url(#${id}a)">
    <rect width="400" height="320" fill="url(#${id}s)"/>
    <circle class="sun" cx="298" cy="104" r="24" fill="oklch(0.97 0.05 95)"/>
    <g class="cloud c1"><ellipse cx="96" cy="118" rx="26" ry="10" fill="oklch(0.985 0.006 230)"/><ellipse cx="112" cy="110" rx="16" ry="11" fill="oklch(0.985 0.006 230)"/></g>
    <g class="cloud c2"><ellipse cx="214" cy="78" rx="20" ry="7" fill="oklch(0.985 0.006 230)"/><ellipse cx="224" cy="72" rx="12" ry="8" fill="oklch(0.985 0.006 230)"/></g>
    <path class="hill2" d="M-10 248Q110 206 236 230T420 224V330H-10Z" fill="oklch(0.74 0.14 128)"/>
    ${dogsSVG()}
    <path class="hill1" d="M-10 268Q200 236 410 268V330H-10Z" fill="oklch(0.81 0.16 124)"/>
  </g></g>
</svg>`;

// compact mark for the nav: tiny hill + four dogs
const mark = () => `<svg class="mark" viewBox="40 130 330 150" aria-hidden="true">${dogsSVG()}<path d="M40 268Q200 240 370 268V280H40Z" fill="oklch(0.81 0.16 124)"/></svg>`;

// footer: dark hill and the four dogs in silhouette, watching the northern lights
const footHill = () => `<svg class="fhill" viewBox="0 0 1440 220" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
  <path d="M0 150Q360 96 720 128T1440 118V220H0Z" fill="oklch(0.14 0.035 262)"/>
  <g transform="translate(1000 -110)" class="sil">${dogsSVG()}</g>
  <path d="M0 172Q480 128 980 152T1440 146V220H0Z" fill="oklch(0.12 0.03 264)"/>
</svg>`;

export const favicon = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -140 120 150"><rect x="-60" y="-140" width="120" height="150" rx="30" fill="oklch(0.84 0.06 232)"/><g transform="translate(0 -6)">${dog.corgi.replace(/<ellipse class="shd"[^>]*>/, "")}</g></svg>`;

const star = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.6-4.4 4 1.3 5.8L10 14.5l-5.3 2.9L6 11.6 1.6 7.6l5.9-.6z"/></svg>`;
const stars = (cls = '') => `<span class="stars ${cls}" aria-label="5 out of 5 stars">${star.repeat(5)}</span>`;
const arrow = `<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const check = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const fbMark = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9h4v-9h3l.5-3.5H11V5.8c0-1 .3-1.7 1.8-1.7h1.8V1.1C14.3 1 13.3 1 12.2 1 9.6 1 7.9 2.6 7.9 5.4v2.1H5V11z" fill="currentColor"/></svg>`;
const igMark = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></svg>`;

// typographic quotes for visible text only (attributes and the head are left alone)
const smart = (html) => html.replace(/>([^<]+)</g, (m, t) => '>' + t
  .replace(/(\w)'(\w)/g, '$1’$2')
  .replace(/(^|[\s(“])'(?=\S)/g, '$1‘')
  .replace(/'/g, '’')
  .replace(/(^|[\s(‘])"(?=\S)/g, '$1“')
  .replace(/"/g, '”') + '<');

const img = (name, alt, attrs = '') => `<img src="assets/photos/${name}.webp" alt="${esc(alt)}" ${attrs}>`;
const initials = (n) => n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

export const page = (c) => {
  const b = c.biz;
  const telHref = `tel:${b.tel}`, smsHref = `sms:${b.tel}`;
  const reviewCard = (r, hidden) => `<article class="rcard"${hidden ? ' aria-hidden="true"' : ''}>
      <div class="rtop">${stars()}<span class="rsrc">Google review</span></div>
      <blockquote>“${r.t}”</blockquote>
      <div class="rwho"><span class="av" aria-hidden="true">${initials(r.who)}</span><span><b>${r.who}</b><small>${r.guide ? 'Local Guide · ' : ''}${r.when}</small></span></div>
    </article>`;
  const proof = (r) => `<figure class="rv">
      <div class="rvh">${r.src === 'Google' ? stars('sm') + '<span>Google</span>' : `<span class="fbrec">${fbMark}Recommends</span><span>Facebook</span>`}</div>
      <blockquote>“${r.t}”</blockquote>
      <figcaption><b>${r.who}</b> · ${r.when}</figcaption>
    </figure>`;

  const html = `<!DOCTYPE html><html lang="en-CA"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${b.name} | Calm, Clean Dog Grooming in Winkler, MB</title>
<meta name="description" content="Certified pet grooming in Winkler, Manitoba. Anny grooms at your dog's pace in a clean, calm, quiet salon. Rated ${b.googleRating} on Google, ${b.fbRecommend} recommend on Facebook. Call ${b.phone}.">
<meta property="og:title" content="${b.name} | The groomer nervous dogs actually like">
<meta property="og:description" content="Comfortable, clean, calm grooming in Winkler, MB. ${b.googleFive} five-star Google reviews.">
<meta property="og:type" content="website"><meta property="og:url" content="${c.siteUrl || ''}"><meta property="og:image" content="${c.siteUrl ? c.siteUrl + 'assets/og.jpg' : 'assets/og.jpg'}"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${c.siteUrl || ''}">
<meta name="theme-color" content="${c.bg}">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${c.font}&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/photos/hero-1.webp">
<link rel="stylesheet" href="_shared/premium2.css">
<link rel="stylesheet" href="_site/grooming.css">
<style>:root{--bg:${c.bg};--paper:${c.paper};--ink:${c.ink};--muted:${c.muted};--accent:${c.accent};--accent-hi:${c.accentHi};--night:${c.night};--night2:${c.night2};--disp:${c.disp};--sans:${c.sans}}</style>
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'LocalBusiness', name: b.name,
    description: 'Certified pet grooming for dogs and cats in a clean, calm, quiet environment.',
    telephone: b.phone, priceRange: '$$', image: (c.siteUrl || '') + 'assets/og.jpg', url: c.siteUrl || undefined,
    address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: b.city, addressRegion: b.region, postalCode: b.postal, addressCountry: 'CA' },
    geo: { '@type': 'GeoCoordinates', latitude: 49.1790137, longitude: -97.9497888 },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' }],
    sameAs: [b.instagram, b.facebook],
  })}</script>
</head><body>

<div id="loader" aria-hidden="true">
  <div class="lp lp2"></div>
  <div class="lp lp1">
    <div class="lwrap">
      ${scene('ld')}
      <div class="lword">${[...c.wm].map((ch, i) => `<span style="--i:${i}">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('')}</div>
      <div class="lsub">Pet Grooming · Winkler, MB</div>
      <div class="ltag"><span>Comfortable</span><i></i><span>Clean</span><i></i><span>Calm</span></div>
    </div>
    <div class="lfoot"><div class="lbar"><i></i></div><div class="lpct">00</div></div>
  </div>
</div>

<nav id="nav" aria-label="Main">
  <a class="brand" href="#top" aria-label="${esc(c.wm)} home">${mark()}<span>${c.wm}</span></a>
  <div class="nl"><a href="#calm">The difference</a><a href="#worries">Your worries</a><a href="#reviews">Reviews</a><a href="#visit">Visit</a></div>
  <a class="ncta" href="${telHref}" data-magnetic><span class="ndot"></span>Call ${b.phone}</a>
</nav>

<header class="hero" id="top">
  <div class="wrap hgrid">
    <div class="htext">
      <div class="eyebrow"><span class="pulse"></span>${c.eye}</div>
      <h1 class="h1">${c.h1.map((l, i) => `<span class="ln" style="--d:${i}"><span>${l}</span></span>`).join('')}</h1>
      <p class="lede">${c.lede}</p>
      <div class="ctas">
        <a class="btn" href="${telHref}" data-magnetic><span>${c.ctaPrimary}</span>${arrow}</a>
        <a class="btn ghost" href="#reviews"><span>${c.ctaSecondary}</span></a>
      </div>
      <div class="trust">
        <div class="tr">${stars()}<b>${b.googleRating} on Google</b><span>${b.googleCount} reviews</span></div>
        <div class="tr"><b>${b.fbRecommend} recommend</b><span>on Facebook</span></div>
        <div class="tr"><b>${b.igPosts}</b><span>Instagram posts</span></div>
      </div>
    </div>
    <div class="hmedia" aria-label="Freshly groomed dogs from Anny's table">
      <div class="hp hp2"><figure class="hc">${img('hero-2', 'A cavapoo puppy with a fresh, fluffy trim', 'width="1080" height="1350" fetchpriority="high"')}</figure></div>
      <div class="hp hp3"><figure class="hc">${img('hero-3', 'A shiba inu standing proud after a groom', 'width="1080" height="1080"')}</figure></div>
      <div class="hp hp1"><figure class="hc">${img('hero-1', 'A smiling grey and white sheepdog mix, freshly groomed', 'width="1080" height="1083" fetchpriority="high"')}</figure></div>
      <figure class="hchip">${stars('sm')}<blockquote>“Anny is the ‘Puppy Whisperer’.”</blockquote><figcaption>Kris L. · Google</figcaption></figure>
    </div>
  </div>
  <a class="scrollcue" href="#why" aria-label="Scroll to read more"><span></span></a>
</header>

<section class="pain" id="why">
  <div class="wrap">
    <div class="kicker">${c.pain.kicker}</div>
    <h2 class="scrubtext">${c.pain.h2}</h2>
    <div class="pq-grid">
      ${c.pain.quotes.map((q, i) => `<figure class="pq" data-reveal style="transition-delay:${i * 90}ms"><span class="pk">${pad(i + 1)} · ${q.k}</span><blockquote>“${q.q}”</blockquote></figure>`).join('\n      ')}
    </div>
    <p class="pclose" data-reveal>${c.pain.close}</p>
  </div>
</section>

<section class="pillars" id="calm">
  <div class="wrap">
    <div class="sec-head"><div class="kicker">${c.pillars.kicker}</div><h2 data-split>${c.pillars.h2}</h2></div>
    <div class="pgrid">
      <div class="plist">
        ${c.pillars.items.map((it, i) => `<article class="pill${i ? '' : ' on'}" data-i="${i}" data-n="${it.n}" data-t="${it.t}">
          <div class="pnum">${it.n}<span>/03</span></div>
          <div class="pt">${it.t}</div>
          <h3>${it.h}</h3>
          <p>${it.p}</p>
          <figure class="pimg-m" data-clip>${img(it.img, it.alt, 'loading="lazy" width="1080" height="1080"')}</figure>
        </article>`).join('\n        ')}
      </div>
      <div class="pmedia"><div class="pframe">
        ${c.pillars.items.map((it, i) => img(it.img, it.alt, `class="pimg${i ? '' : ' on'}" loading="lazy" width="1080" height="1080"`)).join('\n        ')}
        <div class="plabel"><span class="pl-n">01</span><span class="pl-of">/03</span><b class="pl-t">Comfortable</b></div>
      </div></div>
    </div>
  </div>
</section>

<section class="gallery" id="gallery">
  <div class="gpin">
    <div class="gtrack" id="gtrack">
      <div class="gintro">
        <div class="kicker">${c.gallery.kicker}</div>
        <h2>${c.gallery.h2}</h2>
        <p>${c.gallery.p}</p>
        <div class="ghint">Keep scrolling ${arrow}</div>
      </div>
      ${Array.from({ length: c.gallery.count }, (_, i) => `<figure class="gcard g${i % 4}"><div class="gimg">${img('gal-' + pad(i + 1), 'A dog freshly groomed at Furry Fanny\'s', 'loading="lazy" width="900" height="900"')}</div><figcaption>No. ${pad(i + 1)}</figcaption></figure>`).join('\n      ')}
      <a class="gend" href="${b.instagram}" target="_blank" rel="noopener"><span class="gi">${igMark}</span><span class="gk">${b.igPosts} posts and counting</span><b>See every groom on Instagram</b>${arrow}</a>
    </div>
    <div class="gprog" aria-hidden="true"><i id="gprog"></i></div>
  </div>
</section>

<section class="worries" id="worries">
  <div class="wrap">
    <div class="sec-head wide"><div class="kicker">${c.worries.kicker}</div><h2 data-split>${c.worries.h2}</h2>
      <p class="sub">Ten questions dog owners ask before trusting anyone new with their dog. Every answer is backed by real reviews, copied word for word from Google and Facebook.</p></div>
    <div class="wgrid">
      <div class="wmedia"><div class="wframe">
        ${c.worries.items.map((w, i) => img(w.img, w.alt, `class="wimg${i ? '' : ' on'}" loading="lazy" width="1080" height="1080"`)).join('\n        ')}
        <div class="wcount"><b id="wnum">01</b><span>/ ${pad(c.worries.items.length)}</span></div>
      </div></div>
      <div class="wlist">
        ${c.worries.items.map((w, i) => `<div class="wq${i ? '' : ' open'}" data-i="${i}">
          <button class="wbtn" id="wb${i}" aria-expanded="${i ? 'false' : 'true'}" aria-controls="wa${i}"><span class="wn">${pad(i + 1)}</span><span class="wt">“${w.q}”</span><span class="wx" aria-hidden="true"></span></button>
          <div class="wa" id="wa${i}" role="region" aria-labelledby="wb${i}"><div class="wa-in">
            <p class="ans">${w.a}</p>
            <div class="proof">${w.r.map(proof).join('')}</div>
          </div></div>
        </div>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>

<section class="reviews" id="reviews">
  <div class="wrap rhead">
    <div><div class="kicker">Straight from Google</div><h2 data-split>${b.googleFive} five-star reviews. <em>Here are ${c.reviews.length}, word for word.</em></h2></div>
    <div class="rscore">
      <div class="big">${b.googleRating}</div>
      <div>${stars()}<span>${b.googleCount} Google reviews</span><a href="${b.reviewsUrl}" target="_blank" rel="noopener">Read them all on Google ${arrow}</a></div>
    </div>
  </div>
  <div class="rc" id="rc" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Google reviews, drag or use arrow keys">
    <div class="rtrack" id="rtrack">
      ${c.reviews.map((r) => reviewCard(r, false)).join('')}
    </div>
  </div>
  <div class="wrap rctl">
    <button class="rbtn" id="rprev" aria-label="Previous review"><svg viewBox="0 0 24 24"><path d="M19 12H6M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <span class="rhint">Drag to browse, or let it roll</span>
    <button class="rbtn" id="rnext" aria-label="Next review"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  </div>
</section>

<section class="anny" id="anny">
  <div class="wrap agrid">
    <figure class="aimg" data-clip>${img(c.anny.img, c.anny.alt, 'loading="lazy" width="1080" height="1080"')}<figcaption>From Anny's table, Winkler MB</figcaption></figure>
    <div class="atext">
      <div class="kicker">${c.anny.kicker}</div>
      <h2 data-split>${c.anny.h2}</h2>
      <p data-reveal>${c.anny.p1}</p>
      <p data-reveal>${c.anny.p2}</p>
      <ul class="facts" data-reveal>${c.anny.facts.map((f) => `<li>${check}<span>${f}</span></li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="services" id="services">
  <div class="wrap">
    <div class="sec-head"><div class="kicker">${c.services.kicker}</div><h2 data-split>${c.services.h2}</h2></div>
    <div class="slist">
      ${c.services.items.map((s, i) => `<div class="srow" data-reveal><span class="sn">${pad(i + 1)}</span><div><h3>${s.h}</h3><p>${s.p}</p></div></div>`).join('\n      ')}
    </div>
    <p class="snote" data-reveal>${c.services.note} <a href="${telHref}">${b.phone}</a></p>
  </div>
</section>

<section class="steps">
  <div class="wrap">
    <div class="sec-head"><div class="kicker">${c.steps.kicker}</div><h2 data-split>${c.steps.h2}</h2></div>
    <ol class="stl">
      ${c.steps.items.map((s, i) => `<li data-reveal style="transition-delay:${i * 110}ms"><span class="stn">${s.n}</span><h3>${s.h}</h3><p>${s.p}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="reserve" id="visit">
  <div class="wrap rgrid">
    <div class="rtext">
      <div class="kicker">${c.reserve.kicker}</div>
      <h2 data-split>${c.reserve.h2}</h2>
      <p class="rp" data-reveal>${c.reserve.p}</p>
      <div class="ctas" data-reveal>
        <a class="btn light" href="${telHref}" data-magnetic><span>Call ${b.phone}</span>${arrow}</a>
        <a class="btn ghost light" href="${smsHref}"><span>Text Anny</span></a>
        <a class="btn ghost light" href="${b.facebook}" target="_blank" rel="noopener"><span>Message on Facebook</span></a>
      </div>
      <p class="ps" data-reveal>${c.reserve.ps}</p>
    </div>
    <div class="vcard" data-reveal>
      <figure class="sign">${img('sign', "The Furry Fanny's Pet Grooming banner on the porch", 'loading="lazy" width="960" height="540"')}<figcaption>Look for this banner out front.</figcaption></figure>
      <dl class="info">
        <div><dt>Address</dt><dd>${b.street}<br>${b.city}, ${b.region} ${b.postal}<br><a href="${b.maps}" target="_blank" rel="noopener">Get directions ${arrow}</a></dd></div>
        <div><dt>Hours</dt><dd>${b.hours.map(([d, h]) => `${d}<br><b>${h}</b>`).join('<br>')}</dd></div>
        <div><dt>Call or text</dt><dd><a class="big" href="${telHref}">${b.phone}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<footer class="foot">
  <div class="sky" aria-hidden="true"><span class="ab a1"></span><span class="ab a2"></span><span class="ab a3"></span><span class="stars-bg"></span></div>
  <div class="wrap fgrid">
    <div class="fbrand">
      <div class="fwm">${c.wm}</div>
      <div class="ftag">Comfortable <i></i> Clean <i></i> Calm</div>
      <a class="btn light sm" href="${telHref}"><span>Book: ${b.phone}</span>${arrow}</a>
    </div>
    <div class="fcols">
      <div><h4>Visit</h4><p>${b.street}<br>${b.city}, ${b.region} ${b.postal}</p><a href="${b.maps}" target="_blank" rel="noopener">Directions</a></div>
      <div><h4>Hours</h4><p>Mon to Fri<br>8 a.m. to 6 p.m.<br>Sat and Sun closed</p></div>
      <div><h4>Contact</h4><p><a href="${telHref}">${b.phone}</a><br><a href="${smsHref}">Text Anny</a></p></div>
      <div><h4>Follow</h4><p class="soc"><a href="${b.instagram}" target="_blank" rel="noopener">${igMark}Instagram</a><a href="${b.facebook}" target="_blank" rel="noopener">${fbMark}Facebook</a></p></div>
    </div>
  </div>
  <div class="wrap fbottom"><span>© <span id="yr">2026</span> ${b.name}</span><span>Certified grooming for dogs and cats · Winkler, Manitoba</span></div>
  ${footHill()}
</footer>

<div class="mcta" aria-label="Quick booking"><a href="${telHref}">Call to book</a><a href="${smsHref}" class="alt">Text Anny</a></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
<script>/* touch screens keep the native, compositor-driven scroll: no Lenis smoothing there */
if (matchMedia(\`(pointer: coarse)\`).matches || navigator.maxTouchPoints > 1) { window.Lenis = undefined; document.documentElement.classList.add(\`touch\`); }</script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script src="_shared/premium2.js"></script>
<script src="_site/grooming.js"></script>
</body></html>`;
  const at = html.indexOf('<body>');
  return html.slice(0, at) + smart(html.slice(at));
};
