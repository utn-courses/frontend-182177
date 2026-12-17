import { createContext, useState } from "react"
import { Auth } from "../views/Auth"

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  const login = (email, password) => {
    console.log({ email, password })
    setUser(email)
  }

  return (
    <AuthContext.Provider value={{ user, login }}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext, AuthProvider }



