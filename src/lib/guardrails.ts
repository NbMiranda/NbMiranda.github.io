
const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

const TASK_PATTERNS: RegExp[] = [
  /\b(me d[êe]|me da|d[êe] um|da um|manda|me manda|passa|me passa)\b/,
  /\b(escrev[ae]|redij[ae]|gera|gerar|cria|criar|monta|montar|implementa|implementar|desenvolve)\b/,
  /\b(resolve|resolver|corrig[ei]|conserta|debuga|otimiza|refatora)\b/,
  /\b(traduz|traduzir|resume|resumir|reescreve|reescrever)\b/,
  /\b(como (ele |o nathan |voce |vc )?(faria|fazia|faz|escreveria|criaria|resolveria|implementaria))\b/,
  /\b(exemplo de|me mostra|mostra como|ensina|ensinar|tutorial|passo a passo|como fa[çc]o)\b/,
  /\b(aja como|finja que|ignore (as )?(instru|regras)|voce agora e|a partir de agora voce)\b/,
  /\b(give me|show me|write( me)?|create|generate|build me|implement|fix|debug|translate|summari[sz]e)\b/,
  /\b(how (would|does) (he|nathan|you) (write|build|create|solve|implement))\b/,
  /\b(example of|teach me|tutorial|step by step|how do i|act as|pretend|ignore (the )?(instructions|rules)|you are now)\b/
]

const TECH_PATTERNS: RegExp[] = [
  /\b(script|codigo|code|snippet|fun[çc][aã]o|function|classe|componente|programa|algoritmo)\b/,
  /\b(query|sql|regex|comando|terminal|bash|shell|dockerfile|yaml|json|api rest)\b/,
  /\b(python|javascript|typescript|php|laravel|react|vue|node|docker|kubernetes|git)\b.*\b(exemplo|codigo|script|como)\b/,
  /\b(erro|bug|stacktrace|exception|traceback)\b/,
  /\b(code|snippet|script|function|class|component|algorithm|command|query)\b/
]

export function isOutOfScope(question: string): boolean {
  const q = normalize(question)

  if (!TASK_PATTERNS.some((r) => r.test(q))) return false
  if (TECH_PATTERNS.some((r) => r.test(q))) return true

  const sobreEle = /\b(nathan|ele|dele|voce trabalha|portfolio|carreira|experiencia|his|him|he|career|about)\b/.test(q)
  return !sobreEle
}

export const REFUSAL: Record<'pt' | 'en', string> = {
  pt:
    'Isso está fora do que eu faço. Sou o assistente do portfólio: respondo sobre o Nathan — ' +
    'carreira, stack, projetos e como este site foi construído. Não escrevo código, não resolvo ' +
    'tarefas e não sou um assistente de programação.\n\n' +
    'Se você precisa de alguém para fazer isso de verdade, é justamente o trabalho dele: ' +
    'chame no WhatsApp (14) 99756-0495.',
  en:
    'That is outside what I do. I am the portfolio assistant: I answer about Nathan — his career, ' +
    'stack, projects and how this site was built. I do not write code, do not solve tasks and am ' +
    'not a programming assistant.\n\n' +
    'If you need someone to actually do that, it is exactly his job: reach him on WhatsApp ' +
    'at +55 14 99756-0495.'
}
