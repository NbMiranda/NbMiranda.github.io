export const MOVES = ['pedra', 'papel', 'tesoura'] as const
export type Move = (typeof MOVES)[number]

export const BEATS: Record<Move, Move> = { pedra: 'tesoura', papel: 'pedra', tesoura: 'papel' }
export const COUNTER: Record<Move, Move> = { pedra: 'papel', papel: 'tesoura', tesoura: 'pedra' }

export type Counts = Record<Move, number>
export type Model = Record<string, Counts>

export const ORDER = 2
const STORE_KEY = 'nm_rps_model_v1'

export const emptyCounts = (): Counts => ({ pedra: 0, papel: 0, tesoura: 0 })

export const keyOf = (history: Move[]) => history.slice(-ORDER).join('>')

export function loadModel(): Model {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    return raw ? (JSON.parse(raw) as Model) : {}
  } catch {
    return {}
  }
}

export function saveModel(model: Model) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(model))
  } catch {
  }
}

export function resetModel() {
  try {
    localStorage.removeItem(STORE_KEY)
  } catch {
  }
}

export function learn(model: Model, history: Move[], next: Move): Model {
  if (history.length < ORDER) return model
  const k = keyOf(history)
  const counts = model[k] ?? emptyCounts()
  return { ...model, [k]: { ...counts, [next]: counts[next] + 1 } }
}

export type Prediction = { move: Move | null; confidence: number; total: number; counts: Counts }

export function predict(model: Model, history: Move[]): Prediction {
  const counts = history.length >= ORDER ? model[keyOf(history)] : undefined
  if (!counts) return { move: null, confidence: 0, total: 0, counts: emptyCounts() }
  const total = counts.pedra + counts.papel + counts.tesoura
  if (total === 0) return { move: null, confidence: 0, total: 0, counts }
  const move = MOVES.reduce((a, b) => (counts[b] > counts[a] ? b : a))
  return { move, confidence: counts[move] / total, total, counts }
}

const randomMove = () => MOVES[Math.floor(Math.random() * MOVES.length)]

export function aiMove(model: Model, history: Move[]): { move: Move; prediction: Prediction } {
  const prediction = predict(model, history)
  return {
    move: prediction.move ? COUNTER[prediction.move] : randomMove(),
    prediction
  }
}

export type Result = 'ia' | 'voce' | 'empate'

export function judge(human: Move, ai: Move): Result {
  if (human === ai) return 'empate'
  return BEATS[ai] === human ? 'ia' : 'voce'
}
