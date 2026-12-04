import { useEffect } from 'react'
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import ReturnScreensaver from './components/effects/ReturnScreensaver'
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

/** Each route starts at the top of its own page — scroll position from the
    previous page shouldn't carry over on navigation. */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <ScrollToTop />
        <ReturnScreensaver />
        <Routes>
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
      </HashRouter>
    </ThemeProvider>
  )
}
