import { useState, useEffect } from "react"

const Home = () => {
  const [spells, setSpells] = useState([])
  const [name, setName] = useState("")
  const [incantation, setIncantation] = useState("")
  const [canBeVerbal, setCanBeVerbal] = useState("")
  const [spellToEdit, setSpellToEdit] = useState({})

  // función nativa para consultar un backend
  // 1 - url
  // 2 - objeto de config
  const fetchingSpells = async () => {
    const response = await fetch("https://wizard-world-api.herokuapp.com/spells", { method: "GET" })

    if (response.ok) {
      const data = await response.json()

      setSpells(data)
    } else {
      alert("Error al consultar al backend :(")
    }
  }

  // 1 - una función que ejecuta el efecto secundario
  // 2 - array de dependencias
  useEffect(() => {
    fetchingSpells()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    const newSpell = { id: crypto.randomUUID(), name, incantation, canBeVerbal }

    setSpells([newSpell, ...spells])
  }

  const handleDelete = (id) => {
    setSpells(spells.filter((spell) => spell.id !== id))
  }

  const handleEdit = (spell) => {
    setSpellToEdit(spell)
    setName(spell.name)
    setCanBeVerbal(spell.canBeVerbal)
    setIncantation(spell.incantation)
  }

  return <>
    <h1>Harry Potter Spells</h1>
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>Can be verbal?</p>
      <label>
        <input
          type="radio"
          name="verbal"
          checked={canBeVerbal}
          value={canBeVerbal}
          onChange={(e) => setCanBeVerbal(true)}
        />
        Yes
      </label>
      <label>
        <input
          type="radio"
          name="verbal"
          checked={canBeVerbal === false}
          value={canBeVerbal}
          onChange={(e) => setCanBeVerbal(false)}
        />
        No
      </label>
      {
        (canBeVerbal || spellToEdit.canBeVerbal) && < input
          type="text"
          placeholder="Incantation"
          value={incantation}
          onChange={(e) => setIncantation(e.target.value)}
        />
      }
      <button>Add</button>
    </form>
    <h1>Spells</h1>
    <section>
      {
        spells.map((spell) => <div key={spell.id}>
          <h2 style={{ color: spell.canBeVerbal ? "green" : "red" }}>{spell.name}</h2>
          {spell.incantation && <p><b>Incantation:</b> {spell.incantation}</p>}
          <p><b>Can be verbal:</b> {spell.canBeVerbal ? "Yes" : "No"}</p>
          <button onClick={() => handleEdit(spell)}>Actualizar</button>
          <button onClick={() => handleDelete(spell.id)}>Borrar</button>
        </div>)
      }
    </section>
  </>
}

export { Home }