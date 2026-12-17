// site.config.mjs: Furry Fanny's Pet Grooming (Winkler, MB)
// Photo-led build. Real Instagram photos live in work/furry-fannys/photos, encoded to WebP by build.sh.
// Every review below is verbatim from Google or Facebook (collected Dec 11, 2026). See ../research/.

export default {
  slug: 'furry-fannys',
  siteUrl: 'https://furry-fannys-pet-grooming.vercel.app/',
  template: 'grooming',          // photo-led spine (templates/grooming.mjs), engine untouched
  style: 'D',                    // horizontal pan-lock: the "fresh off the table" lineup you move sideways through
  wm: "Furry Fanny's",
  concept: 'Pet Grooming',

  // ---- design (OKLCH only, no #000/#fff, one committed accent: the corgi orange from the banner) ----
  font: 'Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1&family=Instrument+Sans:wght@400;500;600',
  disp: "'Fraunces',serif", sans: "'Instrument Sans',sans-serif",
  bg: 'oklch(0.978 0.01 90)',        // soft cream, the porch-rail colour in the banner photo
  paper: 'oklch(0.993 0.005 90)',
  ink: 'oklch(0.28 0.035 255)',      // slate navy: cool against the orange, no brown
  muted: 'oklch(0.5 0.03 250)',
  accent: 'oklch(0.6 0.155 48)',     // corgi orange (buttons, links, kickers)
  accentHi: 'oklch(0.81 0.125 64)',  // warm apricot (same hue family, used on dark grounds)
  night: 'oklch(0.22 0.035 255)',
  night2: 'oklch(0.28 0.04 255)',

  // ---- business facts (verified from Google, Facebook, Instagram) ----
  biz: {
    name: "Furry Fanny's Pet Grooming",
    groomer: 'Anny Cleutinx',
    phone: '(204) 384-5833', tel: '+12043845833',
    street: '166 11th St', city: 'Winkler', region: 'MB', postal: 'R6W 1X1',
    hours: [['Monday to Friday', '8 a.m. to 6 p.m.'], ['Saturday and Sunday', 'Closed']],
    maps: 'https://www.google.com/maps/place/Furry+Fanny%27s+Pet+Grooming/@49.1790137,-97.9497888,17z',
    reviewsUrl: 'https://www.google.com/maps/place/Furry+Fanny%27s+Pet+Grooming/@49.1790137,-97.9497888,17z/data=!4m8!3m7!1s0x52c2496744f49cdb:0xd15dcad9334706!8m2!3d49.1790137!4d-97.9497888!9m1!1b1',
    instagram: 'https://www.instagram.com/furryfannyspet/',
    facebook: 'https://www.facebook.com/furryfannys',
    googleRating: '4.6', googleCount: 42, googleFive: 38, fbRecommend: '98%', fbCount: 37, igPosts: '2,338',
  },

  // ---- hero ----
  eye: 'Certified pet grooming in Winkler, Manitoba',
  h1: ['The groomer', 'nervous dogs', '<em>actually</em> like.'],
  lede: `If your last groomer sent your dog home shaking, rushed, or looking like somebody else's dog, read this page. Anny grooms at your dog's pace in a clean, calm, quiet salon, and Winkler dog owners have left <b>38 five-star Google reviews</b> to prove it works.`,
  ctaPrimary: "Book your dog's calm groom",
  ctaSecondary: 'Read the reviews',

  // ---- the problem (owner language from forum research) ----
  pain: {
    kicker: "Let's be honest about grooming day",
    h2: "Most dogs don't hate grooming. They hate <em>bad</em> grooming.",
    quotes: [
      { q: "He starts shaking before we're even out of the car.", k: 'The dread' },
      { q: 'I asked for a trim. I picked up a stranger.', k: 'The surprise' },
      { q: 'She was gone all day and came home a wreck.', k: 'The assembly line' },
    ],
    close: `If any of that sounds familiar, you are not a difficult customer and yours is not a "bad dog". You just haven't met the right groomer yet.`,
  },

  // ---- the three promises on the banner ----
  pillars: {
    kicker: 'Three words on the banner out front',
    h2: 'Comfortable. Clean. <em>Calm.</em>',
    items: [
      { n: '01', t: 'Comfortable', h: "Groomed at their pace, not the clock's.", p: 'No conveyor belt. Anny takes her time, reads your dog and lets them settle before the clippers come out. There is even a safe outdoor space for a stretch and a sniff before the groom.', img: 'pillar-comfortable', alt: 'A happy golden retriever on the grooming table after a groom' },
      { n: '02', t: 'Clean', h: "A salon you'd happily stand in yourself.", p: 'Clean, professional stations and a tidy, quiet room. Your dog comes home soft, fluffy and smelling like a show dog. The difference lasts for weeks, not days.', img: 'pillar-clean', alt: 'A freshly groomed white bichon, fluffy and clean' },
      { n: '03', t: 'Calm', h: 'Soft voice. Gentle hands. Zero chaos.', p: "Anny speaks softly, handles gently and never forces it, and dogs respond to that. It's why the anxious ones, the seniors and the so-called handfuls leave relaxed.", img: 'pillar-calm', alt: 'A groomer gently holding a white dog by the chin' },
    ],
  },

  // ---- gallery lineup (style D horizontal pan) ----
  gallery: {
    kicker: 'Fresh off the table',
    h2: 'Real dogs. Real grooms. <em>Zero filters.</em>',
    p: 'Every photo here came straight off Anny\'s grooming table and onto her Instagram.',
    count: 14,
  },

  // ---- objections, in the owner's own words, each answered + proven by max 2 real reviews ----
  worries: {
    kicker: 'Before you book',
    h2: 'Your biggest<br class="mbr"> worries about<br> choosing a groomer. <em>Answered by people who had them.</em>',
    items: [
      {
        q: 'My dog shakes like a leaf at the groomer. Is this just going to be another bad day for her?',
        a: "Anxious dogs are exactly who this salon is built for. It's a quiet, calm space, not a busy big-box salon full of barking and blasting dryers. Anny goes slow, talks softly and lets your dog set the pace, so the fear has nothing to feed on.",
        img: 'obj-anxious', alt: 'A calm black doodle sitting on the grooming table',
        r: [
          { src: 'Facebook', who: 'Noreen Grindell', when: 'Sept 2022', t: 'She slept all the way home. Last groomer she shook like a leaf for quite awhile and wouldn\'t leave my side all night.' },
          { src: 'Google', who: 'Kris Loutchan', when: '5 years ago', t: 'She has terrible anxiety, and isn\'t a fan of anyone not part of her family. Anny has easily become one of her favorite humans... For anyone with an anxious fur baby, Furry Fanny\'s is the place to take your little one.' },
        ],
      },
      {
        q: 'Will my dog be rushed through like a number on a conveyor belt?',
        a: 'No. A good groom takes the time it takes. Your dog gets breaks when they need them, and the cut is finished with care, not hacked at to beat the clock.',
        img: 'obj-rushed', alt: 'An apricot poodle with a precise teddy bear cut',
        r: [
          { src: 'Google', who: 'Travis Thiessen', when: '5 years ago', t: 'She takes her time and honours how fast a dog is comfortable going with the grooming! This is NOT one of those places where your dog is in and out in one hour and the work looks choppy. Anny\'s work is fine tuned.' },
          { src: 'Facebook', who: 'Nikki Giesbrecht', when: 'May 2017', t: 'She makes the dogs feel relaxed and safe! She doesn\'t rush and works at your dogs pace!!!' },
        ],
      },
      {
        q: 'Other groomers have basically given up on my dog. Will you even take him?',
        a: "A dog who fights the clippers is almost always a scared dog, and patience fixes more than force ever will. Tell Anny about your dog's history when you call, so the visit can be planned around him instead of against him.",
        img: 'obj-difficult', alt: 'A fluffy malamute mix looking back from the grooming table',
        r: [
          { src: 'Google', who: 'Shane Schneider', when: '5 years ago', t: 'My dog was always a problem when other groomers attempted cuts..but my dog LOVES Anny.' },
          { src: 'Google', who: 'Matt Froese', when: '6 years ago', t: 'Anny always does such a great job on our li\'l furbaby even though, I imagine, he\'s quite a handful when it comes to grooming time.' },
        ],
      },
      {
        q: "It's my puppy's first groom. What if it scares her for life?",
        a: "A first groom sets the tone for every groom after it, so it's handled gently and patiently, with plenty of praise, so your puppy learns the grooming table is a good place to be. Scroll Anny's Instagram and you'll find puppy after puppy celebrating their first groom.",
        img: 'obj-puppy', alt: 'A curly brown puppy before their first groom',
        r: [
          { src: 'Facebook', who: 'Deanna Nicole', when: 'Sept 2021', t: 'Tikka had a wonderful experience & I can tell she will be excited to go back! She was given the most perfect little Yorkie face shaping & looks absolutely adorable.' },
          { src: 'Facebook', who: 'Chari Fehr', when: 'July 2018', t: 'This was his first groom and hair cut. He will definitely be going back!! Thank you for making his first experience great!!' },
        ],
      },
      {
        q: 'His coat is a matted mess. Am I going to be judged, or will you just shave him bald?',
        a: "No lectures. Matting happens to good owners. You'll get an honest look at the coat and a straight answer about what is kindest for your dog. When a shave-down really is the comfortable option, Anny saves what she can, and you'll leave with tips to keep it from coming back.",
        img: 'obj-matted', alt: 'A terrier sitting next to a big pile of brushed out fur',
        r: [
          { src: 'Facebook', who: 'Janice Jordaan', when: 'Dec 2019', t: 'Our shitzu\'s fur was insanely matted and gross. Furry Fanny\'s had to shave most of her, but amazingly managed to salvage some of the fur around her face, and boy does she look cute!' },
          { src: 'Facebook', who: 'Marla Reimer', when: 'June 2020', t: 'Tink is so soft and all that extra fur is gone. No more tufts sticking out every which way. You did an awesome job. She\'ll be a lot more comfortable now.' },
        ],
      },
      {
        q: "What if I ask for one cut and pick up a dog I don't even recognize?",
        a: "You'll talk through the cut before anything starts. Bring a photo if you have one. Anny follows your directions, and if something won't suit your dog's coat, you'll hear it before the groom, not at pickup.",
        img: 'obj-cut', alt: 'A yorkie with a neat, fresh trim',
        r: [
          { src: 'Facebook', who: 'Jack Tabor', when: 'Feb 2017', t: 'Anny did an absolutely fantastic job on our Golden, Charles. His fur is so soft and we love his teddy bear feet!' },
          { src: 'Google', who: 'Alex', when: 'a year ago', t: 'Has groomed my Chihuahua for years now. Always does a good job. Good clean cuts, comes back soft and smelling fresh.' },
        ],
      },
      {
        q: 'How do I know the place is actually clean and my dog is safe there?',
        a: '"Clean" is printed on the sign for a reason. Stations are kept clean and professional, and there\'s a safe outdoor space for a potty break before the groom. Ask to see it when you drop off.',
        img: 'obj-clean', alt: 'Two dogs relaxing inside the bright grooming salon',
        r: [
          { src: 'Google', who: 'Jude Saila', when: '5 years ago', t: 'Her stations are clean, professional - it\'s clear she takes pride in her work & the environment she sets up for her clients. A beautiful, safe outdoor space for a quick potty break or quick play time before a groom.' },
          { src: 'Google', who: 'Rob Ouellette', when: '2 years ago', t: 'Anny is one of the best dog groomers around. Very caring and trustworthy with Charlie.' },
        ],
      },
      {
        q: 'Will anyone actually notice if something is wrong, or just get the haircut done?',
        a: 'A proper groom is a nose-to-tail check. Ears, skin, paws, lumps and bumps all get a close look, and if something seems off, you\'ll be told so you can call your vet.',
        img: 'obj-notice', alt: 'A senior dog with a grey muzzle, freshly groomed',
        r: [
          { src: 'Facebook', who: 'Sherry Peirson', when: 'Aug 2017', t: 'Murphy had a great first visit with Annie. She warned us about an ear infection which is being treated now.' },
          { src: 'Google', who: 'Lois Fehr', when: '4 years ago', t: 'Annie is very knowledgeable and great with dogs. She does a great job of grooming.' },
        ],
      },
      {
        q: 'Is it really worth paying a groomer? I could just bath him at home.',
        a: "You could. Then you're wrestling a wet dog in the tub, fighting the nail clippers and vacuuming fur for a week. A professional groom is faster, safer and lasts longer, and your dog stays soft for weeks.",
        img: 'obj-worth', alt: 'A happy poodle in a bow tie after a groom',
        r: [
          { src: 'Google', who: 'Julie Martens', when: '4 years ago', t: 'I love her style in grooming, my pups always look so cute after! Totally worth the price, I couldn\'t ask for a better groomer for my pups.' },
          { src: 'Facebook', who: 'Eva Froese Dyck', when: 'May 2020', t: 'My dogs coat has never looked and felt better! It\'s amazing how soft her coat is and stays like that for weeks after.' },
        ],
      },
      {
        q: 'I have a doodle, and a long-haired cat. Is that going to be a problem?',
        a: "Not here. Doodles and poodles are regulars on Anny's table, and so are cats. All breeds, all coats, from cords to curls to cat fluff.",
        img: 'obj-cats', alt: 'A calico Persian cat relaxing after a groom',
        r: [
          { src: 'Google', who: 'Kerry Pollock', when: '4 years ago', t: 'Anny does a fantastic job on our doodles. I would highly recommend her to groom your dog.' },
          { src: 'Facebook', who: 'Luna Bear', when: 'Oct 2016', t: 'Today was the first day ever I had one of my cats groomed. And Anny was fantastic! She was patient and kind and trimmed my long haired cat up purrr-fectly!' },
        ],
      },
    ],
  },

  // ---- Google reviews carousel: 23 real 5-star reviews, verbatim (long ones excerpted with ...) ----
  reviews: [
    { who: 'Jude Saila', guide: true, when: '5 years ago', t: 'Anny is absolutely the best with animals... Anny is genuinely relaxed, speaks soft and calmly, and the dogs totally respond to the positive vibes here... they come out looking and smelling like show dogs! Beautiful work! 14/10 Would recommend!' },
    { who: 'Kris Loutchan', when: '5 years ago', t: 'Our Sasha adores Anny! She has terrible anxiety, and isn\'t a fan of anyone not part of her family. Anny has easily become one of her favorite humans... Anny is the ‘Puppy Whisperer’. She treats Sasha like family and takes amazing care of her.' },
    { who: 'Travis Thiessen', guide: true, when: '5 years ago', t: 'Anny does such an amazing job! She takes her time and honours how fast a dog is comfortable going with the grooming! This is NOT one of those places where your dog is in and out in one hour and the work looks choppy.' },
    { who: 'Julie Martens', when: '4 years ago', t: 'Anny is so sweet with the dogs!! She does a phenomenal job every time!! Wouldnt want to take my girls anywhere else!! Totally worth the price, I couldn\'t ask for a better groomer for my pups.' },
    { who: 'Melissa Maendel', when: '3 years ago', t: 'Best Service I have ever recieved for my dog. Furry Fanny is professional and takes her work seriously. She is the BEST!! My baby always comes out looking his best.' },
    { who: 'Shane Schneider', guide: true, when: '5 years ago', t: 'Anny is the epitamy of professionalism. She has a real connection to her clients and their pets, my dog was always a problem when other groomers attempted cuts..but my dog LOVES Anny.' },
    { who: 'Cheryl Hoffmann', when: '4 years ago', t: 'If I could give more than 5 stars I would... I called Furry Fanny\'s at 6:00 pm with not much hope. The owner was not at the shop but pulled over to call her helper to see if she could help my daughter. Thankfully she said yes... Can\'t thank you all enough for the kindness and effort.' },
    { who: 'Jayme Giesbrecht', when: '5 years ago', t: 'My dog always comes back soft and smelling great, and not stressed from the experience. I know he\'s in great hands with Anny.' },
    { who: 'Kathy Gal', guide: true, when: '4 years ago', t: '‘there are angel among us’ & Annie is one of the them! To be so talented yet caring as well is a rare gift for sure!' },
    { who: 'Rob Ouellette', when: '2 years ago', t: 'Anny is one of the best dog groomers around. Very caring and trustworthy with Charlie. Highly recommended.' },
    { who: 'Alex', guide: true, when: 'a year ago', t: 'Has groomed my Chihuahua for years now. Always does a good job. Good clean cuts, comes back soft and smelling fresh.' },
    { who: 'Derek Skeavington', guide: true, when: '4 years ago', t: 'Super friendly and amazing at what she does. Dog loved her right aways! Great prices for the job done!!' },
    { who: 'Kerry Pollock', guide: true, when: '4 years ago', t: 'Anny does a fantastic job on our doodles. I would highly recommend her to groom your dog.' },
    { who: 'Michelle Krohn', when: '3 years ago', t: 'She was professional and awesome to deal with. My dog looks beautiful. Very impressed and happy with everything. Thank you so much!' },
    { who: 'Giselle Fernandes', guide: true, when: '5 years ago', t: 'A groomer who cares and loves what she does. Always on time. I recommend.' },
    { who: 'Matt Froese', guide: true, when: '6 years ago', t: 'Anny always does such a great job on our li\'l furbaby even though, I imagine, he\'s quite a handful when it comes to grooming time.' },
    { who: 'Louis Males', guide: true, when: '3 years ago', t: 'First time bringing Finley here. Great job, reasonable pricing. Thanks.' },
    { who: 'Lois Fehr', guide: true, when: '4 years ago', t: 'Annie is very knowledgeable and great with dogs. She does a great job of grooming.' },
    { who: 'Jamie T.', guide: true, when: '7 years ago', t: 'Anny has always done a great job with our dog! Friendly and exceptional service. Would recommend Furry Fanny\'s to any and all pet owners!' },
    { who: 'Angela F', guide: true, when: 'a year ago', t: 'She is amazing with my cats!' },
    { who: 'Jessica Friesen', when: '8 years ago', t: 'Amazing place! Nova looks just perfect coming home from there!' },
    { who: 'Tricia Dano', guide: true, when: '6 years ago', t: 'Love Anny. So do my girls.' },
    { who: 'Lisa Reimer', guide: true, when: 'a year ago', t: 'The place to go in winkler!!!' },
  ],

  // ---- meet Anny ----
  anny: {
    kicker: 'Meet your groomer',
    h2: 'Anny Cleutinx. Certified groomer. <em>Unofficial puppy whisperer.</em>',
    p1: "Furry Fanny's isn't a franchise or a big-box chain. It's Anny's salon, and every dog on her table is treated like one of her own. One client calls her the \"Puppy Whisperer\". Another says there are angels among us. Anny would probably just call it patience.",
    p2: 'Scroll back through years of grooms on her Instagram and you will find teddy bear cuts, corded coats, first-groom puppies, silver-muzzled seniors and the odd very fluffy cat. Different dogs, same promise: comfortable, clean and calm.',
    facts: ['Certified professional groomer', 'All breeds, plus cats', 'Women-owned, right here in Winkler', 'LGBTQ+ friendly'],
    img: 'anny-cords', alt: 'Anny working with two corded Komondor-style dogs',
  },

  // ---- services (no prices published, every coat is different) ----
  services: {
    kicker: 'What Anny does',
    h2: 'Everything your dog needs. <em>Nothing they don\'t.</em>',
    items: [
      { h: 'Full groom', p: 'Bath, blow-dry, haircut, nails, ears and sanitary trim, finished by hand.' },
      { h: "Puppy's first groom", p: 'A gentle, positive introduction that sets up a lifetime of easy grooms.' },
      { h: 'Bath and tidy', p: 'Fresh, fluffy and neat between full grooms.' },
      { h: 'De-shedding', p: 'Out with the undercoat, so it stops ending up on your couch.' },
      { h: 'Nails and sanitary trims', p: 'Quick, calm, done. No wrestling match at home.' },
      { h: 'Matted coat care', p: 'An honest plan for comfort first, with tips to prevent the next one.' },
      { h: 'Doodles and poodles', p: 'Teddy bear faces, tidy feet and coats that stay soft for weeks.' },
      { h: 'Cats', p: 'Long-haired cats trimmed with the same patience and calm.' },
    ],
    note: 'Every coat is different, so pricing depends on size, coat and condition. Call or text for an honest quote before you book.',
  },

  steps: {
    kicker: 'How booking works',
    h2: 'Three steps to a <em>happier</em> grooming day.',
    items: [
      { n: '1', h: 'Call or text', p: 'Tell Anny about your dog: breed, coat, quirks and any bad experiences. The more she knows, the calmer the visit.' },
      { n: '2', h: 'Drop off', p: 'Bring your dog to 166 11th St in Winkler and talk through exactly the cut you want.' },
      { n: '3', h: 'Pick up', p: 'Collect a calm, clean, soft dog. Sometimes wearing a very dapper bow tie.' },
    ],
  },

  // ---- final close ----
  reserve: {
    kicker: "Your dog's next groom",
    h2: 'Give your dog a groomer they\'re <em>happy</em> to see.',
    p: "Furry Fanny's is one salon, not a chain, so appointments are limited. Call or text today and get your dog on Anny's calendar.",
    ps: 'P.S. Still on the fence? Read what 38 five-star reviewers wrote, then call. Your dog will thank you, probably with a very clean, very fluffy fanny.',
  },
};
