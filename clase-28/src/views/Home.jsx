import { useState, useEffect, useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Home = () => {
  const [spells, setSpells] = useState([])
  const [name, setName] = useState("")
  const [incantation, setIncantation] = useState("")
  const [canBeVerbal, setCanBeVerbal] = useState("")
  const [spellToEdit, setSpellToEdit] = useState({})
  const [search, setSearch] = useState("")

  const { user } = useContext(AuthContext)

  // función nativa para consultar un backend
  const fetchingSpells = async () => {
    const response = await fetch("https://wizard-world-api.herokuapp.com/spells", { method: "GET" })

    if (response.ok) {
      const data = await response.json()
      setSpells(data)
    } else {
      alert("Error al consultar al backend :(")
    }
  }

  useEffect(() => {
    fetchingSpells()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!spellToEdit.name) {
      const newSpell = { id: crypto.randomUUID(), name, incantation, canBeVerbal }

      setSpells([newSpell, ...spells])
    } else {
      const editingSpell = {
        id: spellToEdit.id, name, canBeVerbal, incantation
      }

      setSpells(spells.map(spell => spell.id === spellToEdit.id ? editingSpell : spell))
    }

    setName("")
    setCanBeVerbal("false")
    setSpellToEdit({})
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

  const filteredSpells = spells.filter((spell) => spell.name.toLowerCase().includes(search.toLowerCase()))

  return <>
    <h1>Harry Potter Spells</h1>
    {user && <h2>Hi, {user}</h2>}
    {
      user && <form onSubmit={handleSubmit}>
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
            checked={canBeVerbal === true}
            value="true"
            onChange={() => setCanBeVerbal(true)}
          />
          Yes
        </label>
        <label>
          <input
            type="radio"
            name="verbal"
            checked={canBeVerbal === false}
            value="false"
            onChange={() => setCanBeVerbal(false)}
          />
          No
        </label>

        {
          (canBeVerbal === true && spellToEdit.canBeVerbal === true) && (
            <input
              type="text"
              placeholder="Incantation"
              value={incantation}
              onChange={(e) => setIncantation(e.target.value)}
            />
          )
        }

        <button>{spellToEdit.name ? "Edit" : "Add"}</button>
      </form>
    }

    <h1>Spells</h1>
    <input
      type="search"
      placeholder="Search spells..."
      value={search} onChange={(e) => setSearch(e.target.value)}
    />
    <p>Total spells: {filteredSpells.length}</p>
    <section>
      {
        filteredSpells.length > 0 ?
          filteredSpells.map((spell) => (
            <div key={spell.id}>
              <h2 style={{ color: spell.canBeVerbal ? "green" : "red" }}>
                {spell.name}
              </h2>

              {spell.incantation && spell.canBeVerbal && <p><b>Incantation:</b> {spell.incantation}</p>}

              <p><b>Can be verbal:</b> {spell.canBeVerbal ? "Yes" : "No"}</p>

              {
                user && <>
                  <button onClick={() => handleEdit(spell)}>Actualizar</button>
                  <button onClick={() => handleDelete(spell.id)}>Borrar</button>
                </>
              }
            </div>
          )) : <p>No hay poderes...</p>
      }
    </section>
  </>
}

export { Home }