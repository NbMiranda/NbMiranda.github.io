import { useEffect, useRef } from 'react'
import { useT } from '../i18n'
import { RichText } from '../components/RichText'

type Target = { x: number; y: number; r: number; gold: boolean; life: number; max: number; born: number }
type Part = { x: number; y: number; vx: number; vy: number; life: number; color: string; r: number }
type Float = { x: number; y: number; txt: string; life: number; gold: boolean }

const BEST_KEY = 'nm_reflex_best'

export function ReflexGame() {
  const t = useT()
  const copy = t.arcade.reflex
  const copyRef = useRef(copy)
  copyRef.current = copy

  const cvRef = useRef<HTMLCanvasElement>(null)
  const arenaRef = useRef<HTMLDivElement>(null)
  const ovRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const scoreRef = useRef<HTMLElement>(null)
  const timeRef = useRef<HTMLElement>(null)
  const comboRef = useRef<HTMLElement>(null)
  const accRef = useRef<HTMLElement>(null)
  const bestRef = useRef<HTMLElement>(null)
  const startRef = useRef<() => void>(() => {})

  useEffect(() => {
    const cv = cvRef.current
    const arena = arenaRef.current
    const ov = ovRef.current
    if (!cv || !arena || !ov) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const DPR = Math.min(devicePixelRatio || 1, 2)
    let W = 0
    let H = 0
    let raf = 0

    const resize = () => {
      const r = arena.getBoundingClientRect()
      W = cv.width = r.width * DPR
      H = cv.height = r.height * DPR
    }
    addEventListener('resize', resize)
    resize()

    const S = {
      running: false,
      score: 0,
      time: 30,
      combo: 1,
      hits: 0,
      shots: 0,
      targets: [] as Target[],
      parts: [] as Part[],
      floats: [] as Float[],
      last: 0,
      spawnT: 0,
      timeAcc: 0
    }

    const best = () => Number(localStorage.getItem(BEST_KEY) || 0)
    const set = (ref: typeof scoreRef, v: string | number) => {
      if (ref.current) ref.current.textContent = String(v)
    }
    set(bestRef, best())

    const bump = (node: HTMLElement | null) => {
      if (!node) return
      node.classList.remove('bump')
      void node.offsetWidth
      node.classList.add('bump')
    }

    const spawn = () => {
      const gold = Math.random() < 0.12
      const base = Math.min(W, H) * (gold ? 0.045 : 0.062)
      const r = base * (0.75 + Math.random() * 0.5)
      S.targets.push({
        x: r + Math.random() * (W - r * 2),
        y: r + Math.random() * (H - r * 2),
        r,
        gold,
        life: gold ? 1.15 : 1.75,
        max: gold ? 1.15 : 1.75,
        born: performance.now()
      })
    }

    const burst = (x: number, y: number, color: string, n: number) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2
        const sp = (Math.random() * 4 + 1.5) * DPR
        S.parts.push({
          x, y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          color,
          r: (Math.random() * 2.4 + 1) * DPR
        })
      }
    }

    const end = () => {
      S.running = false
      const b = best()
      const rec = S.score > b
      if (rec) {
        localStorage.setItem(BEST_KEY, String(S.score))
        set(bestRef, S.score)
      }
      const c = copyRef.current
      if (titleRef.current) titleRef.current.textContent = rec ? c.record : c.over
      const acc = S.shots ? Math.round((S.hits / S.shots) * 100) : 100
      if (textRef.current) {
        textRef.current.textContent =
          c.result(S.score, S.hits, acc) + ' ' + (rec ? c.recordHint : c.currentRecord(best()))
      }
      if (btnRef.current) btnRef.current.textContent = c.again
      ov.classList.remove('hidden')
    }

    const render = () => {
      ctx.clearRect(0, 0, W, H)
      ctx.strokeStyle = 'rgba(255,255,255,.03)'
      ctx.lineWidth = 1
      const g = 40 * DPR
      for (let x = 0; x < W; x += g) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, H)
        ctx.stroke()
      }
      for (let y = 0; y < H; y += g) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(W, y)
        ctx.stroke()
      }

      for (const t of S.targets) {
        const k = t.life / t.max
        const grow = Math.min(1, (performance.now() - t.born) / 140)
        const r = t.r * grow * (0.55 + k * 0.45)
        const c = t.gold ? '255,176,32' : '255,43,43'
        ctx.save()
        ctx.shadowBlur = 26 * DPR
        ctx.shadowColor = `rgba(${c},.9)`
        ctx.beginPath()
        ctx.arc(t.x, t.y, r, 0, Math.PI * 2)
        const grad = ctx.createRadialGradient(t.x, t.y, r * 0.1, t.x, t.y, r)
        grad.addColorStop(0, `rgba(${c},.95)`)
        grad.addColorStop(1, `rgba(${c},.15)`)
        ctx.fillStyle = grad
        ctx.fill()
        ctx.restore()
        ctx.beginPath()
        ctx.arc(t.x, t.y, r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${c},.95)`
        ctx.lineWidth = 2 * DPR
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(t.x, t.y, r * 1.35, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k)
        ctx.strokeStyle = `rgba(${c},.45)`
        ctx.lineWidth = 2 * DPR
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(t.x, t.y, r * 0.22, 0, Math.PI * 2)
        ctx.fillStyle = '#fff'
        ctx.fill()
      }

      for (const p of S.parts) {
        ctx.globalAlpha = Math.max(0, p.life)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgb(${p.color})`
        ctx.fill()
      }
      ctx.globalAlpha = 1

      ctx.textAlign = 'center'
      ctx.font = `700 ${16 * DPR}px 'JetBrains Mono',monospace`
      for (const f of S.floats) {
        ctx.globalAlpha = Math.max(0, f.life)
        ctx.fillStyle = f.gold ? '#ffb020' : '#fff'
        ctx.fillText(f.txt, f.x, f.y)
      }
      ctx.globalAlpha = 1
    }

    const loop = (now: number) => {
      if (!S.running) return
      const dt = Math.min(0.05, (now - S.last) / 1000)
      S.last = now

      S.timeAcc += dt
      if (S.timeAcc >= 1) {
        S.timeAcc -= 1
        S.time--
        set(timeRef, S.time)
        if (S.time <= 5) bump(timeRef.current)
        if (S.time <= 0) {
          render()
          return end()
        }
      }

      const rate = 0.62 - Math.min(0.38, (30 - S.time) * 0.012)
      S.spawnT += dt
      if (S.spawnT >= rate && S.targets.length < 6) {
        S.spawnT = 0
        spawn()
      }

      for (let i = S.targets.length - 1; i >= 0; i--) {
        S.targets[i].life -= dt
        if (S.targets[i].life <= 0) {
          const t = S.targets.splice(i, 1)[0]
          burst(t.x, t.y, '70,70,75', 6)
          S.combo = 1
          set(comboRef, 'x1')
        }
      }
      for (let i = S.parts.length - 1; i >= 0; i--) {
        const p = S.parts[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.12 * DPR
        p.vx *= 0.98
        p.life -= dt * 1.6
        if (p.life <= 0) S.parts.splice(i, 1)
      }
      for (let i = S.floats.length - 1; i >= 0; i--) {
        const f = S.floats[i]
        f.y -= 40 * dt * DPR
        f.life -= dt * 1.3
        if (f.life <= 0) S.floats.splice(i, 1)
      }

      render()
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      Object.assign(S, {
        running: true, score: 0, time: 30, combo: 1, hits: 0, shots: 0,
        targets: [], parts: [], floats: [], spawnT: 0, timeAcc: 0, last: performance.now()
      })
      set(scoreRef, 0)
      set(timeRef, 30)
      set(comboRef, 'x1')
      set(accRef, '100%')
      ov.classList.add('hidden')
      resize()
      spawn()
      spawn()
      raf = requestAnimationFrame(loop)
    }
    startRef.current = start

    const hit = (e: PointerEvent) => {
      if (!S.running) return
      const r = cv.getBoundingClientRect()
      const px = (e.clientX - r.left) * DPR
      const py = (e.clientY - r.top) * DPR
      S.shots++
      let idx = -1
      for (let i = S.targets.length - 1; i >= 0; i--) {
        const t = S.targets[i]
        if (Math.hypot(px - t.x, py - t.y) <= t.r) {
          idx = i
          break
        }
      }
      if (idx === -1) {
        S.combo = 1
        set(comboRef, 'x1')
        burst(px, py, '90,90,95', 8)
      } else {
        const t = S.targets.splice(idx, 1)[0]
        S.hits++
        const pts = (t.gold ? 50 : 10) * S.combo
        S.score += pts
        S.combo = Math.min(8, S.combo + 1)
        set(scoreRef, S.score)
        bump(scoreRef.current)
        set(comboRef, 'x' + S.combo)
        burst(t.x, t.y, t.gold ? '255,176,32' : '255,43,43', t.gold ? 34 : 20)
        S.floats.push({ x: t.x, y: t.y, txt: '+' + pts, life: 1, gold: t.gold })
        if (t.gold) S.time = Math.min(60, S.time + 2)
      }
      set(accRef, Math.round((S.hits / S.shots) * 100) + '%')
    }
    cv.addEventListener('pointerdown', hit)

    return () => {
      S.running = false
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
      cv.removeEventListener('pointerdown', hit)
    }
  }, [])

  return (
    <div className="game-wrap">
      <div className="hud">
        <div className="hud-item"><span>{copy.hud.score}</span><b ref={scoreRef}>0</b></div>
        <div className="hud-item"><span>{copy.hud.time}</span><b ref={timeRef}>30</b></div>
        <div className="hud-item"><span>{copy.hud.combo}</span><b ref={comboRef}>x1</b></div>
        <div className="hud-item"><span>{copy.hud.acc}</span><b ref={accRef}>100%</b></div>
        <div className="hud-item"><span>{copy.hud.best}</span><b ref={bestRef}>0</b></div>
      </div>
      <div className="arena" ref={arenaRef}>
        <canvas ref={cvRef} />
        <div className="overlay" ref={ovRef}>
          <h3 ref={titleRef}>{copy.ready}</h3>
          <p ref={textRef}>{copy.intro}</p>
          <button className="btn btn-primary" ref={btnRef} onClick={() => startRef.current()} data-magnetic>
            {copy.start}
          </button>
        </div>
      </div>
      <RichText className="game-note" text={copy.note} />
    </div>
  )
}
