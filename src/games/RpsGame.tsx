import { useMemo, useRef, useState } from 'react'
import { RichText } from '../components/RichText'
import { useT } from '../i18n'
import {
  aiMove, emptyCounts, judge, keyOf, learn, loadModel, MOVES, Model, Move, Prediction,
  resetModel, Result, saveModel
} from './markov'

const EMOJI: Record<Move, string> = { pedra: '✊', papel: '✋', tesoura: '✌' }

type Round = { human: Move; ai: Move; result: Result; predicted: Move | null }

const WINDOW = 40

export function RpsGame() {
  const t = useT()
  const copy = t.arcade.rps
  const [model, setModel] = useState<Model>(() => loadModel())
  const [history, setHistory] = useState<Move[]>([])
  const [rounds, setRounds] = useState<Round[]>([])
  const [last, setLast] = useState<Round | null>(null)
  const modelRef = useRef(model)
  modelRef.current = model

  const score = useMemo(
    () =>
      rounds.reduce(
        (acc, r) => ({ ...acc, [r.result]: acc[r.result] + 1 }),
        { ia: 0, voce: 0, empate: 0 } as Record<Result, number>
      ),
    [rounds]
  )

  const decided = score.ia + score.voce
  const winRate = decided ? Math.round((score.ia / decided) * 100) : 0

  const trend = useMemo(() => {
    const pts: number[] = []
    let ia = 0
    let dec = 0
    rounds.forEach((r) => {
      if (r.result === 'ia') ia++
      if (r.result !== 'empate') dec++
      pts.push(dec ? (ia / dec) * 100 : 50)
    })
    return pts.slice(-WINDOW)
  }, [rounds])

  const nextPrediction: Prediction = useMemo(() => {
    const counts = history.length >= 2 ? model[keyOf(history)] : undefined
    if (!counts) return { move: null, confidence: 0, total: 0, counts: emptyCounts() }
    const total = counts.pedra + counts.papel + counts.tesoura
    if (!total) return { move: null, confidence: 0, total: 0, counts }
    const move = MOVES.reduce((a, b) => (counts[b] > counts[a] ? b : a))
    return { move, confidence: counts[move] / total, total, counts }
  }, [model, history])

  const play = (human: Move) => {
    const { move: ai, prediction } = aiMove(modelRef.current, history)
    const result = judge(human, ai)
    const round: Round = { human, ai, result, predicted: prediction.move }

    const nextModel = learn(modelRef.current, history, human)
    setModel(nextModel)
    saveModel(nextModel)
    setHistory((h) => [...h, human].slice(-24))
    setRounds((r) => [...r, round])
    setLast(round)
  }

  const reset = () => {
    resetModel()
    setModel({})
    setHistory([])
    setRounds([])
    setLast(null)
  }

  const learned = Object.keys(model).length

  return (
    <div className="game-wrap">
      <div className="hud">
        <div className="hud-item"><span>{copy.hud.ai}</span><b>{score.ia}</b></div>
        <div className="hud-item"><span>{copy.hud.you}</span><b>{score.voce}</b></div>
        <div className="hud-item"><span>{copy.hud.draws}</span><b>{score.empate}</b></div>
        <div className="hud-item"><span>{copy.hud.rate}</span><b>{winRate}%</b></div>
        <div className="hud-item"><span>{copy.hud.patterns}</span><b>{learned}</b></div>
      </div>

      <div className="rps">
        <div className="rps-board">
          <div className="rps-side">
            <span className="rps-label">{copy.you}</span>
            <div className="rps-hand">{last ? EMOJI[last.human] : '?'}</div>
          </div>
          <div className="rps-verdict">
            <b className={last ? 'r-' + last.result : ''}>
              {!last && copy.play}
              {last?.result === 'ia' && copy.aiWon}
              {last?.result === 'voce' && copy.youWon}
              {last?.result === 'empate' && copy.draw}
            </b>
            <span>
              {last?.predicted
                ? copy.predicted(copy.moves[last.predicted])
                : last
                  ? copy.randomPlay
                  : copy.needRounds}
            </span>
          </div>
          <div className="rps-side">
            <span className="rps-label">{copy.ai}</span>
            <div className="rps-hand">{last ? EMOJI[last.ai] : '?'}</div>
          </div>
        </div>

        <div className="rps-actions">
          {MOVES.map((m) => (
            <button key={m} className="rps-btn" onClick={() => play(m)}>
              <span className="rps-emoji">{EMOJI[m]}</span>
              {copy.moves[m]}
            </button>
          ))}
        </div>

        <div className="rps-panels">
          <div className="rps-panel">
            <h4>{copy.nextGuess}</h4>
            {nextPrediction.move ? (
              <>
                <p className="rps-guess">
                  {copy.guess} <b>{copy.moves[nextPrediction.move]}</b>
                </p>
                <div className="rps-dist">
                  {MOVES.map((m) => {
                    const pct = nextPrediction.total
                      ? Math.round((nextPrediction.counts[m] / nextPrediction.total) * 100)
                      : 0
                    return (
                      <div className="rps-dist-row" key={m}>
                        <span>{copy.moves[m]}</span>
                        <i style={{ width: pct + '%' }} />
                        <em>{pct}%</em>
                      </div>
                    )
                  })}
                </div>
                <p className="rps-ctx">
                  {copy.context(
                    keyOf(history)
                      .split('>')
                      .map((m) => copy.moves[m as Move] ?? m)
                      .join(' → '),
                    nextPrediction.total
                  )}
                </p>
              </>
            ) : (
              <p className="rps-ctx">{copy.noSamples}</p>
            )}
          </div>

          <div className="rps-panel">
            <h4>{copy.winRate}</h4>
            <Sparkline points={trend} empty={copy.playSome} />
            <p className="rps-ctx">{copy.chartHint(rounds.length)}</p>
            <button className="rps-reset" onClick={reset}>
              {copy.reset}
            </button>
          </div>
        </div>
      </div>

      <RichText className="game-note" text={copy.note} />
    </div>
  )
}

function Sparkline({ points, empty }: { points: number[]; empty: string }) {
  const w = 260
  const h = 70
  if (points.length < 2) {
    return <div className="rps-spark empty">{empty}</div>
  }
  const step = w / (points.length - 1)
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${(i * step).toFixed(1)},${(h - (p / 100) * h).toFixed(1)}`).join(' ')
  const base = h - (33.3 / 100) * h

  return (
    <svg className="rps-spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label="Win-rate da IA">
      <line x1="0" y1={base} x2={w} y2={base} stroke="rgba(255,255,255,.25)" strokeDasharray="4 4" />
      <path d={d} fill="none" stroke="#ff2b2b" strokeWidth="2" />
    </svg>
  )
}
