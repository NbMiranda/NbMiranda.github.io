import { useEffect, useRef } from 'react'

type Node3 = { x: number; y: number; z: number; layer: number; fire: number }
type Edge = { a: number; b: number }
type Pulse = { edge: number; t: number; speed: number }

const LAYERS = [7, 12, 12, 5]
const LAYER_GAP = 340
const SPREAD = 420
const FOV = 1100

export function useNeuralField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const DPR = Math.min(devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0

    const nodes: Node3[] = []
    const layerStart: number[] = []
    const compact = innerWidth < 760

    LAYERS.forEach((count, layer) => {
      layerStart[layer] = nodes.length
      const n = compact ? Math.max(3, Math.round(count * 0.6)) : count

      for (let i = 0; i < n; i++) {
        const angle = (i / n) * Math.PI * 2 + layer * 0.6
        const radius = SPREAD * (0.45 + (i % 3) * 0.28)
        nodes.push({
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius * 0.72,
          z: (layer - (LAYERS.length - 1) / 2) * LAYER_GAP,
          layer,
          fire: 0
        })
      }
    })

    const edges: Edge[] = []
    for (let layer = 0; layer < LAYERS.length - 1; layer++) {
      const from = layerStart[layer]
      const to = layerStart[layer + 1]
      const end = layer + 2 < LAYERS.length ? layerStart[layer + 2] : nodes.length

      for (let a = from; a < to; a++) {
        const targets = [...Array(end - to).keys()]
          .map((k) => ({ b: to + k, d: Math.hypot(nodes[a].x - nodes[to + k].x, nodes[a].y - nodes[to + k].y) }))
          .sort((p, q) => p.d - q.d)
          .slice(0, 3)

        for (const t of targets) edges.push({ a, b: t.b })
      }
    }

    const pulses: Pulse[] = []
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const resize = () => {
      w = cv.width = innerWidth * DPR
      h = cv.height = innerHeight * DPR
      cv.style.width = innerWidth + 'px'
      cv.style.height = innerHeight + 'px'
    }
    const onMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / innerHeight - 0.5) * 2
    }

    addEventListener('resize', resize)
    addEventListener('mousemove', onMove)
    resize()

    let ry = 0
    let last = performance.now()

    const project = (n: Node3, ry: number, rx: number) => {
      const cosY = Math.cos(ry)
      const sinY = Math.sin(ry)
      const x1 = n.x * cosY + n.z * sinY
      const z1 = -n.x * sinY + n.z * cosY

      const cosX = Math.cos(rx)
      const sinX = Math.sin(rx)
      const y2 = n.y * cosX - z1 * sinX
      const z2 = n.y * sinX + z1 * cosX

      const scale = FOV / (FOV + z2 + LAYER_GAP * 2)
      return {
        x: w * 0.66 + x1 * scale * DPR,
        y: h * 0.48 + y2 * scale * DPR,
        scale,
        depth: z2
      }
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      if (!reduced) ry += dt * 0.12
      mouse.x += (mouse.tx - mouse.x) * 0.045
      mouse.y += (mouse.ty - mouse.y) * 0.045

      const rx = -mouse.y * 0.28
      const angleY = ry + mouse.x * 0.4

      ctx.clearRect(0, 0, w, h)

      const p = nodes.map((n) => project(n, angleY, rx))

      const order = edges
        .map((e, i) => ({ i, depth: (p[e.a].depth + p[e.b].depth) / 2 }))
        .sort((a, b) => b.depth - a.depth)

      for (const { i } of order) {
        const e = edges[i]
        const pa = p[e.a]
        const pb = p[e.b]
        const alpha = Math.max(0, Math.min(0.5, ((pa.scale + pb.scale) / 2 - 0.42) * 1.5))
        if (alpha <= 0.01) continue

        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.strokeStyle = `rgba(255,43,43,${alpha * 0.42})`
        ctx.lineWidth = DPR * 0.7
        ctx.stroke()
      }

      if (!reduced && pulses.length < 42 && Math.random() < 0.6) {
        pulses.push({ edge: Math.floor(Math.random() * edges.length), t: 0, speed: 0.5 + Math.random() * 0.7 })
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i]
        pulse.t += dt * pulse.speed
        if (pulse.t >= 1) {
          nodes[edges[pulse.edge].b].fire = 1
          pulses.splice(i, 1)
          continue
        }

        const e = edges[pulse.edge]
        const pa = p[e.a]
        const pb = p[e.b]
        const x = pa.x + (pb.x - pa.x) * pulse.t
        const y = pa.y + (pb.y - pa.y) * pulse.t
        const scale = pa.scale + (pb.scale - pa.scale) * pulse.t
        const glow = Math.sin(pulse.t * Math.PI)

        ctx.beginPath()
        ctx.arc(x, y, 2.1 * scale * DPR, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,120,90,${0.85 * glow})`
        ctx.shadowBlur = 14 * scale * DPR
        ctx.shadowColor = 'rgba(255,43,43,.9)'
        ctx.fill()
        ctx.shadowBlur = 0
      }

      const nodeOrder = nodes.map((_, i) => i).sort((a, b) => p[b].depth - p[a].depth)
      for (const i of nodeOrder) {
        const n = nodes[i]
        const q = p[i]
        n.fire = Math.max(0, n.fire - dt * 1.6)

        const base = Math.max(0, (q.scale - 0.42) * 2.1)
        if (base <= 0.02) continue

        const r = (1.6 + n.fire * 3.2) * q.scale * DPR
        ctx.beginPath()
        ctx.arc(q.x, q.y, r, 0, Math.PI * 2)
        if (n.fire > 0.05) {
          ctx.shadowBlur = 18 * q.scale * DPR
          ctx.shadowColor = 'rgba(255,43,43,.8)'
          ctx.fillStyle = `rgba(255,110,85,${0.45 + n.fire * 0.55})`
        } else {
          ctx.fillStyle = `rgba(225,225,238,${base * 0.5})`
        }
        ctx.fill()
        ctx.shadowBlur = 0
      }

      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
      removeEventListener('mousemove', onMove)
    }
  }, [])

  return ref
}
