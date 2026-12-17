import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"

const Auth = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  // destructuring
  const { login } = useContext(AuthContext)

  const handleSubmit = (e) => {
    e.preventDefault()
    const respuesta = login(email, password)
    if (!respuesta) {
      alert("Credenciales invalidas, vuelve a intentarlo...")
    }
  }

  return (
    <>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Ingrese su email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Ingrese su contraseña"
          value={password}
          autoComplete="off"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button>Ingresar</button>
      </form>
    </>
  )
}

export { Auth }