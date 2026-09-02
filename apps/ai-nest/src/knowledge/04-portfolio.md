# Este portfólio

O site nbmiranda.github.io é um projeto próprio, todo open source, dividido em três partes:

1. **Front-end**: React com TypeScript e Vite, build estático publicado no GitHub Pages por GitHub
   Actions. Fundo de partículas, jogos e animações em Canvas 2D, sem biblioteca gráfica externa.
2. **portfolio-api**: API em Laravel 13 com PostgreSQL, servindo perfil, projetos do GitHub,
   formulário de contato, contador de visitas e a Q-table coletiva do jogo da velha. Testes em Pest,
   deploy em container Docker.
3. **portfolio-ai**: serviço em NestJS que responde perguntas sobre o Nathan usando RAG — busca
   vetorial com pgvector e resposta em streaming por um LLM.

## Arcade com IA que aprende

O portfólio tem uma seção de jogos onde a IA roda inteiramente no navegador do visitante:

- **Teste de reflexo**: Canvas 2D com física de partículas e detecção de colisão.
- **Pedra, papel e tesoura**: uma cadeia de Markov de ordem 2 aprende os padrões de jogada do
  visitante e joga a contra-jogada da previsão. Depois de algumas rodadas a taxa de vitória da IA
  passa dos 33% do acaso.
- **Jogo da velha com Q-learning coletivo**: o agente treina no navegador e sincroniza a Q-table com
  a API em Laravel, então fica mais forte a cada visitante que joga.
- **Snake por neuroevolução**: uma rede neural escrita à mão evolui por algoritmo genético, geração
  após geração, com a rede desenhada na tela.
