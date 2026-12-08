import { useEffect, useState } from "react"
import { Header } from "../components/Header"

const Personajes = () => {
  const [personajes, setPersonajes] = useState([])

  const BASE_API = "https://rickandmortyapi.com/api/character"

  // asincronismo → asynchronous
  const traerInfoDePersonajes = async () => {
    const respuesta = await fetch(BASE_API)
    const informacion = await respuesta.json()
    setPersonajes(informacion.results)
  }

  // efecto secundario
  useEffect(() => {
    traerInfoDePersonajes()
  }, [])

  return <>
    <Header />
    <section>
      <h1>Bienvenidos a la lista de personajes de Rick and Morty</h1>
      <div>
        {
          personajes.map((personaje) => <div>
            <h3>{personaje.name}</h3>
            <img src={personaje.image} alt={`Foto de ${personaje.name}`} />
          </div>)
        }
      </div>
    </section>
  </>
}

export { Personajes }