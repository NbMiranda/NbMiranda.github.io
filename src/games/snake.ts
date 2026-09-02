import { forward, Genome } from './neuroevolution'

export const GRID = 14

export type Point = { x: number; y: number }
export type Dir = 0 | 1 | 2 | 3

const DELTAS: Point[] = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 }
]

export type SnakeState = {
  body: Point[]
  dir: Dir
  food: Point
  alive: boolean
  score: number
  steps: number
  starve: number
}

const randCell = (): Point => ({
  x: Math.floor(Math.random() * GRID),
  y: Math.floor(Math.random() * GRID)
})

export function newSnake(): SnakeState {
  const start = { x: Math.floor(GRID / 2), y: Math.floor(GRID / 2) }
  return {
    body: [start, { x: start.x, y: start.y + 1 }],
    dir: 0,
    food: randCell(),
    alive: true,
    score: 0,
    steps: 0,
    starve: 0
  }
}

const hits = (s: SnakeState, p: Point) =>
  p.x < 0 || p.y < 0 || p.x >= GRID || p.y >= GRID || s.body.some((b) => b.x === p.x && b.y === p.y)

export function sense(s: SnakeState): number[] {
  const head = s.body[0]
  const ahead = s.dir
  const left = ((s.dir + 3) % 4) as Dir
  const right = ((s.dir + 1) % 4) as Dir

  const danger = (d: Dir) => {
    const delta = DELTAS[d]
    return hits(s, { x: head.x + delta.x, y: head.y + delta.y }) ? 1 : 0
  }

  const fx = s.food.x - head.x
  const fy = s.food.y - head.y
  const f = DELTAS[ahead]
  const r = DELTAS[right]

  return [
    danger(ahead),
    danger(left),
    danger(right),
    (fx * f.x + fy * f.y) / GRID,
    (fx * r.x + fy * r.y) / GRID,
    Math.hypot(fx, fy) / GRID,
    s.body.length / (GRID * GRID),
    s.starve / 120
  ]
}

export function step(s: SnakeState, genome: Genome): boolean {
  if (!s.alive) return false

  const action = forward(genome, sense(s))
  if (action === 1) s.dir = ((s.dir + 3) % 4) as Dir
  if (action === 2) s.dir = ((s.dir + 1) % 4) as Dir

  const delta = DELTAS[s.dir]
  const head = { x: s.body[0].x + delta.x, y: s.body[0].y + delta.y }

  if (hits(s, head)) {
    s.alive = false
    return false
  }

  s.body.unshift(head)
  s.steps++
  s.starve++

  if (head.x === s.food.x && head.y === s.food.y) {
    s.score++
    s.starve = 0
    do {
      s.food = randCell()
    } while (s.body.some((b) => b.x === s.food.x && b.y === s.food.y))
  } else {
    s.body.pop()
  }

  if (s.starve > 120) s.alive = false

  return s.alive
}

export const fitness = (s: SnakeState) => s.score * 250 + s.steps * 0.05
