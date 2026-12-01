/* ===========================================================================
   Dr. AIT 2026 — "The Last Generation to Copy-Paste Code"
   The one-hour cut of the HackGrid'26 (VIT) talk.

   Slide content. This is the file you edit to change what's on screen.
   Every slide is an object. `type` picks the layout, `notes` is what shows
   in presenter view (press S, or P for the second-screen window).

   Act 3's numbers were refreshed on 30 Nov 2026. Every figure on screen has
   its source on the slide or in that slide's notes, so you can re-check or
   swap any of them before the talk.
   =========================================================================== */

window.DECK = {
  meta: {
    title: 'The Last Generation to Copy-Paste Code',
    subtitle: 'And, what it means for you',
    event: 'GDG On Campus - Dr. AIT, Bengaluru',
    speaker: 'Madhav Bahl',
    handle: 'TheLeanProgrammer',
    // The live Q&A board — powers the always-on QR (press Q), slide 14 and the
    // closing AMA slide. `questionBoardImage` is the QR people actually scan;
    // `questionBoardUrl` is what gets printed underneath for anyone typing it.
    // STILL THE VIT BOARD: make a fresh one and regenerate the QR (tools/qr.sh).
    questionBoardUrl: 'www.menti.com/al5ub5bucuch',
    questionBoardImage: 'assets/img/qr-menti.png',
    // Where homework.html is published. Shown on the Act 2 hand-off slide —
    // set this to the real URL once this folder is hosted. The local path
    // won't work for anyone in the audience.
    homeworkUrl: 'madhavbahl.github.io/dr-ait-talk/homework.html',
    linksUrl: 'https://linktr.ee/theleanprogrammer'
  },

  // Act titles drive the dividers, the agenda and the progress rail.
  acts: [
    { n: 0, name: 'A story of two boys',               blurb: 'The cold open' },
    { n: 1, name: 'My journey: VIT till now',          blurb: '~3 min' },
    { n: 2, name: 'The AI buzzword decoder',           blurb: '~10 min' },
    { n: 3, name: 'The placement scene in the AI era', blurb: '~13 min' },
    { n: 4, name: 'The IT industry in the AI world',   blurb: '~4 min' },
    { n: 5, name: 'How to grow in the AI era',         blurb: '~10 min' },
    { n: 6, name: 'Close + AMA',                       blurb: 'Open floor' }
  ],

  slides: [

    /* ===================== ACT 0 — A STORY OF TWO BOYS ==================== */

    {
      act: 0, type: 'title',
      title: 'The Last Generation to Copy-Paste Code',
      subtitle: 'And, what it means for you',
      footer: 'GDG On Campus - Dr. AIT, Bengaluru',
      notes: 'Land the title, then go straight into the story. No long self-intro — the story IS the intro.\n\nOne-hour cut: rough budget is Act 0 ~6 min, Act 1 ~3, Act 2 ~10, Act 3 ~13, Act 4 ~4, Act 5 ~10, leaving ~10 for questions. Press T to start the timer (target is 60 min; [ and ] adjust it).'
    },
    {
      act: 0, type: 'statement', size: 'md',
      text: "Before I tell you who I am, and why you should be listening to me, let me tell you a <em>&lsquo;motivational&rsquo;</em> story of two boys.",
      aside: "well, the upcoming few slides are going to be embarrassing for me,<br>but it&rsquo;s ok, I&rsquo;ll not be shy",
      notes: "The quotes around 'motivational' are deliberate. Keep the self-aware wink — a little eye-roll in the delivery. The aside at the bottom is the throwaway line — deliver it under your breath, don't announce it."
    },
    {
      act: 0, type: 'boy', boy: 1,
      text: 'This guy got <strong>69/100</strong> in English in his board exams.',
      sub: '(And failed Chemistry in pre-boards.)',
      image: 'assets/img/act0/image1.jpg',
      notes: 'Boy 1 beat. Rapid-fire pacing starts here. The school photo is safe for the twist — nobody connects a Class-6 face to the adult on stage. Let them look at it for a second; it pays off the "this is going to be embarrassing" line from the previous slide.'
    },
    {
      act: 0, type: 'boy', boy: 2,
      text: 'The other boy? Got <strong>Rank #1</strong> in Computer Science in his university.',
      image: 'assets/img/act0/image2.jpg',
      notes: 'Boy 2 beat. Play it like a different, more impressive person — the warm grade on the photo does half that work for you. Note this is a visibly older face than slide 3, so keep the "two different people" framing in your delivery until the reveal.'
    },
    {
      act: 0, type: 'boy', boy: 1,
      text: 'This guy never thought he could <strong>become a writer.</strong>',
      image: 'assets/img/act0/image3.jpg',
      notes: 'Back to boy 1. Keep the rhythm snappy — but let the photo land for a beat, it is the biggest laugh in the act. Sets up the Medium Top Writer payoff on the next slide.'
    },
    {
      act: 0, type: 'boy', boy: 2,
      text: 'This other guy became a <strong>2X Top Writer on Medium</strong>, and authored a book on powerlifting.',
      images: [
        { src: 'assets/img/act0/image4.png', alt: 'Medium top writer notification' },
        { src: 'assets/img/act0/image5.png', alt: 'Insane Gains — ebook cover' }
      ],
      aside: 'Want this ebook? Get in touch with me &mdash; <span class="aside-link">https://www.instagram.com/theleanprogrammer/</span>',
      notes: 'Boy 2 — two receipts for one claim: the Medium badge and the book. Point at each as you say it. The ebook offer at the bottom is a real call to action, so give the room a second to photograph it. HEADS UP: the Medium screenshot has "GREAT WORK, MADHAV BAHL" in it — front rows can read that, which hands them the slide-12 twist early. Crop or blur that line if you want the reveal fully protected.'
    },
    {
      act: 0, type: 'boy', boy: 1,
      text: 'The first guy: <strong>lazy, unmotivated, and fat.</strong>',
      image: 'assets/img/act0/image6.png',
      imagePos: '50% 30%',
      notes: 'Say it flatly. Self-deprecating, not fishing for sympathy — the photo is doing the work, you do not need to sell it. This is the "before" that slide 8 pays off.'
    },
    {
      act: 0, type: 'boy', boy: 1,
      text: 'And one day, he decided to change his life &mdash; and <strong>worked hard for it.</strong>',
      image: 'assets/img/act0/image7.jpg',
      imagePos: '50% 35%',
      notes: 'The first hint that boy 1 has a second half to his story — the audience should feel a small itch here. You cut the "six-pack abs" line because the photo says it; do not say it out loud, just let them look. Direct contrast with slide 7.'
    },
    {
      act: 0, type: 'boy', boy: 1,
      text: 'The first guy was <strong>SUPER shy</strong> about speaking in public.',
      image: 'assets/img/act0/image8.jpg',
      imagePos: '95% center',
      notes: 'Boy 1. The photo does the joke for you — head down, hiding behind the laptop. Sets up the 150+ talks reversal two slides later.'
    },
    {
      act: 0, type: 'boy', boy: 2,
      text: 'The second guy now has <strong>85k+ followers</strong> on LinkedIn.',
      notes: 'Boy 2.'
    },
    {
      act: 0, type: 'boy', boy: 2,
      text: 'Loves public speaking. Has given <strong>150+ talks</strong> in colleges across India.',
      // Each photo has a different aspect ratio, so each gets its own crop to
      // keep the subject centred once it is squared off.
      tiles: [
        { src: 'assets/img/act0/image9.jpg',  pos: '38% center', alt: 'Speaking at a podium' },
        { src: 'assets/img/act0/image10.jpg', pos: '0% center',  alt: 'Presenting flat vs material design' },
        { src: 'assets/img/act0/image11.jpg', pos: 'center 42%', alt: 'Speaking at a VIT podium' },
        { src: 'assets/img/act0/image12.jpg', pos: 'center center', alt: 'Speaking at a VIT podium' }
      ],
      notes: 'Boy 2. The last beat before the reveal — pick up the pace, then stop dead. Two of these four are VIT podiums, where you studied. The old "a couple of these were shot in this building" line only worked at VIT — drop it here.'
    },
    {
      act: 0, type: 'reveal',
      text: 'And is now <strong>standing in front of you.</strong>',
      image: 'assets/img/madhav-now.png',
      notes: 'THE REVEAL. The two boys collapse into one person. Let it breathe — do not talk over the applause or the gasp. Count to three before the next slide.'
    },
    {
      act: 0, type: 'statement', size: 'lg',
      text: 'The only difference between the first boy and the second boy? <strong class="accent">Mindset.</strong>',
      beats: ['Think.', 'Decide.', 'Achieve.'],
      notes: 'Click / press → to bring in Think, Decide, Achieve one at a time. Three punches, not one sentence.'
    },
    {
      act: 0, type: 'statement', size: 'xxl',
      text: 'Why was I telling you this?',
      sub: 'If I can do it, anyone can.',
      qr: true,
      notes: '<strong>Say this over the slide &mdash; do not read it off the screen:</strong><br><br>' +
             '<strong>1.</strong> "I\'m not telling you this to brag about the last 5&ndash;6 years. I\'m telling you because if a lazy, unmotivated guy like me could change, <strong>so can you.</strong>"<br><br>' +
             '<strong>2.</strong> "And I hope you now find me qualified to give this talk, and to have a real interaction with you."<br><br>' +
             '<strong>3.</strong> "But here\'s the thing: I am <strong>NOT your teacher</strong>, and I don\'t want to be. What I want is a completely open discussion. Any of you can stand up, share your views, disagree with me, and ask questions, at <strong>ANY</strong> point during this session."<br><br>' +
             '<em>Three beats. The screen stays on one line so the room watches you, not the slide. CUE THE QUESTION BOARD on beat 3 &mdash; the QR is bottom-right, press Q for the full-screen version.</em>'
    },

    /* ============================ AGENDA ================================= */

    {
      act: 0, type: 'toc',
      heading: "What we'll cover today",
      notes: 'Five seconds. Do not read it out line by line — just let them see the shape of the journey. The current act highlights automatically at every divider.'
    },

    /* ==================== ACT 1 — MY JOURNEY: VIT TILL NOW ================ */

    { act: 1, type: 'act-divider', notes: 'Quick act. Act 0 already did "who am I" — this is just the professional arc. About 3 minutes, no lingering.' },
    {
      act: 1, type: 'statement', size: 'lg',
      kicker: 'The one habit that compounded',
      text: 'The one habit that changed everything: <strong class="accent">I learned in public.</strong>',
      notes: 'SEED, and the first thing you say in Act 1 — state the thesis, then spend the act showing the work behind it. You pay this off in Act 5 ("Build. Post. Repeat."). Frame it personally: posting what I built and sharing what I learned is what compounded into a network, a brand, and opportunities.'
    },
    {
      act: 1, type: 'timeline',
      heading: 'VIT &rarr; now',
      nodes: [
        { label: 'VIT',                      sub: 'The degree' },
        { label: 'Various clubs / chapters', sub: 'ADG, IEEE CS, ACM, NCC' },
        { label: 'Many internships',         sub: 'Trust me, I was underconfident' },
        { label: 'My job at Microsoft',      sub: 'Learnt many tech stacks, and shipped endless features' },
        { label: 'Today',                    sub: 'Senior engineer, building in AI' }
      ],
      punchline: 'The degree got me the interview. <strong class="accent">Shipping got me the career.</strong>',
      notes: 'Keep it fast — context, not a brag. The ONE line to land is the punchline. Do not linger on the resume. The "I was underconfident" beat on the internships is the honest one — it is what keeps this from sounding like a CV.'
    },
    /* The expectation-vs-reality split as a rapid-fire meme run:
       two "parents think" beats, three "actually do" beats, then the point. */

    { act: 1, type: 'meme', side: 'parents',
      heading: 'What my parents think I do',
      gif: 'assets/img/act1/meme1.gif',
      caption: 'Typing furiously',
      notes: 'Start the run. Do not explain the memes — click, let them laugh, move. Whole run should take about 40 seconds.' },

    { act: 1, type: 'meme', side: 'parents', cut: true,
      heading: 'What my parents think I do',
      gif: 'assets/img/act1/meme2.gif',
      caption: 'Hacker man',
      notes: 'Beat 2 of 2 (optional — trim mode drops it). Land it and switch straight into the reality half — the change of heading is the joke.' },

    { act: 1, type: 'meme', side: 'actual',
      heading: 'What I actually do',
      gif: 'assets/img/act1/meme3.gif',
      caption: 'Figuring out <em>what</em> to build &mdash; and <em>why</em>',
      notes: 'The heading flips here and the colour flips with it. This is the real answer to the slide.' },

    { act: 1, type: 'meme', side: 'actual',
      heading: 'What I actually do',
      gif: 'assets/img/act1/meme4.gif',
      caption: 'Talking to people',
      notes: 'The one students least expect. Worth half a beat longer than the others.' },

    { act: 1, type: 'meme', side: 'actual',
      heading: 'What I actually do',
      gif: 'assets/img/act1/meme5.gif',
      caption: 'Shipping',
      notes: 'Literal ship. Do not explain the pun, it is funnier if you just let it sit. "Shipping" also seeds Act 5, where a shipped project is the thing that gets you picked.' },

    {
      act: 1, type: 'statement', size: 'xl', mood: 'accent',
      text: 'The job is about <strong class="accent">judgement</strong>, not just code.',
      notes: 'The point of the whole run. Say it once, do not elaborate, move on.'
    },

    /* ================= ACT 2 — THE AI BUZZWORD DECODER ==================== */
    /* The one-hour cut: 11 terms live, in three tiers. The other 21 are marked
       `inHomework` further down — they render on homework.html, not in the
       deck. `cut: true` marks what trim mode (X) drops. */

    { act: 2, type: 'act-divider',
      subtitle: 'The rapid fire &mdash; I have chocolates',
      notes: '<strong>Announce the format before you start — the rules are the whole game:</strong>\n\n' +
             '<strong>1.</strong> I will explain the first few myself.\n' +
             '<strong>2.</strong> After that we go rapid fire, and you shout the answers.\n' +
             '<strong>3.</strong> Here is the catch — <strong>the winner is NOT whoever recites the definition.</strong> ' +
             'The chocolate goes to whoever gives the most fun example to explain that buzzword.\n\n' +
             'Say rule 3 slowly, it changes how the whole room listens. Definitions can be memorised; a good example proves you actually understood it.\n\n' +
             'One-hour version: 11 terms, about 40 seconds each, ~9 minutes for the act. The other 21 terms are on the homework page. If a tier is dragging, press N (or the Skip ahead button) to jump to the next one. MCP and the song vote are optional — X drops them.' },

    { act: 2, type: 'tier', tier: 1, label: 'Tier 1', heading: 'What even <em>is</em> this',
      notes: 'Four quick ones. You explain these yourself — the shouting starts in Tier 2.' },

    { act: 2, type: 'concept', n: 1, term: 'Artificial Intelligence (AI)',
      script: 'The umbrella word. Any machine doing something that <strong>looks</strong> smart. Half the "AI" in ads is just marketing.',
      notes: 'State it plainly and move — the dhaba photos on the next slide are the laugh, not this one.' },

    { act: 2, type: 'showcase',
      images: [
        { src: 'assets/img/act2/c1a.jpg', alt: 'Gulshan No 1 Dhaba' },
        { src: 'assets/img/act2/c1b.jpg', alt: 'Dhaba' },
        { src: 'assets/img/act2/c1c.jpg', alt: 'Gulshan Dhaba' }
      ],
      text: 'Just like the name <strong>&ldquo;Gulshan&rdquo;</strong> or <strong>&ldquo;Sukhdev&rdquo;</strong> is enough to get you customers, the word <strong class="accent">&ldquo;AI&rdquo;</strong> is enough to&hellip;',
      notes: 'Let them look at the photos first, then read the line and STOP on the ellipsis. Do not finish the sentence — the room will finish it for you, and that is the first real laugh of the act. Sets the debunking tone for everything that follows.' },

    { act: 2, type: 'concept', n: 2, term: 'Machine Learning (ML)',
      script: "You don't code every rule. You show it thousands of examples and it learns the pattern itself.",
      image: 'assets/img/act2/c2.jpg',
      imageAlt: 'Taare Zameen Par — Nikumbh teaching Ishaan',
      notes: 'Let the still do the work — most of the room will name the film before you do. Ishaan does not learn from a rulebook, he learns from patterns and examples. That is the whole definition.' },

    { act: 2, type: 'family-tree', n: 3, term: 'The family tree',
      ref: 'Nested steel tiffin dabbas, each inside a bigger one.',
      script: 'AI is the biggest dabba, ML sits inside it, Deep Learning inside that, GenAI is the smallest and hottest one.',
      layers: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'GenAI'],
      notes: 'This slide now carries two terms we no longer give their own slides — one line each as you point at their boxes:\n\n<strong>Deep learning</strong> — ML built from many stacked layers of tiny judgements; "deep" just means many layers.\n<strong>GenAI</strong> — old AI <em>recognised</em> things, GenAI <em>creates</em> them: text, images, music, video.\n\nGood place to pause for a breath.' },

    { act: 2, type: 'ladder', n: 4, term: 'Narrow AI vs AGI vs ASI',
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
      notes: 'Ask who has heard "AGI" thrown around — most hands go up, almost nobody can define it.\n\nThis is your first real myth-bust and it calms the room down before Act 3. The hedge is deliberate — "somewhere between step one and step two" is more honest than either the hype or the doom, and honesty buys you credibility for the placement numbers later. The YOU ARE HERE badge still sits on Narrow AI; if anyone pushes, concede that the line is genuinely blurry now.' },

    { act: 2, type: 'tier', tier: 2, label: 'Tier 2', heading: 'The stuff you <em>already</em> use',
      notes: 'Energy lifts here — they recognise everything in this tier. Chocolates out; let them shout.' },

    { act: 2, type: 'concept', n: 5, term: 'Large Language Model (LLM)',
      ref: 'The Chatur type who has read the entire internet, answer ready for everything.',
      image: 'assets/img/act2/c7.jpeg',
      imageAlt: 'Chatur from 3 Idiots',
      script: 'The engine behind ChatGPT, Claude, Gemini. Trained to predict the next word, extremely well.',
      notes: 'Before you explain, ask who can say what the three letters stand for — far fewer hands than people who used one this week. Chatur comes back two slides later for hallucination. Plant him here.' },

    { act: 2, type: 'concept', n: 6, term: 'Prompt / Prompt Engineering',
      ref: 'The genie: you get the wish exactly as you said it, not as you meant it.',
      image: 'assets/img/act2/c10.gif',
      imageAlt: 'Genie: your wish has been granted',
      script: 'How you ask decides what you get. Vague question, cursed answer. <strong>This is a real skill now.</strong>',
      notes: 'Flag forward: "you are going to test this yourself later" — sets up the 3-minute build in Act 5.' },

    { act: 2, type: 'concept', n: 7, term: 'Hallucination',
      image: 'assets/img/act2/c12.jpeg',
      imageAlt: 'Chatur delivering the tampered speech',
      script: 'When the AI confidently makes things up. It would rather bluff than admit it doesn&rsquo;t know.',
      notes: 'Callback to #5 — same Chatur, now mid-speech. This is the most practically important term in the act, so do not rush it.\n\nThe detail that matters is the confidence: he never pauses, never hedges, never suspects a thing. That is exactly the failure mode — the model does not know it is wrong, so it will not warn you. Which is why you check anything that matters.' },

    { act: 2, type: 'tier', tier: 3, label: 'Tier 3', heading: 'The frontier everyone is hyping <em>now</em>',
      notes: 'This is the tier they came for. Slow down slightly and give it room.' },

    { act: 2, type: 'concept', n: 8, term: 'RAG',
      expand: 'Retrieval-Augmented Generation',
      image: 'assets/img/act2/c17.jpg',
      imageAlt: 'An open-book exam',
      ref: "Open-book exam: it checks the textbook before answering instead of trusting memory.",
      script: 'How companies make AI answer correctly on their private data.',
      notes: 'Flag it first: "if you take one term out of this act, take this one" — it is the one they are most likely to be asked to build in an interview, and it is one of the four "build ONE thing" options in Act 5.\n\nThe image is the whole concept: closed-book means answering from memory and bluffing when memory fails (that is hallucination, one slide back). Open-book means checking the source first. RAG is just forcing the open book.' },

    { act: 2, type: 'concept', n: 9, term: 'AI Agents / Agentic AI',
      ref: 'Jarvis actually booking the flight and running the code, not just chatting. Or the Professor running the whole heist.',
      image: 'assets/img/act2/c18.jpeg',
      imageAlt: 'J.A.R.V.I.S.',
      script: '<strong>The 2026 buzzword.</strong> AI that takes actions in the real world, not just spits out text.',
      notes: 'The word doing the work in the reference is ACTUALLY: Jarvis does not describe how to book the flight, he books it. That one verb is the whole difference between a chatbot and an agent, and it is the term they will hear most in 2026.\n\nBridge: an agent is only as useful as the tools it can reach — which is what the next slide standardises.' },

    { act: 2, type: 'concept', n: 10, term: 'MCP', cut: true,
      expand: 'Model Context Protocol',
      wideImage: 'assets/img/act2/c20.jpg',
      imageAlt: 'Before MCP: a tangle of different cables and ports. After MCP: one universal port.',
      credit: { label: 'OpenSearch', url: 'opensearch.org/blog/introducing-mcp-in-opensearch' },
      script: 'The standard that makes agents actually useful. Finally, one charger for everything.',
      notes: 'OPTIONAL — trim mode drops it. The "one charger" line gets a groan-laugh. Enjoy it.\n\n' +
             'Talk over the picture rather than reading the slide: before MCP, every AI needed a custom connector for every tool — that is the tangle on the left. MCP is one standard port, so any model plugs into any tool. That is the USB-C comparison, and the image makes it in about two seconds.' },

    { act: 2, type: 'concept', n: 11, term: 'Vibe Coding', highlight: true,
      ref: 'Telling the tailor "make me something like SRK wore" and he stitches it. You describe, it builds.',
      script: 'You describe an app in plain English and the AI writes the code. <strong>This is exactly what this whole talk&rsquo;s title is about.</strong>',
      notes: 'THE TITLE SLIDE OF THE ACT. Point back at the talk title. "The last generation to copy-paste code — this is why." Big beat.\n\nHonest caveat if anyone pushes: vibe coding gets you a demo in minutes; understanding what the code does is what gets it to production. That is the whole of Act 3 in one sentence.' },

    { act: 2, type: 'homework', tier: 4, label: 'Your homework',
      heading: 'Everything we skipped',
      sub: 'Twenty-one more terms &mdash; same format, same jokes. From deep learning to deepfakes.',
      notes: 'This is the hand-off, not a skip. Say it plainly: "there are 21 more I would love to do, but we have an hour — so I have written them up for you."\n\nHold on this slide long enough for people to actually photograph the link. Then name the one that matters most: prompt injection, because it is the one that will bite them the first time they build something.\n\nIMPORTANT: the link on screen only works once this folder is hosted somewhere public — set meta.homeworkUrl in js/slides.js to the real URL before the talk.' },

    { act: 2, type: 'vote', cut: true,
      label: 'Human or AI?',
      heading: 'Who is the Singer?',
      embed: { kind: 'audio', src: 'assets/song/Bas Thoda Aur.mp3', title: 'Bas Thoda Aur' },
      notes: 'OPTIONAL, about a minute — trim mode drops it. It is the bridge into Act 3.\n\nHands up for human, hands up for AI, no abstaining. Let them commit BEFORE you say a word — people change their vote the moment you hint. Plays from the local file, so no wifi needed. Give it 20–30 seconds, not the whole track.\n\nWRITE THE ANSWER HERE.\n\nWhen the room splits, the line is: "If you can\'t tell who sang it&hellip; that\'s exactly the question the next act is about." Then straight into "Will AI replace me?"' },

    /* --- Homework: rendered by homework.html, never shown in the deck. ----
       `hwGroup` starts a new section on that page; `short` is the name used on
       the hand-off slide's list. Notes here are written for a reader. */

    { act: 2, inHomework: true, hwGroup: 'The basics, one level deeper',
      type: 'neural', n: 12, term: 'Deep Learning / Neural Networks', short: 'Deep learning',
      script: 'Stacked layers of simple units. The engine under almost everything modern.',
      inputImage: 'assets/img/act2/c3.jpg',
      layers: [
        { label: 'What comes in', example: 'the raw photo',               n: 4, kind: 'in'  },
        { label: 'Simple questions', example: '&ldquo;is there an edge here?&rdquo;',   n: 5, kind: 'mid' },
        { label: 'Harder questions', example: '&ldquo;does that look like a whisker?&rdquo;', n: 5, kind: 'mid' },
        { label: 'The answer', example: '&ldquo;it&rsquo;s a cat&rdquo;',  n: 2, kind: 'out' }
      ],
      caption: 'Every desk reads the notes from the row behind it, makes <strong>one small judgement</strong>, and passes its own note forward. No single desk knows the answer &mdash; the answer is what falls out of the far end of the chain.',
      notes: 'Picture an office. The front row only sees raw pixels and asks one tiny question each — "is there an edge here?" — then passes a note back. The next row never sees the photo, only the notes, and combines them into bigger ideas: "that looks like a whisker". By the last desk the notes have become "cat". Two things to remember: no single desk is smart, and "deep" just means there are many rows.' },

    { act: 2, inHomework: true, type: 'concept', n: 13, term: 'Generative AI (GenAI)', short: 'GenAI',
      ref: 'The one friend who can sketch, write a shayari, and edit a video, all on demand.',
      image: 'assets/img/act2/c6.jpg',
      script: 'Old AI <em>recognised</em> things. GenAI <em>creates</em> new things: text, images, music, video.',
      notes: 'Recognise vs create is the whole idea. A spam filter recognises. A chatbot writing your email, or a tool making a song from a sentence, creates.' },

    { act: 2, inHomework: true, type: 'concept', n: 14, term: 'Tokens',
      ref: 'Old SMS packs where you paid per character, so you wrote "gud n8".',
      script: "AI doesn't read words, it reads chunks called tokens &mdash; and you pay per token. That is literally how it counts and bills.",
      notes: 'Why you should care: every model has a token limit (that is the context window, next), and every AI API bills per token. Long prompts cost real money once an app has real users.' },

    { act: 2, inHomework: true, type: 'concept', n: 15, term: 'Context Window', short: 'Context window',
      panels: [
        { src: 'assets/img/act2/c11a.jpeg', alt: 'Ghajini covered in tattooed notes',
          caption: 'Tattooed on his body &mdash; <strong>still in the window</strong>' },
        { src: 'assets/img/act2/c11b.jpg', alt: 'Ghajini having forgotten',
          caption: 'When the requests go <strong>out of the context window</strong>' }
      ],
      script: 'How much the AI can hold in its head at once. Talk too long and it forgets how the chat started.',
      notes: 'Everything tattooed on Ghajini is what the model can still see. The moment part of the chat scrolls past the window it is simply gone — not deprioritised, gone. That is why very long chats start contradicting themselves. The fix: start a fresh chat and paste in a short summary.' },

    { act: 2, inHomework: true, type: 'concept', n: 16, term: 'Multimodal',
      ref: 'One all-rounder who can see, hear, read, and speak at the same time.',
      image: 'assets/img/act2/c13.png',
      imageStyle: 'cutout',
      imageAlt: 'An all-rounder',
      script: "Modern AI isn't just text. It takes images, audio, and video, all together.",
      notes: 'The practical version: photograph a whiteboard, an error message or a circuit and ask about it. Typing everything out is the old way.' },

    { act: 2, inHomework: true, hwGroup: 'How they are made smarter',
      type: 'concept', n: 17, term: 'Pre-training',
      ref: 'The gurukul phase: years of reading everything before you specialise.',
      image: 'assets/img/act2/c14.png',
      imageAlt: 'A gurukul',
      script: 'The giant foundational learning on huge chunks of the internet.',
      notes: 'This is the expensive part — months of computing on a huge slice of the internet. It is why only a handful of companies can build the biggest models from scratch.' },

    { act: 2, inHomework: true, type: 'concept', n: 18, term: 'Fine-tuning',
      ref: 'Chak De India: a random set of players trained into one specialised team. Or MBBS, then MD.',
      image: 'assets/img/act2/c15-web.jpg',
      imageAlt: 'MBBS, then MD',
      script: 'Take a general model and train it further for one specific job.',
      notes: 'Pre-training is reading everything; fine-tuning is choosing a specialisation. Companies fine-tune a general model on their own data so it writes like their support team or knows their product.' },

    { act: 2, inHomework: true, type: 'concept', n: 19, term: 'RLHF',
      expand: 'Reinforcement Learning from Human Feedback',
      ref: 'Training a dog with treats. Or parents drilling sanskaar until you behave.',
      script: 'Humans thumbs-up and thumbs-down the answers until the AI learns to be helpful and polite.',
      panels: [
        { src: 'assets/img/act2/c16a.jpg', alt: 'Rewarding a dog with a treat',
          caption: 'A treat when it gets it <strong>right</strong>' },
        { src: 'assets/img/act2/c16b.png', alt: 'Parampara, Pratishtha, Anushasan',
          caption: '<strong>Sanskaar</strong>, drilled in until you behave' }
      ],
      notes: 'Nobody programmed politeness in. Humans rated thousands of answers good or bad, and the model learned the pattern — same as the dog, same as the sanskaar.' },

    { act: 2, inHomework: true, type: 'concept', n: 20, term: 'Grounding / Citations', short: 'Grounding',
      ref: "Receipts. A journalist citing sources vs your uncle's WhatsApp forward.",
      script: 'Forcing the AI to back its answers with real sources so it stops bluffing.',
      notes: 'If an AI answer matters, ask for its sources and actually open them. A grounded answer comes with receipts; an ungrounded one is a WhatsApp forward.' },

    { act: 2, inHomework: true, hwGroup: 'The frontier, continued',
      type: 'concept', n: 21, term: 'Foundation / Frontier Models', short: 'Foundation models',
      ref: 'GPT, Claude, Gemini, Llama.',
      longScript: true,
      script: 'A <strong>foundation model</strong> is any large-scale, general-purpose AI trained on vast data that can be adapted to many downstream tasks (like text, vision, or audio). A <strong>frontier model</strong> is a specialized subcategory representing the absolute cutting edge &mdash; the most powerful, complex, and expensive AI systems available at any given time.',
      notes: 'Foundation = the general-purpose base everything else is built on. Frontier = the newest, most capable ones at any given moment. Today\'s frontier is next year\'s baseline.' },

    { act: 2, inHomework: true, type: 'concept', n: 22, term: 'Tool Use / Function Calling', short: 'Tool use',
      ref: 'Doraemon reaching into the pocket and pulling out the exact gadget for the problem.',
      image: 'assets/img/act2/c19.jpeg',
      imageAlt: 'Doraemon and his gadgets',
      script: 'Giving the AI hands: the ability to use apps, run code, search the web.',
      notes: 'This is HOW an agent does anything. The clever bit is not that the gadgets exist — it is that Doraemon picks the right one for the problem without being told which. Same with function calling: the model chooses the tool.' },

    { act: 2, inHomework: true, type: 'concept', n: 23, term: 'Multi-agent systems', short: 'Multi-agent',
      ref: 'A heist crew or a cricket team: each a specialist, one captain coordinating.',
      image: 'assets/img/act2/c21.jpeg',
      imageAlt: 'The crew, and the one coordinating them',
      script: 'Instead of one AI, a team of them, each doing what it is best at.',
      notes: 'The crew all wear the same mask, but each one has a different job, and none of them sees the whole plan — only the Professor does. That is the coordinator pattern: one agent plans, specialist agents do the work.' },

    { act: 2, inHomework: true, hwGroup: 'The industry and safety words',
      type: 'concept', n: 24, term: 'Open vs Closed models', short: 'Open vs closed',
      ref: "Mom sharing the full recipe (open: Llama, DeepSeek) vs KFC's secret masala (closed: GPT, Claude).",
      script: 'Whether the recipe is public or locked. A big ongoing fight.',
      notes: 'Open models can be downloaded and run on your own machine; closed ones are used through an app or an API. For a student project, either works — pick whatever gets you shipping fastest.' },

    { act: 2, inHomework: true, type: 'concept', n: 25, term: 'Distillation',
      ref: "The whole class photocopying the topper's notes: you get the gyaan without doing all the work.",
      script: 'A small cheap model trained to copy a big expensive one. This is how DeepSeek shook the market.',
      notes: 'A big "teacher" model answers lots of questions; a small "student" model learns to copy those answers. You get most of the quality at a fraction of the cost.' },

    { act: 2, inHomework: true, type: 'concept', n: 26, term: 'Compute / GPUs (the chip war)', short: 'GPUs &amp; compute',
      ref: 'Petrol for the AI car. Whoever hoards the most GPUs wins, and NVIDIA sells the petrol.',
      script: "AI's real bottleneck isn't ideas, it's chips. That is why NVIDIA became one of the most valuable companies on earth.",
      notes: 'Training and running models takes enormous numbers of chips and data centres — which is also why "data-centre operations" now shows up in lists of in-demand fresher roles in India.' },

    { act: 2, inHomework: true, type: 'concept', n: 27, term: 'Scaling Laws', short: 'Scaling laws',
      ref: 'Gym gains: more weight and more food means more muscle, up to a point, then diminishing returns.',
      script: 'The bet that bigger model + more data + more compute keeps getting smarter. Whether it is plateauing is the billion-dollar debate.',
      notes: 'So far, bigger has kept meaning smarter. Whether that curve is flattening is the argument everyone in AI is having right now — nobody knows yet, which is exactly why it is interesting.' },

    { act: 2, inHomework: true, type: 'concept', n: 28, term: 'AI Alignment / Safety', short: 'Alignment',
      ref: 'Ra.One (misaligned, evil) vs G.One (aligned, good). The genie taking your wish too literally.',
      script: 'Making a super-capable AI actually <em>want</em> what we want, not just do what we literally said.',
      notes: 'The genie granted the wish exactly as worded — that was the problem. Alignment is about getting what we meant, not just what we said.' },

    { act: 2, inHomework: true, type: 'concept', n: 29, term: 'Prompt Injection / Jailbreaking', short: 'Prompt injection',
      ref: 'Sweet-talking the strict watchman with a sob story to sneak inside.',
      script: 'Tricking an AI into breaking its own rules with clever words. <strong>The new hacking.</strong>',
      notes: '<strong>The one to actually remember.</strong> If your app feeds user text, emails or web pages into a model, someone can hide instructions inside that text and the model may follow them. Treat everything the model reads as untrusted input — exactly like you would treat user input in SQL.' },

    { act: 2, inHomework: true, type: 'concept', n: 30, term: 'Deepfakes',
      ref: 'The body-double / hamshakal trope: a fake Don who looks exactly like Don.',
      script: 'AI-made fake photos, voices, and videos so real you cannot tell. Handle with care.',
      notes: 'If a video or voice note asks for money or urgency, verify it through another channel. Assume anything can be faked now.' },

    { act: 2, inHomework: true, type: 'concept', n: 31, term: 'Turing Test', short: 'Turing test',
      ref: 'Your own "Human or AI?" game.',
      script: 'The old question: can you tell you are talking to a machine? Increasingly, no.',
      notes: 'If you have ever been unsure whether a comment, a song or a support chat was written by a person — that was a Turing test, and the machine passed.' },

    { act: 2, inHomework: true, type: 'concept', n: 32, term: 'The AI bubble / hype cycle', short: 'The AI bubble',
      ref: 'Crypto and NFT flashbacks.',
      script: 'Honest question to end on: how much of this is real and how much is hype? Fair answer: <strong>both.</strong>',
      notes: 'Both are true at once: the technology is real and useful, and a lot of the money and marketing around it is hype. Learn the skills, ignore the noise.' },

    /* ============= ACT 3 — THE PLACEMENT SCENE IN THE AI ERA ============== */
    /* Data refreshed 30 Nov 2026. Arc: the fear → the bad news, honestly →
       the good news, honestly → the twist (the jobs came back, just not for
       everyone) → what changed → where the jobs are → how to prepare. */

    { act: 3, type: 'act-divider',
      notes: 'The most relevant act for this room, and the one with the freshest data — every number is from 2026, most of it from October and November.\n\nArc: name the fear → the bad news, honestly → the good news, honestly → the twist → what changed → where the jobs are → how to prepare.\n\nNumbers are ammunition, not a lecture: read the big number, say one sentence, move. Sources are on each slide if anyone asks.' },

    {
      act: 3, type: 'statement', size: 'xl', mood: 'dark',
      text: 'Will AI replace me?',
      sub: "Honestly, I don't know.",
      notes: 'EMOTIONAL COLD OPEN. Open on silence. Let the question hang. Do NOT rush to reassure. "Honestly, I don\'t know" is the whole move — that honesty earns their trust for the next 13 minutes. Hold the pause, then pivot: "But here is what I DO know, from this year\'s actual numbers."'
    },
    {
      act: 3, type: 'statement', size: 'xl', mood: 'dark',
      text: 'Will I even get placed?',
      kicker: 'The 2 a.m. question',
      meme: '"This is fine" dog in the burning room = CS students during placement season.',
      notes: 'Say the quiet part out loud. This fear is not stupid — the ground genuinely moved under them. Validate it before you fix it. Then: "Let me show you the real numbers. Bad ones first."'
    },
    {
      act: 3, type: 'stat',
      heading: 'The bad news is real.',
      stats: [
        { value: '&minus;44%', label: 'entry-level tech openings in India, year on year, in June 2026 &mdash; a 28-month low' },
        { value: '~7,000', label: 'net jobs shed by India&rsquo;s five biggest IT firms in FY26. TCS alone trimmed ~12,000 roles.' },
        { value: '&minus;20%', label: 'Stanford: employment of US software developers aged 22&ndash;25 fell <em>nearly</em> 20% since 2024, while older developers grew' }
      ],
      source: 'Xpheno via Business Today, Jun 2026 &middot; FY26 company filings via Business Standard, Apr 2026 &middot; Stanford AI Index 2026',
      notes: "Don't sugarcoat. Three numbers at three scales: India's job market, India's biggest employers, and the cleanest global study on young developers.\n\n" +
             '<strong>&minus;44%</strong> — Xpheno counted ~93,000 active tech openings at the start of June, a 28-month low; entry-level fell 44% year on year.\n' +
             '<strong>~7,000</strong> — TCS, Infosys, Wipro, HCLTech and Tech Mahindra together shrank by nearly 7,000 people in FY26, after adding 12,700+ the year before. TCS cut ~12,000 roles in its shift to "AI-enabled delivery".\n' +
             '<strong>&minus;20%</strong> — slow down on this one. Stanford\'s AI Index: employment of software developers aged 22–25 "plummeted nearly 20% since 2024, even as their older colleagues\' headcount grows." Their own summary: AI\'s workforce disruption "has moved from prediction to reality, hitting young workers first."\n\n' +
             'Then: "And it is not just headlines. Here is what it looks like at colleges like yours."'
    },
    {
      act: 3, type: 'compare',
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
      notes: 'This is the 2026–27 season, reported by The Economic Times on 28–29 Nov 2026. Mainstream colleges, not IITs — colleges like this one. ET\'s framing: large-scale recruitment by IT-services companies has declined, and recruiters like Infosys, Cognizant and Mindtree are hiring fewer freshers and getting more selective.\n\n' +
             'Be precise, because someone will check: these are "placed so far" numbers, mid-season. KCG\'s placement head still expects to finish near last year\'s 92% — so the season is <em>slower and pickier</em>, not dead. That nuance is the whole act.\n\n' +
             'Sahyadri is in Mangaluru, so this is a Karnataka story too. Even the IITs are feeling it: Careers360 (27 Nov) reports ~30% fewer roles from big tech and major recruiters by one estimate, with Google skipping IIT Kanpur this year.\n\n' +
             'Hold the quote for a second, then turn: "Okay. That\'s the bad news. Now the part the doom-scrollers leave out."'
    },
    {
      act: 3, type: 'stat', mood: 'up',
      heading: 'But the doom is also wrong.',
      stats: [
        { value: '9&times;', label: 'net hiring by India&rsquo;s five biggest IT firms in Apr&ndash;Sep 2026, vs the same months last year (24,398 vs 2,689)' },
        { value: '24,000', label: 'freshers TCS onboarded in those six months. Infosys is on track for 20,000 this year.' },
        { value: '1.23&nbsp;lakh', label: 'open tech roles in India in October 2026 &mdash; an 18-month high' }
      ],
      punchline: 'Anyone telling you &ldquo;there are zero jobs&rdquo; is <strong>wrong.</strong>',
      source: 'Moneycontrol via Free Press Journal, Oct 2026 &middot; TCS &amp; Infosys Q2 FY27 &middot; Xpheno via India Today, Oct 2026',
      notes: 'This is the turn — let the relief show on your face. All three numbers are from Oct–Nov 2026 reporting.\n\n' +
             'Keep it honest: the 9&times; is off a terrible base (FY26 was the year TCS restructured), so call it a <em>recovery</em>, not a boom. Q2 alone: HCLTech +6,450, Tech Mahindra +5,446, Infosys +4,480, TCS +4,258 — Wipro was the only one to shrink (&minus;6,716).\n\n' +
             'Fresher detail if asked: TCS ~14,000 in Q1 + ~10,000 in Q2; Infosys 8,000 in Q2 with more than half its 20,000 target done; HCLTech 6,136 in Q2, aiming for 10–11k this year.\n\n' +
             'TCS\'s CHRO on the Q2 call: "We are hiring to demand, and definitely we are seeing good demand in these new technologies." Note the words <em>to demand</em> and <em>new technologies</em>. That is the next slide.'
    },
    {
      act: 3, type: 'bars',
      kicker: 'The twist',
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
      notes: 'THE KEY SLIDE OF THE ACT. Read only the top bar and the bottom bar: AI/ML hiring up 32%; plain software engineering and testing up 1%. Same month, same country. That gap is the whole talk.\n\n' +
             'Then the callout: of every eight open tech roles in India, roughly one is for a fresher.\n\n' +
             'Honesty note if anyone pushes: October is flattered by a weak base (Diwali fell in October last year), so treat the sizes as a good month, not a new normal. But the gap has been there all year — in September, AI/ML hiring was +20% while overall hiring was +2%.'
    },
    {
      act: 3, type: 'versus', spine: true,
      heading: 'Both sides are wrong.',
      left:  { label: 'Fear says', text: 'AI killed all the jobs.' },
      right: { label: 'Hype says', text: 'Become an AI engineer by next semester.' },
      punchline: '&ldquo;&hellip;less about <em>how many</em> freshers get hired, and more about <strong>which</strong> freshers get hired.&rdquo;<span class="cite">Shantanu Rooj, CEO, TeamLease EdTech &middot; Aug 2026</span>',
      notes: 'THE SPINE OF THE WHOLE ACT. Sit here. Do not rush.\n\nThe numbers you just showed kill both claims: the jobs are back, so the fear is wrong; but they went to specific skills, not to everyone who did a six-week course, so the hype is wrong too.\n\nThe quote is from the person who runs one of India\'s biggest fresher-hiring surveys. The truth is narrower and far more manageable than either panic — this reframe is the thing they should remember.'
    },
    {
      act: 3, type: 'statement', size: 'lg',
      kicker: 'What changed #1',
      text: "AI didn't delete the job. It <strong class=\"accent\">raised the floor</strong> of what the job assumes.",
      sub: 'Recruiters now assume basic AI fluency the way they once assumed you knew Git.',
      footnote: '~65% of new fresher roles at global capability centres now ask for AI skills (Adecco India, Nov 2026). Even at the IITs this season, recruiters are adding AI questions to tests and interviews (Careers360, Nov 2026).',
      notes: 'A fresher joining in 2026 is handed an AI assistant on day one and expected to be faster because of it.\n\nThe IIT detail is worth saying out loud: a final-year student at IIT Kanpur told Careers360 they had to pick this up in a month or two because "it is not taught in colleges yet." If IIT students are scrambling to learn it, nobody is ahead of you yet. The bar moved up — it did not vanish.'
    },
    {
      act: 3, type: 'stat',
      kicker: 'What changed #2',
      heading: 'Same company. Same test. <span class="accent">~3&times; the pay.</span>',
      stats: [
        { value: '₹3.4<small>LPA</small>', label: '<strong>Ninja</strong> &mdash; the mass-hiring track', tone: 'bad' },
        { value: '₹7<small>LPA</small>', label: '<strong>Digital</strong> &mdash; cleared the advanced coding round', tone: 'gold' },
        { value: '₹9&ndash;11<small>LPA</small>', label: '<strong>Prime</strong> &mdash; the top track', tone: 'good' }
      ],
      punchline: 'The &ldquo;degree = guaranteed IT job&rdquo; deal is over. <strong>Skill picks your track &mdash; not your college.</strong>',
      source: 'TCS NQT fresher tracks, approximate CTC for B.E./B.Tech offers as reported for 2026 &mdash; in-hand pay is lower',
      notes: 'TCS because everyone in the room knows the NQT — but every big firm runs the same ladder: Infosys (System Engineer → Digital Specialist Engineer → Specialist Programmer), Wipro (Elite → Turbo), Cognizant (GenC → GenC Next), and HCLTech put ~15% of its Q2 fresher hires into an "elite engineer" track for AI and client-facing roles.\n\n' +
             'The point: two people from the same college, same branch, same batch can join the same company at a ~3× pay gap — and the difference is a coding round, not a college name.\n\n' +
             'And it is getting pickier: TeamLease\'s HY2 2026 survey found IT-sector fresher hiring intent fell from 81% to 76%, with IT "more selective precisely because the skill bar has moved." Pay figures are approximate and vary by year; tell them to check their own offer letter.'
    },
    {
      act: 3, type: 'buckets',
      heading: 'Where the jobs actually are',
      sub: 'Four doors, not one.',
      items: [
        { n: 1, name: 'IT services', detail: 'TCS, Infosys, HCLTech, Wipro, Cognizant, Accenture. Hiring again &mdash; but &ldquo;to demand&rdquo;, and pickier.' },
        { n: 2, name: 'GCCs &mdash; global firms&rsquo; own India offices', detail: '~2,100 of them. 2.28&nbsp;lakh hires in Jan&ndash;Jun 2026, up 11%. 64% of new roles want AI, data or automation skills.' },
        { n: 3, name: 'Startups, e-commerce, retail &amp; manufacturing', detail: 'India&rsquo;s highest fresher-hiring intent right now: 93% in retail and in e-com &amp; tech startups, 89% in manufacturing.' },
        { n: 4, name: 'Core &amp; deep tech', detail: 'Semiconductor design, data-centre ops, embedded, EVs. Two of this year&rsquo;s most in-demand fresher roles live here.' }
      ],
      punchline: 'FY26: the five biggest IT firms shrank by ~7,000. India&rsquo;s tech industry still added ~1.35&nbsp;lakh. <strong>Stop staring at five logos.</strong>',
      meme: 'Distracted boyfriend — you staring at TCS while GCCs and startups wave.',
      notes: 'Stop tunnel-visioning on TCS. More doors than your placement cell shows you.\n\n' +
             'Spell out GCC on bucket 2: Global Capability Centre — a global company\'s own engineering office in India (think Walmart, JPMorgan, Target, Google). You work for the parent, not a middleman, and that is where a lot of the better-paid product work sits. Sources: foundit (Jul 2026) for the GCC numbers; TeamLease EdTech HY2 2026 for the intent figures and in-demand roles (AI application developer, junior semiconductor design engineer, data-centre operations); NASSCOM (Feb 2026) for the ~1.35 lakh.\n\n' +
             'If you are in Bengaluru, say it: Bengaluru alone has ~31,000 of India\'s open tech roles (Xpheno, Oct) and about 30% of GCC hiring (foundit).\n\n' +
             'HEADS UP — this changed since VIT: bucket 4 used to be "international / remote-first, growing fastest". The 2026 data says the opposite: remote tech openings are down 23% year on year and 81% of openings are work-from-office (Xpheno, Oct 2026). Do not build a plan around remote.\n\n' +
             'Steer: for most of the room, doors 1 and 2 are the realistic focus; 3 is where freshers get real responsibility fastest; 4 is for people who already like hardware.'
    },
    {
      act: 3, type: 'roadmap',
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
      notes: 'Read the kicker, then count three shifts on your fingers: (1) DSA is a shrinking but still-real gate — clear the filter, stop grinding; (2) system design is rising and far more future-proof; (3) AI-flavoured questions are now showing up in tests.\n\n' +
             'Then walk the roadmap left to right. Phase 1 is just the filter. Phase 2 is where you separate from the crowd — the deployed project beats everything else here. Phase 3 is polish, and tradeoff narration is the single highest-return thing on the whole slide: memorised answers lose to a candidate who can explain WHY. Tell them to pick a target company tier first, then calibrate depth.'
    },
    {
      act: 3, type: 'statement', size: 'xl', mood: 'accent',
      text: "AI didn't remove the entry-level job. It raised the floor. <strong class=\"accent\">Your whole game is clearing that new floor.</strong>",
      notes: 'Land it. PAUSE. Then hand off: "So how do you actually clear it? That is the rest of this talk." Sets up Act 5.'
    },
    {
      act: 3, type: 'activity',
      label: 'Gut-check',
      heading: 'Quick show of hands.',
      steps: ['How many of you have ONE project that is live on the internet right now &mdash; that I could open on my phone?'],
      instruction: '',
      punchline: 'That number is exactly what the rest of this talk is about.',
      notes: 'Closes the act. Use the result as the bridge into Act 5 whichever way it goes — a low number proves the opportunity, a high number lets you raise the bar. Remember the number; you call back to it in Act 5.'
    },

    /* ============ ACT 4 — THE IT INDUSTRY IN THE AI WORLD ================= */

    { act: 4, type: 'act-divider', notes: 'Quick act — zoomed out from "your first job" to the industry itself. Five fast slides, about four minutes. Punchy, sentiment over stats (there is exactly one stats slide).' },

    {
      act: 4, type: 'statement', size: 'lg',
      text: "The 'bench army' era is <strong class=\"accent\">ending.</strong>",
      sub: 'For two decades the model was simple: hire thousands of freshers, park them on the bench, train them, bill them out.',
      footnote: 'AI just automated the bottom of that pyramid.',
      meme: 'Dinosaurs looking up at the incoming meteor.',
      notes: 'Say it honestly, not fearfully. This is a structural observation, not a doom prediction — and you already showed the proof in Act 3: the big five shrank in FY26 while TCS restructured around "AI-enabled delivery".'
    },
    {
      act: 4, type: 'stat',
      kicker: 'Follow the money',
      heading: 'The money is already moving.',
      stats: [
        { value: '1&ndash;2%', label: 'Infosys&rsquo;s revenue-growth forecast for the <em>whole company</em> this year', tone: 'muted' },
        { value: '+29%', label: 'Infosys&rsquo;s AI revenue in a <em>single quarter</em> &mdash; now 10.5% of the company', tone: 'good' },
        { value: '$3.1B', label: 'TCS&rsquo;s annualised AI revenue &mdash; more than a tenth of the company', tone: 'good' }
      ],
      punchline: '&ldquo;We are hiring to demand, and definitely we are seeing good demand in these new technologies.&rdquo;<span class="cite">Sudeep Kunnumal, CHRO, TCS &middot; Oct 2026</span>',
      source: 'Infosys and TCS Q2 FY27 results, Oct 2026',
      notes: 'The contrast is the point: the company as a whole is barely growing, while the AI line inside it grew 29% in three months (from 8.2% to 10.5% of revenue). Services firms are not dying — they are re-plumbing themselves around AI work, and the CHRO quote tells you where the hiring follows. If you want a seat in these companies, that is the door.'
    },
    {
      act: 4, type: 'two-col',
      heading: "What's dying vs what's booming",
      left:  { label: 'Dying', tone: 'down', items: ['Rote ticket-work', 'Manual testing', 'Copy-paste coding', 'L1 support'] },
      right: { label: 'Booming', tone: 'up', items: ['Building with AI', 'Data and ML', 'Cloud, platform &amp; data centres', 'Product engineering at GCCs'] },
      punchline: 'The work that gets automated first is the work that <strong>never asked you to think.</strong>',
      meme: 'Drake meme — no to rote testing, yes to shipping with AI.',
      notes: 'Note "copy-paste coding" in the dying column — point at it and call back to the talk title. That is the single best callback in the deck.\n\nAnd a callback to the bars in Act 3: software engineering & QA hiring +1%, AI/ML +32%. That is this slide, in numbers.'
    },
    {
      act: 4, type: 'pyramid',
      heading: 'The pyramid is becoming a diamond',
      sub: 'Fewer juniors doing repetitive work. More skilled people building.',
      punchline: 'Scary if you wanted the guaranteed bench seat. <strong class="accent">Pure leverage if you are the skilled one.</strong>',
      notes: 'The old staffing pyramid with its huge fresher base is flattening. Smaller teams ship bigger things now. The animation does the explaining — just let it play.'
    },
    {
      act: 4, type: 'statement', size: 'xl', mood: 'accent',
      text: "The industry isn't shrinking. <strong class=\"accent\">It's rewiring.</strong>",
      sub: 'Fewer rote seats, more builder seats.',
      footnote: 'The question is not &ldquo;will there be jobs&rdquo;. It is &ldquo;which side of the rewiring are you on&rdquo;.',
      notes: 'Leverage, not doom. Hand straight into Act 5 and keep the energy lifting: "So which side are you on? Let\'s make sure it\'s the right one."'
    },

    /* ============== ACT 5 — HOW TO GROW IN THE AI ERA ===================== */

    { act: 5, type: 'act-divider', notes: 'THE PAYOFF. Everything before this was the map; this is the move. Keep energy high — this is the emotional climax before the AMA. About ten minutes, including the 3-minute build.' },

    {
      act: 5, type: 'statement', size: 'xl',
      text: "Enough about the world. <strong class=\"accent\">Let's talk about you.</strong>",
      notes: 'The pivot the whole talk was built toward. Say it with a lift in energy. The mood changes here from "here is the scary map" to "here is exactly what you do about it."'
    },
    {
      act: 5, type: 'statement', size: 'lg',
      kicker: 'Become the person who ships',
      text: 'Your CGPA gets you shortlisted. <strong class="accent">A shipped project gets you picked.</strong>',
      sub: 'Not another course. Not another certificate. One real thing that is live on the internet, with a link you can open right now.',
      footnote: 'Build small, but finish it and deploy it.',
      meme: '"Talk is cheap. Show me the code." — Linus Torvalds.',
      notes: 'The single highest-leverage move a student can make. Callback to the show of hands from Act 3 — "remember how many hands went up?"\n\nBe honest about marks: some recruiters still filter hard on CGPA (Careers360 reports Microsoft wants ~9 CGPA CSE students at IIT Kanpur this season), so do not tell the room marks don\'t matter. Marks are the filter. The project is the decider — it is what you talk about for forty minutes in the interview.'
    },
    {
      act: 5, type: 'statement', size: 'xl',
      kicker: 'Learn in public',
      text: 'Build. Post. Repeat.',
      sub: 'A fresher with no network can build one from scratch by working in the open.',
      meme: '"nobody: / me posting my tiny project on LinkedIn" — own the cringe.',
      notes: 'HARVEST THE SEED from Act 1. Say it out loud: "remember the one habit I said changed everything? This is it." Post what you build on LinkedIn and X, write up how you did it. Every post is proof of work.\n\nSay the cringe part out loud rather than putting it on screen: most students never do this because it feels cringe, and that is exactly why it works. Do it anyway.'
    },
    {
      act: 5, type: 'skills',
      heading: 'You don&rsquo;t need a PhD. You need to build <span class="accent">ONE</span> thing with AI.',
      items: [
        { name: 'Prompt like an engineer', detail: 'Context, constraints, an example, a format. The genie, tamed.' },
        { name: 'A basic RAG', detail: 'A chatbot over your own notes or your college&rsquo;s PDFs. The open-book exam, built.' },
        { name: 'A simple agent', detail: 'Something that does a task, not just talks: sorts your files, drafts the email, fills the sheet.' },
        { name: 'Judge the output', detail: 'Catch the hallucination, test the edge case. The one part AI can&rsquo;t do for you.' }
      ],
      punchline: 'Pick <strong>one</strong>. Build one small thing. You&rsquo;re already ahead of most of your batch.',
      notes: 'Every box is a callback to Act 2 — say the callback, not the box: the genie (prompting), the open-book exam (RAG), Jarvis (agents), Chatur (hallucination).\n\nYou do NOT need all four. One small project in one box beats a certificate in all four. Ideas to throw out: a chatbot over your semester notes, a resume screener, a study buddy that quizzes you, a bot that answers your college\'s FAQ from its PDFs.'
    },
    {
      act: 5, type: 'verdict',
      lines: [
        { text: 'People who still <strong>think</strong> in the age of AI', verdict: 'WIN', tone: 'win' },
        { text: 'People who still do <strong>manual work</strong> in the age of AI', verdict: 'LOSE', tone: 'lose' }
      ],
      notes: 'Two sentences, one contrast. Do not soften either half — the whole point is that it is blunt.\n\nThinking means deciding what to build and why, judging whether the output is any good, knowing the tradeoffs. Manual work means the parts a machine will simply do faster. Say which side each of them is choosing right now.\n\nThen straight into the activity: three minutes to prove which one they are.'
    },
    {
      act: 5, type: 'activity', big: true,
      label: 'Activity &mdash; right now',
      heading: 'Build something in the next 3 minutes.',
      options: ['An image?', 'A game?', 'A website?', 'Anything.'],
      instruction: 'Phones out, laptops open. Any AI tool you like. Three minutes on the clock.',
      notes: 'Start a timer and actually let them build — three real minutes of silence feels long on stage, so resist filling it. (VIT ran five; three is enough for an image, a tiny game or a one-page site with any chat AI.)\n\nWalk the room while it runs. Look over shoulders, react out loud to anything good.\n\nAt the two-minute mark, tell them you will ask two people to show what they made. Then do it — one person showing a working thing they built in three minutes is worth more than anything you could say here.\n\nThe point lands by itself: the barrier is gone. Which sets up the next slide.'
    },
    {
      act: 5, type: 'challenge',
      kicker: 'Your move this weekend',
      text: 'Ship one tiny thing by Monday.',
      steps: ['Pick a tiny idea', 'Build it with AI', 'Deploy it &mdash; get a live link', 'Post it &amp; tag me'],
      notes: 'Convert the inspiration into action before it fades. Click through the four steps one at a time.\n\n"Tag me" is a real offer — you will see their posts, and it gives them a reason to actually hit publish. They just watched people in this room build something in three minutes; a whole weekend is plenty.'
    },
    {
      act: 5, type: 'statement', size: 'xxl', mood: 'accent',
      text: "AI won't take your job. <strong class=\"accent\">An engineer who uses AI will.</strong> Go be that engineer.",
      notes: 'THE ONE LINE TO CARRY HOME. If they forget everything else today, this is the sentence that should survive. Say it. Pause. Let it land.\n\nThen hand off: "That is what I wanted to share. Now let\'s talk." Into the close and the AMA.'
    },

    /* ==================== ACT 6 — CLOSE + AMA ============================= */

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
      notes: 'One takeaway, plus where to find you — and where to tag that Monday project. Then straight into questions.\n\nThe handles are clickable — useful if you are screen-sharing or sending the deck afterwards, but on a projector it is the QR they will actually use, so point at that.'
    },
    {
      act: 6, type: 'ama',
      heading: 'Ask me anything.',
      sub: 'The board has been open since slide 14.',
      notes: 'Point at the QR. If the board is quiet, seed it with the two questions you get at every talk. Likely ones after Act 3: "Should I do a master\'s?", "Is it too late to start AI?", "Service company or startup?" Stay on this slide for the rest of the session — press Q for the full-screen QR if people need it bigger.'
    }

  ]
};
