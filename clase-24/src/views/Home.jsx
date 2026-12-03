import { useState } from "react"
import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { ContenidoPrincipal } from "../components/ContenidoPrincipal"
import { Producto } from "../components/Producto"
import { infoProductos } from "../data/infoProductos.js"

// HOOKS

// Componente de página
const Home = () => {
  const [productos, setProductos] = useState(JSON.parse(localStorage.getItem("productos")) || infoProductos)
  const [nombre, setNombre] = useState("")
  const [categoria, setCategoria] = useState("")
  const [precio, setPrecio] = useState("")
  const [stock, setStock] = useState("")

  const handleClick = (id) => {
    const productosFiltrados = productos.filter((producto) => producto.id !== id)
    setProductos(productosFiltrados)
  }

  const handleSubmit = (evento) => {
    evento.preventDefault()
    const nuevoProducto = { id: crypto.randomUUID(), nombre, categoria, precio, stock }
    console.log(nuevoProducto)

    const nuevaLista = [nuevoProducto, ...productos]

    setProductos(nuevaLista)

    localStorage.setItem("productos", JSON.stringify(nuevaLista))

    setNombre("")
    setCategoria("")
    setPrecio("")
    setStock("")
  }

  return <>
    <Header />
    <ContenidoPrincipal>
      <section>
        <h2>Agregar producto</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Ingrese el nombre"
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
          />
          <input
            type="text"
            placeholder="Ingrese la categoria"
            value={categoria}
            onChange={(evento) => setCategoria(evento.target.value)}
          />
          <input
            type="number"
            placeholder="Ingrese el precio"
            value={precio}
            onChange={(evento) => setPrecio(evento.target.value)}
          />
          <input
            type="number"
            placeholder="Ingrese el stock"
            value={stock}
            onChange={(evento) => setStock(evento.target.value)}
          />
          <button>Agregar producto</button>
        </form>
      </section>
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