export const INPUTS = 8
export const HIDDEN = 12
export const OUTPUTS = 3

export type Genome = { w1: number[]; b1: number[]; w2: number[]; b2: number[] }

const gauss = () => {
  const u = 1 - Math.random()
  const v = Math.random()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

const randArray = (n: number) => Array.from({ length: n }, () => gauss() * 0.7)

export const randomGenome = (): Genome => ({
  w1: randArray(INPUTS * HIDDEN),
  b1: randArray(HIDDEN),
  w2: randArray(HIDDEN * OUTPUTS),
  b2: randArray(OUTPUTS)
})

export function forward(g: Genome, input: number[]): number {
  const hidden = new Array<number>(HIDDEN)
  for (let h = 0; h < HIDDEN; h++) {
    let sum = g.b1[h]
    for (let i = 0; i < INPUTS; i++) sum += input[i] * g.w1[h * INPUTS + i]
    hidden[h] = Math.tanh(sum)
  }

  let best = 0
  let bestValue = -Infinity
  for (let o = 0; o < OUTPUTS; o++) {
    let sum = g.b2[o]
    for (let h = 0; h < HIDDEN; h++) sum += hidden[h] * g.w2[o * HIDDEN + h]
    if (sum > bestValue) {
      bestValue = sum
      best = o
    }
  }
  return best
}

const mutateArray = (arr: number[], rate: number, scale: number) =>
  arr.map((v) => (Math.random() < rate ? v + gauss() * scale : v))

export function mutate(g: Genome, rate = 0.12, scale = 0.4): Genome {
  return {
    w1: mutateArray(g.w1, rate, scale),
    b1: mutateArray(g.b1, rate, scale),
    w2: mutateArray(g.w2, rate, scale),
    b2: mutateArray(g.b2, rate, scale)
  }
}

const crossArray = (a: number[], b: number[]) => a.map((v, i) => (Math.random() < 0.5 ? v : b[i]))

export function crossover(a: Genome, b: Genome): Genome {
  return {
    w1: crossArray(a.w1, b.w1),
    b1: crossArray(a.b1, b.b1),
    w2: crossArray(a.w2, b.w2),
    b2: crossArray(a.b2, b.b2)
  }
}

const CHAMPION_KEY = 'nm_snake_champion_v1'

export function saveChampion(g: Genome, generation: number, fitness: number) {
  try {
    localStorage.setItem(CHAMPION_KEY, JSON.stringify({ g, generation, fitness }))
  } catch {
  }
}

export function loadChampion(): { g: Genome; generation: number; fitness: number } | null {
  try {
    const raw = localStorage.getItem(CHAMPION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
