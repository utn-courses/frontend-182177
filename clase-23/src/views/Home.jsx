import { useState } from "react"
import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { ContenidoPrincipal } from "../components/ContenidoPrincipal"
import { Producto } from "../components/Producto"
import { infoProductos } from "../data/infoProductos.js"

// HOOKS

// Componente de página
const Home = () => {
  const [productos, setProductos] = useState(infoProductos)

  const handleClick = (id) => {
    const productosFiltrados = productos.filter((producto) => producto.id !== id)
    setProductos(productosFiltrados)
  }

  return <>
    <Header />
    <ContenidoPrincipal>
      <section>
        <h2>Productos destacados</h2>
        <div id="listaDeProductos">
          {
            productos.map((producto) => <Producto
              id={producto.id}
              nombre={producto.nombre}
              categoria={producto.categoria}
              precio={producto.precio}
              stock={producto.stock}
              handleClick={handleClick}
            />)
          }
        </div>
      </section>
    </ContenidoPrincipal>
    <Footer />
  </>
}

export { Home }