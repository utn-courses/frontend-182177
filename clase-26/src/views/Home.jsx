import { Header } from "../components/Header"

const Home = () => {
  let spells = []

  // función nativa para consultar un backend
  // 1 - url
  // 2 - objeto de config
  const fetchingSpells = async () => {
    const response = await fetch("https://wizard-world-api.herokuapp.com/spells", { method: "GET" })

    if (response.ok) {
      const data = await response.json()
      spells = data
    } else {
      alert("Error al consultar al backend :(")
    }
  }

  fetchingSpells()

  return <>
    <h1>Poderes</h1>
    <section>
      {
        spells.map((spell) => <div>
          <h2>{spell.name}</h2>
        </div>)
      }
    </section>
  </>
}

export { Home }