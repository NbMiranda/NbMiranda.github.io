import { useEffect, useState } from 'react'
import { useT } from '../i18n'

export function useLoader() {
  const loaderSteps = useT().loader
  const [progress, setProgress] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    let p = 0
    const t = setInterval(() => {
      p = Math.min(100, p + Math.random() * 22 + 8)
      setProgress(p)
      setStepIndex(Math.min(loaderSteps.length - 1, Math.floor(p / 21)))
      if (p >= 100) {
        clearInterval(t)
        setTimeout(() => {
          setDone(true)
          document.body.style.overflow = ''
        }, 320)
      }
    }, 190)
    return () => {
      clearInterval(t)
      document.body.style.overflow = ''
    }
  }, [])

  return { progress, step: loaderSteps[stepIndex], done }
}
