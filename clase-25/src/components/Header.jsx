import { Link } from "react-router-dom"

const Header = () => {
  return <header>
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/personajes">Personajes</Link></li>
        <li><Link to="/sobre-nosotros">Sobre nosotros</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
      </ul>
    </nav>
  </header>
}

export { Header }