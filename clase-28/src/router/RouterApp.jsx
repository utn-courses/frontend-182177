import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { Home } from "../views/Home"
import { AboutUs } from "../views/AboutUs"
import { Contact } from "../views/Contact"
import { Header } from "../components/Header"
import { Auth } from "../views/Auth"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const RouterApp = () => {

  const { user } = useContext(AuthContext)

  return <>
    <BrowserRouter>
      <Header />
      <Routes>
        {/* <Route path="/" element={user ? <Home /> : <Navigate to="/ingresa" />} /> */}
        <Route path="/" element={<Home />} />
        <Route path="/sobre-nosotros" element={<AboutUs />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/ingresa" element={!user ? <Auth /> : <Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  </>
}

export { RouterApp }