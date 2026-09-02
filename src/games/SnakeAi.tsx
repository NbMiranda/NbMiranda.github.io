import { useEffect, useRef, useState } from 'react'
import { RichText } from '../components/RichText'
import { useT } from '../i18n'
import {
  crossover, Genome, loadChampion, mutate, randomGenome, saveChampion
} from './neuroevolution'
import { fitness, GRID, newSnake, SnakeState, step } from './snake'

const POP = 50
const ELITE = 6
const STEPS_PER_FRAME = 4

type Individual = { genome: Genome; snake: SnakeState }

const spawn = (genome: Genome): Individual => ({ genome, snake: newSnake() })

export function SnakeAi() {
  const copy = useT().arcade.snake
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gen, setGen] = useState(0)
  const [best, setBest] = useState(0)
  const [alive, setAlive] = useState(POP)
  const [record, setRecord] = useState(() => loadChampion()?.fitness ?? 0)
  const [speed, setSpeed] = useState(STEPS_PER_FRAME)
  const [showAll, setShowAll] = useState(false)
  const [food, setFood] = useState(0)
  const speedRef = useRef(speed)
  const showAllRef = useRef(showAll)
  speedRef.current = speed
  showAllRef.current = showAll

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const champion = loadChampion()
    let population: Individual[] = Array.from({ length: POP }, (_, i) =>
      spawn(i === 0 && champion ? champion.g : randomGenome())
    )
    let generation = champion?.generation ?? 0
    let raf = 0

    const DPR = Math.min(devicePixelRatio || 1, 2)
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const size = Math.min(rect.width, rect.height)
      canvas.width = size * DPR
      canvas.height = size * DPR
    }
    addEventListener('resize', resize)
    resize()

    const nextGeneration = () => {
      const ranked = [...population].sort((a, b) => fitness(b.snake) - fitness(a.snake))
      const top = ranked[0]
      const topFitness = fitness(top.snake)

      generation++
      setGen(generation)
      setBest(Math.round(topFitness))
      setRecord((r) => {
        if (topFitness > r) {
          saveChampion(top.genome, generation, topFitness)
          return Math.round(topFitness)
        }
        return r
      })

      const elite = ranked.slice(0, ELITE).map((i) => i.genome)
      population = [
        ...elite.map(spawn),
        ...Array.from({ length: POP - ELITE }, () => {
          const a = elite[Math.floor(Math.random() * elite.length)]
          const b = elite[Math.floor(Math.random() * elite.length)]
          return spawn(mutate(crossover(a, b)))
        })
      ]
    }

    const draw = () => {
      const size = canvas.width
      const cell = size / GRID
      ctx.clearRect(0, 0, size, size)

      ctx.strokeStyle = 'rgba(255,255,255,.04)'
      for (let i = 0; i <= GRID; i++) {
        ctx.beginPath()
        ctx.moveTo(i * cell, 0)
        ctx.lineTo(i * cell, size)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(0, i * cell)
        ctx.lineTo(size, i * cell)
        ctx.stroke()
      }

      const ranked = [...population].filter((i) => i.snake.alive)
      const leader = ranked.sort((a, b) => fitness(b.snake) - fitness(a.snake))[0]

      if (showAllRef.current) {
        for (const ind of population) {
          if (!ind.snake.alive || ind === leader) continue
          ctx.fillStyle = 'rgba(255,255,255,.12)'
          for (const p of ind.snake.body) ctx.fillRect(p.x * cell + 2, p.y * cell + 2, cell - 4, cell - 4)
        }
      }

      if (!leader) return

      const fx = leader.snake.food.x * cell + cell / 2
      const fy = leader.snake.food.y * cell + cell / 2
      ctx.save()
      ctx.shadowBlur = cell
      ctx.shadowColor = 'rgba(255,176,32,.9)'
      ctx.fillStyle = '#ffb020'
      ctx.beginPath()
      ctx.moveTo(fx, fy - cell * 0.3)
      ctx.lineTo(fx + cell * 0.3, fy)
      ctx.lineTo(fx, fy + cell * 0.3)
      ctx.lineTo(fx - cell * 0.3, fy)
      ctx.closePath()
      ctx.fill()
      ctx.restore()

      leader.snake.body.forEach((p, i) => {
        ctx.fillStyle = i === 0 ? '#ff4040' : `rgba(255,43,43,${Math.max(0.25, 0.9 - i * 0.03)})`
        ctx.fillRect(p.x * cell + 1, p.y * cell + 1, cell - 2, cell - 2)
      })

      const head = leader.snake.body[0]
      ctx.fillStyle = '#fff'
      const eye = Math.max(2, cell * 0.13)
      ctx.fillRect(head.x * cell + cell * 0.28, head.y * cell + cell * 0.3, eye, eye)
      ctx.fillRect(head.x * cell + cell * 0.62, head.y * cell + cell * 0.3, eye, eye)
    }

    const loop = () => {
      for (let i = 0; i < speedRef.current; i++) {
        let living = 0
        for (const ind of population) {
          if (ind.snake.alive) {
            step(ind.snake, ind.genome)
            if (ind.snake.alive) living++
          }
        }
        if (living === 0) {
          nextGeneration()
          break
        }
      }

      const living = population.filter((i) => i.snake.alive)
      setAlive(living.length)
      setFood(living.length ? Math.max(...living.map((i) => i.snake.score)) : 0)
      draw()
      raf = requestAnimationFrame(loop)
    }

    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="game-wrap">
      <div className="hud">
        <div className="hud-item"><span>{copy.hud.gen}</span><b>{gen}</b></div>
        <div className="hud-item"><span>{copy.hud.alive}</span><b>{alive}</b></div>
        <div className="hud-item"><span>{copy.hud.food}</span><b>{food}</b></div>
        <div className="hud-item"><span>{copy.hud.best}</span><b>{best}</b></div>
        <div className="hud-item"><span>{copy.hud.record}</span><b>{record}</b></div>
      </div>

      <div className="snake">
        <div className="snake-arena">
          <canvas ref={canvasRef} />
        </div>
        <div className="snake-side">
          <div className="snake-watch">{copy.watch}</div>

          <ul className="snake-legend">
            <li><i className="lg-snake" /> {copy.legendSnake}</li>
            <li><i className="lg-food" /> {copy.legendFood}</li>
            <li><i className="lg-ghost" /> {copy.legendGhost(POP - 1)}</li>
          </ul>

          <h4>{copy.howTitle}</h4>
          <p className="rps-ctx">{copy.how(POP, ELITE)}</p>
          <RichText className="rps-ctx" text={copy.watchHud} />
          <label className="snake-toggle">
            <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} />
            {copy.showAll}
          </label>

          <label className="snake-speed">
            {copy.speed}
            <input
              type="range"
              min={1}
              max={40}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />
            <b>{speed}x</b>
          </label>
        </div>
      </div>

      <RichText className="game-note" text={copy.note} />
    </div>
  )
}
