import { createContext, useEffect, useState } from "react"
import { Auth } from "../views/Auth"

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("user")

    if (storedUser) {
      const email = JSON.parse(storedUser)
      setUser(email)
    }
  }, [])

  const login = (email, password) => {
    if (email === "gabialberini733@gmail.com" && password === "pepe123") {
      localStorage.setItem("user", JSON.stringify(email))
      setUser(email)
      return true
    } else {
      return false
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext, AuthProvider }



