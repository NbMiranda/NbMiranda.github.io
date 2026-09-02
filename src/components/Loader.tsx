export function Loader({ progress, step, done }: { progress: number; step: string; done: boolean }) {
  return (
    <div className={'loader' + (done ? ' done' : '')}>
      <div className="loader-inner">
        <div className="loader-logo">NM</div>
        <div className="loader-bar">
          <div style={{ width: progress + '%' }} />
        </div>
        <div className="loader-txt">{step}</div>
      </div>
    </div>
  )
}
