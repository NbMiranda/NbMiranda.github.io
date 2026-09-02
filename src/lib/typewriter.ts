const CHAR_MS = 18
const COMMA_MS = 90
const PERIOD_MS = 190
const BREAK_MS = 260

const pauseAfter = (char: string) => {
  if (char === '\n') return BREAK_MS
  if ('.!?'.includes(char)) return PERIOD_MS
  if (',;:'.includes(char)) return COMMA_MS
  return CHAR_MS
}

export class Typewriter {
  private pending = ''
  private shown = ''
  private timer?: number
  private finished = false
  private instant = false

  constructor(
    private readonly onUpdate: (text: string) => void,
    private readonly onDone?: () => void
  ) {
    this.instant = matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  push(chunk: string) {
    if (this.instant) {
      this.shown += chunk
      this.onUpdate(this.shown)
      return
    }

    this.pending += chunk
    this.tick()
  }

  end() {
    this.finished = true
    if (this.instant || !this.pending) this.onDone?.()
  }

  flush() {
    window.clearTimeout(this.timer)
    this.shown += this.pending
    this.pending = ''
    this.onUpdate(this.shown)
    this.onDone?.()
  }

  stop() {
    window.clearTimeout(this.timer)
  }

  private tick = () => {
    if (this.timer !== undefined) return

    const step = () => {
      this.timer = undefined
      if (!this.pending.length) {
        if (this.finished) this.onDone?.()
        return
      }

      const char = this.pending[0]
      this.pending = this.pending.slice(1)
      this.shown += char
      this.onUpdate(this.shown)

      this.timer = window.setTimeout(step, pauseAfter(char))
    }

    this.timer = window.setTimeout(step, CHAR_MS)
  }
}
