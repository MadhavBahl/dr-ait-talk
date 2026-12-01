/* ===========================================================================
   "The Last Generation to Copy-Paste Code" — THE STORYLINE CUT (index.html)

   Same talk, told as a Bollywood film: a flashback, a training montage, a
   villain, an interval twist, the plan, and a climax — with the audience as
   the hero. Built to finish inside the hour with the room doing something
   every minute or two: completing dialogues, guessing numbers, voting,
   standing up, building.

   Runtime budget (content ~45 min, the rest is questions):
     Flashback ~8 · Montage ~8 · Villain ~5 · Interval twist ~8 ·
     The plan ~8 · Climax ~6 · Post-credits = whatever is left

   This file is independent of js/slides.js (the plain one-hour deck).
   Data sources for every number: README of the plain deck / slide notes.
   =========================================================================== */

window.DECK = {
  meta: {
    title: 'The Last Generation to Copy-Paste Code',
    subtitle: 'And, what it means for you',
    event: 'GDG On Campus - Dr. AIT, Bengaluru',
    speaker: 'Madhav Bahl',
    handle: 'TheLeanProgrammer',
    // Own storage / presenter-sync namespace, so this deck and legacy.html
    // never restore each other's position.
    ns: 'ait26v2',
    // Content target. The HUD timer goes amber at ~42 min and red at 50,
    // which is your cue to be in the AMA.
    targetMin: 50,
    questionBoardUrl: 'www.menti.com/al5ub5bucuch',
    questionBoardImage: 'assets/img/qr-menti.png',
    homeworkUrl: 'madhavbahl.github.io/dr-ait-talk/homework.html',
    linksUrl: 'https://linktr.ee/theleanprogrammer'
  },

  acts: [
    { n: 0, name: 'Flashback: two boys',               blurb: '~8 min' },
    { n: 1, name: 'Training montage: AI buzzwords',    blurb: '~8 min' },
    { n: 2, name: 'Enter the villain: placements 2026', blurb: '~5 min' },
    { n: 3, name: 'The interval twist',                blurb: '~8 min' },
    { n: 4, name: 'The plan: how to win',              blurb: '~8 min' },
    { n: 5, name: 'Climax: your turn',                 blurb: '~6 min' },
    { n: 6, name: 'Post-credits: AMA',                 blurb: 'The rest' }
  ],

  slides: [

    /* ======================= ACT 0 — FLASHBACK =========================== */

    {
      act: 0, type: 'memeimg', layout: 'side',
      heading: 'Do you think Software Engineering = Coding?',
      img: 'assets/img/memes/is-this-a-pigeon.jpg', h: 440,
      alt: 'Is this a pigeon? meme',
      boxes: [
        { x: 62, y: 35, w: 36, h: 9,  size: 20, text: 'Writing code' },
        { x: 4,  y: 72, w: 38, h: 9,  size: 20, text: 'Every fresher' },
        { x: 3,  y: 84, w: 94, h: 14, style: 'impact', size: 32, text: 'Is this software engineering?' }
      ],
      notes: 'Ask it, then wait for hands or a few answers before moving on. Let the meme get the laugh first.'
    },

    { act: 0, type: 'meme', side: 'parents',
      heading: 'What my parents think I do',
      gif: 'assets/img/act1/meme1.gif',
      caption: 'Typing furiously',
      notes: 'Meme run, ~30 seconds total. Do not explain — click, let them laugh, move.' },

    { act: 0, type: 'meme', side: 'actual',
      heading: 'What I actually do',
      gif: 'assets/img/act1/meme3.gif',
      caption: 'Figuring out <em>what</em> to build &mdash; and <em>why</em>',
      notes: 'The heading flips here and the colour flips with it.' },

    { act: 0, type: 'meme', side: 'actual',
      heading: 'What I actually do',
      gif: 'assets/img/act1/meme4.gif',
      caption: 'Talking to people',
      notes: 'The one students least expect.' },

    { act: 0, type: 'meme', side: 'actual',
      heading: 'What I actually do',
      gif: 'assets/img/act1/meme5.gif',
      caption: 'Shipping',
      notes: 'Literal ship. Let the pun sit.' },

    {
      act: 0, type: 'statement', size: 'xl', mood: 'accent',
      text: 'The job was NEVER about code, it was always about <strong class="accent">&lsquo;judgement&rsquo;</strong>',
      notes: 'Say it once and move — straight into the title.'
    },

    {
      act: 0, type: 'title',
      title: 'The Last Generation to Copy-Paste Code',
      subtitle: 'And, what it means for you',
      footer: 'GDG On Campus - Dr. AIT, Bengaluru',
      notes: 'STORYLINE CUT. The whole hour is told as a Bollywood film — flashback, training montage, villain, interval twist, the plan, climax — and they are the hero. Content runs ~45 minutes; the rest is questions.\n\nPress T to start the timer (target 50 min of content). Then straight into the poster.'
    },
    {
      act: 0, type: 'poster',
      kicker: 'Today&rsquo;s show',
      title: 'The Last Generation to Copy-Paste Code',
      credits: [
        { k: 'Starring', v: 'You' },
        { k: 'Villain', v: '<span class="ps-mystery">???</span> <em>(not who you think)</em>' },
        { k: 'Runtime', v: '60 minutes, with an interval' }
      ],
      rating: 'U/A &middot; contains real 2026 placement data',
      notes: 'The agenda, as a film poster. "Every Bollywood film has the same beats — a flashback, a training montage, a villain, an interval twist, a climax. Today\'s picture has all of them, and you are the hero."\n\nPoint at VILLAIN ???: "Most of you think the villain is AI. Hold that thought — we find out after the interval." That mystery is your hook for the middle of the talk; it pays off on the "real villain" slide in Act 3.'
    },
    {
      act: 0, type: 'statement', size: 'md',
      kicker: 'Flashback',
      text: "Before I tell you who I am, and why you should be listening to me, let me tell you a <em>&lsquo;motivational&rsquo;</em> story of two boys.",
      notes: "Every film opens with a flashback — this is ours. The quotes around 'motivational' are deliberate; keep the self-aware wink."
    },
    {
      act: 0, type: 'boy', boy: 1,
      text: 'This guy got <strong>69/100</strong> in English in his board exams.',
      sub: '(And failed Chemistry in pre-boards.)',
      image: 'assets/img/act0/image1.jpg',
      notes: 'Boy 1. Rapid-fire pacing starts here. Let them look at the photo for a second.'
    },
    {
      act: 0, type: 'boy', boy: 2,
      text: 'The other boy? Got <strong>Rank #1</strong> in Computer Science in his university.',
      image: 'assets/img/act0/image2.jpg',
      notes: 'Boy 2. Play it like a different, more impressive person — keep the "two different people" framing until the reveal.'
    },
    {
      act: 0, type: 'boy', boy: 1,
      text: 'This guy never thought he could <strong>become a writer.</strong>',
      image: 'assets/img/act0/image3.jpg',
      notes: 'Boy 1. Let the photo land — it is the biggest laugh in the act.'
    },
    {
      act: 0, type: 'boy', boy: 2,
      text: 'This other guy became a <strong>2X Top Writer on Medium</strong>, and authored a book on powerlifting.',
      images: [
        { src: 'assets/img/act0/image4.png', alt: 'Medium top writer notification' },
        { src: 'assets/img/act0/image5.png', alt: 'Insane Gains — ebook cover' }
      ],
      aside: 'Want this ebook? Get in touch with me &mdash; <span class="aside-link">https://www.instagram.com/theleanprogrammer/</span>',
      notes: 'Boy 2 — two receipts for one claim. HEADS UP: the Medium screenshot says "GREAT WORK, MADHAV BAHL"; front rows can read it and spoil the twist.'
    },
    {
      act: 0, type: 'boy', boy: 1,
      text: 'The first guy: <strong>lazy, unmotivated, and fat.</strong>',
      image: 'assets/img/act0/image6.png',
      imagePos: '50% 30%',
      notes: 'Say it flatly. Self-deprecating, not fishing for sympathy.'
    },
    {
      act: 0, type: 'boy', boy: 1,
      text: 'And one day, he decided to change his life &mdash; and <strong>worked hard for it.</strong>',
      image: 'assets/img/act0/image7.jpg',
      imagePos: '50% 35%',
      notes: 'The training-montage moment of the flashback. Do not say "six-pack" — let them look.'
    },
    {
      act: 0, type: 'boy', boy: 1,
      text: 'The first guy was <strong>SUPER shy</strong> about speaking in public.',
      image: 'assets/img/act0/image8.jpg',
      imagePos: '95% center',
      notes: 'Boy 1. Sets up the 150+ talks reversal.'
    },
    {
      act: 0, type: 'boy', boy: 2,
      text: 'The second guy now has <strong>85k+ followers</strong> on LinkedIn.',
      notes: 'Boy 2.'
    },
    {
      act: 0, type: 'boy', boy: 2,
      text: 'Loves public speaking. Has given <strong>150+ talks</strong> in colleges across India.',
      tiles: [
        { src: 'assets/img/act0/image9.jpg',  pos: '38% center', alt: 'Speaking at a podium' },
        { src: 'assets/img/act0/image10.jpg', pos: '0% center',  alt: 'Presenting flat vs material design' },
        { src: 'assets/img/act0/image11.jpg', pos: 'center 42%', alt: 'Speaking at a VIT podium' },
        { src: 'assets/img/act0/image12.jpg', pos: 'center center', alt: 'Speaking at a VIT podium' }
      ],
      notes: 'The last beat before the reveal — pick up the pace, then stop dead.'
    },
    {
      act: 0, type: 'reveal',
      text: 'And is now <strong>standing in front of you.</strong>',
      image: 'assets/img/madhav-now.png',
      notes: 'THE REVEAL. Let it breathe. Count to three before the next slide.'
    },
    {
      act: 0, type: 'statement', size: 'lg',
      text: 'The only difference between the first boy and the second boy? <strong class="accent">Mindset.</strong>',
      beats: ['Think.', 'Decide.', 'Achieve.'],
      notes: 'Click for Think, Decide, Achieve one at a time. Three punches, not one sentence.'
    },
    {
      act: 0, type: 'statement', size: 'xxl',
      text: 'Why was I telling you this?',
      sub: 'If I can do it, anyone can.',
      notes: '<strong>Say this over the slide:</strong><br><br>' +
             '<strong>1.</strong> "If a lazy, unmotivated guy like me could change, <strong>so can you.</strong>"<br><br>' +
             '<strong>2.</strong> "I am NOT your teacher. Stand up, disagree, ask — at ANY point."<br><br>' +
             '<em>CUE THE QUESTION BOARD on beat 2 — press Q for the full-screen QR.</em>'
    },
    {
      act: 0, type: 'connect',
      kicker: 'Phones out for 20 seconds',
      heading: 'Let&rsquo;s connect',
      links: [
        { platform: 'Instagram',   handle: '@TheLeanProgrammer', url: 'https://www.instagram.com/theleanprogrammer/', qr: 'assets/img/connect/qr-instagram.png', tone: 'accent' },
        { platform: 'LinkedIn',    handle: 'in/madhavbahl',      url: 'https://www.linkedin.com/in/madhavbahl/',      qr: 'assets/img/connect/qr-linkedin.png',  tone: 'cool' }
      ],
      footnote: 'Scan any code. I post about AI, code and careers, and I reply to DMs from students.',
      notes: 'Leave this up for 20–30 seconds while people scan. Don\'t rush it; this is the one slide that keeps them connected after today.\n\nSay it once: "Instagram for short stuff, LinkedIn if you want career advice."\n\nTell them the handles are on the last slide too, so nobody panics about missing it.'
    },
    {
      act: 0, type: 'statement', size: 'lg',
      kicker: 'The one habit that compounded',
      text: 'The one habit that changed everything: <strong class="accent">I learned in public.</strong>',
      notes: 'SEED — you harvest it in Act 4 with Gully Boy ("Build. Post. Repeat."). Posting what I built and sharing what I learned is what compounded into a network, a brand, and opportunities.\n\nEnd of the flashback — "Now, every hero needs a training montage."'
    },

    /* =================== ACT 1 — THE TRAINING MONTAGE ===================== */

    { act: 1, type: 'act-divider',
      subtitle: 'Every hero gets a training montage. Yours comes with chocolates.',
      notes: '<strong>The game: NAME THAT BUZZWORD.</strong>\n\n' +
             '<strong>1.</strong> I explain AI myself.\n' +
             '<strong>2.</strong> After that, only the term goes up — you give me the definition or the Bollywood scene, then I click to reveal.\n' +
             '<strong>3.</strong> Can\'t define it? Explain it with your own example. <strong>The chocolate goes to the best example, not the textbook definition.</strong>\n\n' +
             'Hold up the chocolates. ~8 minutes for the act. X drops MCP and the song vote.' },

    { act: 1, type: 'tier', tier: 1, heading: 'What even <em>is</em> this',
      sub: 'I want the answers in Rancho style, not Chatur style',
      notes: 'Six quick ones, explained by you.' },

    { act: 1, type: 'concept', n: 1, term: 'Artificial Intelligence (AI)',
      script: 'The umbrella word. Any machine doing something that <strong>looks</strong> smart. Half the "AI" in ads is just marketing.',
      notes: 'State it plainly and move — the dhaba photos are the laugh.' },

    { act: 1, type: 'showcase',
      images: [
        { src: 'assets/img/act2/c1a.jpg', alt: 'Gulshan No 1 Dhaba' },
        { src: 'assets/img/act2/c1b.jpg', alt: 'Dhaba' },
        { src: 'assets/img/act2/c1c.jpg', alt: 'Gulshan Dhaba' }
      ],
      text: 'Just like the name <strong>&ldquo;Gulshan&rdquo;</strong> or <strong>&ldquo;Sukhdev&rdquo;</strong> is enough to get you customers, the word <strong class="accent">&ldquo;AI&rdquo;</strong> is enough to&hellip;',
      notes: 'Read the line and STOP on the ellipsis. The room finishes it.' },

    { act: 1, type: 'concept', n: 2, term: 'Machine Learning (ML)', ask: true,
      ref: 'Nikumbh sir never hands Ishaan a rulebook. He shows him example after example &mdash; until the pattern clicks.',
      script: "You don't code every rule. You show it thousands of examples and it learns the pattern itself.",
      image: 'assets/img/act2/c2.jpg',
      imageAlt: 'Taare Zameen Par — Nikumbh teaching Ishaan',
      notes: 'YOUR TURN — only the term is on screen. Ask "who can explain this? A definition, or a Bollywood scene that shows it." Take two or three answers, then click to reveal Taare Zameen Par and the definition.' },

    { act: 1, type: 'ladder', n: 3, term: 'Narrow AI vs AGI vs ASI', ask: true,
      ref: 'Chitti from Robot.',
      script: 'The ladder everyone argues about. <strong>We might be somewhere between step one and step two today.</strong>',
      rungs: [
        { name: 'Narrow AI', desc: 'A calculator, or an Alexa alarm.', state: 'here',
          img: 'assets/img/act2/c5a.jpg', alt: 'An Alexa speaker showing the time' },
        { name: 'AGI',       desc: 'Chitti with the red chip — can do anything a human can.', state: 'next',
          img: 'assets/img/act2/c5b.jpg', alt: 'Chitti from Robot' },
        { name: 'ASI',       desc: 'Robot 2.0 gone rogue / Skynet — smarter than all of us combined.', state: 'far',
          img: 'assets/img/act2/c5c.jpg', alt: 'Robot 2.0' }
      ],
      notes: 'Only the term is on screen. Hands up if you have heard "AGI" — most hands go up, almost nobody can define it. Take a couple of attempts (Chitti usually comes up), then click for the ladder. The hedge ("between step one and step two") is deliberate: honesty now buys credibility for the placement numbers later.' },

    { act: 1, type: 'concept', n: 4, term: 'Large Language Model (LLM)', ask: true,
      ref: 'Has read the entire internet. Has an answer ready for everything. Never once says &ldquo;I don&rsquo;t know.&rdquo;',
      image: 'assets/img/act2/c7.jpeg',
      imageAlt: 'Chatur from 3 Idiots',
      script: 'The engine behind ChatGPT, Claude, Gemini. Trained to predict the next word, extremely well.',
      notes: 'Only the term is on screen. Ask for a definition or a Bollywood character who fits — take answers, then click to reveal Chatur. Chatur comes back two slides later — plant him.' },

    { act: 1, type: 'concept', n: 5, term: 'Prompt / Prompt Engineering', ask: true,
      ref: 'You get the wish exactly as you said it &mdash; not as you meant it.',
      image: 'assets/img/act2/c10.gif',
      imageAlt: 'Genie: your wish has been granted',
      script: 'How you ask decides what you get. Vague question, cursed answer. <strong>This is a real skill now.</strong>',
      notes: 'Only the term is on screen — take answers, then click for the genie. Flag forward: "you will test this yourself in the climax."' },

    { act: 1, type: 'concept', n: 6, term: 'Hallucination', ask: true,
      ref: 'A completely wrong speech, delivered with total confidence. Not one second of doubt.',
      image: 'assets/img/act2/c12.jpeg',
      imageAlt: 'Chatur delivering the tampered speech',
      script: 'When the AI confidently makes things up. It would rather bluff than admit it doesn&rsquo;t know.',
      notes: 'Only the term is on screen. Someone will say "Chatur\'s speech" before you click — reward them. Do not rush the point after the reveal: the model does not know it is wrong, so it will not warn you. Check anything that matters.' },

    { act: 1, type: 'concept', n: 7, term: 'RAG', ask: true,
      expand: 'Retrieval-Augmented Generation',
      image: 'assets/img/act2/c17.jpg',
      imageAlt: 'An open-book exam',
      ref: 'Checks the textbook before answering, instead of trusting memory.',
      script: 'How companies make AI answer correctly on their own private data.',
      notes: 'Only the term is on screen. Most will not know it — the best "open-book exam"-style example wins. After the reveal: "If you take one term out of this act, take this one — it is the one you will be asked to build in an interview."' },

    { act: 1, type: 'concept', n: 8, term: 'AI Agents / Agentic AI', ask: true,
      ref: 'Munna says what he wants. Circuit works out the steps &mdash; and actually gets it done.',
      image: 'assets/img/act2/c18.jpeg',
      imageAlt: 'J.A.R.V.I.S. — Tony Stark&rsquo;s Circuit',
      script: '<strong>The 2026 buzzword.</strong> AI that takes actions in the real world, not just spits out text.',
      notes: 'Only the term is on screen — take answers, then click for Circuit. Munna Bhai\'s Circuit is the best Bollywood agent there is: Munna never explains HOW, Circuit just does it. Jarvis is Tony Stark\'s Circuit (the caption gets a laugh). The word doing the work is ACTUALLY: a chatbot tells you how to book the flight; an agent books it.' },

    { act: 1, type: 'concept', n: 9, term: 'MCP', cut: true, ask: true,
      expand: 'Model Context Protocol',
      wideImage: 'assets/img/act2/c20.jpg',
      imageAlt: 'Before MCP: a tangle of different cables and ports. After MCP: one universal port.',
      credit: { label: 'OpenSearch', url: 'opensearch.org/blog/introducing-mcp-in-opensearch' },
      script: 'The standard that makes agents actually useful. Finally, one charger for everything.',
      notes: 'OPTIONAL — trim mode drops it. Only the term is on screen — take answers, then click for the picture. Every AI needed a custom connector for every tool (the tangle); MCP is one standard port.' },

    { act: 1, type: 'vote',
      label: 'Human or AI?',
      heading: 'Who shot this scene?',
      embed: { kind: 'iframe', w: 672, h: 378, host: 'youtube.com',
               src: 'https://www.youtube-nocookie.com/embed/174AYD1cmdc?rel=0',
               watch: 'https://www.youtube.com/watch?v=174AYD1cmdc',
               allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen',
               title: 'Human or AI? video' },
      notes: 'Hands up before you press play — Human or AI? Play 15–20 seconds, then ask again. Answer: AI. It is an AI-generated live-action Naruto episode.\n\nNeeds wifi. YouTube refuses to play from a file opened off disk, so present through tools/serve.py or the hosted link.' },

    { act: 1, type: 'vote', cut: true,
      label: 'Human or AI?',
      heading: 'Who is the Singer?',
      embed: { kind: 'audio', src: 'assets/song/Bas Thoda Aur.mp3', title: 'Bas Thoda Aur' },
      notes: 'OPTIONAL bridge into the villain — trim mode drops it. Hands up, no abstaining; 20–30 seconds of the song. WRITE THE ANSWER HERE.\n\nWhen the room splits: "If you can\'t tell who sang it… that\'s exactly where our villain walks in."' },

    /* ===================== ACT 2 — ENTER THE VILLAIN ====================== */

    { act: 2, type: 'act-divider',
      subtitle: 'Every picture needs a villain. This one has two faces.',
      notes: 'Villain #1 is FEAR ("AI killed the jobs"). Villain #2 is HYPE ("AI engineer in 6 weeks"). Both get a slide. The real villain is revealed after the interval — keep the poster\'s ??? alive.' },

    {
      act: 2, type: 'memeimg', layout: 'side',
      kicker: 'The 2 a.m. question',
      heading: 'Will AI replace me?<br>Will I even get placed?',
      img: 'assets/img/memes/utha-le-re-baba.jpg', h: 270,
      alt: 'Baburao: Utha le re baba',
      caption: 'Every final-year, refreshing the placement portal at 2 a.m.',
      notes: 'EMOTIONAL BEAT. Let Baburao get the laugh, then let the two questions hang in silence.\n\nThen say the quiet part out loud: this fear is not stupid — the ground genuinely moved. "But here is what I DO know, from this year\'s actual numbers. Bad ones first."'
    },
    {
      act: 2, type: 'stat',
      kicker: 'Villain #1: the fear',
      heading: 'The bad news is real.',
      stats: [
        { value: '&minus;44%', label: 'entry-level tech openings in India, year on year, in June 2026 &mdash; a 28-month low' },
        { value: '~7,000', label: 'net jobs shed by India&rsquo;s five biggest IT firms in FY26. TCS alone trimmed ~12,000 roles.' },
        { value: '&minus;20%', label: 'Stanford: employment of US software developers aged 22&ndash;25 fell <em>nearly</em> 20% since 2024, while older developers grew' }
      ],
      source: 'Xpheno via Business Today, Jun 2026 &middot; FY26 company filings via Business Standard, Apr 2026 &middot; Stanford AI Index 2026',
      notes: "Don't sugarcoat. Three scales: India's job market, India's biggest employers, the cleanest global study on young developers. Stanford's own summary: AI's workforce disruption \"has moved from prediction to reality, hitting young workers first.\""
    },
    {
      act: 2, type: 'compare',
      kicker: 'Closer to home',
      heading: 'Same college. Same point in the season. <span class="accent">One year apart.</span>',
      legend: ['This point, last season', 'This point, this season'],
      rows: [
        { label: 'KCG College of Technology, Chennai', metric: 'students placed so far',
          then: { v: 80, text: '80%' }, now: { v: 66, text: '66%' } },
        { label: 'Rajiv Gandhi Institute of Technology, Kottayam', metric: 'offers from IT-services firms so far',
          then: { v: 75, text: '70&ndash;80' }, now: { v: 35, text: '30&ndash;40' } }
      ],
      quote: { text: 'The number of companies visiting campus and the roles they offer have been coming down.',
               by: 'Prof. Rashmi Bhandary, Sahyadri College of Engineering &amp; Management, Mangaluru' },
      source: 'The Economic Times, 28&ndash;29 Nov 2026',
      notes: 'Mainstream colleges, not IITs — colleges like this one; Sahyadri is in Karnataka. Be precise: "placed so far", mid-season; KCG still expects to finish near last year\'s 92%. Slower and pickier, not dead. Even IITs: Careers360 reports ~30% fewer roles from big tech and major recruiters by one estimate.'
    },
    {
      act: 2, type: 'memeimg', layout: 'side',
      kicker: 'Villain #2: the hype',
      heading: '&ldquo;Become an AI Engineer in 6 weeks. 50 LPA guaranteed!&rdquo;',
      sub: 'The 2026 remix of Phir Hera Pheri&rsquo;s Laxmi Chit Fund. <strong>We all know how that ended.</strong>',
      img: 'assets/img/memes/paisa-hi-paisa.jpg', h: 360,
      alt: 'Phir Hera Pheri: paisa hi paisa hoga',
      notes: 'The second face of the villain. Fear tells you there are no jobs; hype sells you a shortcut. The trio in Phir Hera Pheri put all their money into a "double your money" scheme — and it vanished.\n\nBe fair out loud: some courses are genuinely good. The red flag is a job title promised in weeks, with no project at the end of it. Then: "Interval."'
    },

    /* ===================== ACT 3 — THE INTERVAL TWIST ===================== */

    {
      act: 3, type: 'interval',
      heading: 'Samosa break? Nahi. Stand-up break.',
      steps: [
        'Stand up if you&rsquo;ve used ChatGPT, Gemini or any AI tool this week.',
        'Stay standing if you&rsquo;ve <strong>built something</strong> with it.',
        'Stay standing if it&rsquo;s <strong>live on the internet</strong> right now.'
      ],
      notes: 'THE MIDPOINT ENERGY RESET (~minute 21). Click for each step.\n\nStep 1: almost the whole room stands. Step 2: most sit. Step 3: a handful are left. Ask one of them, by name, what they built — that is the hero of the interval. Then the punchline: "Okay, sit down. Interval ke baad, kahani palat-ti hai."'
    },
    {
      act: 3, type: 'stat', mood: 'up',
      kicker: 'Twist #1',
      heading: 'The &lsquo;end of world&rsquo; theory is wrong',
      stats: [
        { value: '9&times;', label: 'net hiring by India&rsquo;s five biggest IT firms in Apr&ndash;Sep 2026, vs the same months last year (24,398 vs 2,689)' },
        { value: '24,000', label: 'freshers TCS onboarded in those six months. Infosys is on track for 20,000 this year.' },
        { value: '1.23&nbsp;lakh', label: 'open tech roles in India in October 2026 &mdash; an 18-month high' }
      ],
      punchline: 'Anyone telling you &ldquo;there are zero jobs&rdquo; is <strong>wrong.</strong>',
      source: 'Moneycontrol via Free Press Journal, Oct 2026 &middot; TCS &amp; Infosys Q2 FY27 &middot; Xpheno via India Today, Oct 2026',
      notes: 'Let the relief show on your face. Keep it honest: the 9× is off a terrible base (FY26 was the year TCS restructured) — a recovery, not a boom. TCS\'s CHRO on the Q2 call: "We are hiring to demand, and definitely we are seeing good demand in these new technologies." Then: "So — kitne aadmi the?"'
    },
    {
      act: 3, type: 'guess',
      kicker: '&ldquo;Kitne aadmi the?&rdquo;',
      question: 'India had 1.23&nbsp;lakh open tech roles in October. How many were for freshers?',
      options: ['~60,000', '~30,000', '~15,000'],
      answer: 2,
      reveal: '<strong>~15,000 &mdash; about 1 in 8.</strong> Sardar, bahut kam aadmi the.',
      source: 'Xpheno Active Tech Jobs Outlook, Oct 2026',
      image: 'assets/img/memes/kitne-aadmi.jpg',
      imageAlt: 'Gabbar Singh, Sholay',
      notes: 'Ask it in Gabbar\'s voice: "Kitne aadmi the?" Then hands up for A, B, C — everybody votes, no abstaining. Most rooms pick A or B. Click: the right answer lights up. The shock is what makes the next slide land.'
    },
    {
      act: 3, type: 'bars',
      kicker: 'Twist #2',
      heading: 'The jobs came back. <em>Just not for everyone.</em>',
      caption: 'Hiring growth in India, October 2026 vs October 2025',
      bars: [
        { label: 'AI / ML roles', value: 32, tone: 'good' },
        { label: 'GCCs (global capability centres)', value: 18 },
        { label: 'Freshers, all sectors', value: 15 },
        { label: 'IT &amp; software services, overall', value: 5 },
        { label: 'Software engineering &amp; QA', value: 1, tone: 'bad' }
      ],
      callout: { value: '1 in 8', text: 'of India&rsquo;s 1.23&nbsp;lakh open tech roles is entry-level &mdash; about 15,000.' },
      source: 'Naukri JobSpeak, Oct 2026 (via Storyboard18) &middot; Xpheno Active Tech Jobs Outlook, Oct 2026',
      notes: 'THE KEY SLIDE. Read only the top and bottom bars: AI/ML hiring +32%, plain software engineering and testing +1%. Same month, same country. That gap is the whole talk. (October is flattered by a weak Diwali base — but the gap held all year: September had AI/ML +20% while overall hiring was +2%.)'
    },
    {
      act: 3, type: 'versus', spine: true,
      heading: 'Both villains were lying.',
      left:  { label: 'Fear says', text: 'AI killed all the jobs.' },
      right: { label: 'Hype says', text: 'Become an AI engineer in 6 weeks.' },
      punchline: '&ldquo;&hellip;less about <em>how many</em> freshers get hired, and more about <strong>which</strong> freshers get hired.&rdquo;<span class="cite">Shantanu Rooj, CEO, TeamLease EdTech &middot; Aug 2026</span>',
      notes: 'THE SPINE. Jobs are back, so fear lied. They went to specific skills, not to everyone with a six-week certificate, so hype lied too. The quote is from the person who runs one of India\'s biggest fresher-hiring surveys. Then: "So who IS the villain?"'
    },
    {
      act: 3, type: 'memeimg', layout: 'side',
      kicker: 'Who is the real villain?',
      heading: 'The real villain was never AI. It was <span class="accent">this.</span>',
      sub: 'Standing still while the floor rises.',
      footnote: '~65% of new fresher roles at global capability centres now ask for AI skills (Adecco India, Nov 2026). Even at the IITs this season, recruiters are adding AI questions to tests (Careers360, Nov 2026).',
      img: 'assets/img/memes/this-is-fine.jpg', h: 270,
      alt: 'This is fine',
      notes: 'STORY PAYOFF — the mystery from the poster. The dog is not in trouble because fire exists; it is in trouble because it is sitting still.\n\n"AI didn\'t delete the job. It raised the floor of what the job assumes. Recruiters now assume basic AI fluency the way they once assumed you knew Git." The IIT detail: a final-year at IIT Kanpur said they had to learn it in a month because "it is not taught in colleges yet" — nobody is ahead of you yet.'
    },
    {
      act: 3, type: 'memeimg', layout: 'side',
      kicker: 'The industry, rewiring',
      heading: 'It isn&rsquo;t shrinking. It&rsquo;s rewiring.',
      sub: 'The work that gets automated first is the work that <strong>never asked you to think.</strong>',
      img: 'assets/img/memes/drake.jpg', h: 460,
      alt: 'Drake: no / yes',
      boxes: [
        { x: 53, y: 4,  w: 44, h: 42, style: 'plain', size: 21, text: 'Rote tickets, manual testing, copy-paste coding' },
        { x: 53, y: 54, w: 44, h: 42, style: 'plain', size: 21, text: 'Building with AI, data &amp; ML, shipping products' }
      ],
      notes: 'Callback to the bars: software engineering & QA +1%, AI/ML +32%. "Copy-paste coding" in the top panel is the talk title — point at it.'
    },
    {
      act: 3, type: 'stat', cut: true,
      kicker: 'Follow the money',
      heading: 'The money is already moving.',
      stats: [
        { value: '1&ndash;2%', label: 'Infosys&rsquo;s revenue-growth forecast for the <em>whole company</em> this year', tone: 'muted' },
        { value: '+29%', label: 'Infosys&rsquo;s AI revenue in a <em>single quarter</em> &mdash; now 10.5% of the company', tone: 'good' },
        { value: '$3.1B', label: 'TCS&rsquo;s annualised AI revenue &mdash; more than a tenth of the company', tone: 'good' }
      ],
      source: 'Infosys and TCS Q2 FY27 results, Oct 2026',
      notes: 'OPTIONAL — trim mode drops it. The company barely grows; the AI line inside it grew 29% in three months. That is where the new seats are.'
    },

    /* ========================= ACT 4 — THE PLAN =========================== */

    { act: 4, type: 'act-divider',
      subtitle: 'Enough about the world. Let&rsquo;s talk about you.',
      notes: 'The pivot the whole talk was built toward — lift the energy. "Every heist film has the scene where the plan goes up on the board. This is that scene."' },

    {
      act: 4, type: 'memeimg',
      heading: 'For once, this meme is <span class="accent">good advice.</span>',
      img: 'assets/img/memes/distracted.jpg', h: 440,
      alt: 'Distracted boyfriend',
      boxes: [
        { x: 7,  y: 66, w: 40, h: 12, size: 17, text: 'GCCs, startups, core jobs' },
        { x: 47, y: 46, w: 22, h: 10, size: 17, text: 'You' },
        { x: 68, y: 62, w: 31, h: 12, size: 17, text: 'Only mass recruiters' }
      ],
      notes: 'Ten seconds for the laugh, then the map on the next slide.'
    },
    {
      act: 4, type: 'buckets',
      heading: 'Where the jobs actually are',
      sub: 'Four doors, not one.',
      items: [
        { n: 1, name: 'IT services', detail: 'TCS, Infosys, HCLTech, Wipro, Cognizant, Accenture. Hiring again &mdash; but &ldquo;to demand&rdquo;, and pickier.' },
        { n: 2, name: 'GCCs &mdash; global firms&rsquo; own India offices', detail: '~2,100 of them. 2.28&nbsp;lakh hires in Jan&ndash;Jun 2026, up 11%. 64% of new roles want AI, data or automation skills.' },
        { n: 3, name: 'Startups, e-commerce, retail &amp; manufacturing', detail: 'India&rsquo;s highest fresher-hiring intent right now: 93% in retail and in e-com &amp; tech startups, 89% in manufacturing.' },
        { n: 4, name: 'Core &amp; deep tech', detail: 'Semiconductor design, data-centre ops, embedded, EVs. Two of this year&rsquo;s most in-demand fresher roles live here.' }
      ],
      punchline: 'FY26: the five biggest IT firms shrank by ~7,000. India&rsquo;s tech industry still added ~1.35&nbsp;lakh. <strong>Stop staring at five logos.</strong>',
      notes: 'Spell out GCC: a global company\'s own engineering office in India (Walmart, JPMorgan, Target, Google) — you work for the parent, not a middleman. In Bengaluru, say it: this city alone has ~31,000 of India\'s open tech roles (Xpheno, Oct) and ~30% of GCC hiring (foundit). Remote is NOT a door this year — remote tech openings are down 23% (Xpheno).'
    },
    {
      act: 4, type: 'memeimg', layout: 'side',
      kicker: 'Hands up: which button?',
      heading: 'The question every third-year asks me.',
      sub: '<span class="beat">Wrong question. The answer is <strong>both &mdash; in order.</strong></span>',
      img: 'assets/img/memes/two-buttons.jpg', h: 500,
      alt: 'Two buttons',
      boxes: [
        { x: 4,  y: 29, w: 44, h: 11, size: 18, text: 'Grind DSA' },
        { x: 42, y: 4,  w: 52, h: 10, size: 18, text: 'Learn AI' },
        { x: 6,  y: 86, w: 88, h: 11, size: 17, text: 'Every 3rd-year student' }
      ],
      notes: 'VOTE: hands up for "Grind DSA", then for "Learn AI". Then click for the answer, and walk them into the roadmap.'
    },
    {
      act: 4, type: 'roadmap',
      kicker: 'DSA still opens the door. It&rsquo;s just not the whole house.',
      heading: 'The actual interview prep roadmap',
      phases: [
        { n: 1, name: 'Clear the gate', items: [
            'DSA patterns: ~150&ndash;200 curated problems, <em>not</em> 1000',
            'CS core: OS, DBMS, CN, OOP'
        ]},
        { n: 2, name: 'Build your edge', items: [
            'One deployed project: live link + GitHub, ideally an LLM/RAG app',
            'System design basics: caching, queues, DB choice, API design',
            'AI fluency: build with an LLM, call an API &mdash; expect AI questions in the test'
        ]},
        { n: 3, name: 'Win the room', items: [
            'Tradeoff narration: explain <strong>WHY</strong> you chose X over Y',
            'Company-specific mocks for your target tier',
            'Communication + HR rounds'
        ]}
      ],
      highlight: 'Tradeoff narration',
      notes: 'Both buttons, in order. Phase 1 is just the filter — clear it, stop grinding. Phase 2 is where you separate from the crowd. Phase 3: tradeoff narration is the single highest-return box on the slide.'
    },
    {
      act: 4, type: 'memeimg', layout: 'side',
      kicker: 'Learn in public',
      heading: 'Build. Post. Repeat.',
      sub: '<em>Apna time aayega</em> &mdash; but only once people can <strong>see</strong> your work.',
      img: 'assets/img/memes/apna-time.jpg', h: 290,
      alt: 'Gully Boy: Apna time aayega',
      notes: 'HARVEST THE SEED from the flashback: "remember the one habit I said changed everything?" Post what you build on LinkedIn and X; write up how you did it. Most students never do it because it feels cringe — that is exactly why it works.'
    },
    {
      act: 4, type: 'bullets',
      heading: 'You don&rsquo;t need a PhD. You need to build <span class="accent">ONE</span> thing with AI.',
      items: [
        'Look around, find a <strong>problem or a gap</strong> you&rsquo;d want someone to fix',
        '<strong>Build a software solution</strong> for it using AI',
        '<strong>Ship it</strong>'
      ],
      notes: 'Click for each step. Keep it this simple — the point is that the recipe is short and nobody needs permission. Ideas if they ask: a chatbot over your semester notes, a resume screener, a study buddy that quizzes you.'
    },

    /* ========================= ACT 5 — CLIMAX ============================= */

    { act: 5, type: 'act-divider',
      subtitle: 'Hero ki entry. Yours.',
      notes: 'The climax. Energy up. ~3 minutes.' },

    {
      act: 5, type: 'verdict',
      lines: [
        { text: 'People who still <strong>think</strong> in the age of AI', verdict: 'WIN', tone: 'win' },
        { text: 'People who still do <strong>manual work</strong> in the age of AI', verdict: 'LOSE', tone: 'lose' }
      ],
      notes: 'Blunt on purpose. Let it land, then move.'
    },
    {
      act: 5, type: 'challenge',
      kicker: 'Your move this weekend',
      text: 'Ship one tiny thing by Monday.',
      steps: ['Pick a tiny idea', 'Build it with AI', 'Deploy it &mdash; get a live link', 'Post it &amp; tag me'],
      notes: 'Click through the four steps. "Tag me" is a real offer — you will see their posts, and it gives them a reason to actually publish. A weekend is plenty.'
    },
    {
      act: 5, type: 'statement', size: 'xxl', mood: 'accent',
      text: "AI won't take your job. <strong class=\"accent\">An engineer who uses AI will.</strong> Go be that engineer.",
      notes: 'THE ONE LINE TO CARRY HOME. Say it. Pause. Let it land. Then straight into Rancho\'s line.'
    },
    {
      act: 5, type: 'dialogue',
      film: '3 Idiots (2009)',
      lines: [
        { text: '&ldquo;Kaabil bano, kaabil&hellip;&rdquo;', size: 74 },
        { text: '&hellip;kaamyabi jhak maarke peeche aayegi.', beat: true, tone: 'accent', size: 58,
          en: 'Become capable. Success will come chasing after you.' }
      ],
      notes: 'CALL-AND-RESPONSE. Start Rancho\'s line and let the room finish it. That is the whole talk in one sentence. Then: "That\'s the picture. Now — post-credits."'
    },

    /* ======================= ACT 6 — POST-CREDITS ======================== */

    {
      act: 6, type: 'close',
      takeaway: "Let&rsquo;s connect.",
      cta: 'Go be that engineer.',
      handles: [
        { platform: 'LinkedIn',  handle: '/in/madhavbahl',      url: 'https://www.linkedin.com/in/madhavbahl/' },
        { platform: 'X',         handle: '@MadhavBahlMD',       url: 'https://x.com/MadhavBahlMD' },
        { platform: 'Instagram', handle: '@TheLeanProgrammer',  url: 'https://www.instagram.com/theleanprogrammer/' },
        { platform: 'YouTube',   handle: '@TheLeanProgrammer',  url: 'https://www.youtube.com/@TheLeanProgrammer' },
        { platform: 'GitHub',    handle: '@MadhavBahl',         url: 'https://github.com/MadhavBahl' }
      ],
      notes: 'Where to find you — and where to tag that Monday project. Point at the QR.'
    }

  ]
};
