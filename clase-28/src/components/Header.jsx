import { useContext, useState } from "react"
import { Link } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"

const Header = () => {

  const { user, logout } = useContext(AuthContext)

  return <header>
    <nav>
      <ul>
        {!user && <li><Link to="/ingresa">Ingresa</Link></li>}
        {/* {user && <li><Link to="/">Inicio</Link></li>} */}
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/sobre-nosotros">Sobre nosotros</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
        {user && <button onClick={logout}>Cerrar sesion</button>}
      </ul>
    </nav>
  </header>
}

export { Header }