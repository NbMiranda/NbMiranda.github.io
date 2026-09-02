export type Cell = 'x' | 'o' | '.'
export type Board = Cell[]
export type QTable = Record<string, number[]>

export const EMPTY: Board = Array(9).fill('.') as Board
export const key = (b: Board) => b.join('')

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
]

export function winner(b: Board): Cell | null {
  for (const [a, c, d] of LINES) {
    if (b[a] !== '.' && b[a] === b[c] && b[c] === b[d]) return b[a]
  }
  return null
}

export const isFull = (b: Board) => b.every((c) => c !== '.')
export const legalMoves = (b: Board) => b.flatMap((c, i) => (c === '.' ? [i] : []))

export const ALPHA = 0.35
export const GAMMA = 0.95

export const newRow = () => Array(9).fill(0)

export function chooseMove(q: QTable, b: Board, epsilon: number): number {
  const moves = legalMoves(b)
  if (moves.length === 0) return -1
  if (Math.random() < epsilon) return moves[Math.floor(Math.random() * moves.length)]

  const row = q[key(b)]
  if (!row) return moves[Math.floor(Math.random() * moves.length)]

  let best = moves[0]
  for (const m of moves) if (row[m] > row[best]) best = m
  return best
}

export type Step = { state: string; action: number }

export function learnEpisode(q: QTable, steps: Step[], reward: number): Set<string> {
  const touched = new Set<string>()
  let target = reward

  for (let i = steps.length - 1; i >= 0; i--) {
    const { state, action } = steps[i]
    const row = q[state] ? [...q[state]] : newRow()
    row[action] = row[action] + ALPHA * (target - row[action])
    row[action] = Math.max(-1, Math.min(1, row[action]))
    q[state] = row
    touched.add(state)
    target = GAMMA * Math.max(...row)
  }

  return touched
}

export function selfPlay(q: QTable, epsilon = 0.3): Set<string> {
  const board = [...EMPTY]
  const steps: Record<'x' | 'o', Step[]> = { x: [], o: [] }
  let turn: 'x' | 'o' = 'x'

  while (true) {
    const move = chooseMove(q, board, epsilon)
    if (move < 0) break

    steps[turn].push({ state: key(board), action: move })
    board[move] = turn

    const w = winner(board)
    if (w || isFull(board)) {
      const touched = new Set<string>()
      const add = (s: Set<string>) => s.forEach((v) => touched.add(v))
      add(learnEpisode(q, steps.x, w === 'x' ? 1 : w === 'o' ? -1 : 0.2))
      add(learnEpisode(q, steps.o, w === 'o' ? 1 : w === 'x' ? -1 : 0.2))
      return touched
    }

    turn = turn === 'x' ? 'o' : 'x'
  }

  return new Set()
}

const STORE_KEY = 'nm_ttt_q_v1'

export function loadLocal(): QTable {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    return raw ? (JSON.parse(raw) as QTable) : {}
  } catch {
    return {}
  }
}

export function saveLocal(q: QTable) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(q))
  } catch {
  }
}

export function clearLocal() {
  try {
    localStorage.removeItem(STORE_KEY)
  } catch {
  }
}

export function mergeRemote(local: QTable, remote: { state: string; q: number[] }[]): QTable {
  const merged: QTable = { ...local }
  for (const row of remote) {
    const mine = merged[row.state]
    merged[row.state] = mine ? mine.map((v, i) => (v + row.q[i]) / 2) : row.q
  }
  return merged
}
