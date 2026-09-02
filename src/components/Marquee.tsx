import { marquee } from '../data/profile'

export function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        <span>{marquee}</span>
        <span>{marquee}</span>
      </div>
    </div>
  )
}
