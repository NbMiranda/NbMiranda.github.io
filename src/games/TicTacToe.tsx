import { useEffect, useRef, useState } from 'react'
import { RichText } from '../components/RichText'
import { useT } from '../i18n'
import { api, hasApi } from '../lib/api'
import {
  Board, EMPTY, QTable, chooseMove, clearLocal, isFull, key, learnEpisode, legalMoves,
  loadLocal, mergeRemote, saveLocal, selfPlay, Step, winner
} from './qlearning'

const TRAIN_BATCH = 60

export function TicTacToe() {
  const t = useT()
  const copy = t.arcade.ttt
  const [board, setBoard] = useState<Board>([...EMPTY])
  const [status, setStatus] = useState<'jogando' | 'x' | 'o' | 'empate'>('jogando')
  const [score, setScore] = useState({ ia: 0, voce: 0, empate: 0 })
  const [trained, setTrained] = useState(0)
  const [known, setKnown] = useState(0)
  const [sync, setSync] = useState<'off' | 'baixando' | 'ok' | 'falhou'>(hasApi ? 'baixando' : 'off')
  const [globalGames, setGlobalGames] = useState<number | null>(null)

  const q = useRef<QTable>({})
  const steps = useRef<Step[]>([])
  const dirty = useRef<Set<string>>(new Set())

  useEffect(() => {
    q.current = loadLocal()
    setKnown(Object.keys(q.current).length)

    if (!hasApi) return
    const ctrl = new AbortController()

    api.qtable(ctrl.signal).then((remote) => {
      if (!remote) return setSync('falhou')
      q.current = mergeRemote(q.current, remote.states)
      setKnown(Object.keys(q.current).length)
      setGlobalGames(remote.total_visits)
      setSync('ok')
    })

    return () => ctrl.abort()
  }, [])

  useEffect(() => {
    let alive = true

    const tick = () => {
      if (!alive) return
      for (let i = 0; i < TRAIN_BATCH; i++) {
        selfPlay(q.current).forEach((s) => dirty.current.add(s))
      }
      setTrained((t) => t + TRAIN_BATCH)
      setKnown(Object.keys(q.current).length)
      requestAnimationFrame(tick)
    }

    const id = requestAnimationFrame(tick)
    return () => {
      alive = false
      cancelAnimationFrame(id)
    }
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      saveLocal(q.current)
      if (!hasApi || dirty.current.size === 0) return

      const batch = [...dirty.current].slice(0, 100).map((state) => ({
        state,
        q: q.current[state],
        visits: 1
      }))

      void api.mergeQtable(batch).then((ok) => {
        if (ok) batch.forEach((b) => dirty.current.delete(b.state))
      })
    }, 20_000)

    return () => clearInterval(id)
  }, [])

  const finish = (final: Board, result: 'x' | 'o' | 'empate') => {
    setStatus(result)
    setScore((s) => ({
      ...s,
      ia: s.ia + (result === 'o' ? 1 : 0),
      voce: s.voce + (result === 'x' ? 1 : 0),
      empate: s.empate + (result === 'empate' ? 1 : 0)
    }))

    const reward = result === 'o' ? 1 : result === 'x' ? -1 : 0.2
    learnEpisode(q.current, steps.current, reward).forEach((s) => dirty.current.add(s))
    steps.current = []
    saveLocal(q.current)
    void final
  }

  const play = (i: number) => {
    if (status !== 'jogando' || board[i] !== '.') return

    const afterHuman = [...board]
    afterHuman[i] = 'x'

    if (winner(afterHuman) === 'x') {
      setBoard(afterHuman)
      return finish(afterHuman, 'x')
    }
    if (isFull(afterHuman)) {
      setBoard(afterHuman)
      return finish(afterHuman, 'empate')
    }

    const move = chooseMove(q.current, afterHuman, 0)
    steps.current.push({ state: key(afterHuman), action: move })

    const afterAi = [...afterHuman]
    afterAi[move] = 'o'
    setBoard(afterAi)

    if (winner(afterAi) === 'o') return finish(afterAi, 'o')
    if (isFull(afterAi)) return finish(afterAi, 'empate')
  }

  const reset = () => {
    setBoard([...EMPTY])
    setStatus('jogando')
    steps.current = []
  }

  const forget = () => {
    clearLocal()
    q.current = {}
    dirty.current.clear()
    setKnown(0)
    setTrained(0)
    reset()
  }

  const label =
    status === 'jogando'
      ? legalMoves(board).length === 9
        ? copy.yourTurnFirst
        : copy.yourTurn
      : status === 'o'
        ? copy.aiWon
        : status === 'x'
          ? copy.youWon
          : copy.draw

  return (
    <div className="game-wrap">
      <div className="hud">
        <div className="hud-item"><span>{copy.hud.ai}</span><b>{score.ia}</b></div>
        <div className="hud-item"><span>{copy.hud.you}</span><b>{score.voce}</b></div>
        <div className="hud-item"><span>{copy.hud.draws}</span><b>{score.empate}</b></div>
        <div className="hud-item"><span>{copy.hud.states}</span><b>{known}</b></div>
        <div className="hud-item"><span>{copy.hud.trained}</span><b>{trained.toLocaleString(t.code)}</b></div>
      </div>

      <div className="ttt">
        <div className="ttt-board">
          {board.map((c, i) => (
            <button
              key={i}
              className={'ttt-cell' + (c !== '.' ? ' filled c-' + c : '')}
              onClick={() => play(i)}
              disabled={status !== 'jogando' || c !== '.'}
              aria-label={copy.cell(i + 1)}
            >
              {c === '.' ? '' : c.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="ttt-side">
          <b className={'ttt-status s-' + status}>{label}</b>
          <p className="rps-ctx">{copy.explain(TRAIN_BATCH)}</p>

          <div className="ttt-sync">
            {sync === 'off' && <span>{copy.syncOff}</span>}
            {sync === 'baixando' && <span>{copy.syncLoading}</span>}
            {sync === 'falhou' && <span>{copy.syncFail}</span>}
            {sync === 'ok' && (
              <span>
                {copy.syncOk}
                {globalGames !== null ? copy.syncGames(globalGames.toLocaleString(t.code)) : ''}
              </span>
            )}
          </div>

          <div className="ttt-actions">
            <button className="rps-reset" onClick={reset}>
              {copy.newGame}
            </button>
            <button className="rps-reset" onClick={forget}>
              {copy.forget}
            </button>
          </div>
        </div>
      </div>

      <RichText className="game-note" text={copy.note} />
    </div>
  )
}
