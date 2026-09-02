import { useState } from 'react'
import { ReflexGame } from '../games/ReflexGame'
import { RpsGame } from '../games/RpsGame'
import { SnakeAi } from '../games/SnakeAi'
import { TicTacToe } from '../games/TicTacToe'
import { useT } from '../i18n'
import { RichTitle } from './RichText'

type TabId = 'reflex' | 'rps' | 'ttt' | 'snake'

const RENDER: Record<TabId, () => JSX.Element> = {
  reflex: () => <ReflexGame />,
  rps: () => <RpsGame />,
  ttt: () => <TicTacToe />,
  snake: () => <SnakeAi />
}

const ORDER: TabId[] = ['reflex', 'rps', 'ttt', 'snake']

export function Arcade() {
  const t = useT()
  const [active, setActive] = useState<TabId>('reflex')
  const game = t.arcade[active]

  return (
    <section id="arcade" className="section section-game">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-num">{t.arcade.eyebrow}</span>
          <h2>
            <RichTitle text={game.title} />
          </h2>
          <p className="section-sub">{game.sub}</p>
        </div>

        <div className="arcade-tabs reveal">
          {ORDER.map((id) => (
            <button
              key={id}
              className={'arcade-tab' + (id === active ? ' active' : '')}
              onClick={() => setActive(id)}
            >
              {t.arcade.tabs[id]}
            </button>
          ))}
        </div>

        <div className="arcade-panel" key={active}>
          {RENDER[active]()}
        </div>
      </div>
    </section>
  )
}
