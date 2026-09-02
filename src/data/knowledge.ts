
import { isOutOfScope, REFUSAL } from '../lib/guardrails'

export const BIRTH = new Date(2002, 5, 16)

export const PEDBOT_START = new Date(2022, 0)
export const CAREER_START = new Date(2020, 0)

export function yearsSince(from: Date, at: Date = new Date()): number {
  let years = at.getFullYear() - from.getFullYear()
  const before =
    at.getMonth() < from.getMonth() ||
    (at.getMonth() === from.getMonth() && at.getDate() < from.getDate())
  if (before) years--
  return Math.max(0, years)
}

export function age(at: Date = new Date()): number {
  let years = at.getFullYear() - BIRTH.getFullYear()
  const before =
    at.getMonth() < BIRTH.getMonth() ||
    (at.getMonth() === BIRTH.getMonth() && at.getDate() < BIRTH.getDate())
  if (before) years--
  return years
}

export type Lang = 'pt' | 'en'

export type Localized = string | ((lang: Lang) => string)

export type Entry = {
  id: string
  section: string
  sectionEn: string
  keywords: string[]
  answer: Localized
  answerEn?: Localized
}

export const knowledge: Entry[] = [
  {
    id: 'quem',
    section: 'perfil',
    sectionEn: 'profile',
    keywords: ['quem e', 'quem é', 'quem eh', 'sobre ele', 'sobre o nathan', 'me fale', 'apresenta', 'perfil', 'bio', 'resumo', 'nathan miranda', 'who is', 'about him', 'tell me about', 'profile', 'summary'],
    answer: () =>
      `Nathan Barros Miranda, ${age()} anos, é Desenvolvedor Full Stack Sênior na Pedbot, onde está há ${yearsSince(PEDBOT_START)} anos. Nasceu e cresceu em Marília (SP) e hoje mora em Curitiba (PR).\n\nÉ formado em Sistemas de Informação pela UNIVEM. Trabalha com sistemas de ponta a ponta — do modelo de dados à interface — e tem foco forte em integrações e em IA aplicada: agentes com LangChain/LangGraph, RAG e busca vetorial rodando em produção.\n\nEstá aberto a projetos novos. Contato direto: WhatsApp (14) 99756-0495.`,
    answerEn: () =>
      `Nathan Barros Miranda, ${age()}, is a Senior Full Stack Developer at Pedbot, where he has worked for ${yearsSince(PEDBOT_START)} years. He grew up in Marília, São Paulo, and now lives in Curitiba, Paraná.\n\nHe holds a degree in Information Systems from UNIVEM. He builds systems end to end — from the data model to the interface — with a strong focus on integrations and applied AI: LangChain/LangGraph agents, RAG and vector search running in production.\n\nHe is open to new projects. Direct contact: WhatsApp +55 14 99756-0495.`
  },
  {
    id: 'idade',
    section: 'perfil · idade',
    sectionEn: 'profile · age',
    keywords: ['idade', 'quantos anos', 'nasceu', 'nascimento', 'aniversario', 'data de nascimento', 'jovem', 'age', 'how old', 'born', 'birthday', 'birth date'],
    answer: () =>
      `Ele tem ${age()} anos — nasceu em 16 de junho de 2002.\n\nComeçou cedo, então o tempo de estrada não bate com a idade: são cerca de ${yearsSince(CAREER_START)} anos trabalhando com desenvolvimento, ${yearsSince(PEDBOT_START)} deles na Pedbot, hoje como sênior.`,
    answerEn: () =>
      `He is ${age()} — born on June 16, 2002.\n\nHe started early, so the experience does not match the age: around ${yearsSince(CAREER_START)} years working in development, ${yearsSince(PEDBOT_START)} of them at Pedbot, now as a senior.`
  },
  {
    id: 'origem',
    section: 'perfil · origem',
    sectionEn: 'profile · background',
    keywords: ['onde mora', 'onde vive', 'de onde', 'cidade', 'curitiba', 'marilia', 'marília', 'sao paulo', 'parana', 'mudou', 'origem', 'remoto', 'presencial', 'where does he live', 'where is he from', 'city', 'remote', 'relocation', 'brazil'],
    answer:
      'Nathan cresceu em Marília, interior de São Paulo — foi lá que estudou e começou na programação, na UNIVEM.\n\nHoje mora em Curitiba (PR). Trabalha de forma remota e está acostumado com time distribuído: rotina de code review, versionamento e entrega contínua.',
    answerEn:
      'Nathan grew up in Marília, in the countryside of São Paulo — that is where he studied and started programming, at UNIVEM.\n\nHe now lives in Curitiba, Paraná. He works remotely and is used to distributed teams: code review, versioning and continuous delivery as routine.'
  },
  {
    id: 'formacao',
    section: 'formação',
    sectionEn: 'education',
    keywords: ['formacao', 'formação', 'faculdade', 'univem', 'graduacao', 'estudou', 'curso', 'diploma', 'universidade', 'sistemas de informacao', 'education', 'degree', 'university', 'college', 'graduated', 'studied'],
    answer:
      'Formado em Sistemas de Informação pela UNIVEM, em Marília (SP).\n\nA formação puxa para o lado de engenharia — modelagem de dados, arquitetura e engenharia de software — que é exatamente onde ele trabalha hoje.',
    answerEn:
      'He holds a degree in Information Systems from UNIVEM, in Marília, São Paulo.\n\nThe program leans toward engineering — data modeling, architecture and software engineering — which is exactly where he works today.'
  },
  {
    id: 'experiencia',
    section: 'experiência',
    sectionEn: 'experience',
    keywords: ['experiencia', 'experiência', 'tempo', 'anos codando', 'carreira', 'trajetoria', 'senior', 'sênior', 'nivel', 'pedbot', 'curriculo', 'cv', 'linkedin', 'experience', 'career', 'years', 'seniority', 'resume', 'background'],
    answer: () =>
      `São cerca de ${yearsSince(CAREER_START)} anos trabalhando com desenvolvimento. Está na Pedbot há ${yearsSince(PEDBOT_START)} anos (desde 2022), hoje como Desenvolvedor Full Stack Sênior — foi lá que chegou ao nível sênior.\n\nO trabalho é de produto: plataforma web usada por clientes reais, do banco à interface, com integração a sistemas externos e, mais recentemente, IA em produção.\n\nO histórico completo está no LinkedIn: nathan-barros-miranda.`,
    answerEn: () =>
      `Around ${yearsSince(CAREER_START)} years working in development. He has been at Pedbot for ${yearsSince(PEDBOT_START)} years (since 2022), now as a Senior Full Stack Developer — that is where he reached the senior level.\n\nIt is product work: a web platform used by real customers, from the database to the interface, with third-party integrations and, more recently, AI in production.\n\nThe full history is on LinkedIn: nathan-barros-miranda.`
  },
  {
    id: 'pedbot',
    section: 'Pedbot · o que ele faz',
    sectionEn: 'Pedbot · what he does',
    keywords: ['pedbot', 'na pedbot', 'faz na pedbot', 'fez na pedbot', 'trabalho atual', 'empresa atual', 'onde trabalha', 'atuacao', 'responsabilidade', 'dia a dia', 'current job', 'current role', 'day to day', 'responsibilities', 'what does he do at'],
    answer: () =>
      `Está na Pedbot há ${yearsSince(PEDBOT_START)} anos (desde 2022), hoje como Full Stack Sênior. O produto é uma plataforma web multi-tenant, então boa parte do trabalho é o que sustenta escala: modelagem no PostgreSQL, API em Laravel, interface em Vue e ambiente em Docker/Kubernetes.\n\nDo lado de integrações, conecta a plataforma a serviços externos — mensageria, sistemas dos clientes e APIs de terceiros — cuidando de autenticação, retry, idempotência e webhook que não pode falhar.\n\nMais recentemente, atua no desenvolvimento de uma assistente de IA em produção: busca semântica, agentes com ferramentas, avaliação automatizada de prompt e modelo, e observabilidade do que o agente fez.`,
    answerEn: () =>
      `He has been at Pedbot for ${yearsSince(PEDBOT_START)} years (since 2022), now as a Senior Full Stack Developer. The product is a multi-tenant web platform, so much of the work is what holds scale together: PostgreSQL modeling, a Laravel API, a Vue interface and Docker/Kubernetes environments.\n\nOn the integration side, he connects the platform to external services — messaging, customer systems and third-party APIs — handling authentication, retries, idempotency and webhooks that cannot fail.\n\nMore recently he works on an AI assistant running in production: semantic search, tool-calling agents, automated prompt and model evaluation, and observability over what the agent did.`
  },
  {
    id: 'stack',
    section: 'stack completa',
    sectionEn: 'full stack',
    keywords: ['stack', 'stack dele', 'qual a stack', 'tecnologias', 'tecnologia', 'linguagens', 'linguagem', 'ferramentas', 'domina', 'trabalha com o que', 'skills', 'competencias', 'technologies', 'languages', 'tools', 'tech stack', 'what does he use', 'skill set'],
    answer:
      'A stack dele, em resumo:\n\n**Linguagens** PHP, JavaScript, TypeScript, Python e SQL. **Frameworks** Laravel, Vue.js, React, NestJS e Node.js. **Bancos** PostgreSQL, MySQL, MongoDB e pgvector. **Infra** Docker, Kubernetes, CI/CD e Git. **IA** LangChain, LangGraph, RAG, embeddings e MCP.\n\nO forte é backend em Laravel e frontend em Vue, com integrações externas e IA aplicada no meio do caminho. Pergunte por qualquer uma dessas áreas que eu detalho.',
    answerEn:
      'His stack, in short:\n\n**Languages** PHP, JavaScript, TypeScript, Python and SQL. **Frameworks** Laravel, Vue.js, React, NestJS and Node.js. **Databases** PostgreSQL, MySQL, MongoDB and pgvector. **Infrastructure** Docker, Kubernetes, CI/CD and Git. **AI** LangChain, LangGraph, RAG, embeddings and MCP.\n\nHis strongest areas are Laravel on the backend and Vue on the frontend, with external integrations and applied AI in between. Ask about any of these and I will go deeper.',
  },
  {
    id: 'backend',
    section: 'stack · backend',
    sectionEn: 'stack · backend',
    keywords: ['backend', 'back-end', 'laravel', 'php', 'node', 'nest', 'nestjs', 'api', 'rest', 'graphql', 'fila', 'queue', 'job', 'servidor', 'server side'],
    answer:
      'No backend o carro-chefe é Laravel e PHP, seguido de Node.js, NestJS e Python.\n\nO trabalho de sempre: APIs REST bem modeladas, autenticação, filas, jobs e regra de negócio que aguenta produção. A API deste portfólio é Laravel 13 com PostgreSQL e testes em Pest.',
    answerEn:
      'On the backend the workhorse is Laravel and PHP, followed by Node.js, NestJS and Python.\n\nThe usual work: well-modeled REST APIs, authentication, queues, jobs and business rules that survive production. This portfolio\'s API is Laravel 13 with PostgreSQL and Pest tests.'
  },
  {
    id: 'python',
    section: 'stack · Python',
    sectionEn: 'stack · Python',
    keywords: ['python', 'script', 'automacao', 'automação', 'automatizar', 'bot', 'scraping', 'pandas', 'fastapi', 'automation'],
    answer:
      'Python é a ferramenta dele para automação e IA.\n\nÉ nele que escreve scripts do dia a dia, integrações e os agentes com LangChain e LangGraph — incluindo a assistente pessoal que atende pelo WhatsApp. Quando o assunto é RAG, embeddings ou orquestração de ferramentas, o projeto normalmente nasce em Python; quando é aplicação web de produto, vai para Laravel ou Node.',
    answerEn:
      'Python is his tool for automation and AI.\n\nIt is where he writes everyday scripts, integrations and the LangChain/LangGraph agents — including the personal assistant that answers on WhatsApp. When the subject is RAG, embeddings or tool orchestration, the project usually starts in Python; when it is a product web application, it goes to Laravel or Node.'
  },
  {
    id: 'frontend',
    section: 'stack · frontend',
    sectionEn: 'stack · frontend',
    keywords: ['frontend', 'front-end', 'front', 'vue', 'react', 'typescript', 'javascript', 'css', 'html', 'interface', 'spa', 'ui', 'ux', 'responsivo', 'responsive'],
    answer:
      'Vue.js é o frontend do dia a dia; React e TypeScript vêm logo em seguida — este site é React + TypeScript com Vite.\n\nFoco em interface reativa, componentizada e acessível: SPA que carrega rápido e não trava. As animações e os jogos aqui são Canvas 2D escritos na mão, sem biblioteca gráfica.',
    answerEn:
      'Vue.js is his everyday frontend; React and TypeScript come right after — this site is React + TypeScript with Vite.\n\nThe focus is reactive, component-based and accessible interfaces: SPAs that load fast and stay responsive. The animations and games here are hand-written Canvas 2D, with no graphics library.'
  },
  {
    id: 'banco',
    section: 'stack · dados',
    sectionEn: 'stack · data',
    keywords: ['banco', 'banco de dados', 'database', 'postgres', 'postgresql', 'mysql', 'sql', 'query', 'mongo', 'nosql', 'modelagem', 'indice', 'migration', 'tuning', 'performance', 'data modeling'],
    answer:
      'PostgreSQL e MySQL, com modelagem relacional, índices, migrations versionadas e tuning de query que não derruba servidor.\n\nTambém trabalha com MongoDB e com pgvector, a extensão de busca vetorial que sustenta os projetos de RAG dele.',
    answerEn:
      'PostgreSQL and MySQL, with relational modeling, indexes, versioned migrations and query tuning that keeps the server up.\n\nHe also works with MongoDB and with pgvector, the vector search extension behind his RAG projects.'
  },
  {
    id: 'infra',
    section: 'devops',
    sectionEn: 'devops',
    keywords: ['docker', 'kubernetes', 'k8s', 'devops', 'infra', 'infraestrutura', 'deploy', 'ci', 'cd', 'pipeline', 'container', 'cluster', 'nuvem', 'cloud', 'aws', 'infrastructure'],
    answer:
      'Docker no dia a dia, orquestração em Kubernetes, pipelines de CI/CD e ambientes iguais do desenvolvimento até a produção.\n\nOs dois backends deste portfólio seguem a mesma regra: a API Laravel roda em container e o serviço de IA sobe serverless, ambos com deploy automatizado por GitHub Actions.',
    answerEn:
      'Docker daily, orchestration on Kubernetes, CI/CD pipelines and identical environments from development to production.\n\nBoth backends of this portfolio follow the same rule: the Laravel API runs in a container and the AI service is serverless, both deployed automatically by GitHub Actions.'
  },
  {
    id: 'integracoes',
    section: 'integrações',
    sectionEn: 'integrations',
    keywords: ['integracao', 'integração', 'integracoes', 'webhook', 'gateway', 'pagamento', 'erp', 'oauth', 'token', 'terceiros', 'idempotencia', 'retry', 'mensageria', 'integration', 'payment', 'third party', 'messaging'],
    answer:
      'É a parte que ele mais gosta. Já integrou sistemas com gateways de pagamento, APIs de mensageria, ERPs e serviços de terceiros.\n\nO cuidado mora nos detalhes que quebram em produção: autenticação OAuth, renovação de token, retry com backoff, idempotência de mensagem e webhook que não pode cair.',
    answerEn:
      'This is the part he enjoys most. He has integrated systems with payment gateways, messaging APIs, ERPs and third-party services.\n\nThe care goes into the details that break in production: OAuth authentication, token refresh, retries with backoff, message idempotency and webhooks that cannot fail.'
  },
  {
    id: 'ia',
    section: 'IA · projeto pessoal',
    sectionEn: 'AI · personal project',
    keywords: ['ia', 'inteligencia artificial', 'llm', 'langchain', 'langgraph', 'agente', 'agentes', 'rag', 'pgvector', 'embedding', 'assistente', 'whatsapp', 'modelo', 'gpt', 'projetos de ia', 'ai', 'artificial intelligence', 'agent', 'assistant', 'ai projects'],
    answer:
      'O projeto pessoal principal é uma assistente de IA que conversa com ele pelo WhatsApp e roda em produção 24/7, construída do zero.\n\nEla orquestra ferramentas com LangChain e LangGraph, tem memória de longo prazo com embeddings e busca vetorial (RAG + pgvector), integra o WhatsApp por webhooks com fila, retry e idempotência, e sobe containerizada em Docker.',
    answerEn:
      'His main personal project is an AI assistant that talks to him on WhatsApp and runs in production 24/7, built from scratch.\n\nIt orchestrates tools with LangChain and LangGraph, keeps long-term memory with embeddings and vector search (RAG + pgvector), integrates WhatsApp over webhooks with queueing, retries and idempotency, and ships containerized on Docker.'
  },
  {
    id: 'ia-trabalho',
    section: 'IA · trabalho',
    sectionEn: 'AI · at work',
    keywords: ['ia no trabalho', 'ia em producao', 'suporte', 'evals', 'eval', 'mcp', 'observabilidade', 'avaliacao', 'regressao', 'prompt', 'busca semantica', 'ai at work', 'production ai', 'semantic search', 'evaluation', 'observability'],
    answer:
      'Na Pedbot ele atua no desenvolvimento de uma assistente de IA em produção: plataforma de suporte com busca semântica, agentes com ferramentas e integração com sistemas internos.\n\nMantém também um framework de testes de regressão comportamental — toda mudança de prompt ou de modelo passa por avaliação automatizada antes de subir — e servidores MCP conectando o agente a ferramentas externas.',
    answerEn:
      'At Pedbot he works on an AI assistant running in production: a support platform with semantic search, tool-calling agents and integration with internal systems.\n\nHe also maintains a behavioral regression testing framework — every prompt or model change goes through automated evaluation before shipping — and MCP servers connecting the agent to external tools.'
  },
  {
    id: 'codigo',
    section: 'código e repositórios',
    sectionEn: 'code and repositories',
    keywords: ['codigo', 'código', 'cod', 'fonte', 'repositorio', 'repo', 'github', 'open source', 'projetos', 'code', 'source', 'repository', 'repositories'],
    answer:
      'O código está todo no GitHub, em github.com/NbMiranda — incluindo este portfólio, que é open source.\n\nO repositório tem três partes: o front em React + TypeScript, a API em Laravel 13 com PostgreSQL e Pest, e o serviço de IA em NestJS com pgvector. Dá para ler os quatro jogos do arcade também, em `src/games/`.',
    answerEn:
      'All the code is on GitHub at github.com/NbMiranda — including this portfolio, which is open source.\n\nThe repository has three parts: the React + TypeScript front end, the Laravel 13 API with PostgreSQL and Pest, and the NestJS AI service with pgvector. You can also read the four arcade games in `src/games/`.'
  },
  {
    id: 'portfolio',
    section: 'este portfólio',
    sectionEn: 'this portfolio',
    keywords: ['portfolio', 'portfólio', 'site', 'esse site', 'construido', 'feito', 'como foi feito', 'this site', 'this website', 'how was it built', 'built'],
    answer:
      'O site é open source e tem três partes: front em React + TypeScript publicado no GitHub Pages, uma API em Laravel 13 com PostgreSQL, e um serviço de IA em NestJS que faz RAG com pgvector.\n\nTudo roda em free tier, e nenhuma chave de API vive no front. As animações, o fundo de partículas e os jogos são Canvas 2D na mão — zero biblioteca gráfica.',
    answerEn:
      'The site is open source and has three parts: a React + TypeScript front end published on GitHub Pages, a Laravel 13 API with PostgreSQL, and a NestJS service that does RAG with pgvector.\n\nEverything runs on free tiers, and no API key lives in the front end. The animations, the 3D background and the games are hand-written Canvas 2D — no graphics library.'
  },
  {
    id: 'arcade',
    section: 'arcade',
    sectionEn: 'arcade',
    keywords: ['jogo', 'jogos', 'arcade', 'snake', 'cobra', 'jogo da velha', 'velha', 'markov', 'q-learning', 'neuroevolucao', 'rede neural', 'reflexo', 'algoritmo genetico', 'game', 'games', 'tic tac toe', 'neural network', 'genetic algorithm', 'reflex'],
    answer:
      'O arcade tem quatro jogos, e a inteligência de todos roda no seu navegador — nenhum gasta LLM.\n\nTeste de reflexo em Canvas 2D; pedra-papel-tesoura com cadeia de Markov de ordem 2 que aprende seus padrões; jogo da velha com Q-learning cuja tabela é coletiva, então cada visitante deixa o agente mais forte; e Snake dirigido por uma rede neural (MLP 8→12→3) que evolui por algoritmo genético.',
    answerEn:
      'The arcade has four games, and the intelligence in all of them runs in your browser — none of them spends LLM tokens.\n\nA Canvas 2D reflex test; rock-paper-scissors with a second-order Markov chain that learns your patterns; tic-tac-toe with Q-learning whose table is shared, so every visitor makes the agent stronger; and Snake driven by a neural network (an 8→12→3 MLP) that evolves through a genetic algorithm.'
  },
  {
    id: 'freelance',
    section: 'trabalhar junto',
    sectionEn: 'working together',
    keywords: ['freelance', 'freela', 'contratar', 'orcamento', 'preco', 'valor', 'vaga', 'disponivel', 'consultoria', 'projeto novo', 'proposta', 'quanto cobra', 'quanto custa', 'hire', 'hiring', 'available', 'rate', 'price', 'budget', 'consulting', 'contract'],
    answer:
      'Sim, ele pega projetos personalizados: sistema web sob medida, automação, integração entre sistemas ou IA. Quanto mais desafiador, mais interesse.\n\nPreço e prazo saem depois de entender o escopo. O caminho mais rápido é o WhatsApp (14) 99756-0495, ou o formulário logo aqui embaixo.',
    answerEn:
      'Yes, he takes on custom projects: bespoke web systems, automation, system integration or AI. The more challenging, the more interested he gets.\n\nPrice and timeline come after understanding the scope. The fastest route is WhatsApp +55 14 99756-0495, or the form further down this page.'
  },
  {
    id: 'contato',
    section: 'contato',
    sectionEn: 'contact',
    keywords: ['contato', 'falar', 'whatsapp', 'telefone', 'email', 'e-mail', 'linkedin', 'chamar', 'conversar', 'contact', 'reach', 'talk', 'phone', 'get in touch'],
    answer:
      'WhatsApp (14) 99756-0495 é o caminho mais rápido — ele responde por lá.\n\nTambém dá para chamar no LinkedIn (nathan-barros-miranda), ver o código no GitHub (@NbMiranda) ou usar o formulário no fim desta página.',
    answerEn:
      'WhatsApp +55 14 99756-0495 is the fastest route — he answers there.\n\nYou can also reach him on LinkedIn (nathan-barros-miranda), browse the code on GitHub (@NbMiranda) or use the form at the end of this page.'
  },
  {
    id: 'qualidade',
    section: 'qualidade',
    sectionEn: 'quality',
    keywords: ['teste', 'testes', 'cypress', 'pest', 'phpunit', 'code review', 'review', 'qualidade', 'git', 'versionamento', 'boas praticas', 'clean code', 'tests', 'testing', 'quality', 'best practices'],
    answer:
      'Git e Git Flow, testes end-to-end com Cypress, Pest no backend PHP e code review como rotina.\n\nA lógica é simples: código revisado e testado significa menos bug em produção e menos plantão de madrugada.',
    answerEn:
      'Git and Git Flow, end-to-end tests with Cypress, Pest on the PHP backend and code review as routine.\n\nThe logic is simple: reviewed and tested code means fewer production bugs and fewer late-night pages.'
  },
  {
    id: 'jeito',
    section: 'como ele trabalha',
    sectionEn: 'how he works',
    keywords: ['como trabalha', 'metodologia', 'processo', 'jeito', 'rotina', 'scrum', 'agil', 'sprint', 'time', 'equipe', 'soft skill', 'comunicacao', 'how does he work', 'methodology', 'process', 'agile', 'team', 'communication'],
    answer:
      'Trabalha em ciclos curtos, com demanda versionada, branch por tarefa, code review antes do merge e deploy automatizado.\n\nGosta de entender o problema do usuário antes de escolher a tecnologia, e de deixar rastro: teste que prova o comportamento, log que explica o que aconteceu e documentação do que não é óbvio.',
    answerEn:
      'He works in short cycles, with versioned tickets, a branch per task, code review before merging and automated deploys.\n\nHe likes to understand the user problem before picking the technology, and to leave a trail: tests that prove behavior, logs that explain what happened and documentation for whatever is not obvious.'
  }
]

const STOPWORDS = new Set([
  'o', 'a', 'os', 'as', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas',
  'por', 'para', 'pra', 'com', 'sem', 'que', 'qual', 'quais', 'como', 'onde', 'quando', 'ele', 'ela',
  'seu', 'sua', 'e', 'ou', 'me', 'meu', 'minha', 'voce', 'vc', 'ai', 'la', 'mais', 'muito', 'ser',
  'esta', 'este', 'isso', 'sobre', 'tem', 'faz', 'fez', 'ja', 'nathan'
])

const SYNONYMS: Record<string, string> = {
  cod: 'codigo', code: 'codigo', src: 'codigo', git: 'github', repo: 'repositorio',
  py: 'python', js: 'javascript', ts: 'typescript', k8s: 'kubernetes', bd: 'banco',
  db: 'banco', ai: 'ia', llms: 'llm', anos: 'idade', ano: 'idade', velho: 'idade',
  mora: 'cidade', morando: 'cidade', nasceu: 'nascimento', trampo: 'trabalho',
  emprego: 'trabalho', empresa: 'trabalho', grana: 'preco', custa: 'preco',
  zap: 'whatsapp', curriculo: 'experiencia', exp: 'experiencia'
}

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const tokenize = (text: string) =>
  normalize(text)
    .split(' ')
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map((w) => SYNONYMS[w] ?? w)

const similar = (a: string, b: string) => {
  if (a === b) return true
  const min = Math.min(a.length, b.length)
  if (min < 4) return false
  return a.slice(0, min) === b.slice(0, min)
}

export type Hit = { entry: Entry; score: number }

const IDF: Map<string, number> = (() => {
  const df = new Map<string, number>()

  for (const entry of knowledge) {
    const terms = new Set<string>()
    for (const keyword of entry.keywords) {
      for (const t of normalize(keyword).split(' ')) {
        if (!STOPWORDS.has(t) && t.length > 1) terms.add(t)
      }
    }
    for (const t of terms) df.set(t, (df.get(t) ?? 0) + 1)
  }

  const idf = new Map<string, number>()
  for (const [term, count] of df) {
    idf.set(term, 1 + Math.log(knowledge.length / count))
  }
  return idf
})()

const weightOf = (term: string) => IDF.get(term) ?? 1

export function search(question: string): Hit[] {
  const phrase = normalize(question)
  const tokens = tokenize(question)
  if (tokens.length === 0) return []

  const hits: Hit[] = []

  for (const entry of knowledge) {
    const keywords = entry.keywords.map(normalize)
    let score = 0

    for (const k of keywords) {
      if (k.includes(' ') && phrase.includes(k)) score += 6
    }

    for (const t of tokens) {
      let best = 0
      for (const k of keywords) {
        for (const kt of k.split(' ')) {
          if (STOPWORDS.has(kt)) continue
          const w = weightOf(kt)
          if (t === kt) best = Math.max(best, 3 * w)
          else if (similar(t, kt)) best = Math.max(best, 1.6 * w)
        }
      }
      score += best
    }

    if (score > 0) hits.push({ entry, score: score / Math.sqrt(tokens.length) })
  }

  return hits.sort((a, b) => b.score - a.score)
}

export const answerOf = (entry: Entry, lang: Lang): string => {
  const escolhido = lang === 'en' ? (entry.answerEn ?? entry.answer) : entry.answer
  return typeof escolhido === 'function' ? escolhido(lang) : escolhido
}

export const sectionOf = (entry: Entry, lang: Lang) => (lang === 'en' ? entry.sectionEn : entry.section)

export type LocalResult = {
  answer: string
  section: string
  confident: boolean
  related: string[]
}

const FORA_DE_ESCOPO: Record<Lang, string> = {
  pt: 'fora do meu escopo',
  en: 'outside my scope'
}

const SEM_RESPOSTA: Record<Lang, (sugestao: string) => string> = {
  pt: (sugestao) =>
    'Isso eu não tenho na base — ela cobre a carreira, a stack, os projetos de IA e este portfólio.\n\n' +
    `Tente algo como “${sugestao}” ou “projetos de IA”. Para qualquer outra coisa, o próprio Nathan responde no WhatsApp: (14) 99756-0495.`,
  en: (sugestao) =>
    'I do not have that in my base — it covers his career, stack, AI projects and this portfolio.\n\n' +
    `Try something like “${sugestao}” or “AI projects”. For anything else, Nathan himself answers on WhatsApp: +55 14 99756-0495.`
}

export function localAnswer(question: string, lang: Lang = 'pt'): LocalResult {
  if (isOutOfScope(question)) {
    return {
      answer: REFUSAL[lang],
      section: FORA_DE_ESCOPO[lang],
      confident: true,
      related: knowledge
        .filter((e) => ['pedbot', 'ia', 'freelance'].includes(e.id))
        .map((e) => sectionOf(e, lang))
    }
  }

  const hits = search(question)
  const top = hits[0]

  if (top && top.score >= 6) {
    return {
      answer: answerOf(top.entry, lang),
      section: sectionOf(top.entry, lang),
      confident: true,
      related: hits
        .slice(1, 4)
        .filter((h) => h.score > 3)
        .map((h) => sectionOf(h.entry, lang))
    }
  }

  const sugestoes = (hits.length ? hits.slice(0, 3).map((h) => h.entry) : knowledge.slice(0, 3)).map(
    (entry) => sectionOf(entry, lang)
  )

  return {
    answer: SEM_RESPOSTA[lang](sugestoes[0] ?? (lang === 'en' ? 'who is Nathan' : 'quem é o Nathan')),
    section: lang === 'en' ? 'outside the base' : 'fora da base',
    confident: false,
    related: sugestoes
  }
}
