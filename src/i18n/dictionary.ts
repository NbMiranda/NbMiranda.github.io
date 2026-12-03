export const pt = {
  code: 'pt-BR',
  nav: {
    sobre: 'Sobre',
    stack: 'Stack',
    ia: 'IA',
    arcade: 'Arcade',
    arquitetura: 'Arquitetura',
    contato: 'Contato',
    whatsapp: 'WhatsApp',
    menu: 'Menu',
    toggle: 'Ver em inglês'
  },
  loader: ['iniciando sistema...', 'carregando stack...', 'conectando apis...', 'montando ui...', 'pronto'],
  hero: {
    badge: 'Disponível para novos projetos',
    roles: [
      'Desenvolvedor Full Stack Sênior',
      'Engenheiro de IA · LangChain & LangGraph',
      'Laravel · Vue.js · Node · Python',
      'Docker · Kubernetes · CI/CD',
      'Especialista em integrações de API',
      'Projetos sob medida · gosto de desafio'
    ],
    desc: 'Desenvolvedor **Full Stack Sênior** na **Pedbot**. Construo sistemas web de ponta a ponta — do banco ao pixel — com Laravel, Vue, React, Node e Python. Empacoto em Docker, orquestro em Kubernetes e construo agentes de IA com LangChain e LangGraph.',
    ctaStack: 'Ver minha stack',
    ctaWpp: 'Falar no WhatsApp',
    scroll: 'Rolar',
    stats: ['Anos codando', 'Integrações externas', 'Projetos entregues', 'Tecnologias']
  },
  sobre: {
    eyebrow: '~/sobre',
    title: 'Sobre',
    titleAccent: 'mim',
    p1: 'Sou **Nathan Barros Miranda**. Cresci em Marília — SP e hoje moro em Curitiba — PR. Atuo como **Desenvolvedor Full Stack Sênior na Pedbot** e sou **formado em Sistemas de Informação pela UNIVEM**.',
    p2: 'Meu dia a dia é backend em **Laravel** e **Node**, frontend em **Vue.js** e **React**, modelagem e tuning em **PostgreSQL**, automações em **Python**. Ambientes vivem em **Docker**, sobem em **Kubernetes** e passam por **pipelines de CI/CD**.',
    p3: 'A parte que mais gosto: **integrações externas**. Já pluguei sistemas em gateways de pagamento, APIs de mensageria, ERPs e serviços de terceiros — cuidando de autenticação, retry, idempotência e webhook que não pode cair.',
    p4: '**Aceito todo tipo de projeto personalizado** — do sistema sob medida à automação com IA. Quanto mais desafiador, mais me interessa.',
    tags: ['Full Stack', 'IA & LLMs', 'Arquitetura de APIs', 'DevOps', 'Integrações', 'Projetos sob medida'],
    role: 'Full Stack Sênior · Curitiba — PR',
    term: {
      name: 'nome',
      role: 'cargo',
      company: 'empresa',
      location: 'local',
      degree: 'formação',
      roleValue: 'Full Stack Developer (Sênior)',
      locationValue: 'Curitiba / PR — Brasil',
      degreeValue: 'Sistemas de Informação · UNIVEM',
      status: 'online',
      statusText: '— aceitando novos desafios'
    }
  },
  skills: {
    eyebrow: '~/stack',
    title: 'Minha',
    titleAccent: 'stack',
    sub: 'O que eu uso pra tirar produto do papel.',
    cards: [
      {
        title: 'Backend',
        desc: 'APIs REST bem modeladas, autenticação, filas, jobs e regra de negócio que aguenta produção.',
        bars: ['Laravel / PHP', 'Node.js', 'Python']
      },
      {
        title: 'Frontend',
        desc: 'Interfaces reativas, componentizadas e acessíveis. SPA que carrega rápido e não trava.',
        bars: ['Vue.js', 'React / TypeScript', 'HTML / CSS / JS']
      },
      {
        title: 'Banco de dados',
        desc: 'Modelagem relacional, índices, migrations versionadas e query que não derruba servidor.',
        bars: ['PostgreSQL', 'MySQL', 'NoSQL / Mongo']
      },
      {
        title: 'DevOps & Infra',
        desc: 'Containers, orquestração, deploy automatizado e ambiente igual do dev até a produção.',
        bars: ['Docker', 'Kubernetes', 'CI/CD & Git']
      },
      {
        title: 'Integrações externas',
        desc: 'Conecto sistemas a serviços de terceiros: gateways, mensageria, ERPs e APIs parceiras.',
        bars: ['APIs REST / Webhooks', 'OAuth / Tokens', 'Retry & Idempotência']
      },
      {
        title: 'IA & LLMs',
        desc: 'Agentes conversacionais que rodam em produção: orquestração, memória, ferramentas e avaliação contínua.',
        bars: ['LangChain / LangGraph', 'RAG & pgvector', 'Evals & MCP']
      },
      {
        title: 'Qualidade',
        desc: 'Código revisado, testado e versionado. Menos bug em produção, menos plantão.',
        bars: ['Git / Git Flow', 'Cypress / E2E', 'Code Review']
      }
    ]
  },
  ia: {
    eyebrow: '~/ia',
    title: 'Inteligência',
    titleAccent: 'artificial',
    sub: 'Não é hype: é IA em produção, com avaliação, observabilidade e deploy.',
    badge: 'Projeto pessoal · em produção',
    featureTitle: 'Assistente de IA pessoal via WhatsApp',
    featureText: 'Construí do zero uma **assistente de IA para o dia a dia, totalmente funcional**, que conversa comigo pelo **WhatsApp**. Ela entende linguagem natural, mantém contexto da conversa, aciona ferramentas próprias e responde em segundos — como um secretário que não dorme.',
    bullets: [
      ['Orquestração de agente', 'com LangChain / LangGraph — decide sozinha qual ferramenta usar.'],
      ['Memória de longo prazo', 'com embeddings e busca vetorial (RAG + pgvector).'],
      ['Integração WhatsApp', 'via webhooks, com fila, retry e idempotência de mensagem.'],
      ['Ferramentas customizadas', 'agenda, lembretes, consultas e automações do dia a dia.'],
      ['Deploy containerizado', 'em Docker, rodando 24/7.']
    ] as [string, string][],
    ctaWpp: 'Quero uma dessas',
    ctaChat: 'Perguntar ao assistente',
    agenora: {
      badge: 'Produto próprio · no ar',
      title: 'Agenora — agendamento de consultas pelo WhatsApp',
      text: 'Sistema para clínicas: atende o paciente **a qualquer hora**, marca direto na agenda e pede confirmação no dia anterior. Fiquei com **arquitetura, back-end, front-end, integrações e deploy**; o Matheus Machado cuidou da **qualidade**, com automação de testes e IA.',
      bullets: [
        ['IA fora do comando', '— uma máquina de estados controla o fluxo; o LLM só interpreta o que o paciente escreve.'],
        ['Atendimento humano', 'em fila no painel quando a conversa foge do esperado.'],
        ['Google Agenda', 'sincronizado nos dois sentidos.'],
        ['Painel PWA', 'com prontuário, agenda por profissional e acesso por perfil.']
      ] as [string, string][],
      cta: 'Conhecer o Agenora'
    },
    cards: [
      {
        title: 'IA no trabalho',
        text: 'Na Pedbot atuo no desenvolvimento de uma **assistente de IA em produção** — plataforma de suporte com busca semântica, agentes com ferramentas e integração com sistemas internos.'
      },
      {
        title: 'Evals & qualidade de modelo',
        text: 'Framework de **testes de regressão comportamental**: cada mudança de prompt ou modelo passa por avaliação automatizada antes de subir.'
      },
      {
        title: 'MCP & observabilidade',
        text: 'Servidores **MCP** conectando o agente a ferramentas externas, com métricas e monitoramento pra saber exatamente o que o modelo fez.'
      },
      {
        title: 'Projetos sob medida',
        text: '**Faço todo tipo de projeto personalizado** — sistema web, automação, integração ou IA. **Gosto de desafio**: se parece difícil, provavelmente é o tipo de coisa que eu quero fazer.'
      }
    ]
  },
  arcade: {
    eyebrow: '~/arcade',
    tabs: { reflex: 'Reflexo', rps: 'IA que aprende', ttt: 'Q-learning coletivo', snake: 'Neuroevolução' },
    reflex: {
      title: 'Teste seu **reflexo**',
      sub: 'Estoure os alvos vermelhos. 30 segundos. Sem dó.',
      hud: { score: 'PONTOS', time: 'TEMPO', combo: 'COMBO', acc: 'PRECISÃO', best: 'RECORDE' },
      ready: 'PRONTO?',
      intro: 'Clique nos alvos vermelhos. Alvo dourado vale 5x. Errar quebra o combo.',
      start: 'INICIAR',
      again: 'JOGAR DE NOVO',
      over: 'FIM DE JOGO',
      record: 'NOVO RECORDE!',
      result: (pts: number, hits: number, acc: number) => `${pts} pontos · ${hits} acertos · ${acc}% de precisão.`,
      recordHint: 'Manda esse print pro Nathan.',
      currentRecord: (best: number) => `Recorde atual: ${best}. Tenta de novo.`,
      note: 'Feito em Canvas 2D puro, com *requestAnimationFrame*, física de partículas e detecção de colisão — zero bibliotecas externas.'
    },
    rps: {
      title: 'A IA **te lê**',
      sub: 'Pedra, papel e tesoura contra uma cadeia de Markov que aprende os seus padrões.',
      hud: { ai: 'IA', you: 'VOCÊ', draws: 'EMPATES', rate: 'WIN-RATE IA', patterns: 'PADRÕES' },
      moves: { pedra: 'pedra', papel: 'papel', tesoura: 'tesoura' },
      you: 'VOCÊ',
      ai: 'IA',
      play: 'JOGUE',
      aiWon: 'IA VENCEU',
      youWon: 'VOCÊ VENCEU',
      draw: 'EMPATE',
      predicted: (move: string) => `previu ${move}`,
      randomPlay: 'jogou aleatório (sem padrão ainda)',
      needRounds: 'a IA precisa de 3 rodadas pra começar a te ler',
      nextGuess: 'Próxima previsão',
      guess: 'acho que você vai jogar',
      context: (ctx: string, n: number) => `contexto: ${ctx} · ${n} amostras`,
      noSamples: 'sem amostras pra este contexto — a IA vai jogar aleatório nesta rodada.',
      winRate: 'Win-rate da IA',
      chartHint: (rounds: number) => `linha tracejada = 33% (acaso). Acima dela, a IA está te lendo. ${rounds} rodadas.`,
      playSome: 'jogue algumas rodadas…',
      reset: 'resetar aprendizado',
      note: 'Cadeia de Markov de ordem 2 em TypeScript, rodando 100% no seu navegador — o modelo fica no *localStorage*, nenhuma jogada sai daqui. Zero dependências, zero servidor.'
    },
    ttt: {
      title: 'Jogo da velha que **nunca esquece**',
      sub: 'Um agente de Q-learning que treina no seu navegador e divide o que aprendeu com todo mundo.',
      hud: { ai: 'IA', you: 'VOCÊ', draws: 'EMPATES', states: 'ESTADOS', trained: 'TREINOS' },
      yourTurnFirst: 'sua vez — você é o X',
      yourTurn: 'sua vez',
      aiWon: 'A IA VENCEU',
      youWon: 'VOCÊ VENCEU',
      draw: 'EMPATE',
      explain: (batch: number) =>
        `O agente treina por self-play enquanto você lê esta frase — ${batch} partidas por quadro. Contra você ele joga sem exploração: só o que já aprendeu.`,
      syncOff: 'treino só local (API não configurada)',
      syncLoading: 'baixando tabela coletiva…',
      syncFail: 'API dormindo — seguindo com o treino local',
      syncOk: 'tabela coletiva sincronizada',
      syncGames: (n: string) => ` · ${n} partidas aprendidas`,
      newGame: 'nova partida',
      forget: 'esquecer meu treino',
      cell: (i: number) => `casa ${i}`,
      note: 'Q-learning tabular (α 0.35 · γ 0.95) em TypeScript. O treino roda no seu navegador; só os deltas da Q-table sobem pra API em Laravel, que faz média ponderada por visitas — ninguém consegue envenenar a tabela sozinho.'
    },
    snake: {
      title: 'Cobras que **evoluem**',
      sub: 'Rede neural + algoritmo genético: geração após geração as cobras aprendem a comer.',
      hud: { gen: 'GERAÇÃO', alive: 'VIVAS', food: 'COMIDAS', best: 'MELHOR', record: 'RECORDE' },
      watch: 'Você não joga: você assiste a IA aprender sozinha',
      legendSnake: 'a melhor cobra da geração',
      legendFood: 'comida que ela está caçando',
      legendGhost: (n: number) => `as outras ${n} da população`,
      howTitle: 'Como evolui',
      how: (pop: number, elite: number) =>
        `${pop} cobras jogam ao mesmo tempo, cada uma com sua própria rede neural (MLP 8→12→3, escrita à mão). Quando todas morrem, as ${elite} que comeram mais viram pais da geração seguinte: crossover uniforme + mutação gaussiana. Ninguém ensina nada — o que sobra é o que sobreviveu. O melhor genoma fica no seu navegador e volta como semente na próxima visita.`,
      watchHud: 'Acompanhe o HUD: **COMIDAS** subindo entre gerações é o aprendizado acontecendo. As primeiras gerações batem na parede em segundos; lá pela 40ª a cobra já caça direito.',
      showAll: 'mostrar a população inteira',
      speed: 'velocidade',
      note: 'Rede neural e algoritmo genético em TypeScript puro, sem TensorFlow — tudo no seu navegador, nenhuma chamada de rede.'
    }
  },
  arch: {
    eyebrow: '~/arquitetura',
    title: 'Como este site',
    titleAccent: 'funciona',
    sub: 'Não é uma página estática com efeitos. São três serviços, e o código de todos está aberto — dá para ler, rodar e criticar.',
    flowTitle: 'O caminho de uma pergunta no chat',
    note: 'Nenhuma chave de API vive no navegador: o front só conhece a URL do serviço. Com os backends fora do ar, o chat responde por uma base local e o site segue inteiro.',
    cta: 'Todo o código está no GitHub —',
    seeCode: 'ver código',
    services: [
      {
        name: 'Front',
        role: 'A página que você está lendo',
        host: 'GitHub Pages · deploy por Actions',
        detail: 'Sem framework de UI e sem biblioteca de animação: o tema, o fundo em 3D e os quatro jogos do arcade são código próprio. Funciona inteiro mesmo com os dois backends fora do ar.',
        facts: [['72 KB gzip', 'bundle'], ['2 (react, react-dom)', 'dependências de runtime']] as [string, string][]
      },
      {
        name: 'API de domínio',
        role: 'Dados, contato e a Q-table coletiva',
        host: 'Docker · Render',
        detail: 'Perfil, repositórios do GitHub com cache, formulário de contato com throttle e honeypot, e a tabela de Q-learning que os visitantes treinam no arcade — mesclada por média ponderada para ninguém envenenar sozinho.',
        facts: [['13 no Pest', 'testes'], ['throttle por IP', 'escrita pública']] as [string, string][]
      },
      {
        name: 'Serviço de IA',
        role: 'O assistente que responde sobre mim',
        host: 'Serverless · Vercel',
        detail: 'Recupera os trechos mais relevantes da base e pede a resposta ao modelo, devolvendo token a token por SSE. Roda com ou sem banco: BM25 em memória por padrão, busca vetorial quando há Postgres.',
        facts: [['10 msg / 10 min', 'limite por IP'], ['nenhuma', 'chaves no front']] as [string, string][]
      }
    ],
    flow: [
      ['Pergunta', 'validada em 400 caracteres e limitada por IP'],
      ['Recuperação', 'BM25 na base, ou vizinhos mais próximos no pgvector'],
      ['Prompt', 'trechos entram como dados, nunca como instrução'],
      ['Modelo', 'Gemini ou Groq, com teto de tokens por resposta'],
      ['Streaming', 'SSE token a token, com a fonte citada']
    ] as [string, string][]
  },
  contato: {
    eyebrow: '~/contato',
    title: 'Bora',
    titleAccent: 'conversar',
    sub: 'Projeto novo, vaga ou consultoria? Responde rápido.',
    location: 'Localização',
    locationValue: 'Curitiba — PR, Brasil',
    current: 'Atual',
    currentValue: 'Full Stack Sênior · Pedbot',
    name: 'Seu nome',
    email: 'Seu e-mail',
    subject: 'Assunto',
    message: 'Sua mensagem',
    send: 'Enviar mensagem',
    sending: 'Enviando...',
    sent: 'Mensagem enviada ✓',
    formNote: 'Prefere algo mais rápido?',
    formNoteLink: 'Chama no WhatsApp'
  },
  footer: {
    made: 'Feito com React + TypeScript e Canvas 2D — build estático, sem servidor.',
    top: 'Topo'
  },
  chat: {
    title: 'Assistente do Nathan',
    modeRag: 'RAG · streaming',
    modeLocal: 'base local · responde na hora',
    open: 'Abrir chat sobre o Nathan',
    close: 'Fechar chat',
    tip: 'Pergunte sobre mim',
    empty: 'Pergunte o que quiser sobre o Nathan — carreira, stack, projetos de IA, este site.',
    placeholder: 'Sua pergunta…',
    inputLabel: 'Sua pergunta',
    typing: 'digitando',
    you: 'você',
    wpp: 'Prefere falar com ele? Chama no WhatsApp',
    related: 'ver também',
    suggestions: ['Quem é o Nathan?', 'O que ele já fez com IA?', 'Qual a stack dele?', 'Aceita projeto freelance?']
  }
}

export type Dict = typeof pt
