import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Home } from "../views/Home"
import { SobreNosotros } from "../views/SobreNosotros"
import { Contacto } from "../views/Contacto"

const RouterApp = () => {
  // path = "/inicio" → Home
  // path = "/sobre-nosotros" → SobreNosotros
  // path = "/contacto" → Contacto
  return <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sobre-nosotros" element={<SobreNosotros />} />
      <Route path="/contacto" element={<Contacto />} />
    </Routes>
  </BrowserRouter>
}

export { RouterApp }