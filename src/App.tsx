import { useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import ReturnScreensaver from './components/effects/ReturnScreensaver'
import useReducedMotion from './hooks/useReducedMotion'
import Home from './pages/Home'
import Lab from './pages/Lab'
import HeroMotoCorp from './pages/hmc'
import MultiStakeholder from './pages/multi-stakeholder'
import Marketplace from './pages/marketplace'
import Fidelity from './pages/fidelity'
import FidelityScroll from './pages/fidelity-scroll'
import AiInferenceTools from './pages/ai-inference-tools'
import MyVillage from './pages/myvillage'
import About from './pages/About'
import Palette from './pages/palette'

const EASE = [0.2, 0.7, 0.2, 1] as const

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  const reduced = useReducedMotion()
  const duration = reduced ? 0.01 : 0.35

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration, ease: EASE }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/hmc" element={<HeroMotoCorp />} />
          <Route path="/multi-stakeholder" element={<MultiStakeholder />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/fidelity" element={<Fidelity />} />
          <Route path="/fidelity-scroll" element={<FidelityScroll />} />
          <Route path="/ai-inference-tools" element={<AiInferenceTools />} />
          <Route path="/myvillage" element={<MyVillage />} />
          <Route path="/about" element={<About />} />
          <Route path="/palette" element={<Palette />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <ScrollToTop />
        <ReturnScreensaver />
        <AnimatedRoutes />
      </HashRouter>
    </ThemeProvider>
  )
}
