export type Chunk = { source: string; title: string | null; section: string | null; content: string }

export const chunks: Chunk[] = [
  {
    "source": "01-perfil.md",
    "title": "Perfil",
    "section": "Perfil",
    "content": "# Perfil\n\nNathan Barros Miranda nasceu em 16 de junho de 2002. Cresceu em Marília, interior de São Paulo,\ne hoje mora em Curitiba — PR. É Desenvolvedor Full Stack Sênior na Pedbot desde 2022.\nÉ formado em Sistemas de Informação pela UNIVEM, em Marília. GitHub: @NbMiranda.\nLinkedIn: nathan-barros-miranda. Contato preferencial: WhatsApp (14) 99756-0495.\n\nTempo de carreira: começou a trabalhar com desenvolvimento por volta de 2020.\nNa Pedbot está desde 2022, onde chegou ao nível sênior.\n\nEstá disponível para novos projetos e aceita trabalhos personalizados: sistema web sob medida,\nautomação, integração entre sistemas e projetos de IA. Gosta de desafio técnico — quanto mais\ndifícil o problema, mais interesse tem em resolver."
  },
  {
    "source": "01-perfil.md",
    "title": "Perfil",
    "section": "Como ele trabalha",
    "content": "Perfil — Como ele trabalha\n## Como ele trabalha\n\nConstrói sistemas de ponta a ponta, do modelo de dados até a interface. Cuida de arquitetura de API,\nmodelagem de banco, testes, code review e deploy. Prioriza código revisado, testado e versionado —\nmenos bug em produção significa menos plantão."
  },
  {
    "source": "02-stack.md",
    "title": "Stack técnica",
    "section": "Stack técnica",
    "content": "# Stack técnica\n\nResumo das linguagens, tecnologias e ferramentas que Nathan domina e usa no dia a dia.\nSummary of the languages, technologies and tools Nathan works with.\n\nLinguagens: PHP, JavaScript, TypeScript, Python, SQL.\nFrameworks: Laravel, Vue.js, React, NestJS, Node.js.\nBancos: PostgreSQL, MySQL, MongoDB, pgvector.\nInfraestrutura: Docker, Kubernetes, CI/CD, Git.\nIA: LangChain, LangGraph, RAG, embeddings, MCP."
  },
  {
    "source": "02-stack.md",
    "title": "Stack técnica",
    "section": "Backend",
    "content": "Stack técnica — Backend\n## Backend\nLaravel e PHP (principal ferramenta do dia a dia), Node.js, NestJS e Python.\nAPIs REST bem modeladas, autenticação, filas, jobs e regra de negócio que aguenta produção."
  },
  {
    "source": "02-stack.md",
    "title": "Stack técnica",
    "section": "Frontend",
    "content": "Stack técnica — Frontend\n## Frontend\nVue.js, React e TypeScript, além de HTML, CSS e JavaScript puro.\nInterfaces reativas, componentizadas e acessíveis; SPA que carrega rápido."
  },
  {
    "source": "02-stack.md",
    "title": "Stack técnica",
    "section": "Banco de dados",
    "content": "Stack técnica — Banco de dados\n## Banco de dados\nPostgreSQL e MySQL, com modelagem relacional, índices, migrations versionadas e tuning de query.\nTambém trabalha com NoSQL (MongoDB) e com pgvector para busca vetorial."
  },
  {
    "source": "02-stack.md",
    "title": "Stack técnica",
    "section": "DevOps e infraestrutura",
    "content": "Stack técnica — DevOps e infraestrutura\n## DevOps e infraestrutura\nDocker no dia a dia, orquestração em Kubernetes, pipelines de CI/CD e ambientes iguais do\ndesenvolvimento até a produção."
  },
  {
    "source": "02-stack.md",
    "title": "Stack técnica",
    "section": "Integrações externas",
    "content": "Stack técnica — Integrações externas\n## Integrações externas\nÉ a parte que ele mais gosta. Já integrou sistemas com gateways de pagamento, APIs de mensageria,\nERPs e serviços de terceiros, cuidando de autenticação OAuth, tokens, retry, idempotência e\nwebhooks que não podem cair."
  },
  {
    "source": "02-stack.md",
    "title": "Stack técnica",
    "section": "Qualidade",
    "content": "Stack técnica — Qualidade\n## Qualidade\nGit e Git Flow, testes end-to-end com Cypress, code review como rotina."
  },
  {
    "source": "03-ia.md",
    "title": "Inteligência artificial",
    "section": "Inteligência artificial",
    "content": "# Inteligência artificial"
  },
  {
    "source": "03-ia.md",
    "title": "Inteligência artificial",
    "section": "Assistente pessoal via WhatsApp (projeto pessoal, em produção)",
    "content": "Inteligência artificial — Assistente pessoal via WhatsApp (projeto pessoal, em produção)\n## Assistente pessoal via WhatsApp (projeto pessoal, em produção)\n\nNathan construiu do zero uma assistente de IA para o dia a dia, totalmente funcional, que conversa\ncom ele pelo WhatsApp. Ela entende linguagem natural, mantém contexto da conversa, aciona\nferramentas próprias e responde em segundos.\n\nDetalhes técnicos:\n- Orquestração de agente com LangChain e LangGraph — a assistente decide sozinha qual ferramenta usar.\n- Memória de longo prazo com embeddings e busca vetorial (RAG com pgvector).\n- Integração com a API do WhatsApp via webhooks, com fila, retry e idempotência de mensagem.\n- Ferramentas customizadas: agenda, lembretes, consultas e automações do dia a dia.\n- Deploy containerizado em Docker, rodando 24 horas por dia."
  },
  {
    "source": "03-ia.md",
    "title": "Inteligência artificial",
    "section": "IA no trabalho (Pedbot)",
    "content": "Inteligência artificial — IA no trabalho (Pedbot)\n## IA no trabalho (Pedbot)\n\nNa Pedbot, onde está desde 2022, ele atua no desenvolvimento de uma assistente de IA em produção:\nplataforma de suporte com busca semântica, agentes com ferramentas e integração com sistemas\ninternos. O restante do trabalho por lá é plataforma web multi-tenant em Laravel, Vue e\nPostgreSQL, com integrações externas e ambiente em Docker e Kubernetes."
  },
  {
    "source": "03-ia.md",
    "title": "Inteligência artificial",
    "section": "Evals e qualidade de modelo",
    "content": "Inteligência artificial — Evals e qualidade de modelo\n## Evals e qualidade de modelo\n\nMantém um framework de testes de regressão comportamental: toda mudança de prompt ou de modelo\npassa por avaliação automatizada antes de subir para produção."
  },
  {
    "source": "03-ia.md",
    "title": "Inteligência artificial",
    "section": "MCP e observabilidade",
    "content": "Inteligência artificial — MCP e observabilidade\n## MCP e observabilidade\n\nUsa servidores MCP (Model Context Protocol) para conectar o agente a ferramentas externas, com\nmétricas e monitoramento que mostram exatamente o que o modelo fez em cada interação."
  },
  {
    "source": "04-portfolio.md",
    "title": "Este portfólio",
    "section": "Este portfólio",
    "content": "# Este portfólio\n\nO site nbmiranda.github.io é um projeto próprio, todo open source, dividido em três partes:\n\n1. **Front-end**: React com TypeScript e Vite, build estático publicado no GitHub Pages por GitHub\n   Actions. Fundo de partículas, jogos e animações em Canvas 2D, sem biblioteca gráfica externa.\n2. **portfolio-api**: API em Laravel 13 com PostgreSQL, servindo perfil, projetos do GitHub,\n   formulário de contato, contador de visitas e a Q-table coletiva do jogo da velha. Testes em Pest,\n   deploy em container Docker.\n3. **portfolio-ai**: serviço em NestJS que responde perguntas sobre o Nathan usando RAG — busca\n   vetorial com pgvector e resposta em streaming por um LLM."
  },
  {
    "source": "04-portfolio.md",
    "title": "Este portfólio",
    "section": "Arcade com IA que aprende",
    "content": "Este portfólio — Arcade com IA que aprende\n## Arcade com IA que aprende\n\nO portfólio tem uma seção de jogos onde a IA roda inteiramente no navegador do visitante:\n\n- **Teste de reflexo**: Canvas 2D com física de partículas e detecção de colisão.\n- **Pedra, papel e tesoura**: uma cadeia de Markov de ordem 2 aprende os padrões de jogada do\n  visitante e joga a contra-jogada da previsão. Depois de algumas rodadas a taxa de vitória da IA\n  passa dos 33% do acaso.\n- **Jogo da velha com Q-learning coletivo**: o agente treina no navegador e sincroniza a Q-table com\n  a API em Laravel, então fica mais forte a cada visitante que joga.\n- **Snake por neuroevolução**: uma rede neural escrita à mão evolui por algoritmo genético, geração\n  após geração, com a rede desenhada na tela."
  }
]
