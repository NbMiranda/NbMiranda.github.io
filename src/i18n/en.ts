import type { Dict } from './dictionary'

export const en: Dict = {
  code: 'en',
  nav: {
    sobre: 'About',
    stack: 'Stack',
    ia: 'AI',
    arcade: 'Arcade',
    arquitetura: 'Architecture',
    contato: 'Contact',
    whatsapp: 'WhatsApp',
    menu: 'Menu',
    toggle: 'Ver em português'
  },
  loader: ['booting system...', 'loading stack...', 'connecting apis...', 'deploying ui...', 'ready'],
  hero: {
    badge: 'Available for new projects',
    roles: [
      'Senior Full Stack Developer',
      'AI Engineer · LangChain & LangGraph',
      'Laravel · Vue.js · Node · Python',
      'Docker · Kubernetes · CI/CD',
      'API integration specialist',
      'Custom projects · I like a challenge'
    ],
    desc: '**Senior Full Stack Developer** at **Pedbot**. I build web systems end to end — from the database to the pixel — with Laravel, Vue, React, Node and Python. I package them in Docker, orchestrate them on Kubernetes, and build AI agents with LangChain and LangGraph.',
    ctaStack: 'See my stack',
    ctaWpp: 'Message me on WhatsApp',
    scroll: 'Scroll',
    stats: ['Years coding', 'External integrations', 'Projects delivered', 'Technologies']
  },
  sobre: {
    eyebrow: '~/about',
    title: 'About',
    titleAccent: 'me',
    p1: "I'm **Nathan Barros Miranda**. I grew up in Marília, São Paulo, and now live in Curitiba, Paraná. I work as a **Senior Full Stack Developer at Pedbot** and hold a **degree in Information Systems from UNIVEM**.",
    p2: 'My day to day is backend in **Laravel** and **Node**, frontend in **Vue.js** and **React**, data modeling and tuning in **PostgreSQL**, automation in **Python**. Environments live in **Docker**, ship on **Kubernetes** and go through **CI/CD pipelines**.',
    p3: 'The part I enjoy most: **external integrations**. I have plugged systems into payment gateways, messaging APIs, ERPs and third-party services — handling authentication, retries, idempotency and webhooks that cannot fail.',
    p4: '**I take on all kinds of custom work** — from bespoke systems to AI automation. The harder it looks, the more interested I get.',
    tags: ['Full Stack', 'AI & LLMs', 'API architecture', 'DevOps', 'Integrations', 'Custom projects'],
    role: 'Senior Full Stack · Curitiba, Brazil',
    term: {
      name: 'name',
      role: 'role',
      company: 'company',
      location: 'location',
      degree: 'degree',
      roleValue: 'Full Stack Developer (Senior)',
      locationValue: 'Curitiba / PR — Brazil',
      degreeValue: 'Information Systems · UNIVEM',
      status: 'online',
      statusText: '— open to new challenges'
    }
  },
  skills: {
    eyebrow: '~/stack',
    title: 'My',
    titleAccent: 'stack',
    sub: 'What I use to turn an idea into a running product.',
    cards: [
      {
        title: 'Backend',
        desc: 'Well-modeled REST APIs, authentication, queues, jobs and business rules that survive production.',
        bars: ['Laravel / PHP', 'Node.js', 'Python']
      },
      {
        title: 'Frontend',
        desc: 'Reactive, component-based and accessible interfaces. SPAs that load fast and stay responsive.',
        bars: ['Vue.js', 'React / TypeScript', 'HTML / CSS / JS']
      },
      {
        title: 'Databases',
        desc: 'Relational modeling, indexes, versioned migrations and queries that do not take the server down.',
        bars: ['PostgreSQL', 'MySQL', 'NoSQL / Mongo']
      },
      {
        title: 'DevOps & Infra',
        desc: 'Containers, orchestration, automated deploys and the same environment from dev to production.',
        bars: ['Docker', 'Kubernetes', 'CI/CD & Git']
      },
      {
        title: 'External integrations',
        desc: 'Connecting systems to third parties: gateways, messaging, ERPs and partner APIs.',
        bars: ['REST APIs / Webhooks', 'OAuth / Tokens', 'Retry & Idempotency']
      },
      {
        title: 'AI & LLMs',
        desc: 'Conversational agents running in production: orchestration, memory, tools and continuous evaluation.',
        bars: ['LangChain / LangGraph', 'RAG & pgvector', 'Evals & MCP']
      },
      {
        title: 'Quality',
        desc: 'Reviewed, tested and versioned code. Fewer production bugs, fewer late-night pages.',
        bars: ['Git / Git Flow', 'Cypress / E2E', 'Code Review']
      }
    ]
  },
  ia: {
    eyebrow: '~/ai',
    title: 'Artificial',
    titleAccent: 'intelligence',
    sub: 'Not hype: AI in production, with evaluation, observability and deploys.',
    badge: 'Personal project · in production',
    featureTitle: 'Personal AI assistant over WhatsApp',
    featureText: 'I built a **fully working AI assistant** from scratch that talks to me on **WhatsApp**. It understands natural language, keeps conversation context, calls its own tools and answers in seconds — like an assistant that never sleeps.',
    bullets: [
      ['Agent orchestration', 'with LangChain / LangGraph — it decides which tool to use.'],
      ['Long-term memory', 'with embeddings and vector search (RAG + pgvector).'],
      ['WhatsApp integration', 'over webhooks, with queueing, retries and message idempotency.'],
      ['Custom tools', 'calendar, reminders, lookups and everyday automation.'],
      ['Containerized deploy', 'on Docker, running 24/7.']
    ],
    ctaWpp: 'I want one of those',
    ctaChat: 'Ask the assistant',
    agenora: {
      badge: 'Own product · live',
      title: 'Agenora — appointment booking over WhatsApp',
      text: 'A system for clinics: it answers patients **at any hour**, books straight into the calendar and asks for confirmation the day before. I owned **architecture, back end, front end, integrations and deploy**; Matheus Machado took care of **quality**, with test automation and AI.',
      bullets: [
        ['AI is not in charge', '— a state machine drives the flow; the LLM only interprets what the patient writes.'],
        ['Human handoff', 'through a queue in the dashboard when a conversation goes off script.'],
        ['Google Calendar', 'two-way sync.'],
        ['PWA dashboard', 'with medical records, per-professional calendars and role-based access.']
      ],
      cta: 'Visit Agenora'
    },
    cards: [
      {
        title: 'AI at work',
        text: 'At Pedbot I work on an **AI assistant running in production** — a support platform with semantic search, tool-calling agents and integration with internal systems.'
      },
      {
        title: 'Evals & model quality',
        text: 'A **behavioral regression testing** framework: every prompt or model change goes through automated evaluation before shipping.'
      },
      {
        title: 'MCP & observability',
        text: '**MCP** servers connecting the agent to external tools, with metrics and monitoring so we know exactly what the model did.'
      },
      {
        title: 'Custom projects',
        text: '**I take on all kinds of custom work** — web systems, automation, integrations or AI. **I like a challenge**: if it looks hard, it is probably what I want to build.'
      }
    ]
  },
  arcade: {
    eyebrow: '~/arcade',
    tabs: { reflex: 'Reflex', rps: 'AI that learns', ttt: 'Shared Q-learning', snake: 'Neuroevolution' },
    reflex: {
      title: 'Test your **reflexes**',
      sub: 'Pop the red targets. 30 seconds. No mercy.',
      hud: { score: 'SCORE', time: 'TIME', combo: 'COMBO', acc: 'ACCURACY', best: 'BEST' },
      ready: 'READY?',
      intro: 'Click the red targets. Gold ones are worth 5x. A miss breaks your combo.',
      start: 'START',
      again: 'PLAY AGAIN',
      over: 'GAME OVER',
      record: 'NEW RECORD!',
      result: (pts: number, hits: number, acc: number) => `${pts} points · ${hits} hits · ${acc}% accuracy.`,
      recordHint: 'Send that screenshot to Nathan.',
      currentRecord: (best: number) => `Current record: ${best}. Try again.`,
      note: 'Built in plain Canvas 2D with *requestAnimationFrame*, particle physics and collision detection — no external libraries.'
    },
    rps: {
      title: 'The AI **reads you**',
      sub: 'Rock, paper and scissors against a Markov chain that learns your patterns.',
      hud: { ai: 'AI', you: 'YOU', draws: 'DRAWS', rate: 'AI WIN RATE', patterns: 'PATTERNS' },
      moves: { pedra: 'rock', papel: 'paper', tesoura: 'scissors' },
      you: 'YOU',
      ai: 'AI',
      play: 'YOUR MOVE',
      aiWon: 'AI WINS',
      youWon: 'YOU WIN',
      draw: 'DRAW',
      predicted: (move: string) => `predicted ${move}`,
      randomPlay: 'played at random (no pattern yet)',
      needRounds: 'the AI needs 3 rounds before it can read you',
      nextGuess: 'Next prediction',
      guess: 'I think you will play',
      context: (ctx: string, n: number) => `context: ${ctx} · ${n} samples`,
      noSamples: 'no samples for this context — the AI will play at random this round.',
      winRate: 'AI win rate',
      chartHint: (rounds: number) => `dashed line = 33% (chance). Above it, the AI is reading you. ${rounds} rounds.`,
      playSome: 'play a few rounds…',
      reset: 'reset learning',
      note: 'A second-order Markov chain in TypeScript, running entirely in your browser — the model lives in *localStorage* and no move ever leaves this page. Zero dependencies, zero servers.'
    },
    ttt: {
      title: 'Tic-tac-toe that **never forgets**',
      sub: 'A Q-learning agent that trains in your browser and shares what it learned with everyone.',
      hud: { ai: 'AI', you: 'YOU', draws: 'DRAWS', states: 'STATES', trained: 'GAMES TRAINED' },
      yourTurnFirst: 'your turn — you are X',
      yourTurn: 'your turn',
      aiWon: 'THE AI WINS',
      youWon: 'YOU WIN',
      draw: 'DRAW',
      explain: (batch: number) =>
        `The agent trains by self-play while you read this — ${batch} games per frame. Against you it plays with no exploration: only what it has already learned.`,
      syncOff: 'local training only (API not configured)',
      syncLoading: 'downloading the shared table…',
      syncFail: 'API asleep — carrying on with local training',
      syncOk: 'shared table synced',
      syncGames: (n: string) => ` · ${n} games learned`,
      newGame: 'new game',
      forget: 'forget my training',
      cell: (i: number) => `square ${i}`,
      note: 'Tabular Q-learning (α 0.35 · γ 0.95) in TypeScript. Training runs in your browser; only the Q-table deltas go to the Laravel API, which merges them weighted by visit count — so no single visitor can poison the table.'
    },
    snake: {
      title: 'Snakes that **evolve**',
      sub: 'Neural network + genetic algorithm: generation after generation, the snakes learn to eat.',
      hud: { gen: 'GENERATION', alive: 'ALIVE', food: 'FOOD', best: 'BEST', record: 'RECORD' },
      watch: 'You do not play: you watch the AI learn on its own',
      legendSnake: 'the best snake of the generation',
      legendFood: 'the food it is hunting',
      legendGhost: (n: number) => `the other ${n} in the population`,
      howTitle: 'How it evolves',
      how: (pop: number, elite: number) =>
        `${pop} snakes play at once, each driven by its own neural network (an 8→12→3 MLP written by hand). When they all die, the ${elite} that ate the most become the parents of the next generation: uniform crossover plus Gaussian mutation. Nobody teaches anything — what remains is what survived. The best genome is saved in your browser and seeds your next visit.`,
      watchHud: 'Watch the HUD: **FOOD** climbing across generations is the learning happening. The first generations hit the wall in seconds; by around the 40th the snake hunts properly.',
      showAll: 'show the whole population',
      speed: 'speed',
      note: 'Neural network and genetic algorithm in plain TypeScript, no TensorFlow — all in your browser, with no network calls.'
    }
  },
  arch: {
    eyebrow: '~/architecture',
    title: 'How this site',
    titleAccent: 'works',
    sub: 'Not a static page with effects. Three services, and the code for all of them is open — you can read it, run it and criticize it.',
    flowTitle: 'The path of a question through the chat',
    note: 'No API key lives in the browser: the front end only knows the service URL. With both backends down, the chat answers from a local base and the site still works.',
    cta: 'All the code is on GitHub —',
    seeCode: 'see the code',
    services: [
      {
        name: 'Front end',
        role: 'The page you are reading',
        host: 'GitHub Pages · deployed by Actions',
        detail: 'No UI framework and no animation library: the theme, the 3D background and the four arcade games are all hand-written. It works fully even with both backends down.',
        facts: [['72 KB gzip', 'bundle'], ['2 (react, react-dom)', 'runtime dependencies']]
      },
      {
        name: 'Domain API',
        role: 'Data, contact form and the shared Q-table',
        host: 'Docker · Render',
        detail: 'Profile, cached GitHub repositories, a contact form with throttling and a honeypot, and the Q-learning table visitors train in the arcade — merged by weighted average so nobody can poison it alone.',
        facts: [['13 in Pest', 'tests'], ['per-IP throttle', 'public writes']]
      },
      {
        name: 'AI service',
        role: 'The assistant that answers about me',
        host: 'Serverless · Vercel',
        detail: 'It retrieves the most relevant passages and asks the model for an answer, streaming it token by token over SSE. Runs with or without a database: in-memory BM25 by default, vector search when Postgres is available.',
        facts: [['10 msg / 10 min', 'per-IP limit'], ['none', 'keys in the front end']]
      }
    ],
    flow: [
      ['Question', 'validated at 400 characters and rate-limited per IP'],
      ['Retrieval', 'BM25 over the base, or nearest neighbors in pgvector'],
      ['Prompt', 'passages go in as data, never as instructions'],
      ['Model', 'Gemini or Groq, with a token cap per answer'],
      ['Streaming', 'SSE token by token, with the source cited']
    ]
  },
  contato: {
    eyebrow: '~/contact',
    title: "Let's",
    titleAccent: 'talk',
    sub: 'New project, a role or consulting? I answer fast.',
    location: 'Location',
    locationValue: 'Curitiba — Brazil',
    current: 'Currently',
    currentValue: 'Senior Full Stack · Pedbot',
    name: 'Your name',
    email: 'Your email',
    subject: 'Subject',
    message: 'Your message',
    send: 'Send message',
    sending: 'Sending...',
    sent: 'Message sent ✓',
    formNote: 'Prefer something faster?',
    formNoteLink: 'Message me on WhatsApp'
  },
  footer: {
    made: 'Built with React + TypeScript and Canvas 2D — a static build, no server.',
    top: 'Top'
  },
  chat: {
    title: "Nathan's assistant",
    modeRag: 'RAG · streaming',
    modeLocal: 'local base · answers instantly',
    open: 'Open the chat about Nathan',
    close: 'Close chat',
    tip: 'Ask about me',
    empty: 'Ask anything about Nathan — career, stack, AI projects, this site.',
    placeholder: 'Your question…',
    inputLabel: 'Your question',
    typing: 'typing',
    you: 'you',
    wpp: 'Rather talk to him? Message on WhatsApp',
    related: 'see also',
    suggestions: ['Who is Nathan?', 'What has he built with AI?', 'What is his stack?', 'Does he take freelance work?']
  }
}
