import { Arcade } from './components/Arcade'
import { Arquitetura } from './components/Arquitetura'
import { ChatDock } from './components/ChatDock'
import { Contato } from './components/Contato'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { IA } from './components/IA'
import { Loader } from './components/Loader'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { Skills } from './components/Skills'
import { Sobre } from './components/Sobre'
import { navLinks } from './data/profile'
import { api } from './lib/api'
import { useNeuralField } from './hooks/useNeuralField'
import { useLoader } from './hooks/useLoader'
import { useMagnetic } from './hooks/useMagnetic'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useReveal } from './hooks/useReveal'
import { useScroll } from './hooks/useScroll'
import { useEffect } from 'react'

const sectionIds = navLinks.map((l) => l.href.slice(1))

export default function App() {
  const loader = useLoader()
  const bgRef = useNeuralField()
  const { progress, scrolled, active } = useScroll(sectionIds)
  useSmoothScroll()
  useReveal()
  useMagnetic([])

  useEffect(() => {
    void api.visit()
  }, [])

  return (
    <>
      <div className="scroll-progress">
        <div style={{ width: progress + '%' }} />
      </div>

      <Loader {...loader} />

      <canvas ref={bgRef} className="bg-canvas" />
      <div className="grid-overlay" />
      <div className="noise" />

      <Nav scrolled={scrolled} active={active} />

      <Hero />
      <Marquee />
      <Sobre />
      <Skills />
      <IA />
      <Arcade />
      <Arquitetura />
      <Contato />
      <Footer />

      <ChatDock />
    </>
  )
}
