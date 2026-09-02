export const WPP = '5514997560495'
export const wppLink = (text: string) => `https://wa.me/${WPP}?text=${encodeURIComponent(text)}`
export const WPP_DEFAULT = wppLink('Olá Nathan! Vi seu portfólio e quero conversar.')

export const profile = {
  name: 'Nathan Barros Miranda',
  company: 'Pedbot',
  github: '@NbMiranda',
  githubUrl: 'https://github.com/NbMiranda',
  linkedin: 'https://www.linkedin.com/in/nathan-barros-miranda-52b7b5176/',
  phoneLabel: '(14) 99756-0495'
}

export const navLinks = [
  { href: '#sobre', key: 'sobre' },
  { href: '#skills', key: 'stack' },
  { href: '#ia', key: 'ia' },
  { href: '#arcade', key: 'arcade' },
  { href: '#arquitetura', key: 'arquitetura' },
  { href: '#contato', key: 'contato' }
] as const

export const heroStats = [6, 4, 20, 15]

export const skillLevels: number[][] = [
  [92, 82, 78],
  [90, 80, 93],
  [88, 85, 70],
  [88, 68, 90],
  [91, 84, 80],
  [86, 82, 79],
  [93, 76, 86]
]

export const skillIcons = ['</>', '▲', '⛁', '⎈', '⇄', '✳', '✓']
export const iaIcons = ['◆', '⟲', '⇢', '★']

export const marquee =
  'LARAVEL ★ VUE.JS ★ NODE.JS ★ PYTHON ★ LANGCHAIN ★ LANGGRAPH ★ RAG ★ POSTGRESQL ★ DOCKER ★ KUBERNETES ★ GIT ★ REACT ★ CI/CD ★ pgvector ★ APIs REST ★'
