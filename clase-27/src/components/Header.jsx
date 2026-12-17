import { useState } from "react"
import { Link } from "react-router-dom"

const Header = () => {
  const [user, setUser] = useState(false)

  return <header>
    <nav>
      <ul>
        {!user && <li><Link to="/ingresa">Ingresa</Link></li>}
        {user && <li><Link to="/">Inicio</Link></li>}
        <li><Link to="/sobre-nosotros">Sobre nosotros</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
      </ul>
    </nav>
  </header>
}

export { Header }