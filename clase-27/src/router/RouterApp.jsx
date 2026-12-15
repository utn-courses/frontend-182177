import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Home } from "../views/Home"
import { AboutUs } from "../views/AboutUs"
import { Contact } from "../views/Contact"
import { Header } from "../components/Header"
import { Auth } from "../views/Auth"

const RouterApp = () => {
  return <>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre-nosotros" element={<AboutUs />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/ingresa" element={<Auth />} />
      </Routes>
    </BrowserRouter>
  </>
}

export { RouterApp }